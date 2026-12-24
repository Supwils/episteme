import type {
  RenderNode,
  RenderEdge,
  RenderGuide,
  RenderConfig,
  Transform,
  InteractionCallbacks,
  ViewBounds,
  HighlightState,
} from "./types";
import {
  DEFAULT_HIGHLIGHT,
  MIN_SCALE,
  MAX_SCALE,
  CLICK_THRESHOLD,
  MOUSE_HIT_EXTRA,
  TOUCH_HIT_EXTRA,
  LONG_PRESS_MS,
  DOUBLE_TAP_MS,
} from "./types";
import { SpatialGrid } from "./spatial-grid";
import type { DrawContext } from "./draw-layers";
import {
  isInBounds,
  drawEdges,
  drawGuides,
  drawNodes,
  drawLabels,
  drawEdgeLabels,
  drawHoverGlow,
  drawSelectionPulse,
  drawPathAnimation,
  drawSearchGlow,
} from "./draw-layers";

export type {
  RenderNode,
  RenderEdge,
  RenderConfig,
  InteractionCallbacks,
  ViewBounds,
  HighlightState,
} from "./types";
export { DEFAULT_HIGHLIGHT } from "./types";

export class GraphRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private config: RenderConfig;
  private transform: Transform = { scale: 1, offsetX: 0, offsetY: 0 };
  private dpr = 1;
  private width = 0;
  private height = 0;
  private dirty = true;
  private rafId: number | null = null;
  private destroyed = false;
  private spatialGrid: SpatialGrid;
  private callbacks: InteractionCallbacks = {};

  private isDragging = false;
  private canSelectOnRelease = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private dragStartOffsetX = 0;
  private dragStartOffsetY = 0;

  private lastPinchDist: number | null = null;
  private lastPinchCenter: { x: number; y: number } | null = null;
  private longPressTimer: ReturnType<typeof setTimeout> | null = null;
  private lastTapTime = 0;
  private lastTapNode: RenderNode | null = null;

  private hoveredNode: RenderNode | null = null;
  private selectedNode: RenderNode | null = null;
  private nodesRef: RenderNode[] = [];
  private edgesRef: RenderEdge[] = [];
  private guidesRef: RenderGuide[] = [];
  private highlight: HighlightState = {
    ...DEFAULT_HIGHLIGHT,
    nodeIds: new Set(),
    edgeKeys: new Set(),
    pathNodes: [],
  };
  private crossDomainOnly = false;
  private reducedMotion = false;

  private boundMouseMove: (e: MouseEvent) => void;
  private boundMouseDown: (e: MouseEvent) => void;
  private boundMouseUp: (e: MouseEvent) => void;
  private boundWheel: (e: WheelEvent) => void;
  private boundTouchStart: (e: TouchEvent) => void;
  private boundTouchMove: (e: TouchEvent) => void;
  private boundTouchEnd: (e: TouchEvent) => void;
  private boundResize: () => void;
  private resizeObserver: ResizeObserver | null = null;

  constructor(canvas: HTMLCanvasElement, config: RenderConfig) {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) throw new Error("Failed to get 2D context");
    this.ctx = ctx;
    this.config = config;
    this.spatialGrid = new SpatialGrid(100);

    this.boundMouseMove = this.onMouseMove.bind(this);
    this.boundMouseDown = this.onMouseDown.bind(this);
    this.boundMouseUp = this.onMouseUp.bind(this);
    this.boundWheel = this.onWheel.bind(this);
    this.boundTouchStart = this.onTouchStart.bind(this);
    this.boundTouchMove = this.onTouchMove.bind(this);
    this.boundTouchEnd = this.onTouchEnd.bind(this);
    this.boundResize = this.onResize.bind(this);

    canvas.addEventListener("mousemove", this.boundMouseMove);
    canvas.addEventListener("mousedown", this.boundMouseDown);
    canvas.addEventListener("mouseup", this.boundMouseUp);
    canvas.addEventListener("mouseleave", this.boundMouseUp);
    canvas.addEventListener("wheel", this.boundWheel, { passive: false });
    canvas.addEventListener("touchstart", this.boundTouchStart, { passive: false });
    canvas.addEventListener("touchmove", this.boundTouchMove, { passive: false });
    canvas.addEventListener("touchend", this.boundTouchEnd);
    canvas.addEventListener("touchcancel", this.boundTouchEnd);
    // The canvas resizes with its container (side panels, layout shifts) far
    // more often than the window does; window resize still catches DPR changes
    // when the page moves between displays.
    window.addEventListener("resize", this.boundResize);
    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(this.boundResize);
      this.resizeObserver.observe(canvas);
    }

    this.onResize();
    this.startLoop();
  }

  setCallbacks(callbacks: InteractionCallbacks): void {
    this.callbacks = callbacks;
  }

  render(nodes: RenderNode[], edges: RenderEdge[]): void {
    this.nodesRef = nodes;
    this.edgesRef = edges;
    this.spatialGrid.markDirty();
    this.spatialGrid.buildIfNeeded(nodes);
    this.markDirty();
  }

  setHighlight(highlight: HighlightState): void {
    this.highlight = highlight;
    this.markDirty();
  }

  setGuides(guides: readonly RenderGuide[]): void {
    this.guidesRef = [...guides];
    this.markDirty();
  }

  // When true, only edges that bridge two different domains are drawn — turning
  // the whole graph into a pure interdisciplinary map.
  setCrossDomainOnly(value: boolean): void {
    this.crossDomainOnly = value;
    this.markDirty();
  }

  setReducedMotion(value: boolean): void {
    this.reducedMotion = value;
    this.markDirty();
  }

  setTransform(scale: number, offsetX: number, offsetY: number): void {
    this.transform.scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, scale));
    this.transform.offsetX = offsetX;
    this.transform.offsetY = offsetY;
    this.markDirty();
  }

  screenToWorld(sx: number, sy: number): { x: number; y: number } {
    const { scale, offsetX, offsetY } = this.transform;
    return {
      x: (sx - offsetX) / scale,
      y: (sy - offsetY) / scale,
    };
  }

  worldToScreen(wx: number, wy: number): { x: number; y: number } {
    const { scale, offsetX, offsetY } = this.transform;
    return {
      x: wx * scale + offsetX,
      y: wy * scale + offsetY,
    };
  }

  getNodeAtPosition(
    sx: number,
    sy: number,
    nodes: RenderNode[],
    extraRadius = 0
  ): RenderNode | null {
    const world = this.screenToWorld(sx, sy);
    const worldExtraRadius = extraRadius / this.transform.scale;
    const maxRadius = this.getMaxNodeRadius(nodes) + worldExtraRadius;
    const candidates = this.spatialGrid.query(world.x, world.y, maxRadius);

    let closest: RenderNode | null = null;
    let closestDist = Infinity;

    for (let i = 0; i < candidates.length; i++) {
      const node = candidates[i]!;
      const dx = node.x - world.x;
      const dy = node.y - world.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist <= node.radius + worldExtraRadius && dist < closestDist) {
        closest = node;
        closestDist = dist;
      }
    }
    return closest;
  }

  destroy(): void {
    this.destroyed = true;
    this.clearLongPressTimer();
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.canvas.removeEventListener("mousemove", this.boundMouseMove);
    this.canvas.removeEventListener("mousedown", this.boundMouseDown);
    this.canvas.removeEventListener("mouseup", this.boundMouseUp);
    this.canvas.removeEventListener("mouseleave", this.boundMouseUp);
    this.canvas.removeEventListener("wheel", this.boundWheel);
    this.canvas.removeEventListener("touchstart", this.boundTouchStart);
    this.canvas.removeEventListener("touchmove", this.boundTouchMove);
    this.canvas.removeEventListener("touchend", this.boundTouchEnd);
    this.canvas.removeEventListener("touchcancel", this.boundTouchEnd);
    window.removeEventListener("resize", this.boundResize);
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
  }

  private startLoop(): void {
    if (this.destroyed || this.rafId !== null) return;
    const frame = () => {
      if (this.dirty) {
        this.dirty = false;
        this.drawFrame();
      }
      // Idle when nothing changed (drawFrame re-dirties itself while an
      // animation layer is active); restarted on demand via markDirty().
      this.rafId = this.dirty ? requestAnimationFrame(frame) : null;
    };
    this.rafId = requestAnimationFrame(frame);
  }

  private markDirty(): void {
    this.dirty = true;
    if (!this.destroyed && this.rafId === null) this.startLoop();
  }

  /** Swap colours in place, for example when the reader changes theme. */
  setConfig(config: RenderConfig): void {
    this.config = config;
    this.markDirty();
  }

  private getDrawContext(): DrawContext {
    return {
      ctx: this.ctx,
      config: this.config,
      transform: this.transform,
      highlight: this.highlight,
      nodesRef: this.nodesRef,
      edgesRef: this.edgesRef,
      guidesRef: this.guidesRef,
      crossDomainOnly: this.crossDomainOnly,
      reducedMotion: this.reducedMotion,
      markDirty: () => {
        this.markDirty();
      },
    };
  }

  private drawFrame(): void {
    const { ctx, dpr, config } = this;
    const { scale, offsetX, offsetY } = this.transform;

    // Fractional CSS dimensions can round up to an extra backing pixel. Clear
    // the whole bitmap so the last row cannot retain the previous frame.
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = config.backgroundColor;
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    const bounds = this.getViewBounds();
    const now = performance.now();
    const dc = this.getDrawContext();

    drawGuides(dc, bounds);
    drawEdges(dc, bounds);
    drawNodes(dc, bounds);
    drawLabels(dc, bounds);
    drawEdgeLabels(dc, bounds);

    for (let i = 0; i < this.nodesRef.length; i++) {
      const node = this.nodesRef[i]!;
      if (!isInBounds(node, bounds)) continue;
      if (node.searchMatched) drawSearchGlow(dc, node, now);
      if (node.hovered) drawHoverGlow(dc, node);
      if (node.selected) drawSelectionPulse(dc, node, now);
    }

    drawPathAnimation(dc, now);

    ctx.restore();
  }

  private getViewBounds(): ViewBounds {
    const tl = this.screenToWorld(0, 0);
    const br = this.screenToWorld(this.width, this.height);
    return { minX: tl.x - 100, minY: tl.y - 100, maxX: br.x + 100, maxY: br.y + 100 };
  }

  private getMaxNodeRadius(nodes: readonly RenderNode[]): number {
    let max = 20;
    for (const node of nodes) {
      if (node.radius > max) max = node.radius;
    }
    return max;
  }

  // --- Mouse interactions ---

  private onMouseMove(e: MouseEvent): void {
    const rect = this.canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    if (this.isDragging) {
      if (Math.abs(sx - this.dragStartX) + Math.abs(sy - this.dragStartY) >= CLICK_THRESHOLD) {
        this.canSelectOnRelease = false;
      }
      this.transform.offsetX = this.dragStartOffsetX + (sx - this.dragStartX);
      this.transform.offsetY = this.dragStartOffsetY + (sy - this.dragStartY);
      this.markDirty();
      this.callbacks.onPan?.(this.transform.offsetX, this.transform.offsetY);
      return;
    }

    const node = this.getNodeAtPosition(sx, sy, this.nodesRef, MOUSE_HIT_EXTRA);
    if (node !== this.hoveredNode) {
      if (this.hoveredNode) this.hoveredNode.hovered = false;
      this.hoveredNode = node;
      if (node) node.hovered = true;
      this.markDirty();
      this.callbacks.onNodeHover?.(node);
      this.canvas.style.cursor = node ? "pointer" : "default";
    }
  }

  private toggleSelection(hit: RenderNode | null): void {
    const next = hit?.selected ? null : hit;
    if (this.selectedNode) this.selectedNode.selected = false;
    if (hit) hit.selected = next !== null;
    this.selectedNode = next;
    this.markDirty();
    this.callbacks.onNodeSelect?.(next);
  }

  private onMouseDown(e: MouseEvent): void {
    if (e.button !== 0) return;
    this.canSelectOnRelease = true;
    const rect = this.canvas.getBoundingClientRect();
    this.dragStartX = e.clientX - rect.left;
    this.dragStartY = e.clientY - rect.top;
    this.dragStartOffsetX = this.transform.offsetX;
    this.dragStartOffsetY = this.transform.offsetY;
    this.isDragging = true;
  }

  private onMouseUp(e: MouseEvent): void {
    if (e.type === "mouseup" && e.button !== 0) return;
    if (e.type === "mouseleave" && this.hoveredNode) {
      this.hoveredNode.hovered = false;
      this.hoveredNode = null;
      this.canvas.style.cursor = "default";
      this.callbacks.onNodeHover?.(null);
      this.markDirty();
    }
    if (this.isDragging) {
      const rect = this.canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const moved = Math.abs(sx - this.dragStartX) + Math.abs(sy - this.dragStartY);

      if (e.type === "mouseup" && this.canSelectOnRelease && moved < CLICK_THRESHOLD) {
        this.toggleSelection(this.getNodeAtPosition(sx, sy, this.nodesRef, MOUSE_HIT_EXTRA));
      }
    }
    this.isDragging = false;
  }

  private onWheel(e: WheelEvent): void {
    if (e.deltaY === 0) return;
    e.preventDefault();
    const rect = this.canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    const worldBefore = this.screenToWorld(sx, sy);
    const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
    const newScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, this.transform.scale * factor));

    this.transform.scale = newScale;
    this.transform.offsetX = sx - worldBefore.x * newScale;
    this.transform.offsetY = sy - worldBefore.y * newScale;
    this.markDirty();
    this.callbacks.onZoom?.(newScale, this.transform.offsetX, this.transform.offsetY);
  }

  // --- Touch interactions ---

  private beginTouchPan(touch: Touch): void {
    const rect = this.canvas.getBoundingClientRect();
    this.dragStartX = touch.clientX - rect.left;
    this.dragStartY = touch.clientY - rect.top;
    this.dragStartOffsetX = this.transform.offsetX;
    this.dragStartOffsetY = this.transform.offsetY;
    this.isDragging = true;
  }

  private onTouchStart(e: TouchEvent): void {
    e.preventDefault();
    this.canSelectOnRelease = e.touches.length === 1;
    if (e.touches.length === 1) {
      const t = e.touches[0]!;
      this.beginTouchPan(t);

      const sx = this.dragStartX;
      const sy = this.dragStartY;
      this.longPressTimer = setTimeout(() => {
        const node = this.getNodeAtPosition(sx, sy, this.nodesRef, TOUCH_HIT_EXTRA);
        if (node && this.callbacks.onLongPress) {
          this.canSelectOnRelease = false;
          this.callbacks.onLongPress(node, t.clientX, t.clientY);
        }
        this.longPressTimer = null;
      }, LONG_PRESS_MS);
    }
    if (e.touches.length === 2) {
      this.isDragging = false;
      this.clearLongPressTimer();
      this.lastPinchDist = this.pinchDist(e);
      this.lastPinchCenter = this.pinchCenter(e);
    }
  }

  private onTouchMove(e: TouchEvent): void {
    e.preventDefault();

    if (e.touches.length === 1 && this.isDragging) {
      const t = e.touches[0]!;
      const rect = this.canvas.getBoundingClientRect();
      const sx = t.clientX - rect.left;
      const sy = t.clientY - rect.top;
      const moved = Math.abs(sx - this.dragStartX) + Math.abs(sy - this.dragStartY);
      if (moved >= CLICK_THRESHOLD) {
        this.canSelectOnRelease = false;
        this.clearLongPressTimer();
      }
      this.transform.offsetX = this.dragStartOffsetX + (sx - this.dragStartX);
      this.transform.offsetY = this.dragStartOffsetY + (sy - this.dragStartY);
      this.markDirty();
      this.callbacks.onPan?.(this.transform.offsetX, this.transform.offsetY);
    }

    if (e.touches.length === 2) {
      const dist = this.pinchDist(e);
      const center = this.pinchCenter(e);
      if (
        dist > 0 &&
        this.lastPinchDist !== null &&
        this.lastPinchDist > 0 &&
        this.lastPinchCenter
      ) {
        const rect = this.canvas.getBoundingClientRect();
        const cx = center.x - rect.left;
        const cy = center.y - rect.top;
        const factor = dist / this.lastPinchDist;
        const newScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, this.transform.scale * factor));

        const worldBefore = this.screenToWorld(
          this.lastPinchCenter.x - rect.left,
          this.lastPinchCenter.y - rect.top
        );
        this.transform.scale = newScale;
        this.transform.offsetX = cx - worldBefore.x * newScale;
        this.transform.offsetY = cy - worldBefore.y * newScale;

        this.markDirty();
        this.callbacks.onZoom?.(newScale, this.transform.offsetX, this.transform.offsetY);
      }
      this.lastPinchDist = dist;
      this.lastPinchCenter = center;
    }
  }

  private onTouchEnd(e: TouchEvent): void {
    const isTap =
      this.canSelectOnRelease &&
      e.type !== "touchcancel" &&
      e.touches.length === 0 &&
      e.changedTouches.length === 1;
    this.canSelectOnRelease = false;

    if (e.touches.length === 2) {
      this.lastPinchDist = this.pinchDist(e);
      this.lastPinchCenter = this.pinchCenter(e);
    } else if (e.touches.length < 2) {
      this.lastPinchDist = null;
      this.lastPinchCenter = null;
      if (e.touches.length === 1) this.beginTouchPan(e.touches[0]!);
    }

    if (isTap) {
      const t = e.changedTouches[0]!;
      const rect = this.canvas.getBoundingClientRect();
      const sx = t.clientX - rect.left;
      const sy = t.clientY - rect.top;
      const moved = Math.abs(sx - this.dragStartX) + Math.abs(sy - this.dragStartY);

      if (moved < CLICK_THRESHOLD) {
        const node = this.getNodeAtPosition(sx, sy, this.nodesRef, TOUCH_HIT_EXTRA);
        const now = Date.now();
        const isDoubleTap =
          now - this.lastTapTime < DOUBLE_TAP_MS &&
          node != null &&
          this.lastTapNode?.id === node?.id;

        if (isDoubleTap) {
          this.clearLongPressTimer();
          this.callbacks.onDoubleTap?.(node);
          this.lastTapTime = 0;
          this.lastTapNode = null;
        } else {
          this.lastTapTime = now;
          this.lastTapNode = node;

          this.toggleSelection(node);
        }
      }
    }

    if (e.touches.length === 0) {
      this.isDragging = false;
      this.clearLongPressTimer();
    }
  }

  private clearLongPressTimer(): void {
    if (this.longPressTimer !== null) {
      clearTimeout(this.longPressTimer);
      this.longPressTimer = null;
    }
  }

  private onResize(): void {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const backingWidth = Math.round(rect.width * dpr);
    const backingHeight = Math.round(rect.height * dpr);
    // The observer's initial notification can arrive after the first frame.
    // Marking an unchanged canvas dirty redraws the entire graph a second time.
    if (
      this.width === rect.width &&
      this.height === rect.height &&
      this.dpr === dpr &&
      this.canvas.width === backingWidth &&
      this.canvas.height === backingHeight
    ) {
      return;
    }
    if (
      this.width &&
      this.height &&
      rect.width &&
      rect.height &&
      (this.width !== rect.width || this.height !== rect.height)
    ) {
      // Preserve the world point at the center as the controls or viewport resize.
      this.transform.offsetX += (rect.width - this.width) / 2;
      this.transform.offsetY += (rect.height - this.height) / 2;
      this.callbacks.onPan?.(this.transform.offsetX, this.transform.offsetY);
    }
    this.dpr = dpr;
    this.width = rect.width;
    this.height = rect.height;
    // Assigning canvas.width clears the bitmap even when unchanged, so skip
    // no-op resizes that the observer reports on first observe.
    if (this.canvas.width !== backingWidth) this.canvas.width = backingWidth;
    if (this.canvas.height !== backingHeight) this.canvas.height = backingHeight;
    this.markDirty();
  }

  private pinchDist(e: TouchEvent): number {
    const t0 = e.touches[0]!;
    const t1 = e.touches[1]!;
    const dx = t0.clientX - t1.clientX;
    const dy = t0.clientY - t1.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  private pinchCenter(e: TouchEvent): { x: number; y: number } {
    const t0 = e.touches[0]!;
    const t1 = e.touches[1]!;
    return {
      x: (t0.clientX + t1.clientX) / 2,
      y: (t0.clientY + t1.clientY) / 2,
    };
  }
}
