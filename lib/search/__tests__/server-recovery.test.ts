import MiniSearch from "minisearch";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildCorpus } from "../corpus";
import { packIndex } from "../packed-index";
import { SEARCH_INDEX_OPTIONS, SEARCH_INDEX_VERSION, type SearchIndexArtifact } from "../types";

const { readIndex, loadCorpus } = vi.hoisted(() => ({ readIndex: vi.fn(), loadCorpus: vi.fn() }));

vi.mock("node:fs", () => ({ readFileSync: readIndex }));
vi.mock("../corpus-store", async (original) => ({
  ...(await original<typeof import("../corpus-store")>()),
  getPhraseCorpus: loadCorpus,
}));

const index = new MiniSearch({ ...SEARCH_INDEX_OPTIONS, idField: "id" });
index.add({ id: 0, title: "热力学", text: "" });
const artifact: SearchIndexArtifact = {
  v: SEARCH_INDEX_VERSION,
  docs: [
    {
      t: "热力学",
      s: "",
      u: "/universe-physics/physics/thermodynamics",
      c: "universe-physics",
      k: "article",
    },
  ],
  index: packIndex(index.toJSON()),
};
const artifactJson = JSON.stringify(artifact);

beforeEach(() => {
  vi.resetModules();
  readIndex.mockReset();
  loadCorpus.mockReset().mockResolvedValue({ corpus: { text: "", offsets: [] }, docs: [] });
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => vi.restoreAllMocks());

describe("server title search recovery", () => {
  it("retries after a temporary file read failure and caches the recovered engine", async () => {
    readIndex
      .mockImplementationOnce(() => {
        throw new Error("EMFILE: too many open files");
      })
      .mockReturnValue(artifactJson);
    const { searchEverything } = await import("../server");

    expect(await searchEverything("热力学")).toMatchObject({
      titleAvailable: false,
      bodyAvailable: false,
      titleResults: [],
      bodyResults: [],
    });
    expect(await searchEverything("热力学")).toMatchObject({
      titleAvailable: true,
      bodyAvailable: false,
      titleResults: [{ title: "热力学" }],
    });
    expect((await searchEverything("热力学")).titleResults[0]?.title).toBe("热力学");
    expect(readIndex).toHaveBeenCalledTimes(2);
    expect(console.error).toHaveBeenCalledTimes(1);
  });

  it("reports a missing title index without discarding matches from a healthy corpus", async () => {
    readIndex.mockReturnValue("{");
    loadCorpus.mockResolvedValue({
      corpus: buildCorpus(["一段解释流动性黑洞的原文。"]),
      docs: [
        {
          t: "日元套利交易",
          s: "",
          u: "/economics/case-studies/yen-carry-trade",
          c: "economics",
          k: "article",
        },
      ],
    });
    const { searchEverything } = await import("../server");
    expect(await searchEverything("流动性黑洞", "economics")).toMatchObject({
      titleAvailable: false,
      bodyAvailable: true,
      titleResults: [],
      bodyResults: [{ title: "日元套利交易" }],
      total: 1,
    });
  });

  it("recovers when an initially unreadable artifact is replaced with valid JSON", async () => {
    readIndex.mockReturnValueOnce("{").mockReturnValue(artifactJson);
    const { searchEverything } = await import("../server");

    expect((await searchEverything("热力学")).titleResults).toEqual([]);
    expect((await searchEverything("热力学")).titleResults[0]?.title).toBe("热力学");
    expect(readIndex).toHaveBeenCalledTimes(2);
  });

  it.each([
    { reason: "missing documents", value: { ...artifact, docs: undefined } },
    { reason: "mismatched document count", value: { ...artifact, docs: [] } },
    { reason: "missing title", value: { ...artifact, docs: [{ ...artifact.docs[0], t: null }] } },
    { reason: "wrong version", value: { ...artifact, v: SEARCH_INDEX_VERSION + 1 } },
  ])("does not cache an artifact with $reason", async ({ value }) => {
    readIndex.mockReturnValueOnce(JSON.stringify(value)).mockReturnValue(artifactJson);
    const { searchEverything } = await import("../server");

    expect((await searchEverything("热力学")).titleResults).toEqual([]);
    expect((await searchEverything("热力学")).titleResults[0]?.title).toBe("热力学");
    expect(readIndex).toHaveBeenCalledTimes(2);
  });

  it("loads a healthy artifact once across concurrent searches", async () => {
    readIndex.mockReturnValue(artifactJson);
    const { searchEverything } = await import("../server");

    const results = await Promise.all(Array.from({ length: 3 }, () => searchEverything("热力学")));
    expect(results.every((result) => result.titleResults[0]?.title === "热力学")).toBe(true);
    expect(readIndex).toHaveBeenCalledTimes(1);
  });
});
