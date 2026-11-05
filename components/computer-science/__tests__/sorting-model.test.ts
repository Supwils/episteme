import { describe, expect, it } from "vitest";
import { ALGOS } from "../sorting-model";

describe("sorting model contracts", () => {
  it.each(ALGOS)("$label preserves every value and produces a sorted result", (algorithm) => {
    const input = [5, 1, 5, 0, -2, 7];
    const result = algorithm.run(input).at(-1)!;
    expect(result.arr).toEqual([-2, 0, 1, 5, 5, 7]);
    expect(input).toEqual([5, 1, 5, 0, -2, 7]);
    expect(result.sorted.every(Boolean)).toBe(true);
  });

  it("stops bubble sort after the first unchanged pass, matching its linear best case", () => {
    const bubble = ALGOS.find((algorithm) => algorithm.key === "bubble")!;
    const result = bubble.run(Array.from({ length: 22 }, (_, index) => index)).at(-1)!;
    expect(result.comps).toBe(21);
    expect(result.swaps).toBe(0);
    expect(result.sorted.every(Boolean)).toBe(true);
  });
});
