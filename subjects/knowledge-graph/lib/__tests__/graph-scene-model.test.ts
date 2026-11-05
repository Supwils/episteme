import { describe, expect, it } from "vitest";
import type { GraphEdge } from "../../data/types";
import { buildSceneEdges } from "../graph-scene-model";

describe("graph scene edges", () => {
  it("filters hidden endpoints and includes each confluence bridge pair once", () => {
    const edges = [
      { source: "a", target: "b" },
      { source: "a", target: "hidden" },
    ] as GraphEdge[];
    const bridges = [
      { source: "b", target: "a" },
      { source: "b", target: "c" },
    ] as GraphEdge[];
    expect(buildSceneEdges(edges, new Set(["a", "b", "c"]), bridges)).toEqual([
      { source: "a", target: "b" },
      { source: "b", target: "c" },
    ]);
    expect(edges).toHaveLength(2);
  });
});
