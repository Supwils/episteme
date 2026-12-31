import MiniSearch from "minisearch";
import { describe, expect, it } from "vitest";
import { packIndex, unpackIndex } from "../packed-index";
import { SEARCH_INDEX_OPTIONS } from "../types";

function buildIndex() {
  const index = new MiniSearch({ ...SEARCH_INDEX_OPTIONS, idField: "id" });
  index.addAll([
    { id: 0, title: "热力学 热力学 热力学", text: "熵 自由能" },
    { id: 1, title: "Quantum entanglement", text: "" },
    ...Array.from({ length: 60 }, (_, i) => ({
      id: i + 2,
      title: `第${i}篇 热力学`,
      text: i % 7 === 0 ? "熵 熵增" : "黑洞",
    })),
  ]);
  return index;
}

describe("packed search index", () => {
  it("round-trips every posting, length and term in order", () => {
    const snapshot = JSON.parse(JSON.stringify(buildIndex().toJSON()));
    const restored = unpackIndex(JSON.parse(JSON.stringify(packIndex(snapshot))));
    expect(restored).toEqual(snapshot);
    expect(restored.index.map(([term]) => term)).toEqual(
      snapshot.index.map(([term]: [string]) => term)
    );
  });

  it("refuses an index whose ids or terms the format cannot carry", () => {
    const snapshot = JSON.parse(JSON.stringify(buildIndex().toJSON()));
    expect(() => packIndex({ ...snapshot, documentIds: { 0: 5 } })).toThrow(/document ids/);
    expect(() => packIndex({ ...snapshot, storedFields: { 0: { t: "x" } } })).toThrow(/stored/);
    expect(() => packIndex({ ...snapshot, index: [["a b", {}]] })).toThrow(/whitespace/);
  });
});
