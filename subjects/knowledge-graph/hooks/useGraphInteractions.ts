"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { GraphNode, GraphEdge } from "../data/types";
import type { GraphRenderer } from "@/lib/graph-engine";
import { animateFocus, MIN_SCALE, MAX_SCALE } from "@/lib/graph-engine";
import { POINTER_X_VAR, POINTER_Y_VAR, toRenderNodes, toRenderEdges } from "../lib/constants";
import { buildPrimaryPrerequisitePath } from "../data/cognitive-metadata";

export function isFiniteTransform(scale: number, offsetX: number, offsetY: number): boolean {
  return (
    scale > 0 && Number.isFinite(scale) && Number.isFinite(offsetX) && Number.isFinite(offsetY)
  );
}

type InteractionDeps = {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  containerRef: React.RefObject<HTMLDivElement | null>;
  rendererRef: React.MutableRefObject<GraphRenderer | null>;
  positionsRef: React.MutableRefObject<Map<string, { x: number; y: number }>>;
  cancelFocusRef: React.MutableRefObject<(() => void) | null>;
  cancelAnimRef: React.MutableRefObject<(() => void) | null>;
  setHoveredNodeId: React.Dispatch<React.SetStateAction<string | null>>;
  setSelectedNodeId: (v: string | null) => void;
  setSearchQuery: (v: string) => void;
  setZoom: (v: number) => void;
  setOffsetX: (v: number) => void;
  setOffsetY: (v: number) => void;
  setShowMinimap: (v: boolean | ((prev: boolean) => boolean)) => void;
  nodeDomainMap: Map<string, string>;
  filteredNodes: GraphNode[];
  isMobile: boolean;
  stablePositions?: Map<string, { x: number; y: number }>;
  nodeDepth?: ReadonlyMap<string, number>;
  nodeImportance?: ReadonlyMap<string, number>;
  fitScaleMultiplier?: number;
};

