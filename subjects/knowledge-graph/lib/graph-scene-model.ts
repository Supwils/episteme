import type { GraphEdge, GraphNode } from "../data/types";
import type { SpatialGraphProjection } from "./spatial-layout";

function edgePairKey(edge: GraphEdge): string {
  return edge.source < edge.target
    ? `${edge.source}|${edge.target}`
    : `${edge.target}|${edge.source}`;
}

export function buildSceneEdges(
  edges: readonly GraphEdge[],
  visibleIds: ReadonlySet<string>,
  bridgeEdges: readonly GraphEdge[] = []
): GraphEdge[] {
  const visible = edges.filter(
    (edge) => visibleIds.has(edge.source) && visibleIds.has(edge.target)
  );
  const pairs = new Set(visible.map(edgePairKey));
  for (const edge of bridgeEdges) {
    const key = edgePairKey(edge);
    if (pairs.has(key)) continue;
    visible.push(edge);
    pairs.add(key);
  }
  return visible;
}

export function buildSpatialMinimap(
  filteredNodes: readonly GraphNode[],
  projection: SpatialGraphProjection | undefined
) {
  if (!projection) return null;
  const nodes = filteredNodes.flatMap((node) => {
    const position = projection.positions.get(node.id);
    return position ? [{ ...position, domain: node.domain }] : [];
  });
  if (nodes.length === 0) return null;
  const padding = 200;
  return {
    nodes,
    bounds: {
      minX: Math.min(...nodes.map((node) => node.x)) - padding,
      maxX: Math.max(...nodes.map((node) => node.x)) + padding,
      minY: Math.min(...nodes.map((node) => node.y)) - padding,
      maxY: Math.max(...nodes.map((node) => node.y)) + padding,
    },
  };
}
