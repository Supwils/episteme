import type { CladeId, PhylogenyNode } from "./phylogeny";

export const CLADE_WIDTH = 142;
export const CLADE_HEIGHT = 54;
const HORIZONTAL_GAP = 18;
const VERTICAL_GAP = 35;
const PADDING = 20;

export type CladePosition = { node: PhylogenyNode; x: number; y: number };

export function layoutPhylogeny(
  nodes: ReadonlyMap<CladeId, PhylogenyNode>,
  expanded: ReadonlySet<CladeId>
) {
  const positions = new Map<CladeId, CladePosition>();
  const widths = new Map<CladeId, number>();
  const root = nodes.get("luca")!;
  let depth = 0;

  function measure(node: PhylogenyNode): number {
    if (!node.children.length || !expanded.has(node.id)) {
      widths.set(node.id, CLADE_WIDTH);
      return CLADE_WIDTH;
    }

    const width =
      node.children.reduce((sum, id) => sum + measure(nodes.get(id)!), 0) +
      (node.children.length - 1) * HORIZONTAL_GAP;
    widths.set(node.id, width);
    return width;
  }

  function place(node: PhylogenyNode, left: number, level: number) {
    depth = Math.max(depth, level);
    const width = widths.get(node.id)!;
    positions.set(node.id, {
      node,
      x: left + (width - CLADE_WIDTH) / 2,
      y: PADDING + level * (CLADE_HEIGHT + VERTICAL_GAP),
    });

    if (expanded.has(node.id)) {
      let childLeft = left;
      for (const child of node.children) {
        place(nodes.get(child)!, childLeft, level + 1);
        childLeft += widths.get(child)! + HORIZONTAL_GAP;
      }
    }
  }

  const width = measure(root) + PADDING * 2;
  place(root, PADDING, 0);
  return {
    width,
    height: PADDING * 2 + CLADE_HEIGHT + depth * (CLADE_HEIGHT + VERTICAL_GAP),
    positions,
  };
}
