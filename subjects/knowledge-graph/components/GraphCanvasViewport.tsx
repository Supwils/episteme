"use client";

import { clsx } from "clsx";
import type { KnowledgeLevel } from "@/lib/knowledge-levels";
import type { GraphLayoutMode } from "../lib/cognitive-layout";
import { rotationForSpatialDomain } from "../lib/spatial-layout";
import type { GraphScene } from "../hooks/useGraphScene";
import type { SpatialDomainSummary } from "../lib/spatial-aggregation";
import type { useGraphState } from "../hooks/useGraphState";
import type { useGraphInteractions } from "../hooks/useGraphInteractions";
import { GraphMinimap } from "./GraphMinimap";
import { GraphTooltip } from "./GraphTooltip";
import { GraphOnboardingHint } from "./GraphOnboardingHint";
import { CognitiveLevelAxis } from "./CognitiveLevelAxis";
import { SpatialGraphControls } from "./SpatialGraphControls";
import { SpatialClusterSummary } from "./SpatialClusterSummary";

type ViewportProps = {
  state: Pick<
    ReturnType<typeof useGraphState>,
    | "activeDomains"
    | "canvasRef"
    | "containerRef"
    | "filteredEdges"
    | "filteredNodes"
    | "hoveredNodeConnectedCount"
    | "hoveredNodeId"
    | "isLoading"
    | "minimapNodes"
    | "nodeMap"
    | "selectedNodeId"
    | "setShowMinimap"
    | "showMinimap"
    | "tooltipNode"
    | "tooltipPos"
    | "viewport"
    | "worldBounds"
  >;
  interactions: Pick<
    ReturnType<typeof useGraphInteractions>,
    | "handleCanvasBlur"
    | "handleCanvasFocus"
    | "handleCanvasKeyDown"
    | "handleFitToScreen"
    | "handleMinimapNavigate"
    | "handleSearchSelect"
    | "handleZoomIn"
    | "handleZoomOut"
  >;
  layoutMode: GraphLayoutMode;
  knowledgeLevel: KnowledgeLevel | null;
  isMobile: boolean;
  reducedMotion: boolean;
  spatialProjection: GraphScene["spatialProjection"];
  spatialSummary: SpatialDomainSummary | null;
  spatialMinimap: {
    nodes: { x: number; y: number; domain: string }[];
    bounds: { minX: number; maxX: number; minY: number; maxY: number };
  } | null;
  spatialRotation: number;
  spatialLevel: KnowledgeLevel | null;
  setSpatialRotation: (rotation: number) => void;
  handleSpatialLevelChange: (level: KnowledgeLevel | null) => void;
  legend: React.ReactNode;
};

