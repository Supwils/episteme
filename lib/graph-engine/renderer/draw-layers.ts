import type {
  RenderNode,
  RenderEdge,
  RenderGuide,
  RenderConfig,
  Transform,
  ViewBounds,
  HighlightState,
} from "./types";
import {
  HOVER_GLOW_EXTRA,
  PULSE_SPEED,
  PULSE_MIN,
  PULSE_MAX,
  EDGE_ALPHA_DISTANCE,
  LABEL_VISIBLE_SCALE,
  SMALL_NODE_HIDE_SCALE,
} from "./types";

export type DrawContext = {
  ctx: CanvasRenderingContext2D;
  config: RenderConfig;
  transform: Transform;
  highlight: HighlightState;
  nodesRef: RenderNode[];
  edgesRef: RenderEdge[];
  guidesRef: RenderGuide[];
  crossDomainOnly: boolean;
  reducedMotion?: boolean;
  markDirty: () => void;
};

const DEFAULT_LABEL_HALO = "rgba(8, 8, 15, 0.9)";

function resolveColor(config: RenderConfig, color: string): string {
  return color.startsWith("@") ? (config.tokens?.[color] ?? config.labelColor) : color;
}

/** Text with an outline in the canvas colour, so it needs no box behind it. */
function drawHaloText(dc: DrawContext, text: string, x: number, y: number): void {
  const { ctx, config, transform } = dc;
  ctx.lineJoin = "round";
  ctx.lineWidth = 4 / transform.scale;
  ctx.strokeStyle = config.labelHalo ?? DEFAULT_LABEL_HALO;
  ctx.strokeText(text, x, y);
  ctx.fillText(text, x, y);
}

export function drawGuides(dc: DrawContext, bounds: ViewBounds): void {
  const { ctx, guidesRef, transform, config } = dc;
  if (guidesRef.length === 0) return;

  ctx.save();
  for (const guide of guidesRef) {
    ctx.globalAlpha = guide.alpha;
    ctx.strokeStyle = ctx.fillStyle = resolveColor(config, guide.color);
    ctx.lineWidth = guide.kind === "label" ? 1 : guide.width / transform.scale;
    ctx.setLineDash(guide.kind === "label" ? [] : (guide.dash ?? []));

    if (guide.kind === "ellipse") {
      if (
        guide.x + guide.radiusX < bounds.minX ||
        guide.x - guide.radiusX > bounds.maxX ||
        guide.y + guide.radiusY < bounds.minY ||
        guide.y - guide.radiusY > bounds.maxY
      ) {
        continue;
      }
      ctx.beginPath();
      ctx.ellipse(guide.x, guide.y, guide.radiusX, guide.radiusY, 0, 0, Math.PI * 2);
      ctx.stroke();
      continue;
    }

    if (guide.kind === "line") {
      if (
        Math.max(guide.x1, guide.x2) < bounds.minX ||
        Math.min(guide.x1, guide.x2) > bounds.maxX ||
        Math.max(guide.y1, guide.y2) < bounds.minY ||
        Math.min(guide.y1, guide.y2) > bounds.maxY
      ) {
        continue;
      }
      ctx.beginPath();
      ctx.moveTo(guide.x1, guide.y1);
      ctx.lineTo(guide.x2, guide.y2);
      ctx.stroke();
      continue;
    }

    if (
      guide.x < bounds.minX ||
      guide.x > bounds.maxX ||
      guide.y < bounds.minY ||
      guide.y > bounds.maxY
    ) {
      continue;
    }
    ctx.font = `${Math.max(11, 12 / transform.scale)}px ${config.labelFont}`;
    ctx.textAlign = guide.align ?? "left";
    ctx.textBaseline = "middle";
    drawHaloText(dc, guide.text, guide.x, guide.y);
    ctx.lineWidth = 1;
  }
  ctx.restore();
}

export function isInBounds(node: RenderNode, b: ViewBounds): boolean {
  return node.x >= b.minX && node.x <= b.maxX && node.y >= b.minY && node.y <= b.maxY;
}

function isEdgeInBounds(edge: RenderEdge, b: ViewBounds): boolean {
  return !(
    Math.max(edge.x1, edge.x2) < b.minX ||
    Math.min(edge.x1, edge.x2) > b.maxX ||
    Math.max(edge.y1, edge.y2) < b.minY ||
    Math.min(edge.y1, edge.y2) > b.maxY
  );
}

const CROWDED_EDGE_COUNT = 8000;

