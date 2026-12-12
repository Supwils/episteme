import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getPhraseCorpus } from "../corpus-store";
import { loadEngine } from "../engine";
import { searchPhrases } from "../phrase";
import { SEARCH_INDEX_VERSION, type SearchIndexArtifact } from "../types";

/**
 * The gate that keeps Chinese search working.
 *
 * MiniSearch's default tokenizer splits on whitespace and punctuation, which a
 * Chinese sentence has none of, so a whole clause becomes one term and recall on
 * mid-token queries measured 9%. Any change that reverts the tokenizer, the
 * index depth or the search options shows up here as a recall collapse rather
 * than as a silent product regression.
 *
 * Ground truth is derived from the shipped artifact instead of hand-labelled, so
 * it keeps covering new content automatically. Selection is deterministic.
 */
const artifact = JSON.parse(
  readFileSync("public/search-index.json", "utf-8")
) as SearchIndexArtifact;

const engine = loadEngine(artifact);

interface Case {
  query: string;
  url: string;
}

/** Titles sliced away from their first character — the query shape that the
 *  default tokenizer cannot answer. Only titles whose slice is unique across the
 *  whole corpus become cases, so "correct" is unambiguous. */
function midTitleCases(stride: number, limit: number): Case[] {
  const cases: Case[] = [];
  const titles = artifact.docs.map((d) => d.t);
  for (let i = 0; i < artifact.docs.length && cases.length < limit; i += stride) {
    const doc = artifact.docs[i]!;
    const han = doc.t.replace(/[^\p{Script=Han}]/gu, "");
    if (han.length < 6) continue;
    const query = han.slice(2, 6);
    if (titles.filter((t) => t.includes(query)).length !== 1) continue;
    cases.push({ query, url: doc.u });
  }
  return cases;
}

function recallAt(cases: Case[], k: number): number {
  const found = cases.filter((c) =>
    engine
      .search(c.query, k)
      .slice(0, k)
      .some((hit) => hit.url === c.url)
  ).length;
  return found / cases.length;
}

describe("search index artifact", () => {
  it("ranks the exact title first with full-width IME letters", () => {
    const url = "/cosmology/knowledge-base/恒星物理--type-ia-supernovae";
    expect(engine.search("Ia型超新星", 1)[0]?.url).toBe(url);
    expect(engine.search("Ｉａ型超新星", 1)[0]?.url).toBe(url);
  });

  it("is the version the code expects", () => {
    expect(artifact.v).toBe(SEARCH_INDEX_VERSION);
  });

  it("covers every knowledge domain", () => {
    const sections = new Set(artifact.docs.map((d) => d.c));
    expect(sections.size).toBeGreaterThanOrEqual(15);
    expect(artifact.docs.length).toBeGreaterThan(2000);
  });

  it("finds a published section label without indexing its fragment id", () => {
    const url = "/philosophy/isms/confucianism-ism";
    expect(engine.search("核心定义", 50).map((hit) => hit.url)).toContain(url);
    expect(engine.search("core-definition", 50).map((hit) => hit.url)).not.toContain(url);
  });

  it.each([
    ["物理主义者的反驳", "/philosophy/experiments/swampman"],
    ["宗教信仰的特殊性", "/philosophy/experiments/russels-teapot"],
  ])("reserves the heading budget for real chapter %s after an epigraph", (query, url) => {
    expect(engine.search(query, 5).map((hit) => hit.url)).toContain(url);
  });

  it.each([
    ["被遗忘权与数字记忆", "/philosophy/concepts/digital-ethics"],
    ["内部结构：Hohfeld 的四种权利", "/philosophy/concepts/rights"],
  ])("finds the chapter %s instantly after a generic definition heading", (query, url) => {
    expect(engine.search(query, 5).map((hit) => hit.url)).toContain(url);
  });

  it.each([
    ["缘起与伦理学", "/philosophy/concepts/dependent-origination"],
    ["立场论与认识特权", "/philosophy/concepts/epistemic-justice"],
    ['非西方传统的"知识观"：超越 JTB 框架', "/philosophy/concepts/knowledge"],
    ["从提问里找出已经带入的背景", "/philosophy/concepts/philosophy-of-language"],
  ])("finds the late chapter %s as an exact phrase in the full text", async (query, url) => {
    const { corpus, docs } = await getPhraseCorpus();
    expect(searchPhrases(corpus, docs, query, 5)).toContainEqual(
      expect.objectContaining({ url, exact: true })
    );
  });
});

