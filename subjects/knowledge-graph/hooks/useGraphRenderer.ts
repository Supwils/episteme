"use client";

import { useEffect, useCallback, useRef } from "react";
import type { GraphNode, GraphEdge } from "../data/types";
import type { GraphRenderer, RenderGuide, HighlightState, RenderConfig } from "@/lib/graph-engine";
import { GraphRenderer as GraphRendererClass } from "@/lib/graph-engine";
import type { ForceLayout, LayoutConfig } from "@/lib/graph-engine";
import { animateEntrance, animateFocus, animateNodePositions } from "@/lib/graph-engine";
import { buildLayoutNodes, buildLayoutEdges, toRenderNodes, toRenderEdges } from "../lib/constants";

// Monotonic id for layout requests; a result that outlives its request is dropped.
let layoutRequestSeq = 0;
import { MIN_SCALE } from "@/lib/graph-engine/renderer/types";
import { shouldAnimateGraphEntrance } from "../lib/initial-render-policy";

type RendererDeps = {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  containerRef: React.RefObject<HTMLDivElement | null>;
  rendererRef: React.MutableRefObject<GraphRenderer | null>;
  layoutRef: React.MutableRefObject<ForceLayout | null>;
  positionsRef: React.MutableRefObject<Map<string, { x: number; y: number }>>;
  animFrameRef: React.MutableRefObject<number>;
  cancelAnimRef: React.MutableRefObject<(() => void) | null>;
  spreadOffsetsRef: React.MutableRefObject<Map<string, { x: number; y: number }>>;
  setIsLoading: (v: boolean) => void;
  setLayoutPositions: (positions: ReadonlyMap<string, { x: number; y: number }>) => void;
  setHoveredNodeId: (v: string | null) => void;
  setSelectedNodeId: (v: string | null) => void;
  setZoom: (v: number) => void;
  setOffsetX: (v: number) => void;
  setOffsetY: (v: number) => void;
  setTooltipNode: (v: GraphNode | null) => void;
  setTooltipPos: (v: { x: number; y: number }) => void;
  nodeMap: Map<string, GraphNode>;
  activeDomains: Set<string>;
  nodeDomainMap: Map<string, string>;
  renderConfig: RenderConfig;
  highlightState: HighlightState;
  hoveredNodeId: string | null;
  selectedNodeId: string | null;
  reducedMotion: boolean;
  crossDomainOnly: boolean;
  searchMatchedIds: Set<string>;
  fitScaleMultiplier?: number;
  /** Build-time layout of the full graph; used only when it covers exactly these nodes. */
  initialPositions?: ReadonlyMap<string, { x: number; y: number }>;
};

