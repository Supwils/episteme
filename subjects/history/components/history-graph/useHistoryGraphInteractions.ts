"use client";

import { useCallback } from "react";
import { animateFocus } from "@/lib/graph-engine";
import type { HistoryGraphState } from "./useHistoryGraphState";

export function useHistoryGraphInteractions(state: HistoryGraphState) {
  const {
    rendererRef,
    containerRef,
    positionsRef,
    viewport,
    applyViewport,
    cancelFocus,
    focusAnimation,
    setSelectedNodeId,
    setSearchQuery,
  } = state;

  const handleSearchSelect = useCallback(
    (nodeId: string) => {
      setSelectedNodeId(nodeId);
      setSearchQuery("");
      const pos = positionsRef.current.get(nodeId);
      const renderer = rendererRef.current;
      const container = containerRef.current;
      if (pos && renderer && container) {
        const w = container.clientWidth;
        const h = container.clientHeight;
        const targetScale = 1.5;
        cancelFocus();
        focusAnimation.current = animateFocus(
          viewport.current,
          pos,
          targetScale,
          400,
          { width: w, height: h },
          (t) => applyViewport(t.scale, t.offsetX, t.offsetY)
        );
      }
    },
    [
      setSelectedNodeId,
      setSearchQuery,
      positionsRef,
      rendererRef,
      containerRef,
      cancelFocus,
      focusAnimation,
      viewport,
      applyViewport,
    ]
  );

  const zoomBy = useCallback(
    (factor: number) => {
      const container = containerRef.current;
      if (!rendererRef.current || !container) return;
      cancelFocus();
      const { scale, offsetX, offsetY } = viewport.current;
      const next = Math.max(0.05, Math.min(5, scale * factor));
      const cx = container.clientWidth / 2;
      const cy = container.clientHeight / 2;
      applyViewport(
        next,
        cx - ((cx - offsetX) * next) / scale,
        cy - ((cy - offsetY) * next) / scale
      );
    },
    [rendererRef, containerRef, cancelFocus, viewport, applyViewport]
  );

  const handleFitToScreen = useCallback(() => {
    const renderer = rendererRef.current;
    const container = containerRef.current;
    if (!renderer || !container) return;
    const positions = positionsRef.current;
    if (positions.size === 0) return;

    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;
    for (const pos of positions.values()) {
      if (pos.x < minX) minX = pos.x;
      if (pos.x > maxX) maxX = pos.x;
      if (pos.y < minY) minY = pos.y;
      if (pos.y > maxY) maxY = pos.y;
    }
    const pad = 100;
    const w = container.clientWidth;
    const h = container.clientHeight;
    const worldW = maxX - minX + pad * 2;
    const worldH = maxY - minY + pad * 2;
    const newScale = Math.min(w / worldW, h / worldH, 2);
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    const newOX = w / 2 - centerX * newScale;
    const newOY = h / 2 - centerY * newScale;
    cancelFocus();
    applyViewport(newScale, newOX, newOY);
  }, [rendererRef, containerRef, positionsRef, cancelFocus, applyViewport]);

  const handleDetailNodeClick = useCallback(
    (nodeId: string) => {
      setSelectedNodeId(nodeId);
      const pos = positionsRef.current.get(nodeId);
      const renderer = rendererRef.current;
      const container = containerRef.current;
      if (pos && renderer && container) {
        const w = container.clientWidth;
        const h = container.clientHeight;
        const targetScale = 1.5;
        cancelFocus();
        applyViewport(targetScale, w / 2 - pos.x * targetScale, h / 2 - pos.y * targetScale);
      }
    },
    [setSelectedNodeId, positionsRef, rendererRef, containerRef, cancelFocus, applyViewport]
  );

  return {
    handleSearchSelect,
    handleZoomIn: () => zoomBy(1.2),
    handleZoomOut: () => zoomBy(1 / 1.2),
    handleFitToScreen,
    handleDetailNodeClick,
  };
}
