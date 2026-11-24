import { createHash } from "node:crypto";
import { ForceLayout, type GraphEdge, type GraphNode } from "@/lib/graph-engine";
import { buildLayoutEdges, buildLayoutNodes } from "./constants";
import { GRAPH_WIRE_VERSION, packGraphTopology, type PackedGraphDescriptions } from "./graph-wire";

export function graphLayoutPositions(nodes: GraphNode[], edges: GraphEdge[]) {
  const layout = new ForceLayout(buildLayoutNodes(nodes), buildLayoutEdges(edges));
  layout.runToStability();
  return layout.getPositions();
}

export function packLegacyGraphData(
  nodes: GraphNode[],
  edges: GraphEdge[],
  positions: ReturnType<typeof graphLayoutPositions>
) {
  const { p, edges: packedEdges } = packGraphTopology(nodes, edges, positions);
  return {
    p,
    v: 3,
    nodes: nodes.map(({ description: _description, ...node }) => node),
    edges: packedEdges,
  };
}

export function graphDescriptionRevision(nodes: readonly GraphNode[]): string {
  // The deferred payload is positional. An insertion, reorder or edit anywhere
  // in the catalog must invalidate it, even when the first and last IDs match.
  return createHash("sha256")
    .update(JSON.stringify(nodes.map(({ id, description }) => [id, description])))
    .digest("base64url");
}

export function encodeGraphDescriptions(nodes: readonly GraphNode[], revision: string) {
  const payload: PackedGraphDescriptions = {
    v: GRAPH_WIRE_VERSION,
    revision,
    descriptions: nodes.map((node) => node.description),
  };
  // This Chinese-heavy payload is smaller with CDN-quality Brotli over UTF-16LE.
  return Buffer.from(JSON.stringify(payload), "utf16le");
}
