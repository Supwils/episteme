import type { CSSProperties } from "react";
import type { GraphNode, GraphEdge } from "../../data/types";
import { DOMAIN_COLORS } from "../../lib/constants";

type Domain = GraphNode["domain"];

export const PRODUCT_EASE = [0.22, 0.61, 0.36, 1] as const;

/** Names only; colours come from DOMAIN_COLORS, so the canvas and panels always match. */
export const DOMAIN_META: Record<Domain, { label: string }> = {
  physics: { label: "宇宙物理" },
  history: { label: "人类历史" },
  philosophy: { label: "哲学思想" },
  "life-science": { label: "生命科学" },
  economics: { label: "经济学" },
  psychology: { label: "心理学" },
  "computer-science": { label: "计算机科学" },
  "political-science": { label: "政治学" },
  cosmology: { label: "宇宙学" },
  mathematics: { label: "数学" },
  "earth-science": { label: "地球科学" },
  medicine: { label: "医学与公共卫生" },
  chemistry: { label: "化学" },
  sociology: { label: "社会学" },
  arts: { label: "艺术" },
  literature: { label: "文学与叙事" },
  religion: { label: "宗教学" },
  anthropology: { label: "人类学与考古" },
  education: { label: "教育学与学习科学" },
  engineering: { label: "工程与技术" },
  law: { label: "法学" },
  linguistics: { label: "语言学" },
};

/** Tinted chip in the subject's canvas colour. */
export function domainChipStyle(domain: Domain): CSSProperties {
  const color = DOMAIN_COLORS[domain];
  return {
    borderColor: `color-mix(in srgb, ${color} 45%, transparent)`,
    backgroundColor: `color-mix(in srgb, ${color} 14%, transparent)`,
  };
}

export function resolveNodeUrl(node: GraphNode): string | null {
  // Nodes that carry their own url (every engine-driven domain does) are
  // authoritative — the type→route switch below is only a legacy fallback and
  // assumes thinker=philosophy etc., which is wrong for the new domains.
  if (node.url) return node.url;
  switch (node.type) {
    case "thinker":
      return `/philosophy/thinkers/${node.slug}`;
    case "school":
      return `/philosophy/schools/${node.slug}`;
    case "concept":
      return `/philosophy/concepts/${node.slug}`;
    case "event":
      return "/human-history/timeline";
    case "figure":
      return "/human-history/figures";
    case "cosmos-tier":
      return `/universe-physics/universe/${node.slug}`;
    case "physics-tier":
      return `/universe-physics/physics/${node.slug}`;
    case "scientist":
      return `/life-science/scientists/${node.slug}`;
    case "economist":
      return `/economics/economists/${node.slug}`;
    case "theory":
      return `/economics/theories/${node.slug}`;
    case "theorist":
      return `/psychology/theorists/${node.slug}`;
    case "phenomenon":
      return `/psychology/phenomena/${node.slug}`;
    case "experiment":
      if (node.domain === "psychology") return `/psychology/experiments/${node.slug}`;
      return null;
    case "theorem":
      return `/mathematics/theorems/${node.slug}`;
    case "mathematician":
      return `/mathematics/mathematicians/${node.slug}`;
    case "cosmic":
      return `/cosmology/knowledge-base/${node.slug}`;
    case "question":
    case "species":
    case "extinction":
    case "ism":
    case "era":
    case "pioneer":
    case "algorithm":
    case "institution":
    case "process":
    case "disease":
    case "technology":
    case "substance":
    case "reaction":
      return null;
  }
}

export function groupByDomain(nodes: GraphNode[]): Map<Domain, GraphNode[]> {
  const groups = new Map<Domain, GraphNode[]>();
  for (const node of nodes) {
    const list = groups.get(node.domain) ?? [];
    list.push(node);
    groups.set(node.domain, list);
  }
  return groups;
}

export function buildEdgeMap(edges: GraphEdge[]): Map<string, GraphEdge> {
  const map = new Map<string, GraphEdge>();
  for (const edge of edges) {
    map.set(`${edge.source}->${edge.target}`, edge);
  }
  return map;
}
