import { describe, expect, it } from "vitest";
import { computerScienceLabInvite } from "../article-lab-invites";
import { lineOf, simulateCacheStride, simulateCacheTrace } from "../cache-locality";

describe("direct-mapped cache stride", () => {
  it("cold-misses once per line when the stride is 1", () => {
    const result = simulateCacheStride(1);

    expect(result.stride).toBe(1);
    expect(result.accesses).toBe(16);
    expect(result.misses).toBe(4);
    expect(result.hits).toBe(12);
    expect(result.steps.map((step) => step.address)).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
    ]);
    expect(result.steps.filter((step) => !step.hit).map((step) => step.address)).toEqual([
      0, 4, 8, 12,
    ]);
    expect(result.steps.every((step) => step.line === lineOf(step.address))).toBe(true);
    expect(result.hits + result.misses).toBe(result.accesses);
  });

  it("misses on every visit when the stride is 4", () => {
    const result = simulateCacheStride(4);

    expect(result.accesses).toBe(4);
    expect(result.misses).toBe(4);
    expect(result.hits).toBe(0);
    expect(result.steps.map((step) => step.address)).toEqual([0, 4, 8, 12]);
    expect(result.steps.every((step) => !step.hit)).toBe(true);
  });

  it("misses on both visits when the stride is 8", () => {
    const result = simulateCacheStride(8);

    expect(result.accesses).toBe(2);
    expect(result.misses).toBe(2);
    expect(result.hits).toBe(0);
    expect(result.steps.map((step) => [step.address, step.line, step.hit])).toEqual([
      [0, 0, false],
      [8, 2, false],
    ]);
  });

  it("clamps an illegal stride to 1", () => {
    const legal = simulateCacheStride(1);

    for (const stride of [0, 3, 5, 16, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(simulateCacheStride(stride)).toEqual(legal);
    }
  });
});

describe("computer science lab invite", () => {
  it("offers the stride lab only for the cache article", () => {
    expect(computerScienceLabInvite("concepts", "memory-hierarchy-caching")).toEqual({
      href: "/computer-science/cache-locality-lab",
      label: "缓存命中与替换",
      tease: "逐次检查访问记录，比较步长、组相联方式与缓存容量如何影响命中。",
    });
    expect(computerScienceLabInvite("concepts", "data-structures")).toBeNull();
    expect(computerScienceLabInvite("systems", "redis-single-threaded")).toBeNull();
  });
});

describe("set-associative cache traces", () => {
  it("recognizes conflicts when two blocks map to the same direct slot", () => {
    const trace = Array.from({ length: 8 }, (_, i) => (i % 2 ? 16 : 0));
    const direct = simulateCacheTrace(trace, 1);
    expect(direct.totals).toEqual({ hit: 0, compulsory: 2, conflict: 6, capacity: 0 });
    expect(direct.steps[2]).toMatchObject({ line: 0, outcome: "conflict", set: 0, evicted: 4 });
    const paired = simulateCacheTrace(trace, 2);
    expect(paired.totals).toEqual({ hit: 6, compulsory: 2, conflict: 0, capacity: 0 });
    expect(paired.steps[2]).toMatchObject({ line: 0, outcome: "hit", evicted: null });
    expect(paired.steps[1]?.sets).toEqual([[0, 4], []]);
    expect(paired.steps[2]?.sets).toEqual([[4, 0], []]);
  });

  it("distinguishes full-capacity misses from cold misses", () => {
    const addresses = Array.from({ length: 15 }, (_, i) => (i % 5) * 4);
    const trace = simulateCacheTrace(addresses, 4);
    expect(trace.totals).toEqual({ hit: 0, compulsory: 5, conflict: 0, capacity: 10 });
    expect(trace.steps[5]).toMatchObject({
      line: 0,
      outcome: "capacity",
      evicted: 1,
      sets: [[2, 3, 4, 0]],
    });
  });

  it("updates LRU order on hits before choosing the block to evict", () => {
    const trace = simulateCacheTrace([0, 8, 1, 16], 2);
    expect(trace.steps[2]).toMatchObject({ outcome: "hit", sets: [[2, 0], []] });
    expect(trace.steps[3]).toMatchObject({ outcome: "compulsory", evicted: 2, sets: [[0, 4], []] });
  });
});
