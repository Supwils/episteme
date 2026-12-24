import type { GraphNode, GraphEdge, GraphNodeType } from "../data/types";
import type { LayoutNode, LayoutEdge } from "@/lib/graph-engine";
import type { RenderNode, RenderEdge } from "@/lib/graph-engine";

// The six mineral pigments of lib/design/palette.ts, one per cluster; subjects
// inside a cluster differ only in lightness. Every tone reads on both canvases.
export const DOMAIN_COLORS: Record<string, string> = {
  // 石青
  physics: "#2c79a8",
  cosmology: "#3f64a0",
  "earth-science": "#4f97b8",
  chemistry: "#3a8f9c",
  // 石绿
  "life-science": "#3e8e63",
  medicine: "#2f7d6b",
  psychology: "#6f9a55",
  linguistics: "#5da37c",
  education: "#7f9440",
  // 赭石
  sociology: "#a86a3a",
  economics: "#b98a3c",
  "political-science": "#93573a",
  law: "#a37b56",
  // 胭脂
  history: "#bb5064",
  religion: "#9c4a6e",
  anthropology: "#c26a5c",
  // 青莲
  philosophy: "#8265af",
  arts: "#a06bb0",
  literature: "#6f6bb8",
  // 黛蓝
  mathematics: "#5f7192",
  "computer-science": "#6d86a6",
  engineering: "#7d8590",
};

/** Subjects grouped by cluster, so filters and legend show the colour families together. */
export const DOMAINS_BY_CLUSTER = Object.keys(DOMAIN_COLORS) as (typeof ALL_DOMAINS)[number][];

export const NODE_RADIUS: Record<string, number> = {
  "cosmos-tier": 28,
  "physics-tier": 22,
  event: 16,
  figure: 16,
  school: 20,
  thinker: 18,
  concept: 14,
  era: 20,
  species: 14,
  extinction: 18,
  scientist: 16,
  experiment: 14,
  ism: 16,
  question: 14,
  economist: 16,
  theory: 14,
  theorist: 16,
  phenomenon: 14,
  pioneer: 18,
  algorithm: 14,
  institution: 16,
  mathematician: 16,
  theorem: 14,
  process: 16,
  disease: 16,
  technology: 14,
  substance: 15,
  reaction: 14,
  cosmic: 16,
};

export const ALL_DOMAINS = [
  "physics",
  "history",
  "philosophy",
  "life-science",
  "economics",
  "psychology",
  "computer-science",
  "political-science",
  "cosmology",
  "mathematics",
  "earth-science",
  "medicine",
  "chemistry",
  "sociology",
  "linguistics",
  "law",
  "arts",
  "literature",
  "religion",
  "anthropology",
  "education",
  "engineering",
] as const;

// Wording for one node type across every domain that uses it (legend, type
// filter). Several types are shared: `event` covers history, life science,
// earth science, medicine, chemistry, economics and law, so the type-only
// label must not name a discipline.
export const NODE_TYPE_LABELS: Record<GraphNodeType, string> = {
  "cosmos-tier": "宇宙层级",
  "physics-tier": "物理层级",
  event: "事件",
  figure: "人物",
  school: "流派",
  thinker: "思想家",
  concept: "概念",
  experiment: "实验",
  question: "问题",
  ism: "主义",
  era: "时代",
  species: "物种",
  scientist: "科学家",
  extinction: "大灭绝",
  economist: "经济学家",
  theory: "理论",
  theorist: "心理学家",
  phenomenon: "心理现象",
  pioneer: "先驱",
  algorithm: "算法",
  institution: "制度",
  mathematician: "数学家",
  theorem: "数学定理",
  process: "地质过程",
  disease: "疾病",
  technology: "技术",
  substance: "物质与材料",
  reaction: "化学反应",
  cosmic: "宇宙学",
};

// The discipline-specific wording a shared type keeps inside its home domain.
const HOME_DOMAIN_TYPE_LABELS: Partial<
  Record<GraphNodeType, Partial<Record<GraphNode["domain"], string>>>
> = {
  event: { history: "历史事件" },
  figure: { history: "历史人物" },
  school: { philosophy: "哲学流派" },
  thinker: { philosophy: "哲学家" },
  question: { philosophy: "哲学问题" },
  theory: { economics: "经济理论" },
  pioneer: { "computer-science": "计算机先驱" },
  institution: { "political-science": "制度与政体" },
  technology: { medicine: "医学技术" },
};

