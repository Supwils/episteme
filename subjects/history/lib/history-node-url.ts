import type { HistoryGraphNode } from "./graph-data";

export function resolveNodeUrl(node: HistoryGraphNode): string {
  switch (node.type) {
    case "figure":
      return `/human-history/figures/${encodeURIComponent(node.label)}`;
    case "event":
      return `/human-history/events/${encodeURIComponent(node.label)}`;
    case "era":
      return `/human-history/eras/${node.slug === "early-modern" ? "earlyModern" : node.slug}`;
  }
}
