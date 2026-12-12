import { describe, expect, it } from "vitest";
import { buildArticleCorpus, buildCorpus, PASSAGE_SEPARATOR } from "../corpus";
import { extractArticleSearchBody, toSearchableText } from "../extract";
import {
  MAX_BIGRAM_TERMS,
  MIN_HAN_QUERY,
  MIN_LATIN_QUERY,
  searchPhrasePage,
  searchPhrases,
} from "../phrase";
import type { SearchDoc } from "../types";

const bodies = [
  "克劳修斯提出了热力学第二定律，熵在孤立系统中不会减少。热力学第二定律因此规定了时间之矢。",
  "玻尔兹曼给出了熵的统计解释，把宏观的热力学第二定律还原为微观状态数的对数。",
  "达尔文提出自然选择，但选择作用的单位究竟是基因、个体还是群体，至今仍有争论。",
  "边际效用递减是消费者理论的基石。",
];

const docs: SearchDoc[] = bodies.map((_, i) => ({
  t: `文章${i}`,
  s: "",
  u: `/a/${i}`,
  c: "physics",
  k: "article",
}));

const corpus = buildCorpus(bodies);
const run = (query: string, limit = 10) => searchPhrases(corpus, docs, query, limit);

describe("searchPhrases", () => {
  it("finds every article containing the exact phrase", () => {
    expect(run("热力学第二定律").map((h) => h.url)).toEqual(["/a/0", "/a/1"]);
  });

  it("ranks an article that repeats the phrase above one that mentions it once", () => {
    // Article 0 says it twice, article 1 once.
    expect(run("热力学第二定律")[0]!.url).toBe("/a/0");
    expect(run("热力学第二定律")[0]!.occurrences).toBe(2);
  });

  it("returns one hit per article, not one per occurrence", () => {
    const urls = run("热力学第二定律").map((h) => h.url);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("carries a snippet showing the phrase in context", () => {
    const hit = run("边际效用递减")[0]!;
    expect(hit.snippet).toContain("边际效用递减");
    expect(hit.snippet.slice(hit.matchStart, hit.matchStart + 6)).toBe("边际效用递减");
  });

  it("matches Unicode case pairs in an NFC view and preserves source UTF-16 offsets", () => {
    const original = "Poincare\u0301 𐐨 οσος";
    const corpus = buildCorpus([`起点😀 ${original} 结束`]);
    const [hit] = searchPhrases(corpus, docs, "POINCARÉ 𐐀 ΟΣΟΣ", 1);
    expect(hit?.exact).toBe(true);
    expect(hit?.snippet.slice(hit.matchStart, hit.matchStart + hit.matchLength)).toBe(original);
    expect(hit?.occurrences).toBe(1);
  });

  it("uses the same Unicode case rules for partial matches of individual terms", () => {
    const corpus = buildCorpus(["İSTANBUL见录。这里再讨论贝尔。"]);
    const [hit] = searchPhrases(corpus, docs, "İstanbul 贝尔", 1);
    expect(hit).toMatchObject({ exact: false, coverage: 1, occurrences: 2 });
    expect(hit?.snippet.slice(hit.matchStart, hit.matchStart + hit.matchLength)).toBe("İSTANBUL");
  });

  it("counts case-equivalent fallback terms only once", () => {
    const corpus = buildCorpus(["οσος的记录另外提到贝尔。"]);
    const [hit] = searchPhrases(corpus, docs, "ΟΣΟΣ οσοσ 贝尔", 1);
    expect(hit).toMatchObject({ exact: false, coverage: 1, occurrences: 2 });
  });

  it("continues to search literal metacharacters in phrases with case pairs", () => {
    const corpus = buildCorpus(["Örnek.* 有保留。", "örnek 不应按模式命中。"]);
    const hits = searchPhrases(corpus, docs, "ÖRNEK.*", 5);
    expect(hits.map((hit) => hit.url)).toEqual(["/a/0"]);
    expect(hits[0]?.exact).toBe(true);
  });

  it("looks up canonically equivalent text and highlights the original characters", () => {
    const formula = "H\u0302 是哈密顿算符";
    const input = buildCorpus([`例子😀 这里 ${formula}，这里 ${formula}。`, "下一篇的查找"]);
    const normalizedQuery = "Ĥ 是哈密顿算符";
    const hits = searchPhrases(input, docs, normalizedQuery, 10);
    expect(hits).toHaveLength(1);
    const [hit] = hits;
    expect(hit).toMatchObject({ url: "/a/0", exact: true, occurrences: 2 });
    expect(hit?.snippet.slice(hit.matchStart, hit.matchStart + hit.matchLength)).toBe(formula);

    const [other] = searchPhrases(input, docs, "下一篇", 10);
    expect(other).toMatchObject({ url: "/a/1", matchStart: 0, snippet: "下一篇的查找" });
  });

  it("maps matches inside a reordered combining sequence to the original grapheme", () => {
    const sample = "a\u0301\u0323";
    const input = buildCorpus([`标注 ${sample} 后文`]);
    const [hit] = searchPhrases(input, docs, "标注 ạ", 10);
    expect(hit?.exact).toBe(true);
    expect(hit?.snippet.slice(hit.matchStart, hit.matchStart + hit.matchLength)).toBe(
      `标注 ${sample}`
    );
  });

  it("keeps exact literal matches that end before a combining mark", () => {
    const sample = "运行时间 O\u0303(n)";
    const [literal] = searchPhrases(buildCorpus([sample]), docs, "运行时间 O", 10);
    expect(literal).toMatchObject({ exact: true, occurrences: 1 });
    expect(
      literal?.snippet.slice(literal.matchStart, literal.matchStart + literal.matchLength)
    ).toBe("运行时间 O");
  });

  it("never treats the separator between two articles as part of an exact quote", () => {
    const input = buildCorpus(["前文统一", "定义继续"]);
    expect(searchPhrases(input, docs, "统一\n定义", 10)).toEqual([]);
    expect(searchPhrases(input, docs, "统一", 10)[0]).toMatchObject({
      exact: true,
      snippet: "前文统一",
      matchLength: 2,
    });
  });

  it("prefers a real paragraph match over the same words in consecutive blocks", () => {
    const markdown = [
      "上段结束于量子\n\n下一段从这里开始。",
      "😀 文中既有量子\n下一段从这里开始，也保留原引文。",
    ];
    const input = buildCorpus(markdown.map((body) => toSearchableText(body)));
    const hits = searchPhrases(input, docs, "量子 下一段", 10);

    expect(hits.map((hit) => hit.url)).toEqual(["/a/1"]);
    const [hit] = hits;
    expect(hit).toMatchObject({ exact: true, occurrences: 1 });
    expect(hit?.snippet.slice(hit.matchStart, hit.matchStart + hit.matchLength)).toBe(
      "量子 下一段"
    );
  });

  it("does not index a rendered footnote marker or join prose through it", () => {
    const input = buildCorpus([
      toSearchableText("正文前半[^analysis]正文后半。\n\n[^analysis]: 期刊的原始记录。"),
    ]);

    expect(searchPhrases(input, docs, "^analysis", 10)).toEqual([]);
    expect(searchPhrases(input, docs, "前半 后半", 10).some((hit) => hit.exact)).toBe(false);
    expect(searchPhrases(input, docs, "期刊的原始记录", 10)[0]?.exact).toBe(true);
  });

  it("keeps a wrapped list item's phrase but does not join neighbouring items", () => {
    const input = buildCorpus([
      toSearchableText(
        "1. 如果初始选择正确，换门必输\n   这是续行。\n2. 如果初始选择错误，换门必赢\n   - 内层条件甲\n   - 内层条件乙"
      ),
    ]);

    expect(searchPhrases(input, docs, "换门必输 这是续行", 10)[0]?.exact).toBe(true);
    for (const query of ["这是续行。 如果初始", "换门必赢 内层条件甲", "条件甲 内层条件乙"]) {
      expect(searchPhrases(input, docs, query, 10).some((hit) => hit.exact)).toBe(false);
    }
  });

  it("matches a phrase mid-sentence, which title search cannot reach", () => {
    expect(run("统计解释").map((h) => h.url)).toEqual(["/a/1"]);
  });

  it("uses a section only when the highlighted match overlaps normalized mathematics", () => {
    const bodies = ["前一篇正文", "## 推导 {#proof}\n\n😀 原始恒等式 $x=2$ 立即得到。"];
    const corpus = buildArticleCorpus(
      bodies.map((body, i) => extractArticleSearchBody({ body, url: docs[i]!.u }))
    );
    const [formula] = searchPhrases(corpus, docs, "x=2", 10);
    const [mixed] = searchPhrases(corpus, docs, "恒等式 x=2", 10);
    const [prose] = searchPhrases(corpus, docs, "原始恒等式", 10);
    const [after] = searchPhrases(corpus, docs, "立即得到", 10);
    expect(formula?.formulaSectionId).toBe("proof");
    expect(mixed?.formulaSectionId).toBe("proof");
    expect(prose?.formulaSectionId).toBeUndefined();
    expect(after?.formulaSectionId).toBeUndefined();
    expect(
      formula?.snippet.slice(formula.matchStart, formula.matchStart + formula.matchLength)
    ).toBe("x=2");
  });

  it("honours the result limit", () => {
    expect(run("热力学第二定律").length).toBe(2);
    expect(run("热力学第二定律", 1).length).toBe(1);
  });

  describe("when no article contains the exact phrase", () => {
    it("prefers an excerpt with more distinct nearby terms to the first mention", () => {
      const passages = [
        "Alpha 独立出现，Alpha 再出现，Alpha 第三次出现。",
        "Beta",
        "Gamma",
        `Alpha 离其他词很远。${"无关文字".repeat(25)}Gamma 与 Beta 和 Alpha 在这里一起。`,
      ];
      const corpus = buildCorpus([passages.join(PASSAGE_SEPARATOR)]);
      const [hit] = searchPhrases(corpus, docs, "alpha beta gamma", 10);

      expect(hit).toMatchObject({ exact: false, coverage: 1, occurrences: 9 });
      expect(hit?.snippet).toContain("Gamma 与 Beta 和 Alpha 在这里一起。");
      expect(hit?.fragment?.suffix).toContain("Beta 和 Alpha");
    });

    it("keeps the earlier excerpt for an equal score and preserves decomposed spelling", () => {
      const earlier = "Poincare\u0301 的介绍，再讨论 Euler。";
      const corpus = buildCorpus([
        [earlier, "Euler 与 Poincaré 的并列介绍。"].join(PASSAGE_SEPARATOR),
      ]);
      const [hit] = searchPhrases(corpus, docs, "POINCARÉ euler", 10);

      expect(hit).toMatchObject({ exact: false, coverage: 1, occurrences: 4, snippet: earlier });
      expect(hit?.snippet.slice(hit.matchStart, hit.matchStart + hit.matchLength)).toBe(
        "Poincare\u0301"
      );
    });

    it.each(["烫烫", "aaa"])(
      "counts an overlapping %s that is fully inside the excerpt",
      (term) => {
        const later = `${term}${term[0]}${"无".repeat(40 - term.length)}setting 在这里。`;
        const corpus = buildCorpus([["setting 的另一处。", later].join(PASSAGE_SEPARATOR)]);
        const [hit] = searchPhrases(corpus, docs, `${term} setting`, 10);

        expect(hit).toMatchObject({ exact: false, coverage: 1, occurrences: 3 });
        expect(hit?.snippet).toContain(term);
        expect(hit?.snippet).toContain("setting 在这里。");
      }
    );

    it("falls back to articles that cover most of the query", () => {
      // Article 2 says 自然选择 … 作用的单位, so the bigram 择的 is absent and an
      // all-or-nothing fallback would find nothing — which would make the
      // fallback useless for anyone misremembering a word.
      expect(run("热力学第二定律").every((h) => h.exact)).toBe(true);
      const degraded = run("自然选择的单位");
      expect(degraded.map((h) => h.url)).toEqual(["/a/2"]);
      expect(degraded[0]!.exact).toBe(false);
      expect(degraded[0]!.matchLength).toBe(2);
      expect(run("热力学第二定律")[0]!.matchLength).toBe("热力学第二定律".length);
    });

    it("ignores an article that merely shares a fragment of the query", () => {
      // 边际 appears in article 3 and 自然 in article 2, but neither covers
      // enough of 边际自然 to be a plausible answer.
      expect(run("边际自然")).toEqual([]);
    });

    it("ranks the article covering more of the query first", () => {
      // Both articles carry 热力学第二定律; only article 1 also says 的统计.
      const hits = run("热力学第二定律的统计");
      expect(hits.map((h) => h.url)).toEqual(["/a/1", "/a/0"]);
      expect(hits[0]!.coverage).toBeGreaterThan(hits[1]!.coverage);
      expect(hits[0]!.coverage).toBeLessThan(1); // 1 is reserved for exact hits
    });
  });

  it("drops a hit whose url is not a same-origin path", () => {
    const unsafe = docs.map((doc, index) =>
      index === 0 ? { ...doc, u: "//evil.example/a/b" } : doc
    );
    expect(searchPhrases(corpus, unsafe, "热力学第二定律", 10).map((hit) => hit.url)).toEqual([
      "/a/1",
    ]);
  });

  it("skips a match whose document slot is missing instead of throwing", () => {
    expect(() => searchPhrases(corpus, [], "热力学第二定律", 10)).not.toThrow();
    expect(searchPhrases(corpus, [], "热力学第二定律", 10)).toEqual([]);
  });

  describe("query guards", () => {
    it("finds a mixed-script technical term containing a single Han character", () => {
      const mixed = buildCorpus(["转录得到 RNA 链。"]);
      expect(searchPhrases(mixed, docs, "RNA 链", 5)[0]).toMatchObject({
        exact: true,
        url: "/a/0",
      });
      expect(searchPhrases(mixed, docs, "链。", 5)).toEqual([]);
    });

    it("counts supplementary Han characters once and keeps UTF-16 snippet offsets", () => {
      const supplementary = buildCorpus(["前言𠀀𠀁后文"]);
      const supplementaryDocs = [docs[0]!];
      expect(searchPhrases(supplementary, supplementaryDocs, "𠀀", 10)).toEqual([]);
      const hits = searchPhrases(supplementary, supplementaryDocs, "𠀀𠀁", 10);
      expect(hits).toHaveLength(1);
      const hit = hits[0]!;
      expect(hit.snippet.slice(hit.matchStart, hit.matchStart + hit.matchLength)).toBe("𠀀𠀁");
    });

    it("applies the short-word guard to supplementary letters in exact and fallback queries", () => {
      const supplementary = buildCorpus(["𐐀𐐁𐐂"]);
      const supplementaryDocs = [docs[0]!];
      expect(searchPhrases(supplementary, supplementaryDocs, "𐐀𐐁", 10)).toEqual([]);
      expect(searchPhrases(supplementary, supplementaryDocs, "𐐀𐐁 xx", 10)).toEqual([]);
      expect(searchPhrases(supplementary, supplementaryDocs, "𐐀𐐁𐐂", 10)).toHaveLength(1);
    });

    it("ignores a Chinese query shorter than the minimum", () => {
      expect(MIN_HAN_QUERY).toBe(2);
      expect(run("熵".repeat(MIN_HAN_QUERY - 1))).toEqual([]);
    });

    it("ignores a Latin query shorter than the minimum", () => {
      expect(MIN_LATIN_QUERY).toBe(3);
      expect(run("ab")).toEqual([]);
    });

    it("ignores blank input", () => {
      expect(run("")).toEqual([]);
      expect(run("   ")).toEqual([]);
    });

    it("caps unique fallback terms so a 120-character query cannot scan the corpus once per bigram", () => {
      expect(MAX_BIGRAM_TERMS).toBe(16);
      const long = Array.from({ length: 40 }, (_, index) => `词${index}`).join("");
      expect(() => run(long)).not.toThrow();
    });
  });

  describe("case and width", () => {
    const latinBodies = [
      "Bell 不等式把定域实在论变成了可以检验的预言。",
      "CRISPR 让基因编辑变得便宜。",
      "拉丁文 bellum 指战争。",
    ];
    const latinDocs: SearchDoc[] = latinBodies.map((_, i) => ({
      t: `L${i}`,
      s: "",
      u: `/l/${i}`,
      c: i === 1 ? "life-science" : "physics",
      k: "article",
    }));
    const latin = buildCorpus(latinBodies);
    const find = (query: string) => searchPhrases(latin, latinDocs, query, 10);

    it("matches Latin words regardless of case", () => {
      expect(find("crispr").map((h) => h.url)).toEqual(["/l/1"]);
      expect(find("Crispr").map((h) => h.url)).toEqual(["/l/1"]);
    });

    it("keeps the snippet in its original case", () => {
      const [hit] = find("crispr");
      expect(hit!.snippet.slice(hit!.matchStart, hit!.matchStart + hit!.matchLength)).toBe(
        "CRISPR"
      );
    });

    it("lets the fallback tier find a capitalized word", () => {
      const urls = find("Bell 实在论检验").map((h) => h.url);
      expect(urls[0]).toBe("/l/0");
    });

    it("reads full-width letters as their ASCII form", () => {
      expect(find("ＣＲＩＳＰＲ").map((h) => h.url)).toEqual(["/l/1"]);
    });

    it("highlights the fallback term that was found, at its own length", () => {
      const [hit] = find("Bell 实在论检验");
      expect(hit!.snippet.slice(hit!.matchStart, hit!.matchStart + hit!.matchLength)).toBe("Bell");
    });
  });

  describe("searchPhrasePage", () => {
    const exactAndPartial = buildCorpus([
      "热力学第二定律",
      "热力学第二节与第二定律，热力学第二节与第二定律",
    ]);
    const exactAndPartialDocs: SearchDoc[] = [docs[0]!, { ...docs[1]!, c: "history" }];

    it("builds link text from the whole passage and keeps the snippet's original match", () => {
      const identifier = `CYP3${"A".repeat(45)}4`;
      const input = buildCorpus([
        `Intro${PASSAGE_SEPARATOR}${identifier}${PASSAGE_SEPARATOR}After`,
      ]);
      const [hit] = searchPhrasePage(input, docs, "yp3", 1).hits;
      expect(hit?.snippet).not.toContain(identifier);
      expect(hit?.snippet.slice(hit.matchStart, hit.matchStart + hit.matchLength)).toBe("YP3");
      expect(hit?.fragment).toEqual({ text: identifier });
      expect(searchPhrases(input, docs, "yp3", 1)[0]?.fragment).toEqual(hit?.fragment);
    });

    it("completes both endpoints of a multi-word phrase at the article boundary", () => {
      const input = buildCorpus(["Henri Poincare\u0301", "Adjacent"]);
      const [hit] = searchPhrasePage(input, docs, "nri Poinc", 1).hits;
      expect(hit?.fragment).toEqual({ text: "Henri Poincare\u0301" });
    });

    it("uses whole words from the same passage as fragment context", () => {
      const input = buildCorpus([
        `Intro${PASSAGE_SEPARATOR}${"A".repeat(50)} practical paradox and its boundary${PASSAGE_SEPARATOR}After`,
      ]);
      const [hit] = searchPhrasePage(input, docs, "paradox", 1).hits;
      expect(hit?.fragment).toEqual({
        text: "paradox",
        prefix: "practical",
        suffix: "and its boundary",
      });
    });

    it("omits context containing a normalized formula and keeps the other side", () => {
      const input = buildArticleCorpus([
        {
          text: "Reference x=2 shows paradox and its boundary",
          formulas: [[10, 13, "proof"]],
        },
      ]);
      const [hit] = searchPhrasePage(input, docs, "paradox", 1).hits;
      expect(hit?.fragment).toEqual({ text: "paradox", suffix: "and its boundary" });
    });

    it("keeps a prose link from expanding into normalized formula text", () => {
      const input = buildArticleCorpus([{ text: "sourceABC1234", formulas: [[9, 13, "proof"]] }]);
      const [prose] = searchPhrasePage(input, docs, "abc", 1).hits;
      expect(prose?.matchLength).toBe(3);
      expect(prose?.formulaSectionId).toBeUndefined();
      expect(prose?.fragment).toBeUndefined();
      expect(searchPhrasePage(input, docs, "abc1234", 1).hits[0]?.formulaSectionId).toBe("proof");
    });

    it("routes an inline image description to its section when the image has no caption", () => {
      const input = buildArticleCorpus([
        extractArticleSearchBody({
          body: "## 插图\n\n前文![行内图像的说明](https://example.test/inline.png)后文",
          url: "/arts/demo",
        }),
      ]);
      const [hit] = searchPhrasePage(input, docs, "图像的说明", 1).hits;
      expect(hit?.imageLocation).toEqual({ caption: null, sectionId: "插图" });
      expect(hit).not.toHaveProperty("fragment");
      expect(searchPhrases(input, docs, "图像的说明", 1)[0]?.imageLocation).toEqual(
        hit?.imageLocation
      );
    });

    it("filters to a section before applying the limit", () => {
      const page = searchPhrasePage(
        corpus,
        docs.map((d, i) => ({ ...d, c: i === 1 ? "x" : d.c })),
        "热力学第二定律",
        1,
        {
          section: "x",
        }
      );
      expect(page.hits.map((h) => h.url)).toEqual(["/a/1"]);
    });

    it("counts every match per section, uncapped", () => {
      const page = searchPhrasePage(corpus, docs, "热力学第二定律", 1);
      expect(page.hits).toHaveLength(1);
      expect(page.sectionCounts.get("physics")).toBe(2);
    });

    it("leaves out excluded urls from both the hits and the counts", () => {
      const page = searchPhrasePage(corpus, docs, "热力学第二定律", 10, {
        exclude: new Set(["/a/0"]),
      });
      expect(page.hits.map((h) => h.url)).toEqual(["/a/1"]);
      expect(page.sectionCounts.get("physics")).toBe(1);
    });

    it("keeps facets stable and ranks exact matches before other sections' fallback matches", () => {
      const query = "热力学第二定律";
      const unfiltered = searchPhrasePage(exactAndPartial, exactAndPartialDocs, query, 10);
      expect(unfiltered.hits).toMatchObject([
        { url: "/a/0", exact: true },
        { url: "/a/1", exact: false, coverage: 1 },
      ]);
      expect([...unfiltered.sectionCounts]).toEqual([
        ["physics", 1],
        ["history", 1],
      ]);

      const filtered = searchPhrasePage(exactAndPartial, exactAndPartialDocs, query, 10, {
        section: "history",
      });
      expect(filtered.hits).toMatchObject([{ url: "/a/1", exact: false }]);
      expect(filtered.sectionCounts).toEqual(unfiltered.sectionCounts);
    });

    it("keeps fallback hits out of sections with an exact hit and keeps the overlay exact-first", () => {
      const query = "热力学第二定律";
      const singleSection = [docs[0]!, docs[1]!];
      const page = searchPhrasePage(exactAndPartial, singleSection, query, 10);
      expect(page.hits).toMatchObject([{ url: "/a/0", exact: true }]);
      expect([...page.sectionCounts]).toEqual([["physics", 1]]);
      expect(searchPhrases(exactAndPartial, exactAndPartialDocs, query, 10)).toMatchObject([
        { url: "/a/0", exact: true },
      ]);
    });

    it("falls back when the only exact match is excluded as a title result", () => {
      const page = searchPhrasePage(exactAndPartial, exactAndPartialDocs, "热力学第二定律", 10, {
        exclude: new Set(["/a/0"]),
      });
      expect(page.hits).toMatchObject([{ url: "/a/1", exact: false }]);
      expect([...page.sectionCounts]).toEqual([["history", 1]]);
    });
  });
});