/** Label for one node: its type worded for the domain the node belongs to. */
export function nodeTypeLabel(node: Pick<GraphNode, "type" | "domain">): string {
  return HOME_DOMAIN_TYPE_LABELS[node.type]?.[node.domain] ?? NODE_TYPE_LABELS[node.type];
}

// Viewport position of the pointer, written to the graph container on every
// mouse move. The hover tooltip reads it in CSS: as React state it re-rendered
// the whole graph page (filter bar, legend, detail panel) once per move.
export const POINTER_X_VAR = "--kg-pointer-x";
export const POINTER_Y_VAR = "--kg-pointer-y";

export const CLUSTER_RADIUS = 350;
export const CLUSTER_CENTERS: Record<string, { x: number; y: number }> = {};
ALL_DOMAINS.forEach((domain, i) => {
  const angle = (2 * Math.PI * i) / ALL_DOMAINS.length - Math.PI / 2;
  CLUSTER_CENTERS[domain] = {
    x: Math.cos(angle) * CLUSTER_RADIUS,
    y: Math.sin(angle) * CLUSTER_RADIUS,
  };
});

/** Deterministic per-id jitter (FNV-1a → two unit floats). The force layout
 *  itself is deterministic, so seeding the start positions from node ids
 *  makes the same node set land on the same picture every time — filters
 *  toggled back and forth no longer reshuffle the whole graph. */
function seededJitter(id: string): [number, number] {
  let hash = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) {
    hash ^= id.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  const a = (hash & 0xffff) / 0x10000;
  const b = (hash >>> 16) / 0x10000;
  return [a, b];
}

export function buildLayoutNodes(nodes: GraphNode[]): LayoutNode[] {
  return nodes.map((node) => {
    const domainIndex = ALL_DOMAINS.indexOf(node.domain as (typeof ALL_DOMAINS)[number]);
    const domainAngle = (2 * Math.PI * domainIndex) / ALL_DOMAINS.length;
    const [u, v] = seededJitter(node.id);
    const jitterR = 80 + u * 150;
    const jitterA = domainAngle + (v - 0.5) * 1.2;
    return {
      id: node.id,
      x: Math.cos(jitterA) * jitterR,
      y: Math.sin(jitterA) * jitterR,
      vx: 0,
      vy: 0,
      domain: node.domain,
    };
  });
}

export function buildLayoutEdges(edges: GraphEdge[]): LayoutEdge[] {
  return edges.map((e) => ({
    source: e.source,
    target: e.target,
    strength: e.type === "domain-link" ? 0.3 : 1,
  }));
}

/**
 * On the flat layouts size follows how many links a node has: the packed nodes
 * sit about 16 units apart, so a fixed size per type made them cover each other.
 */
function nodeRadius(node: GraphNode, spatial: boolean): number {
  if (spatial || node.degree === undefined) return NODE_RADIUS[node.type] ?? 16;
  return 1.2 + 1.25 * Math.sqrt(node.degree);
}

/** Counts each node's links once, when the graph data arrives. */
export function withDegrees(nodes: readonly GraphNode[], edges: readonly GraphEdge[]): GraphNode[] {
  const degree = new Map<string, number>();
  for (const { source, target } of edges) {
    degree.set(source, (degree.get(source) ?? 0) + 1);
    degree.set(target, (degree.get(target) ?? 0) + 1);
  }
  return nodes.map((node) => ({ ...node, degree: degree.get(node.id) ?? 0 }));
}