export function GraphCanvasViewport({
  state,
  interactions,
  layoutMode,
  knowledgeLevel,
  isMobile,
  reducedMotion,
  spatialProjection,
  spatialSummary,
  spatialMinimap,
  spatialRotation,
  spatialLevel,
  setSpatialRotation,
  handleSpatialLevelChange,
  legend,
}: ViewportProps) {
  const { filteredNodes, filteredEdges } = state;

  return (
    <div
      ref={state.containerRef}
      className="relative isolate flex-1 overflow-hidden"
      role="application"
      aria-label="知识图谱可视化区域"
      aria-roledescription="交互式知识图谱"
    >
      {layoutMode === "cognitive" ? (
        <CognitiveLevelAxis activeLevel={knowledgeLevel} isMobile={isMobile} />
      ) : null}
      {spatialProjection ? (
        <>
          <SpatialGraphControls
            rotation={spatialRotation}
            frontDomainId={spatialProjection.frontDomainId}
            activeDomains={state.activeDomains}
            onRotationChange={setSpatialRotation}
            onFocusDomain={(domainId) => setSpatialRotation(rotationForSpatialDomain(domainId))}
            isMobile={isMobile}
          />
          {spatialSummary ? (
            <SpatialClusterSummary
              summary={spatialSummary}
              selectedLevel={spatialLevel}
              onLevelSelect={handleSpatialLevelChange}
              onNodeFocus={interactions.handleSearchSelect}
              isMobile={isMobile}
            />
          ) : null}
        </>
      ) : null}
      <canvas
        ref={state.canvasRef}
        className="absolute inset-0 h-full w-full"
        style={{ touchAction: "none" }}
        tabIndex={0}
        role="img"
        aria-label={`知识图谱，当前筛选包含 ${filteredNodes.length} 个节点和 ${filteredEdges.length} 条边。使用方向键浏览节点，回车键查看详情，斜杠键搜索。`}
        onKeyDown={interactions.handleCanvasKeyDown}
        onFocus={interactions.handleCanvasFocus}
        onBlur={interactions.handleCanvasBlur}
      />

      {state.isLoading && (
        <div className="bg-bg-overlay absolute inset-0 z-30 flex items-center justify-center backdrop-blur-sm">
          <div
            className="flex flex-col items-center gap-3"
            style={{
              animation: reducedMotion ? "none" : "kg-fade-in 0.3s ease-out forwards",
              opacity: reducedMotion ? 1 : 0,
            }}
          >
            <div
              className={clsx(
                "border-border-faint border-t-accent-gold h-8 w-8 rounded-full border-2",
                !reducedMotion && "animate-spin"
              )}
            />
            <p className="text-fg-muted text-sm">正在计算力导向布局…</p>
          </div>
        </div>
      )}

      <GraphTooltip
        node={
          state.tooltipNode ??
          (!state.selectedNodeId && state.hoveredNodeId
            ? (state.nodeMap.get(state.hoveredNodeId) ?? null)
            : null)
        }
        position={state.tooltipNode ? state.tooltipPos : null}
        connectedCount={state.hoveredNodeConnectedCount}
      />

      {!state.isLoading &&
        (filteredNodes.length ? (
          <GraphOnboardingHint />
        ) : (
          <p className="text-fg-muted pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 text-center text-sm">
            当前筛选下没有节点。试试调整学科、节点类型或认知阶段。
          </p>
        ))}

      {!state.isLoading && (
        <div className={clsx("absolute z-20", "bottom-4 left-4", "md:bottom-4 md:left-4")}>
          {isMobile ? (
            <button
              type="button"
              onClick={() => state.setShowMinimap((v) => !v)}
              className="border-border-faint bg-bg-floating/80 text-fg-muted mb-2 flex h-11 w-11 items-center justify-center rounded-lg border backdrop-blur-xl md:h-8 md:w-8"
              aria-label={state.showMinimap ? "隐藏小地图" : "显示小地图"}
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-4 w-4"
              >
                <rect x="2" y="2" width="12" height="12" rx="1.5" />
                <rect x="5" y="5" width="6" height="4" rx="0.5" />
              </svg>
            </button>
          ) : null}
          {(state.showMinimap || !isMobile) && (
            <GraphMinimap
              nodes={spatialMinimap?.nodes ?? state.minimapNodes}
              viewport={state.viewport}
              worldBounds={spatialMinimap?.bounds ?? state.worldBounds}
              onNavigate={interactions.handleMinimapNavigate}
            />
          )}
        </div>
      )}

      {!isMobile && !state.isLoading && (
        <details className="kg-legend absolute right-4 bottom-4 z-20">
          <summary>
            {filteredNodes.length} 个节点 · {filteredEdges.length} 条关系
            <span aria-hidden="true">图例</span>
          </summary>
          {legend}
        </details>
      )}

      {isMobile && !state.isLoading && (
        <div className="absolute right-4 bottom-4 z-20 flex flex-col gap-2">
          <button
            type="button"
            onClick={interactions.handleZoomIn}
            className="border-border-faint bg-bg-floating/80 text-fg-muted hover:text-fg-primary flex h-9 w-9 items-center justify-center rounded-lg border backdrop-blur-xl transition-colors"
            aria-label="放大"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-4 w-4"
            >
              <path d="M8 4v8M4 8h8" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={interactions.handleZoomOut}
            className="border-border-faint bg-bg-floating/80 text-fg-muted hover:text-fg-primary flex h-9 w-9 items-center justify-center rounded-lg border backdrop-blur-xl transition-colors"
            aria-label="缩小"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-4 w-4"
            >
              <path d="M4 8h8" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={interactions.handleFitToScreen}
            className="border-border-faint bg-bg-floating/80 text-fg-muted hover:text-fg-primary flex h-9 w-9 items-center justify-center rounded-lg border backdrop-blur-xl transition-colors"
            aria-label="适应屏幕"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-4 w-4"
            >
              <rect x="3" y="3" width="10" height="10" rx="1.5" />
              <path
                d="M3 6V4a1 1 0 011-1h2M10 3h2a1 1 0 011 1v2M13 10v2a1 1 0 01-1 1h-2M6 13H4a1 1 0 01-1-1v-2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