export function useGraphRenderer(
  nodes: GraphNode[],
  edges: GraphEdge[],
  initialFocus: string | undefined,
  positionOverride: Map<string, { x: number; y: number }> | undefined,
  nodeDepth: ReadonlyMap<string, number> | undefined,
  nodeImportance: ReadonlyMap<string, number> | undefined,
  guides: readonly RenderGuide[] | undefined,
  layoutConfig: Partial<LayoutConfig> | undefined,
  onNodeClick: ((node: GraphNode) => void) | undefined,
  onNodeHover: ((node: GraphNode | null) => void) | undefined,
  deps: RendererDeps
) {
  const {
    canvasRef,
    containerRef,
    rendererRef,
    layoutRef,
    positionsRef,
    animFrameRef,
    cancelAnimRef,
    spreadOffsetsRef,
    setIsLoading,
    setLayoutPositions,
    setHoveredNodeId,
    setSelectedNodeId,
    setZoom,
    setOffsetX,
    setOffsetY,
    setTooltipNode,
    setTooltipPos,
    nodeMap,
    activeDomains,
    nodeDomainMap,
    renderConfig,
    highlightState,
    hoveredNodeId,
    selectedNodeId,
    reducedMotion,
    crossDomainOnly,
    searchMatchedIds,
    fitScaleMultiplier = 1,
    initialPositions,
  } = deps;
  const cancelFocusRef = useRef<(() => void) | null>(null);
  const initialPositionsRef = useRef(initialPositions);
  const crossDomainOnlyRef = useRef(crossDomainOnly);
  const reducedMotionRef = useRef(reducedMotion);
  const onNodeClickRef = useRef(onNodeClick);
  const onNodeHoverRef = useRef(onNodeHover);
  reducedMotionRef.current = reducedMotion;
  crossDomainOnlyRef.current = crossDomainOnly;
  onNodeClickRef.current = onNodeClick;
  onNodeHoverRef.current = onNodeHover;
  initialPositionsRef.current = initialPositions;
  const positionOverrideRef = useRef(positionOverride);
  const nodeDepthRef = useRef(nodeDepth);
  const nodeImportanceRef = useRef(nodeImportance);
  const guidesRef = useRef(guides);
  const appliedOverrideRef = useRef(positionOverride);
  positionOverrideRef.current = positionOverride;
  nodeDepthRef.current = nodeDepth;
  nodeImportanceRef.current = nodeImportance;
  guidesRef.current = guides;
  const hasPositionOverride = positionOverride !== undefined;

  const pushRenderData = useCallback(() => {
    const renderer = rendererRef.current;
    if (!renderer) return;
    const rNodes = toRenderNodes(
      nodes,
      positionsRef.current,
      hoveredNodeId,
      selectedNodeId,
      activeDomains,
      spreadOffsetsRef.current,
      searchMatchedIds,
      nodeDepth,
      nodeImportance
    );
    const rEdges = toRenderEdges(
      edges,
      positionsRef.current,
      activeDomains,
      nodeDomainMap,
      nodeDepth,
      nodeImportance,
      spreadOffsetsRef.current
    );
    renderer.render(rNodes, rEdges);
    renderer.setHighlight(highlightState);
  }, [
    nodes,
    edges,
    hoveredNodeId,
    selectedNodeId,
    activeDomains,
    nodeDomainMap,
    highlightState,
    rendererRef,
    positionsRef,
    spreadOffsetsRef,
    searchMatchedIds,
    nodeDepth,
    nodeImportance,
  ]);
  // Layout may finish after filters, search or selection have changed. Its
  // first frame must use the current view, just like subsequent updates do.
  const pushRenderDataRef = useRef(pushRenderData);
  pushRenderDataRef.current = pushRenderData;

  useEffect(() => {
    pushRenderData();
  }, [pushRenderData]);

  useEffect(() => {
    if (spreadOffsetsRef.current.size) {
      spreadOffsetsRef.current = new Map();
      pushRenderDataRef.current();
    }
    if (!selectedNodeId) return;

    const selectedPos = positionsRef.current.get(selectedNodeId);
    if (!selectedPos) return;

    const connected = new Set<string>();
    for (const edge of edges) {
      if (edge.source === selectedNodeId) connected.add(edge.target);
      if (edge.target === selectedNodeId) connected.add(edge.source);
    }
    if (connected.size === 0) return;

    const SPREAD_DISTANCE = 40;
    const targetOffsets = new Map<string, { x: number; y: number }>();
    for (const id of connected) {
      const pos = positionsRef.current.get(id);
      if (!pos) continue;
      const dx = pos.x - selectedPos.x;
      const dy = pos.y - selectedPos.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      targetOffsets.set(id, {
        x: (dx / dist) * SPREAD_DISTANCE,
        y: (dy / dist) * SPREAD_DISTANCE,
      });
    }

    const startOffsets = new Map<string, { x: number; y: number }>();
    for (const [id] of targetOffsets) {
      startOffsets.set(id, { x: 0, y: 0 });
    }

    // Cancelled on re-run so a stale spread for the previous selection can't
    // keep painting over the new one (or over a cleared selection).
    const cancelSpread = animateNodePositions(startOffsets, targetOffsets, 300, (offsets) => {
      spreadOffsetsRef.current = offsets;
      pushRenderDataRef.current();
    });
    return cancelSpread;
  }, [selectedNodeId, edges, spreadOffsetsRef, positionsRef, positionOverride]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Only a fresh force layout reads these; the build-time layout skips them.
    let layoutInputs: {
      nodes: ReturnType<typeof buildLayoutNodes>;
      edges: ReturnType<typeof buildLayoutEdges>;
    } | null = null;
    const getLayoutInputs = () =>
      (layoutInputs ??= { nodes: buildLayoutNodes(nodes), edges: buildLayoutEdges(edges) });

    setIsLoading(true);
    setTooltipNode(null);

    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;
    let resizeFrame = 0;
    let tooltipTimer: number | undefined;

    const initRenderer = (positions: Map<string, { x: number; y: number }>) => {
      if (cancelled) return;
      const currentOverride = positionOverrideRef.current;
      const finalPositions = currentOverride ?? positions;
      setLayoutPositions(finalPositions);
      appliedOverrideRef.current = currentOverride;

      const renderer = new GraphRendererClass(canvas, renderConfig);
      rendererRef.current = renderer;
      renderer.setCrossDomainOnly(crossDomainOnlyRef.current);
      renderer.setReducedMotion(reducedMotionRef.current);
      renderer.setGuides(guidesRef.current ?? []);

      renderer.setCallbacks({
        onNodeHover: (renderNode) => {
          const id = renderNode?.id ?? null;
          setHoveredNodeId(id);
          onNodeHoverRef.current?.(id ? (nodeMap.get(id) ?? null) : null);
        },
        onNodeSelect: (renderNode) => {
          cancelFocusRef.current?.();
          const id = renderNode?.id ?? null;
          setSelectedNodeId(id);
          if (id && onNodeClickRef.current) {
            const node = nodeMap.get(id);
            if (node) onNodeClickRef.current(node);
          }
        },
        onPan: (ox, oy) => {
          cancelFocusRef.current?.();
          setOffsetX(ox);
          setOffsetY(oy);
        },
        onZoom: (scale, ox, oy) => {
          cancelFocusRef.current?.();
          setZoom(scale);
          setOffsetX(ox);
          setOffsetY(oy);
        },
        onLongPress: (renderNode, screenX, screenY) => {
          const id = renderNode?.id ?? null;
          if (id) {
            const node = nodeMap.get(id);
            if (node) {
              window.clearTimeout(tooltipTimer);
              setTooltipNode(node);
              setTooltipPos({ x: screenX, y: screenY });
              tooltipTimer = window.setTimeout(() => {
                tooltipTimer = undefined;
                setTooltipNode(null);
              }, 3000);
            }
          }
        },
        onDoubleTap: (renderNode) => {
          cancelFocusRef.current?.();
          const id = renderNode?.id ?? null;
          if (id) {
            const pos = positionsRef.current.get(id);
            const container = containerRef.current;
            if (pos && container) {
              const targetScale = 1.5;
              const nextOffsetX = container.clientWidth / 2 - pos.x * targetScale;
              const nextOffsetY = container.clientHeight / 2 - pos.y * targetScale;
              renderer.setTransform(targetScale, nextOffsetX, nextOffsetY);
              setZoom(targetScale);
              setOffsetX(nextOffsetX);
              setOffsetY(nextOffsetY);
            }
            setSelectedNodeId(id);
            setTooltipNode(null);
          }
        },
      });

      const fitGraphToView = () => {
        const container = containerRef.current;
        if (!container) return;

        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;
        for (const pos of finalPositions.values()) {
          minX = Math.min(minX, pos.x);
          minY = Math.min(minY, pos.y);
          maxX = Math.max(maxX, pos.x);
          maxY = Math.max(maxY, pos.y);
        }
        if (!Number.isFinite(minX)) return;

        const width = container.clientWidth;
        const height = container.clientHeight;
        const isSmallScreen = width < 640;
        const paddingLeft = isSmallScreen ? 72 : 80;
        const paddingRight = isSmallScreen ? 72 : 80;
        const paddingTop = isSmallScreen ? 60 : 80;
        const paddingBottom = isSmallScreen ? 150 : 80;
        const availableWidth = width - paddingLeft - paddingRight;
        const availableHeight = height - paddingTop - paddingBottom;
        const scale = Math.max(
          MIN_SCALE,
          Math.min(
            Math.min(
              availableWidth / Math.max(maxX - minX, 1),
              availableHeight / Math.max(maxY - minY, 1)
            ) * fitScaleMultiplier,
            1.2
          )
        );
        const centerX = (minX + maxX) / 2;
        const centerY = (minY + maxY) / 2;
        const offsetX = paddingLeft + availableWidth / 2 - centerX * scale;
        const offsetY = paddingTop + availableHeight / 2 - centerY * scale;
        renderer.setTransform(scale, offsetX, offsetY);
        setZoom(scale);
        setOffsetX(offsetX);
        setOffsetY(offsetY);
      };

      // Deterministic layouts already know their full bounds. Fit them before
      // entrance animation so the staged map never flashes or settles off-screen.
      if (currentOverride && !initialFocus) {
        fitGraphToView();
        const container = containerRef.current;
        if (container && typeof ResizeObserver !== "undefined") {
          resizeObserver = new ResizeObserver(() => {
            cancelAnimationFrame(resizeFrame);
            resizeFrame = requestAnimationFrame(fitGraphToView);
          });
          resizeObserver.observe(container);
        }
      }

      const nodesByDomain = new Map<string, string[]>();
      for (const node of nodes) {
        if (!nodesByDomain.has(node.domain)) nodesByDomain.set(node.domain, []);
        nodesByDomain.get(node.domain)!.push(node.id);
      }

      const completeInitialRender = () => {
        if (cancelled) return;
        positionsRef.current = finalPositions;
        pushRenderDataRef.current();

        if (initialFocus) {
          const pos = finalPositions.get(initialFocus);
          if (pos) {
            const container = containerRef.current;
            if (container) {
              const w = container.clientWidth;
              const h = container.clientHeight;
              const targetScale = 1.5;
              cancelFocusRef.current = animateFocus(
                { scale: 1, offsetX: 0, offsetY: 0 },
                pos,
                targetScale,
                400,
                { width: w, height: h },
                (t) => {
                  renderer.setTransform(t.scale, t.offsetX, t.offsetY);
                  setZoom(t.scale);
                  setOffsetX(t.offsetX);
                  setOffsetY(t.offsetY);
                }
              );
              setSelectedNodeId(initialFocus);
            }
          }
        } else {
          fitGraphToView();
        }
      };

      // Rebuilding thousands of render objects and repainting the full canvas on
      // every entrance frame creates long tasks. Dense graphs become interactive
      // sooner with one complete frame; filtered views retain the staged reveal.
      if (!shouldAnimateGraphEntrance(nodes.length, edges.length, reducedMotionRef.current)) {
        completeInitialRender();
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
      let hasCompletedEntrance = false;
      const cancelEntrance = animateEntrance(
        nodesByDomain,
        finalPositions,
        600,
        120,
        (posMap, alphas) => {
          if (cancelled) return;
          positionsRef.current = posMap;
          const rNodes = toRenderNodes(
            nodes,
            posMap,
            null,
            null,
            activeDomains,
            undefined,
            undefined,
            nodeDepthRef.current,
            nodeImportanceRef.current
          ).map((node) => ({
            ...node,
            alpha: node.alpha * (alphas.get(node.id) ?? 0),
          }));
          const rEdges = toRenderEdges(
            edges,
            posMap,
            activeDomains,
            nodeDomainMap,
            nodeDepthRef.current,
            nodeImportanceRef.current
          );
          renderer.render(rNodes, rEdges);
        },
        () => {
          hasCompletedEntrance = true;
          completeInitialRender();
        }
      );
      if (!hasCompletedEntrance) {
        cancelAnimRef.current = () => {
          cancelEntrance();
          if (cancelled || hasCompletedEntrance) return;
          hasCompletedEntrance = true;
          positionsRef.current = finalPositions;
          if (!currentOverride && !initialFocus) fitGraphToView();
        };
      }
    };

    const runSync = async () => {
      const { ForceLayout: ForceLayoutClass } = await import("@/lib/graph-engine");
      if (cancelled) return;
      const layout = new ForceLayoutClass(
        getLayoutInputs().nodes,
        getLayoutInputs().edges,
        layoutConfig
      );
      layoutRef.current = layout;
      layout.runToStability();
      initRenderer(layout.getPositions());
    };

    // The build-time layout is the same deterministic force layout the worker
    // would compute, but it is only valid for the full, unclustered graph.
    const prebuilt = initialPositionsRef.current;
    const prebuiltFits =
      prebuilt !== undefined &&
      layoutConfig === undefined &&
      prebuilt.size === nodes.length &&
      nodes.every((node) => prebuilt.has(node.id));

    let worker: Worker | null = null;
    let deadline: number | undefined;
    const retireWorker = () => {
      window.clearTimeout(deadline);
      worker?.terminate();
      worker = null;
    };
    const fallback = () => {
      if (!worker || cancelled) return;
      retireWorker();
      void runSync();
    };
    if (positionOverrideRef.current) {
      initRenderer(positionOverrideRef.current);
    } else if (prebuiltFits) {
      initRenderer(new Map(prebuilt));
      // Layout goes to the Worker regardless of motion preference: reduced
      // motion only skips the entrance animation, and a synchronous
      // runToStability() on 3.5k nodes freezes the main thread for seconds.
    } else if (typeof Worker !== "undefined") {
      try {
        worker = new Worker(
          new URL("../../../lib/graph-engine/force-layout.worker.ts", import.meta.url)
        );
        const requestId = ++layoutRequestSeq;
        worker.onmessage = (
          e: MessageEvent<{
            type: string;
            id?: number;
            positions: [string, { x: number; y: number }][];
          }>
        ) => {
          if (worker && !cancelled && e.data.type === "result" && e.data.id === requestId) {
            retireWorker();
            const positions = new Map(e.data.positions);
            initRenderer(positions);
          }
        };
        worker.onerror = (event) => {
          // Don't let the ErrorEvent bubble to the global handler (the dev
          // overlay renders it as `[object Event]`); fall back to sync layout.
          event.preventDefault();
          fallback();
        };
        worker.onmessageerror = fallback;
        deadline = window.setTimeout(fallback, 30_000);
        worker.postMessage({
          type: "run",
          id: requestId,
          nodes: getLayoutInputs().nodes,
          edges: getLayoutInputs().edges,
          config: layoutConfig,
        });
      } catch {
        retireWorker();
        void runSync();
      }
    } else {
      runSync();
    }

    const currentAnimFrame = animFrameRef.current;
    return () => {
      // Stops a late worker result or the async sync-layout fallback from
      // building a second renderer on a canvas this effect no longer owns.
      cancelled = true;
      cancelFocusRef.current?.();
      cancelFocusRef.current = null;

      cancelAnimationFrame(currentAnimFrame);
      cancelAnimRef.current?.();
      cancelAnimRef.current = null;
      window.clearTimeout(tooltipTimer);
      cancelAnimationFrame(resizeFrame);
      resizeObserver?.disconnect();
      retireWorker();
      rendererRef.current?.destroy();
      rendererRef.current = null;
      layoutRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes, edges, fitScaleMultiplier, hasPositionOverride, layoutConfig]);

  useEffect(() => {
    rendererRef.current?.setCrossDomainOnly(crossDomainOnly);
  }, [crossDomainOnly, rendererRef]);

  useEffect(() => {
    rendererRef.current?.setConfig(renderConfig);
  }, [renderConfig, rendererRef]);

  useEffect(() => {
    rendererRef.current?.setReducedMotion(reducedMotion);
  }, [reducedMotion, rendererRef]);

  useEffect(() => {
    const renderer = rendererRef.current;
    if (!renderer) return;
    renderer.setGuides(guides ?? []);
  }, [guides, rendererRef]);

  useEffect(() => {
    const renderer = rendererRef.current;
    if (!renderer || !positionOverride || positionOverride === appliedOverrideRef.current) {
      return;
    }

    appliedOverrideRef.current = positionOverride;
    setLayoutPositions(positionOverride);
    cancelFocusRef.current?.();
    const startPositions = new Map(positionsRef.current);
    cancelAnimRef.current?.();
    const applyPositions = (positions: Map<string, { x: number; y: number }>) => {
      positionsRef.current = positions;
      pushRenderDataRef.current();
    };

    if (reducedMotion) {
      applyPositions(new Map(positionOverride));
      return;
    }

    const cancelRotation = animateNodePositions(
      startPositions,
      positionOverride,
      280,
      applyPositions,
      () => applyPositions(positionOverride)
    );
    cancelAnimRef.current = () => {
      cancelRotation();
      // The URL and minimap already show the new orientation when a filter takes over.
      positionsRef.current = positionOverride;
    };
  }, [
    cancelAnimRef,
    positionOverride,
    positionsRef,
    reducedMotion,
    rendererRef,
    setLayoutPositions,
  ]);

  return { pushRenderData, cancelFocusRef };
}