export function toRenderNodes(
  nodes: GraphNode[],
  positions: Map<string, { x: number; y: number }>,
  hoveredId: string | null,
  selectedId: string | null,
  activeDomains: Set<string>,
  spreadOffsets?: Map<string, { x: number; y: number }>,
  searchMatchedIds?: Set<string>,
  nodeDepth?: ReadonlyMap<string, number>,
  nodeImportance?: ReadonlyMap<string, number>
): RenderNode[] {
  const rendered = nodes
    .filter((n) => activeDomains.has(n.domain))
    .map((node) => {
      const pos = positions.get(node.id);
      const spread = spreadOffsets?.get(node.id);
      const depth = nodeDepth?.get(node.id);
      const depthScale = depth === undefined ? 1 : 0.7 + (depth + 1) * 0.18;
      const depthOpacity = depth === undefined ? 1 : 0.38 + (depth + 1) * 0.29;
      const prominent = node.id === hoveredId || node.id === selectedId;
      return {
        id: node.id,
        x: (pos?.x ?? 0) + (spread?.x ?? 0),
        y: (pos?.y ?? 0) + (spread?.y ?? 0),
        label: node.label,
        domain: node.domain,
        type: node.type,
        radius: nodeRadius(node, depth !== undefined) * depthScale,
        color: DOMAIN_COLORS[node.domain] ?? "#9ca3af",
        hovered: node.id === hoveredId,
        selected: node.id === selectedId,
        searchMatched: searchMatchedIds?.has(node.id) ?? false,
        alpha: prominent ? 1 : depthOpacity,
        importance: nodeImportance?.get(node.id),
      };
    });
  return nodeDepth
    ? rendered.sort((left, right) => (nodeDepth.get(left.id) ?? 0) - (nodeDepth.get(right.id) ?? 0))
    : rendered;
}

export function toRenderEdges(
  edges: GraphEdge[],
  positions: Map<string, { x: number; y: number }>,
  activeDomains: Set<string>,
  nodeDomainMap: Map<string, string>,
  nodeDepth?: ReadonlyMap<string, number>,
  nodeImportance?: ReadonlyMap<string, number>,
  spreadOffsets?: ReadonlyMap<string, { x: number; y: number }>
): RenderEdge[] {
  return edges
    .filter((e) => {
      const sd = nodeDomainMap.get(e.source);
      const td = nodeDomainMap.get(e.target);
      return sd !== undefined && td !== undefined && activeDomains.has(sd) && activeDomains.has(td);
    })
    .map((edge) => {
      const s = positions.get(edge.source);
      const t = positions.get(edge.target);
      const startOffset = spreadOffsets?.get(edge.source);
      const endOffset = spreadOffsets?.get(edge.target);
      const sd = nodeDomainMap.get(edge.source);
      const td = nodeDomainMap.get(edge.target);
      const crossDomain = sd !== undefined && td !== undefined && sd !== td;
      const averageDepth =
        nodeDepth && nodeDepth.has(edge.source) && nodeDepth.has(edge.target)
          ? ((nodeDepth.get(edge.source) ?? 0) + (nodeDepth.get(edge.target) ?? 0)) / 2
          : undefined;
      // Cross-domain edges are the interdisciplinary "bridges" that make this
      // graph more than a pile of silos — render them brighter so they pop.
      const color = crossDomain
        ? "@bridge"
        : edge.type === "cross-reference"
          ? "@reference"
          : edge.type === "domain-link"
            ? "@domain-link"
            : "@plain";
      return {
        x1: (s?.x ?? 0) + (startOffset?.x ?? 0),
        y1: (s?.y ?? 0) + (startOffset?.y ?? 0),
        x2: (t?.x ?? 0) + (endOffset?.x ?? 0),
        y2: (t?.y ?? 0) + (endOffset?.y ?? 0),
        color,
        width:
          crossDomain || edge.type === "cross-reference" || edge.type === "domain-link" ? 1.5 : 0.8,
        alpha: averageDepth === undefined ? 0.6 : 0.28 + (averageDepth + 1) * 0.22,
        sourceId: edge.source,
        targetId: edge.target,
        label: edge.label,
        crossDomain,
        importance: nodeImportance
          ? Math.max(
              nodeImportance.get(edge.source) ?? 0,
              nodeImportance.get(edge.target) ?? 0,
              crossDomain ? 0.94 : 0
            )
          : undefined,
      };
    });
}

export function computeNodeCounts(
  nodes: GraphNode[],
  activeDomains: Set<string>
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const node of nodes) {
    if (!activeDomains.has(node.domain)) continue;
    counts[node.domain] = (counts[node.domain] ?? 0) + 1;
    counts[node.type] = (counts[node.type] ?? 0) + 1;
  }
  return counts;
}

export function computeEdgeCounts(edges: GraphEdge[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const edge of edges) {
    counts[edge.type] = (counts[edge.type] ?? 0) + 1;
  }
  return counts;
}
