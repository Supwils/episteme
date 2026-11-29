import type { GraphEdge, GraphNode } from "@/lib/graph-engine";

export const GRAPH_WIRE_VERSION = 4;
export const GRAPH_DATA_URL = "/knowledge-graph/graph-data-v4";
export const GRAPH_DESCRIPTIONS_URL = "/knowledge-graph/graph-descriptions-v4";

const EDGE_TYPES: GraphEdge["type"][] = ["cross-reference", "temporal", "hierarchy", "domain-link"];

export type PackedGraphEdge = [source: number, target: number, type: number, label?: string];

type PackedGraphNode = Omit<GraphNode, "description" | "slug" | "prerequisiteIds"> & {
  /** Omitted when it matches the last component of the node ID. */
  slug?: string;
  /** Used in place of url when the last path segment is the slug. */
  urlPrefix?: string;
  prerequisiteIds?: (number | string)[];
};

export interface PackedGraphData {
  v: typeof GRAPH_WIRE_VERSION;
  revision: string;
  nodes: PackedGraphNode[];
  edges: PackedGraphEdge[];
  /** Layout of the full graph in node order: [x0, y0, x1, y1, …] × POSITION_SCALE. */
  p?: number[];
}

type Positions = Map<string, { x: number; y: number }>;

// One decimal of layout units (the full graph spans ~±550) — invisible on screen.
const POSITION_SCALE = 10;

export interface PackedGraphDescriptions {
  v: typeof GRAPH_WIRE_VERSION;
  revision: string;
  descriptions: string[];
}

function slugFromId(id: string): string {
  return id.slice(id.lastIndexOf(":") + 1);
}

function packNode(
  { description: _description, slug, url, prerequisiteIds, ...node }: GraphNode,
  nodeIndex: ReadonlyMap<string, number>
): PackedGraphNode {
  const urlPrefix = url?.endsWith(`/${slug}`) ? url.slice(0, url.length - slug.length) : undefined;
  return {
    ...node,
    ...(slug === slugFromId(node.id) ? {} : { slug }),
    ...(urlPrefix === undefined ? { url } : { urlPrefix }),
    prerequisiteIds: prerequisiteIds?.map((id) => nodeIndex.get(id) ?? id),
  };
}

function unpackNode(
  { slug: packedSlug, urlPrefix, url, prerequisiteIds, ...node }: PackedGraphNode,
  catalog: readonly PackedGraphNode[]
): GraphNode {
  const slug = packedSlug ?? slugFromId(node.id);
  const articleUrl = urlPrefix === undefined ? url : urlPrefix + slug;
  return {
    ...node,
    slug,
    url: articleUrl,
    prerequisiteIds: prerequisiteIds?.map((id) => (typeof id === "number" ? catalog[id]!.id : id)),
    description: "",
  };
}

export function packGraphTopology(
  nodes: readonly GraphNode[],
  edges: readonly GraphEdge[],
  positions?: Positions
) {
  const nodeIndex = new Map(nodes.map((node, index) => [node.id, index]));
  const p = positions
    ? nodes.flatMap((node) => {
        const at = positions.get(node.id) ?? { x: 0, y: 0 };
        return [Math.round(at.x * POSITION_SCALE), Math.round(at.y * POSITION_SCALE)];
      })
    : undefined;
  return {
    p,
    nodeIndex,
    edges: edges.map((edge) => {
      const packed: PackedGraphEdge = [
        nodeIndex.get(edge.source)!,
        nodeIndex.get(edge.target)!,
        EDGE_TYPES.indexOf(edge.type),
      ];
      if (edge.label !== undefined) packed.push(edge.label);
      return packed;
    }),
  };
}

export function packGraphData(
  nodes: readonly GraphNode[],
  edges: readonly GraphEdge[],
  revision: string,
  positions?: Positions
): PackedGraphData {
  const { nodeIndex, p, edges: packedEdges } = packGraphTopology(nodes, edges, positions);
  return {
    p,
    v: GRAPH_WIRE_VERSION,
    revision,
    nodes: nodes.map((node) => packNode(node, nodeIndex)),
    edges: packedEdges,
  };
}

export function unpackGraphData(packed: PackedGraphData): {
  revision: string;
  nodes: GraphNode[];
  edges: GraphEdge[];
  initialPositions?: Positions;
} {
  if (packed.v !== GRAPH_WIRE_VERSION || typeof packed.revision !== "string" || !packed.revision) {
    throw new Error("Unsupported graph payload");
  }
  const p = packed.p;
  const hasLayout =
    Array.isArray(p) && p.length === packed.nodes.length * 2 && p.every(Number.isFinite);
  return {
    revision: packed.revision,
    ...(hasLayout
      ? {
          initialPositions: new Map(
            packed.nodes.map((node, i) => [
              node.id,
              { x: p[2 * i]! / POSITION_SCALE, y: p[2 * i + 1]! / POSITION_SCALE },
            ])
          ),
        }
      : {}),
    nodes: packed.nodes.map((node) => unpackNode(node, packed.nodes)),
    edges: packed.edges.map(([source, target, type, label]) => ({
      source: packed.nodes[source]!.id,
      target: packed.nodes[target]!.id,
      type: EDGE_TYPES[type]!,
      ...(label === undefined ? {} : { label }),
    })),
  };
}

export function decodeGraphDescriptions(bytes: ArrayBuffer): PackedGraphDescriptions {
  return JSON.parse(new TextDecoder("utf-16le", { fatal: true }).decode(bytes));
}

export function isPackedGraphDescriptions(
  packed: PackedGraphDescriptions | null
): packed is PackedGraphDescriptions {
  return (
    packed?.v === GRAPH_WIRE_VERSION &&
    typeof packed.revision === "string" &&
    Boolean(packed.revision) &&
    Array.isArray(packed.descriptions) &&
    packed.descriptions.every((description) => typeof description === "string")
  );
}

export function readGraphDescriptions(
  nodes: readonly GraphNode[],
  revision: string,
  packed: PackedGraphDescriptions
): ReadonlyMap<string, string> | null {
  if (
    packed?.revision !== revision ||
    !isPackedGraphDescriptions(packed) ||
    packed.descriptions.length !== nodes.length
  ) {
    return null;
  }
  return new Map(nodes.map((node, index) => [node.id, packed.descriptions[index]!]));
}