describe("Chinese recall", () => {
  // 2026-07-31：语料增至 2265 篇后，stride 7 的产率跌破 100（新增标题使部分
  // 四字中缀查询不再唯一而被剔除）。stride 6 恢复有效样本量，判定逻辑不变。
  const cases = midTitleCases(6, 200);

  it("builds a meaningful ground-truth set", () => {
    expect(cases.length).toBeGreaterThanOrEqual(100);
  });

  it("finds an article from a query that starts mid-title", () => {
    // Measured 100% with bigram tokenization, 9% with MiniSearch's default.
    expect(recallAt(cases, 5)).toBeGreaterThanOrEqual(0.95);
  });

  it("ranks the exact article first for a full title", () => {
    const sample = artifact.docs.filter((_, i) => i % 97 === 0).slice(0, 20);
    const top1 = sample.filter((doc) => engine.search(doc.t, 1)[0]?.url === doc.u).length;
    expect(top1 / sample.length).toBeGreaterThanOrEqual(0.9);
  });
});

describe("search behaviour", () => {
  it("returns nothing for a blank query instead of everything", () => {
    expect(engine.search("", 5)).toEqual([]);
    expect(engine.search("   ", 5)).toEqual([]);
  });

  it("respects the requested result limit", () => {
    expect(engine.search("学", 3).length).toBeLessThanOrEqual(3);
  });

  it("matches a Latin term case-insensitively", () => {
    const upper = engine.search("DNA", 10).map((h) => h.url);
    const lower = engine.search("dna", 10).map((h) => h.url);
    expect(upper.length).toBeGreaterThan(0);
    expect(lower).toEqual(upper);
  });

  it.each([
    ["周口店直立人", "peking-man"],
    ["HOMO ERECTUS PEKINENSIS", "peking-man"],
    ["图迈", "sahelanthropus"],
    ["toumaï", "sahelanthropus"],
    ["toumai", "sahelanthropus"],
    ["Tyrannosaurus rex", "tyrannosaurus"],
  ])("finds the species page from %s", (query, slug) => {
    const hit = engine.search(query, 5).find(({ url }) => url === `/life-science/species/${slug}`);
    expect(hit?.kind).toBe("species");
    expect(hit?.subtitle).not.toContain("周口店直立人");
  });
});

/**
 * Tier 1 is fetched whole into a Worker under a hard size budget, so each
 * article's contribution has to be bounded or the artifact grows with prose
 * length instead of document count. Two rules do that (see gen-search-index.ts):
 * structural headings are dropped by document frequency, and what survives is
 * truncated to a character budget.
 *
 * Both are invisible at runtime — reverting them would pass every other test
 * while quietly pushing the artifact back over budget, so they are pinned here.
 */
describe("tier-1 heading budget", () => {
  const STRUCTURAL_HEADINGS = ["跨域连接", "参考文献", "延伸阅读"];

  it("does not index the structural headings every article repeats", () => {
    // These appear in ~2300 articles. Indexed, each one matched almost the whole
    // corpus — noise, not recall. A handful of hits may survive via titles that
    // genuinely contain the phrase; thousands mean the stopword cut is gone.
    for (const heading of STRUCTURAL_HEADINGS) {
      expect(engine.search(heading, 500).length, heading).toBeLessThan(50);
    }
  });

  it("still answers a real section topic instantly", () => {
    // The budget keeps early, substantive headings — the ones that make an
    // article findable by what it actually covers while the reader types.
    expect(engine.search("破除误解 量子", 20).length).toBeGreaterThan(0);
  });
});