export function useGraphInteractions(
  nodes: GraphNode[],
  edges: GraphEdge[],
  activeDomains: Set<string>,
  zoom: number,
  offsetX: number,
  offsetY: number,
  selectedNodeId: string | null,
  focusPrerequisitePath: boolean,
  deps: InteractionDeps
) {
  const {
    canvasRef,
    containerRef,
    rendererRef,
    positionsRef,
    cancelAnimRef,
    cancelFocusRef,
    setHoveredNodeId,
    setSelectedNodeId,
    setSearchQuery,
    setZoom,
    setOffsetX,
    setOffsetY,
    nodeDomainMap,
    filteredNodes,
    isMobile,
    stablePositions,
    nodeDepth,
    nodeImportance,
    fitScaleMultiplier = 1,
  } = deps;

  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null);
  const nodeIndexById = useMemo(
    () => new Map(filteredNodes.map((node, index) => [node.id, index])),
    [filteredNodes]
  );
  const focusedNodeIndex = focusedNodeId ? (nodeIndexById.get(focusedNodeId) ?? -1) : -1;

  useEffect(() => {
    if (!focusedNodeId || focusedNodeIndex >= 0) return;
    setFocusedNodeId(null);
    setHoveredNodeId((nodeId) => (nodeId === focusedNodeId ? null : nodeId));
  }, [focusedNodeId, focusedNodeIndex, setHoveredNodeId]);

  const getFocusTarget = useCallback(
    (nodeId: string) => {
      const focusPositions = stablePositions ?? positionsRef.current;
      const fallback = focusPositions.get(nodeId);
      const container = containerRef.current;
      if (!fallback || !container) return null;

      const pathIds = focusPrerequisitePath ? buildPrimaryPrerequisitePath(nodeId, nodes) : [];
      const pathPositions = pathIds.flatMap((id) => {
        const position = focusPositions.get(id);
        return position ? [position] : [];
      });
      if (pathPositions.length < 2) {
        return {
          position: fallback,
          scale: 1.5,
          viewport: { width: container.clientWidth, height: container.clientHeight },
        };
      }

      const minX = Math.min(...pathPositions.map((position) => position.x));
      const maxX = Math.max(...pathPositions.map((position) => position.x));
      const minY = Math.min(...pathPositions.map((position) => position.y));
      const maxY = Math.max(...pathPositions.map((position) => position.y));
      const availableWidth = isMobile
        ? container.clientWidth
        : Math.max(container.clientWidth - 440, 360);
      const availableHeight = container.clientHeight;
      const padding = isMobile ? 100 : 72;
      const scale = Math.max(
        MIN_SCALE,
        Math.min(
          (availableWidth - padding * 2) / Math.max(maxX - minX, 1),
          (availableHeight - padding * 2) / Math.max(maxY - minY, 1),
          1.1
        )
      );
      return {
        position: { x: (minX + maxX) / 2, y: (minY + maxY) / 2 },
        scale,
        viewport: { width: availableWidth, height: availableHeight },
      };
    },
    [containerRef, focusPrerequisitePath, isMobile, nodes, positionsRef, stablePositions]
  );

  const restoreStablePositions = useCallback(() => {
    const renderer = rendererRef.current;
    if (!stablePositions || !renderer) return;
    positionsRef.current = stablePositions;
    renderer.render(
      toRenderNodes(
        nodes,
        stablePositions,
        null,
        selectedNodeId,
        activeDomains,
        undefined,
        undefined,
        nodeDepth,
        nodeImportance
      ),
      toRenderEdges(edges, stablePositions, activeDomains, nodeDomainMap, nodeDepth, nodeImportance)
    );
  }, [
    activeDomains,
    edges,
    nodeDomainMap,
    nodeDepth,
    nodeImportance,
    nodes,
    positionsRef,
    rendererRef,
    selectedNodeId,
    stablePositions,
  ]);

  const handleSearchChange = useCallback(
    (query: string) => {
      setSearchQuery(query);
    },
    [setSearchQuery]
  );

  const focusNode = useCallback(
    (nodeId: string) => {
      const renderer = rendererRef.current;
      if (!renderer) return false;
      // Cancelling the entrance replaces its temporary positions with the final layout.
      cancelAnimRef.current?.();
      cancelAnimRef.current = null;
      const focusTarget = getFocusTarget(nodeId);
      if (!focusTarget) return false;
      restoreStablePositions();

      cancelFocusRef.current?.();
      cancelFocusRef.current = animateFocus(
        { scale: zoom, offsetX, offsetY },
        focusTarget.position,
        focusTarget.scale,
        400,
        focusTarget.viewport,
        (t) => {
          renderer.setTransform(t.scale, t.offsetX, t.offsetY);
          setZoom(t.scale);
          setOffsetX(t.offsetX);
          setOffsetY(t.offsetY);
        }
      );
      return true;
    },
    [
      zoom,
      offsetX,
      offsetY,
      rendererRef,
      cancelAnimRef,
      cancelFocusRef,
      setZoom,
      setOffsetX,
      setOffsetY,
      getFocusTarget,
      restoreStablePositions,
    ]
  );

  // Every programmatic transform goes through here so React's zoom/offset
  // state — which the next zoom step and the minimap read — never drifts from
  // what the renderer actually shows.
  const applyTransform = useCallback(
    (scale: number, nextOffsetX: number, nextOffsetY: number) => {
      const renderer = rendererRef.current;
      if (!renderer || !isFiniteTransform(scale, nextOffsetX, nextOffsetY)) return;
      cancelFocusRef.current?.();
      renderer.setTransform(scale, nextOffsetX, nextOffsetY);
      setZoom(scale);
      setOffsetX(nextOffsetX);
      setOffsetY(nextOffsetY);
    },
    [rendererRef, cancelFocusRef, setZoom, setOffsetX, setOffsetY]
  );

  const zoomAroundViewportCenter = useCallback(
    (nextScale: number) => {
      const container = containerRef.current;
      if (!container) return;
      const cx = container.clientWidth / 2;
      const cy = container.clientHeight / 2;
      const worldCX = (cx - offsetX) / zoom;
      const worldCY = (cy - offsetY) / zoom;
      applyTransform(nextScale, cx - worldCX * nextScale, cy - worldCY * nextScale);
    },
    [zoom, offsetX, offsetY, containerRef, applyTransform]
  );

  const handleZoomIn = useCallback(
    () => zoomAroundViewportCenter(Math.min(MAX_SCALE, zoom * 1.25)),
    [zoom, zoomAroundViewportCenter]
  );

  const handleZoomOut = useCallback(
    () => zoomAroundViewportCenter(Math.max(MIN_SCALE, zoom / 1.25)),
    [zoom, zoomAroundViewportCenter]
  );

  const handleFitToScreen = useCallback(() => {
    const renderer = rendererRef.current;
    const container = containerRef.current;
    if (!renderer || !container) return;

    const positions = positionsRef.current;
    if (positions.size === 0) return;

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    // Hidden subjects keep their place in the layout but must not shrink the view.
    for (const { id } of filteredNodes) {
      const pos = positions.get(id);
      if (!pos) continue;
      if (pos.x < minX) minX = pos.x;
      if (pos.x > maxX) maxX = pos.x;
      if (pos.y < minY) minY = pos.y;
      if (pos.y > maxY) maxY = pos.y;
    }

    if (minX === Infinity) return;

    const pad = 100;
    const worldW = maxX - minX + pad * 2 || 1;
    const worldH = maxY - minY + pad * 2 || 1;
    const w = container.clientWidth;
    const h = container.clientHeight;
    const scale = Math.max(
      MIN_SCALE,
      Math.min(Math.min(w / worldW, h / worldH) * fitScaleMultiplier, 2)
    );
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    applyTransform(scale, w / 2 - centerX * scale, h / 2 - centerY * scale);
  }, [applyTransform, containerRef, filteredNodes, fitScaleMultiplier, positionsRef, rendererRef]);

  const centerOn = useCallback(
    (worldX: number, worldY: number, scale: number) => {
      const container = containerRef.current;
      if (!container) return;
      applyTransform(
        scale,
        container.clientWidth / 2 - worldX * scale,
        container.clientHeight / 2 - worldY * scale
      );
    },
    [containerRef, applyTransform]
  );

  const handleMinimapNavigate = useCallback(
    (worldX: number, worldY: number) => centerOn(worldX, worldY, zoom),
    [zoom, centerOn]
  );

  const handleDetailPanelClose = useCallback(() => {
    setSelectedNodeId(null);
    canvasRef.current?.focus();
  }, [setSelectedNodeId, canvasRef]);

  const handleDetailNodeClick = useCallback(
    (nodeId: string) => {
      if (focusNode(nodeId)) setSelectedNodeId(nodeId);
    },
    [focusNode, setSelectedNodeId]
  );

  const handleSearchSelect = useCallback(
    (nodeId: string) => {
      setSelectedNodeId(nodeId);
      setSearchQuery("");
      focusNode(nodeId);
    },
    [focusNode, setSelectedNodeId, setSearchQuery]
  );

  const focusNodeByIndex = useCallback(
    (index: number) => {
      if (filteredNodes.length === 0) return;
      const clampedIndex =
        ((index % filteredNodes.length) + filteredNodes.length) % filteredNodes.length;
      const node = filteredNodes[clampedIndex]!;
      setFocusedNodeId(node.id);
      const pos = positionsRef.current.get(node.id);
      const renderer = rendererRef.current;
      if (!pos || !renderer) return;
      setHoveredNodeId(node.id);
      rendererRef.current?.render(
        toRenderNodes(
          nodes,
          positionsRef.current,
          node.id,
          selectedNodeId,
          activeDomains,
          undefined,
          undefined,
          nodeDepth,
          nodeImportance
        ),
        toRenderEdges(
          edges,
          positionsRef.current,
          activeDomains,
          nodeDomainMap,
          nodeDepth,
          nodeImportance
        )
      );
    },
    [
      filteredNodes,
      nodes,
      edges,
      selectedNodeId,
      activeDomains,
      nodeDomainMap,
      nodeDepth,
      nodeImportance,
      positionsRef,
      rendererRef,
      setHoveredNodeId,
    ]
  );

  const handleCanvasFocus = useCallback(() => {
    if (focusedNodeIndex < 0) focusNodeByIndex(0);
  }, [focusedNodeIndex, focusNodeByIndex]);

  const handleCanvasBlur = useCallback(() => {
    setFocusedNodeId(null);
    if (focusedNodeId) setHoveredNodeId((nodeId) => (nodeId === focusedNodeId ? null : nodeId));
  }, [focusedNodeId, setHoveredNodeId]);

  const handleCanvasKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "Escape") {
        e.preventDefault();
        if (selectedNodeId) {
          setSelectedNodeId(null);
        }
        setFocusedNodeId(null);
        setHoveredNodeId(null);
        return;
      }

      if (selectedNodeId) return;

      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
          e.preventDefault();
          focusNodeByIndex(focusedNodeIndex + 1);
          break;
        case "ArrowLeft":
        case "ArrowUp":
          e.preventDefault();
          focusNodeByIndex(focusedNodeIndex < 0 ? -1 : focusedNodeIndex - 1);
          break;
        case "Enter":
        case " ":
          e.preventDefault();
          if (focusedNodeIndex >= 0 && focusedNodeIndex < filteredNodes.length) {
            const node = filteredNodes[focusedNodeIndex];
            if (node) {
              setSelectedNodeId(node.id);
              const pos = positionsRef.current.get(node.id);
              if (pos) centerOn(pos.x, pos.y, 1.5);
            }
          }
          break;
      }
    },
    [
      selectedNodeId,
      focusedNodeIndex,
      filteredNodes,
      focusNodeByIndex,
      setSelectedNodeId,
      setHoveredNodeId,
      positionsRef,
      centerOn,
    ]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const onMouseMove = (e: MouseEvent) => {
      container.style.setProperty(POINTER_X_VAR, `${e.clientX}px`);
      container.style.setProperty(POINTER_Y_VAR, `${e.clientY}px`);
    };
    container.addEventListener("mousemove", onMouseMove);
    return () => container.removeEventListener("mousemove", onMouseMove);
  }, [containerRef]);

  return {
    focusedLabel: filteredNodes[focusedNodeIndex]?.label,
    handleSearchChange,
    handleSearchSelect,
    handleZoomIn,
    handleZoomOut,
    handleFitToScreen,
    handleMinimapNavigate,
    handleDetailPanelClose,
    handleDetailNodeClick,
    handleCanvasFocus,
    handleCanvasBlur,
    handleCanvasKeyDown,
  };
}
