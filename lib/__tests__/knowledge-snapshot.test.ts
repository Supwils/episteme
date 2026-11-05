import { describe, expect, it } from "vitest";
import { ALL_NODES, ALL_EDGES } from "@/subjects/knowledge-graph/data/graph-data";
import { COGNITIVE_NODES } from "../cognitive-nodes";
import { KNOWLEDGE_EDGES } from "../knowledge-edges";

describe("runtime graph snapshots", () => {
  it("preserves the complete graph in order, including optional node metadata", () => {
    expect(COGNITIVE_NODES).toEqual(ALL_NODES);
    expect(KNOWLEDGE_EDGES).toEqual(ALL_EDGES);
  });
});
