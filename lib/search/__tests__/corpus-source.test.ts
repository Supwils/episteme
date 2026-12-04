import { beforeEach, describe, expect, it, vi } from "vitest";
import { SEARCH_INDEX_VERSION } from "../types";

const { readTitleIndex } = vi.hoisted(() => ({ readTitleIndex: vi.fn() }));

vi.mock("node:fs", async (original) => ({
  ...(await original<typeof import("node:fs")>()),
  readFileSync: (path: string) => {
    if (path.endsWith("/public/search-index.json")) return readTitleIndex();
    throw new Error("No generated phrase corpus");
  },
}));

vi.mock("../articles", () => ({
  collectArticles: () => [
    {
      title: "更新的标题",
      url: "/universe-physics/physics/example",
      domain: "universe-physics",
      body: "这里有独立正文。",
    },
    {
      title: "新稿",
      url: "/universe-physics/physics/new",
      domain: "universe-physics",
      body: "新稿的正文。",
    },
  ],
}));

beforeEach(() => {
  vi.resetModules();
  readTitleIndex.mockReset();
});

describe("search corpus source fallback", () => {
  it("keeps generated type and graph metadata without hiding local edits or new articles", async () => {
    const indexed = {
      t: "旧标题",
      s: "旧副题",
      u: "/universe-physics/physics/example",
      c: "physics",
      k: "concept",
      g: 1,
    };
    const trivia = { ...indexed, t: "奇趣卡", k: "curiosity" };
    readTitleIndex.mockReturnValue(
      JSON.stringify({
        v: SEARCH_INDEX_VERSION,
        docs: [indexed, trivia, { ...trivia, u: "/universe-physics/physics/new" }],
        index: { documentCount: 3 },
      })
    );
    const { getPhraseCorpus } = await import("../corpus-store");
    const { corpus, docs } = await getPhraseCorpus();
    expect(corpus.text).toContain("新稿的正文。");
    expect(docs).toEqual([
      { ...indexed, t: "更新的标题" },
      { t: "新稿", s: "", u: "/universe-physics/physics/new", c: "physics", k: "article" },
    ]);
  });

  it("keeps searchable source prose when the title index is unreadable", async () => {
    readTitleIndex.mockReturnValue("{");
    const { getPhraseCorpus } = await import("../corpus-store");
    const { corpus, docs } = await getPhraseCorpus();
    expect(corpus.text).toContain("这里有独立正文。");
    expect(docs[0]).toEqual({
      t: "更新的标题",
      s: "",
      u: "/universe-physics/physics/example",
      c: "physics",
      k: "article",
    });
  });
});