export function drawEdges(dc: DrawContext, bounds: ViewBounds): void {
  const { ctx, config, edgesRef, transform, highlight, crossDomainOnly } = dc;
  const camCX = (bounds.minX + bounds.maxX) / 2;
  const camCY = (bounds.minY + bounds.maxY) / 2;
  const hasHighlight = highlight.nodeIds.size > 0;
  const semanticOverview = transform.scale < 0.24;
  const semanticMidrange = transform.scale < 0.45;

  // Tens of thousands of lines add up to a solid patch in the overview. Draw an
  // even sample, fainter; hovering or zooming in still shows every link.
  const crowded = !hasHighlight && transform.scale < 0.9 && edgesRef.length > CROWDED_EDGE_COUNT;
  const stride = crowded ? Math.ceil(edgesRef.length / CROWDED_EDGE_COUNT) : 1;
  const crowdAlpha = crowded ? 0.45 : 1;

  // Filled nodes cover line ends; round caps add costly software rasterization.
  ctx.lineCap = "butt";

  for (let i = 0; i < edgesRef.length; i += stride) {
    const edge = edgesRef[i]!;
    if (crossDomainOnly && !edge.crossDomain) continue;
    if (!isEdgeInBounds(edge, bounds)) continue;

    const midX = (edge.x1 + edge.x2) / 2;
    const midY = (edge.y1 + edge.y2) / 2;
    const dist = Math.sqrt((midX - camCX) ** 2 + (midY - camCY) ** 2);
    const distAlpha = Math.max(0.1, 1 - dist / EDGE_ALPHA_DISTANCE);

    // The key only serves the highlight lookup; skip building it when nothing
    // is highlighted (every frame of plain panning and zooming).
    const isHighlighted =
      hasHighlight &&
      highlight.edgeKeys.has(
        edge.sourceId && edge.targetId
          ? `${edge.sourceId}->${edge.targetId}`
          : `${edge.x1},${edge.y1}-${edge.x2},${edge.y2}`
      );
    const semanticThreshold = hasHighlight ? 0.98 : 0.94;
    if (
      semanticOverview &&
      !isHighlighted &&
      edge.importance !== undefined &&
      edge.importance < semanticThreshold
    ) {
      continue;
    }
    const semanticAlpha = crowdAlpha * (semanticOverview ? 0.55 : semanticMidrange ? 0.78 : 1);

    ctx.beginPath();
    ctx.moveTo(edge.x1, edge.y1);
    ctx.lineTo(edge.x2, edge.y2);

    if (isHighlighted) {
      ctx.strokeStyle = config.highlightColor;
      ctx.globalAlpha = Math.min(1, edge.alpha * distAlpha * 2.5);
      ctx.lineWidth = (edge.width * 2) / transform.scale;
    } else if (hasHighlight) {
      ctx.strokeStyle = resolveColor(config, edge.color || config.edgeColor);
      ctx.globalAlpha = edge.alpha * distAlpha * 0.15 * semanticAlpha;
      ctx.lineWidth = edge.width / transform.scale;
    } else {
      ctx.strokeStyle = resolveColor(config, edge.color || config.edgeColor);
      ctx.globalAlpha = edge.alpha * distAlpha * semanticAlpha;
      ctx.lineWidth = edge.width / transform.scale;
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

export function drawNodes(dc: DrawContext, bounds: ViewBounds): void {
  const { ctx, transform, highlight, config, nodesRef } = dc;
  const scale = transform.scale;
  const hasHighlight = highlight.nodeIds.size > 0;
  ctx.lineWidth = 2 / scale;

  for (let i = 0; i < nodesRef.length; i++) {
    const node = nodesRef[i]!;
    if (!isInBounds(node, bounds)) continue;
    if (scale < SMALL_NODE_HIDE_SCALE && node.radius < 5) continue;

    const isHighlighted = hasHighlight && highlight.nodeIds.has(node.id);
    const baseAlpha = hasHighlight && !isHighlighted ? highlight.dimAlpha : 1;

    ctx.globalAlpha = node.alpha * baseAlpha;
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
    ctx.fillStyle = node.color;
    ctx.fill();

    if (node.searchMatched) {
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 3.5 / scale;
    } else if (isHighlighted) {
      ctx.strokeStyle = config.highlightColor;
      ctx.lineWidth = 3 / scale;
    } else {
      ctx.strokeStyle = config.nodeRing ?? "#ffffff";
      // Zoomed out, a fixed 2 px ring would be wider than the dot and bleach out its subject colour.
      ctx.lineWidth = Math.min(2 / scale, node.radius * 0.25);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

type LabelBox = {
  left: number;
  right: number;
  top: number;
  bottom: number;
};

type LabelPlacement = LabelBox & {
  x: number;
  y: number;
  align: CanvasTextAlign;
};

function labelBoxesOverlap(left: LabelBox, right: LabelBox): boolean {
  return !(
    left.right < right.left ||
    left.left > right.right ||
    left.bottom < right.top ||
    left.top > right.bottom
  );
}

function semanticLabelPlacements(
  node: RenderNode,
  textWidth: number,
  fontSize: number,
  scale: number
): LabelPlacement[] {
  const gap = 5 / scale;
  const collisionPadding = 4 / scale;
  const height = fontSize * 1.2;
  return [
    {
      x: node.x,
      y: node.y + node.radius + gap,
      align: "center",
      left: node.x - textWidth / 2 - collisionPadding,
      right: node.x + textWidth / 2 + collisionPadding,
      top: node.y + node.radius + gap - collisionPadding,
      bottom: node.y + node.radius + gap + height + collisionPadding,
    },
    {
      x: node.x,
      y: node.y - node.radius - gap - height,
      align: "center",
      left: node.x - textWidth / 2 - collisionPadding,
      right: node.x + textWidth / 2 + collisionPadding,
      top: node.y - node.radius - gap - height - collisionPadding,
      bottom: node.y - node.radius - gap + collisionPadding,
    },
    {
      x: node.x + node.radius + gap,
      y: node.y - height / 2,
      align: "left",
      left: node.x + node.radius + gap - collisionPadding,
      right: node.x + node.radius + gap + textWidth + collisionPadding,
      top: node.y - height / 2 - collisionPadding,
      bottom: node.y + height / 2 + collisionPadding,
    },
    {
      x: node.x - node.radius - gap,
      y: node.y - height / 2,
      align: "right",
      left: node.x - node.radius - gap - textWidth - collisionPadding,
      right: node.x - node.radius - gap + collisionPadding,
      top: node.y - height / 2 - collisionPadding,
      bottom: node.y + height / 2 + collisionPadding,
    },
  ];
}

function placeLabel(
  dc: DrawContext,
  node: RenderNode,
  fontSize: number,
  occupied: LabelBox[],
  force: boolean
): boolean {
  const { ctx, transform } = dc;
  const placements = semanticLabelPlacements(
    node,
    ctx.measureText(node.label).width,
    fontSize,
    transform.scale
  );
  const placement =
    placements.find((candidate) => occupied.every((box) => !labelBoxesOverlap(candidate, box))) ??
    (force ? placements[0] : undefined);
  if (!placement) return false;

  ctx.textAlign = placement.align;
  drawHaloText(dc, node.label, placement.x, placement.y);
  occupied.push(placement);
  return true;
}

export function drawLabels(dc: DrawContext, bounds: ViewBounds): void {
  const { ctx, config, transform, highlight, nodesRef } = dc;
  const scale = transform.scale;
  const hasHighlight = highlight.nodeIds.size > 0;
  const fontSize = Math.max(10, 12 / scale);
  ctx.font = `${fontSize}px ${config.labelFont}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillStyle = config.labelColor;

  // Semantic LOD: name the most prominent nodes first, never let two names
  // overlap, and allow more of them as the reader zooms in.
  const importanceThreshold = scale < 0.24 ? 0.985 : scale < 0.45 ? 0.96 : null;
  const crowded = nodesRef.length > 60 && scale < 1.2;
  const labelLimit = crowded
    ? Math.round(30 * Math.pow(Math.max(scale, 0.3) / 0.4, 1.4))
    : Infinity;

  const candidates: { node: RenderNode; prominent: boolean }[] = [];
  for (const node of nodesRef) {
    if (!isInBounds(node, bounds)) continue;
    const prominent =
      node.hovered || node.selected || node.searchMatched || highlight.nodeIds.has(node.id);
    const ranked = importanceThreshold !== null && node.importance !== undefined;
    const hub = ranked && node.importance! >= importanceThreshold;
    if (!prominent && !hub && (ranked || scale < LABEL_VISIBLE_SCALE)) continue;
    candidates.push({ node, prominent });
  }
  if (crowded || importanceThreshold !== null) {
    candidates.sort(
      (left, right) =>
        Number(right.node.selected || right.node.hovered) -
          Number(left.node.selected || left.node.hovered) ||
        Number(right.prominent) - Number(left.prominent) ||
        (right.node.importance ?? 0) - (left.node.importance ?? 0) ||
        right.node.radius - left.node.radius
    );
  }

  const occupied: LabelBox[] = [];
  let placed = 0;
  let attempts = 0;
  for (const { node, prominent } of candidates) {
    // Past the limit only names the reader asked for are still drawn.
    if (!prominent && (placed >= labelLimit || attempts >= labelLimit * 4)) break;
    // Next to a selection, faded names are only noise behind the lit ones.
    if (!prominent && crowded && hasHighlight) break;
    const dimmed = hasHighlight && !highlight.nodeIds.has(node.id);
    ctx.globalAlpha = node.alpha * (dimmed ? highlight.dimAlpha : 1);
    if (!prominent) attempts++;
    const force = node.hovered || node.selected || !crowded;
    if (placeLabel(dc, node, fontSize, occupied, force) && !prominent) placed++;
  }
  ctx.globalAlpha = 1;
}

// Render the relationship label (the "why") at the midpoint of each highlighted
// edge that carries one — so selecting a node, or running a path, explains the
// connections right on the graph instead of only in a side panel.
export function drawEdgeLabels(dc: DrawContext, bounds: ViewBounds): void {
  const { ctx, config, transform, highlight, edgesRef } = dc;
  const scale = transform.scale;
  // Dozens of relationship names meet around a hub until the reader zooms in;
  // a short route stays readable from further out.
  if (scale < (highlight.edgeKeys.size > 12 ? 0.9 : 0.35)) return;
  if (highlight.edgeKeys.size === 0) return;

  const fontSize = Math.max(9, 11 / scale);
  ctx.font = `${fontSize}px ${config.labelFont}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let i = 0; i < edgesRef.length; i++) {
    const edge = edgesRef[i]!;
    if (!edge.label) continue;
    const edgeKey = edge.sourceId && edge.targetId ? `${edge.sourceId}->${edge.targetId}` : null;
    if (!edgeKey || !highlight.edgeKeys.has(edgeKey)) continue;
    if (!isEdgeInBounds(edge, bounds)) continue;

    const midX = (edge.x1 + edge.x2) / 2;
    const midY = (edge.y1 + edge.y2) / 2;
    ctx.fillStyle = edge.crossDomain ? resolveColor(config, "@bridge-label") : config.labelColor;
    drawHaloText(dc, edge.label, midX, midY);
  }
  ctx.globalAlpha = 1;
}

export function drawHoverGlow(dc: DrawContext, node: RenderNode): void {
  const { ctx, config, transform } = dc;
  const r = node.radius + HOVER_GLOW_EXTRA / transform.scale;
  ctx.beginPath();
  ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = config.highlightColor;
  ctx.lineWidth = 3 / transform.scale;
  ctx.globalAlpha = 0.7;
  ctx.stroke();
  ctx.globalAlpha = 1;
}

export function drawSelectionPulse(dc: DrawContext, node: RenderNode, now: number): void {
  const { ctx, config, transform } = dc;
  const pulse =
    PULSE_MIN +
    (PULSE_MAX - PULSE_MIN) * (dc.reducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(now * PULSE_SPEED));
  const r = node.radius + (6 * pulse) / transform.scale;
  ctx.beginPath();
  ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = config.highlightColor;
  ctx.lineWidth = 2 / transform.scale;
  ctx.globalAlpha = 0.5 + 0.3 * pulse;
  ctx.stroke();
  ctx.globalAlpha = 1;
  if (!dc.reducedMotion) dc.markDirty();
}

export function drawPathAnimation(dc: DrawContext, now: number): void {
  const { ctx, config, transform, highlight, nodesRef } = dc;
  if (highlight.pathNodes.length < 2) return;

  const nodeMap = new Map<string, RenderNode>();
  for (const n of nodesRef) nodeMap.set(n.id, n);

  const dashOffset = dc.reducedMotion ? 0 : (now * 0.05) % 20;

  ctx.save();
  ctx.setLineDash([8, 6]);
  ctx.lineDashOffset = dc.reducedMotion ? 0 : -dashOffset;
  ctx.lineCap = "round";
  ctx.lineWidth = 3 / transform.scale;

  for (let i = 0; i < highlight.pathNodes.length - 1; i++) {
    const a = nodeMap.get(highlight.pathNodes[i]!);
    const b = nodeMap.get(highlight.pathNodes[i + 1]!);
    if (!a || !b) continue;

    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = config.highlightColor;
    ctx.globalAlpha = 0.8;
    ctx.stroke();
  }

  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
  ctx.restore();
  if (!dc.reducedMotion) dc.markDirty();
}

export function drawSearchGlow(dc: DrawContext, node: RenderNode, now: number): void {
  const { ctx, transform } = dc;
  const pulse = dc.reducedMotion ? 0.6 : 0.6 + 0.4 * Math.sin(now * 0.004);
  const r = node.radius + (10 * pulse) / transform.scale;
  ctx.beginPath();
  ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "#fbbf24";
  ctx.lineWidth = 2 / transform.scale;
  ctx.globalAlpha = 0.4 * pulse;
  ctx.stroke();
  ctx.globalAlpha = 1;
  if (!dc.reducedMotion) dc.markDirty();
}
