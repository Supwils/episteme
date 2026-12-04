import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { collectArticles } from "../articles";
import {
  buildArticleCorpus,
  PASSAGE_SEPARATOR,
  PHRASE_CORPUS_VERSION,
  type FormulaSpan,
  type ImageSpan,
} from "../corpus";
import { extractArticleSearchBody } from "../extract";
import { isEmptyPhraseCorpus, parsePhraseCorpusArtifact } from "../corpus-store";
import type { SearchDoc } from "../types";

/**
 * Production reads the generated corpus; `pnpm dev` can rebuild it from
 * articles and the image manifest. If those two paths ever diverge, a phrase would
 * be findable locally and missing in production — the worst kind of bug to
 * notice. This pins them together.
 *
 * `generated/` is gitignored, so a clone that has not run `pnpm gen-all` yet has
 * nothing to compare against. CI regenerates before running tests, so the skip
 * never applies there.
 */
describe.skipIf(!existsSync("generated/corpus.txt"))("phrase corpus", () => {
  const generated = readFileSync("generated/corpus.txt", "utf-8");
  const meta = JSON.parse(readFileSync("generated/corpus-meta.json", "utf-8")) as {
    offsets: number[];
    docs: SearchDoc[];
    formulas: FormulaSpan[];
    images: ImageSpan[];
  };

  const rebuilt = buildArticleCorpus(collectArticles().map(extractArticleSearchBody));

  it("rebuilds byte-identically from the article sources and image manifest", () => {
    expect(rebuilt.text).toBe(generated);
  });

  it("keeps the same article boundaries", () => {
    expect(rebuilt.offsets).toEqual(meta.offsets);
  });

  it("keeps the same formula spans and section IDs", () => {
    expect(rebuilt.formulas).toEqual(meta.formulas);
  });

  it("keeps the same image spans, captions and section IDs", () => {
    expect(rebuilt.images).toEqual(meta.images);
  });

  it("has one metadata entry per article body", () => {
    expect(meta.docs.length).toBe(meta.offsets.length);
    expect(meta.docs.every((d) => d.u.startsWith("/"))).toBe(true);
  });
});

describe("parsePhraseCorpusArtifact", () => {
  const article: SearchDoc = {
    t: "熵",
    s: "",
    u: "/universe-physics/physics/thermodynamics",
    c: "physics",
    k: "article",
  };
  const metadata = (overrides: Record<string, unknown> = {}) =>
    JSON.stringify({
      v: PHRASE_CORPUS_VERSION,
      offsets: [0],
      docs: [article],
      formulas: [],
      images: [],
      ...overrides,
    });

  it("rejects metadata whose offsets and docs do not line up", () => {
    expect(() => parsePhraseCorpusArtifact("abc", metadata({ docs: [] }))).toThrow(/mismatch/);
    expect(() => parsePhraseCorpusArtifact("abc", metadata({ offsets: "nope", docs: [] }))).toThrow(
      /invalid corpus meta/
    );
  });

  it.each([undefined, 1, 2, 3, PHRASE_CORPUS_VERSION + 1])(
    "rejects corpus meta version %s",
    (v) => {
      expect(() => parsePhraseCorpusArtifact("abc", metadata({ v }))).toThrow(
        /invalid corpus meta version/
      );
    }
  );

  it("rejects a non-string URL with matching offsets and version", () => {
    expect(() =>
      parsePhraseCorpusArtifact("abc", metadata({ docs: [{ ...article, u: 42 }] }))
    ).toThrow(/invalid corpus document fields/);
  });

  it("accepts a matching artifact", () => {
    const parsed = parsePhraseCorpusArtifact("abc", metadata());
    expect(parsed.docs).toHaveLength(1);
    expect(isEmptyPhraseCorpus(parsed)).toBe(false);
  });

  it.each([
    { reason: "nonzero start", text: "abc", offsets: [1] },
    { reason: "truncated corpus", text: "abc", offsets: [0, 4] },
    { reason: "non-separator boundary", text: "ab\nc", offsets: [0, 2] },
    { reason: "unlisted block", text: "a\nb", offsets: [0] },
    { reason: "text without documents", text: "abc", offsets: [] },
    { reason: "code-point boundary", text: "𠀀\nc", offsets: [0, 2] },
  ])("rejects invalid offsets ($reason)", ({ text, offsets }) => {
    expect(() =>
      parsePhraseCorpusArtifact(text, metadata({ offsets, docs: offsets.map(() => article) }))
    ).toThrow(/invalid corpus offsets/);
  });

  it("keeps passage boundaries distinct from article offsets, including UTF-16 and empty bodies", () => {
    const text = `𠀀${PASSAGE_SEPARATOR}乙\n`;
    const parsed = parsePhraseCorpusArtifact(
      text,
      metadata({
        offsets: [0, 5],
        docs: [article, article],
        formulas: [[0, 2, "公式"]],
        images: [[3, 4, "图注"]],
      })
    );
    expect(parsed.corpus).toEqual({
      text,
      offsets: [0, 5],
      formulas: [[0, 2, "公式"]],
      images: [[3, 4, "图注"]],
    });
  });

  it.each([
    { reason: "missing", formulas: undefined },
    {
      reason: "overlapping",
      formulas: [
        [0, 2],
        [1, 2],
      ],
    },
    { reason: "split code point", formulas: [[0, 1]] },
    { reason: "spans paragraphs", formulas: [[0, 4]] },
    { reason: "spans articles", formulas: [[3, 6]] },
    { reason: "malformed ID", formulas: [[0, 2, "#not-an-id"]] },
  ])("rejects invalid formula locations ($reason)", ({ formulas }) => {
    expect(() =>
      parsePhraseCorpusArtifact(
        `𠀀${PASSAGE_SEPARATOR}乙\n丙`,
        metadata({ offsets: [0, 5], docs: [article, article], formulas })
      )
    ).toThrow(/invalid corpus formula span/);
  });

  it.each([
    { reason: "missing", images: undefined },
    { reason: "absent caption field", images: [[0, 2]] },
    { reason: "split code point", images: [[0, 1, "图注"]] },
    { reason: "crosses blocks", images: [[0, 4, "图注"]] },
    { reason: "broken caption", images: [[0, 2, "图\ud800注"]] },
    { reason: "invalid anchor", images: [[0, 2, null, "#section"]] },
  ])("rejects invalid image locations ($reason)", ({ images }) => {
    expect(() =>
      parsePhraseCorpusArtifact(`𠀀${PASSAGE_SEPARATOR}乙`, metadata({ images }))
    ).toThrow(/invalid corpus image span/);
  });

  it("treats a zero-length fallback as empty so it is not process-cached", () => {
    expect(isEmptyPhraseCorpus({ corpus: { text: "", offsets: [] }, docs: [] })).toBe(true);
  });
});
