import { describe, expect, it } from "vitest";
import {
  decodeGraphDescriptions,
  packGraphData,
  readGraphDescriptions,
  unpackGraphData,
  GRAPH_WIRE_VERSION,
} from "../graph-wire";
import { encodeGraphDescriptions, graphDescriptionRevision } from "../graph-wire-server";
import { ALL_NODES, ALL_EDGES } from "../../data/graph-data";
import type { GraphEdge, GraphNode } from "@/lib/graph-engine";

const NODES: GraphNode[] = [
  {
    id: "physics:kb:a",
    label: "甲",
    domain: "physics",
    type: "concept",
    slug: "a",
    url: "/universe-physics/knowledge-base/a",
    tags: [],
    description: "",
  },
  {
    id: "physics:b",
    label: "乙",
    domain: "physics",
    type: "concept",
    slug: "别名",
    url: "/universe-physics/knowledge-base/%E5%88%AB%E5%90%8D",
    prerequisiteIds: ["physics:kb:a", "external:context"],
    tags: [],
    description: "",
  },
  {
    id: "c",
    label: "丙",
    domain: "mathematics",
    type: "concept",
    slug: "c",
    tags: [],
    description: "",
  },
];
const EDGES: GraphEdge[] = [
  { source: "physics:kb:a", target: "physics:b", type: "hierarchy", label: "下钻" },
  { source: "physics:b", target: "c", type: "cross-reference" },
];

const REVISION = graphDescriptionRevision(NODES);

describe("graph wire v4", () => {
  it("round-trips edges with and without labels", () => {
    const packed = packGraphData(NODES, EDGES, REVISION);
    expect(packed.v).toBe(GRAPH_WIRE_VERSION);
    expect(packed.edges[0]).toEqual([0, 1, 2, "下钻"]);
    expect(packed.edges[1]).toEqual([1, 2, 0]);
    const restored = unpackGraphData(JSON.parse(JSON.stringify(packed)));
    expect(restored).toEqual({ revision: REVISION, nodes: NODES, edges: EDGES });
    expect(packed.nodes[0]?.slug).toBeUndefined();
    expect(packed.nodes[0]?.urlPrefix).toBe("/universe-physics/knowledge-base/");
    expect(packed.nodes[1]?.slug).toBe("别名");
    expect(packed.nodes[1]?.url).toBe(NODES[1]?.url);
    expect(packed.nodes[1]?.prerequisiteIds).toEqual([0, "external:context"]);
  });

  it("round-trips the full catalog without loss", () => {
    const revision = graphDescriptionRevision(ALL_NODES);
    const packed = packGraphData(ALL_NODES, ALL_EDGES, revision);
    const restored = unpackGraphData(JSON.parse(JSON.stringify(packed)));
    const bytes = Uint8Array.from(encodeGraphDescriptions(ALL_NODES, revision)).buffer;
    const descriptions = readGraphDescriptions(
      restored.nodes,
      restored.revision,
      decodeGraphDescriptions(bytes)
    );
    expect(descriptions?.size).toBe(ALL_NODES.length);
    expect(
      restored.nodes.map((node) => ({ ...node, description: descriptions?.get(node.id) }))
    ).toEqual(ALL_NODES);
    expect(restored.edges).toEqual(ALL_EDGES);
    // Guard the size win: packed JSON must stay meaningfully smaller.
    const v1Bytes = JSON.stringify({ nodes: ALL_NODES, edges: ALL_EDGES }).length;
    const packedBytes = JSON.stringify(packed).length;
    expect(packedBytes).toBeLessThan(v1Bytes * 0.75);
  });

  it("keeps descriptions out of the first payload and refuses a mismatched file", () => {
    const withText = NODES.map((node) => ({ ...node, description: `关于${node.label}\n🌌` }));
    const revision = graphDescriptionRevision(withText);
    const packed = packGraphData(withText, EDGES, revision);
    expect(JSON.stringify(packed)).not.toContain("关于");
    const nodes = unpackGraphData(packed).nodes;
    expect(nodes.every((node) => node.description === "")).toBe(true);

    const bytes = Uint8Array.from(encodeGraphDescriptions(withText, revision)).buffer;
    const decoded = decodeGraphDescriptions(bytes);
    const stale = withText.map((node, i) => (i === 1 ? { ...node, description: "" } : node));
    expect(readGraphDescriptions(nodes, graphDescriptionRevision(stale), decoded)).toBeNull();
    expect(readGraphDescriptions(nodes, revision, { ...decoded, descriptions: [] })).toBeNull();
    expect([...readGraphDescriptions(nodes, revision, decoded)!.values()]).toEqual(
      withText.map((node) => node.description)
    );
    expect(nodes.every((node) => node.description === "")).toBe(true);
    expect(() => unpackGraphData({ ...packed, v: 3 } as unknown as typeof packed)).toThrow(
      "Unsupported graph payload"
    );
  });

  it("carries a precomputed layout to one decimal in node order", () => {
    const positions = new Map([
      ["physics:kb:a", { x: 12.34, y: -5.06 }],
      ["physics:b", { x: 0, y: 0 }],
      ["c", { x: -300.96, y: 440.01 }],
    ]);
    const packed = packGraphData(NODES, EDGES, REVISION, positions);
    expect(packed.p).toEqual([123, -51, 0, 0, -3010, 4400]);
    const restored = unpackGraphData(packed).initialPositions!;
    expect(restored.get("physics:kb:a")).toEqual({ x: 12.3, y: -5.1 });
    expect(restored.get("c")).toEqual({ x: -301, y: 440 });
    expect(unpackGraphData(packGraphData(NODES, EDGES, REVISION)).initialPositions).toBeUndefined();
  });

  it("falls back to a computed layout when the coordinates do not fit the topology", () => {
    const packed = packGraphData(ALL_NODES, ALL_EDGES, REVISION);
    for (const p of [[], [1, 2], Array(ALL_NODES.length * 2).fill(null)]) {
      const restored = unpackGraphData(JSON.parse(JSON.stringify({ ...packed, p })));
      expect(restored.initialPositions === undefined).toBe(true);
      expect(restored.nodes.map((node) => node.id)).toEqual(ALL_NODES.map((node) => node.id));
      expect(restored.edges).toEqual(ALL_EDGES);
    }
  });
});
