import type { HistoryGraphEdge, HistoryNodeType } from "../../lib/graph-data";

export const NODE_COLORS: Record<HistoryNodeType, string> = {
  event: "#bb5064",
  figure: "#b98a3c",
  era: "#5f7192",
};

export const NODE_RADIUS: Record<HistoryNodeType, number> = {
  era: 20,
  figure: 9,
  event: 9,
};

export const NODE_TYPE_LABELS: Record<HistoryNodeType, string> = {
  era: "时代",
  event: "事件",
  figure: "人物",
};

/** Named colours from lib/design/graph-palette.ts, so edges follow the theme. */
export const EDGE_COLORS: Record<HistoryGraphEdge["type"], string> = {
  "era-event": "@guide",
  "era-figure": "@domain-link",
  "figure-event": "@guide",
  temporal: "@domain-link",
  "era-seq": "@guide",
};

export const EDGE_WIDTHS: Record<HistoryGraphEdge["type"], number> = {
  "era-event": 1.2,
  "era-figure": 0.8,
  "figure-event": 1.5,
  temporal: 0.5,
  "era-seq": 1.8,
};

/** Shared by the worker and the main-thread fallback. Wide enough that the fitted
 *  view stays below the zoom at which the renderer stops thinning labels. */
export const HISTORY_LAYOUT = {
  repulsionStrength: 5000,
  attractionStrength: 0.008,
  centerGravity: 0.04,
  domainClusterStrength: 0.05,
  damping: 0.88,
  minDistance: 60,
  maxIterations: 300,
};
