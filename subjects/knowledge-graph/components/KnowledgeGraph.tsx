"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { GraphNode, GraphEdge } from "../data/types";
import { GraphFilterBar } from "./GraphFilterBar";
import { GraphLegend } from "./GraphLegend";
import { GraphDetailPanel } from "./GraphDetailPanel";
import { GraphA11yAnnouncer } from "./GraphA11yAnnouncer";
import { THOUGHT_TOURS } from "../data/thought-tours";
import { useGraphState, useIsMobile } from "../hooks/useGraphState";
import { useGraphViewState, useSpatialGraphViewSync } from "../hooks/useGraphViewState";
import { useGraphSelection } from "../hooks/useGraphSelection";
import { useGraphRouteNormalization, useGraphRouteFocus } from "../hooks/useGraphRouteSync";
import { useGraphScene } from "../hooks/useGraphScene";
import { buildSpatialMinimap } from "../lib/graph-scene-model";
import { buildSpatialDomainSummary } from "../lib/spatial-aggregation";
import { GraphCanvasViewport } from "./GraphCanvasViewport";
import { useGraphRenderer } from "../hooks/useGraphRenderer";
import { useGraphAnimations } from "../hooks/useGraphAnimations";
import { useGraphInteractions } from "../hooks/useGraphInteractions";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { useLocateByUrl } from "../hooks/useLocateByUrl";
import { type KnowledgeLevel } from "@/lib/knowledge-levels";
import type { GraphLayoutMode } from "../lib/cognitive-layout";
import { graphHref } from "../lib/graph-href";
import { parseGraphViewUrlState, writeGraphViewUrlState } from "../lib/graph-view-url-state";
import { CURATED_LEARNING_PATHS } from "../data/curated-learning-paths";
import { ConfluenceGraphNotice } from "./ConfluenceGraphNotice";
import type { KnowledgeFrontierStatus } from "@/lib/knowledge-frontier";
import { setKnowledgeNodeMastered } from "@/lib/knowledge-profile";

export type KnowledgeGraphProps = {
  nodes: GraphNode[];
  edges: GraphEdge[];
  onNodeClick?: (node: GraphNode) => void;
  onNodeHover?: (node: GraphNode | null) => void;
  initialFocus?: string;
  /** Called once, after the first layout has drawn. */
  onReady?: () => void;
  /** Build-time layout of the full graph (wire v4). */
  initialPositions?: ReadonlyMap<string, { x: number; y: number }>;
};

export function KnowledgeGraph({
  nodes,
  edges,
  onNodeClick,
  onNodeHover,
  initialFocus,
  onReady,
  initialPositions,
}: KnowledgeGraphProps) {
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const selection = useGraphSelection(nodes, searchParams);
  const {
    requestedFocusNodeId,
    requestedDomainId,
    frontier,
    activeConfluence,
    activeConfluenceNodeIds,
    activeConfluenceNodeIdSet,
    activeConfluenceEdgeKeys,
    activeCuratedPath,
    frontierStatus,
    frontierNodes,
    activeCuratedTraceNodes,
    knowledgeLevel,
  } = selection;
  const defaultLayoutMode: GraphLayoutMode = knowledgeLevel ? "cognitive" : "force";
  const [selectedType, setSelectedType] = useState<GraphNode["type"] | null>(null);
  useLocateByUrl(nodes, setSelectedType);
  const [crossDomainOnly, setCrossDomainOnly] = useState(false);
  const view = useGraphViewState(defaultLayoutMode);
  const {
    requestedGraphView,
    layoutMode,
    setLayoutMode,
    spatialRotation,
    setSpatialRotation,
    spatialLevel,
    setSpatialLevel,
    markAppliedView,
  } = view;
  const {
    cognitiveSubgraph,
    visibleNodes,
    visibleNodeIds,
    visibleEdges,
    spatialProjection,
    deterministicPositions,
    forceLayoutConfig,
    emphasizedNodeIds,
  } = useGraphScene({
    frontierNodes,
    edges,
    selectedType,
    knowledgeLevel,
    layoutMode,
    activeConfluence,
    activeConfluenceNodeIdSet,
    isMobile,
    spatialRotation,
    spatialLevel,
  });

  const state = useGraphState(
    visibleNodes,
    visibleEdges,
    isMobile,
    emphasizedNodeIds,
    activeConfluenceEdgeKeys,
    layoutMode === "cognitive" && !activeConfluence,
    crossDomainOnly
  );
  const selectedNodeId = state.selectedNodeId;
  const setSelectedNodeId = state.setSelectedNodeId;
  const setActiveDomains = state.setActiveDomains;
  const allNodeMap = useMemo(() => new Map(nodes.map((node) => [node.id, node])), [nodes]);
  const selectedFrontierState = selectedNodeId ? frontier.describe(selectedNodeId) : undefined;
  const selectedFrontierGapNodes = selectedFrontierState
    ? selectedFrontierState.gapIds
        .slice(0, 5)
        .flatMap((id) => (allNodeMap.has(id) ? [allNodeMap.get(id)!] : []))
    : [];
  useSpatialGraphViewSync(view, spatialProjection, reducedMotion);

  const { clearAppliedDomain, clearAppliedConfluence } = useGraphRouteNormalization({
    nodes,
    selection,
    requestedGraphView,
    setLayoutMode,
    activeDomains: state.activeDomains,
    setActiveDomains,
  });

  const { pushRenderData, cancelFocusRef } = useGraphRenderer(
    visibleNodes,
    visibleEdges,
    initialFocus,
    deterministicPositions,
    spatialProjection?.depthByNode,
    spatialProjection?.importanceByNode,
    spatialProjection?.guides,
    forceLayoutConfig,
    onNodeClick,
    onNodeHover,
    {
      canvasRef: state.canvasRef,
      containerRef: state.containerRef,
      rendererRef: state.rendererRef,
      layoutRef: state.layoutRef,
      positionsRef: state.positionsRef,
      animFrameRef: state.animFrameRef,
      cancelAnimRef: state.cancelAnimRef,
      spreadOffsetsRef: state.spreadOffsetsRef,
      setIsLoading: state.setIsLoading,
      setLayoutPositions: state.setLayoutPositions,
      setHoveredNodeId: state.setHoveredNodeId,
      setSelectedNodeId: state.setSelectedNodeId,
      setZoom: state.setZoom,
      setOffsetX: state.setOffsetX,
      setOffsetY: state.setOffsetY,
      setTooltipNode: state.setTooltipNode,
      setTooltipPos: state.setTooltipPos,
      nodeMap: state.nodeMap,
      activeDomains: state.activeDomains,
      nodeDomainMap: state.nodeDomainMap,
      renderConfig: state.renderConfig,
      highlightState: state.highlightState,
      hoveredNodeId: state.hoveredNodeId,
      selectedNodeId: state.selectedNodeId,
      reducedMotion: reducedMotion ?? false,
      crossDomainOnly,
      searchMatchedIds: state.searchMatchedIds,
      fitScaleMultiplier: layoutMode === "spatial" && isMobile ? 1.7 : 1,
      initialPositions,
    }
  );

  const { handleDomainToggle } = useGraphAnimations(
    visibleNodes,
    visibleEdges,
    state.hoveredNodeId,
    state.selectedNodeId,
    {
      activeDomains: state.activeDomains,
      spreadOffsetsRef: state.spreadOffsetsRef,
      rendererRef: state.rendererRef,
      layoutRef: state.layoutRef,
      positionsRef: state.positionsRef,
      animFrameRef: state.animFrameRef,
      cancelAnimRef: state.cancelAnimRef,
      setClusterMode: state.setClusterMode,
      nodeDomainMap: state.nodeDomainMap,
      pushRenderData,
      reducedMotion: reducedMotion ?? false,
      searchMatchedIds: state.searchMatchedIds,
      nodeDepth: spatialProjection?.depthByNode,
      nodeImportance: spatialProjection?.importanceByNode,
    }
  );

  const interactions = useGraphInteractions(
    visibleNodes,
    visibleEdges,
    state.activeDomains,
    state.zoom,
    state.offsetX,
    state.offsetY,
    state.selectedNodeId,
    layoutMode === "cognitive",
    {
      canvasRef: state.canvasRef,
      containerRef: state.containerRef,
      rendererRef: state.rendererRef,
      positionsRef: state.positionsRef,
      cancelAnimRef: state.cancelAnimRef,
      cancelFocusRef,
      setHoveredNodeId: state.setHoveredNodeId,
      setSelectedNodeId: state.setSelectedNodeId,
      setSearchQuery: state.setSearchQuery,
      setZoom: state.setZoom,
      setOffsetX: state.setOffsetX,
      setOffsetY: state.setOffsetY,
      setShowMinimap: state.setShowMinimap,
      nodeDomainMap: state.nodeDomainMap,
      filteredNodes: state.filteredNodes,
      isMobile,
      stablePositions: deterministicPositions,
      nodeDepth: spatialProjection?.depthByNode,
      nodeImportance: spatialProjection?.importanceByNode,
      fitScaleMultiplier: layoutMode === "spatial" && isMobile ? 1.7 : 1,
    }
  );
  const selectNode = interactions.handleSearchSelect;
  const focusCuratedPathTarget = useCallback(
    (nodeId: string) => {
      const node = allNodeMap.get(nodeId);
      if (!node || !visibleNodeIds.has(nodeId)) return;
      // An explicit link or tour step may bring a hidden domain back into view.
      setActiveDomains((current) =>
        current.has(node.domain) ? current : new Set([...current, node.domain])
      );
      selectNode(nodeId);
    },
    [allNodeMap, selectNode, setActiveDomains, visibleNodeIds]
  );
  const focusTourStep = useCallback(
    (nodeId: string) => {
      focusCuratedPathTarget(nodeId);
      if (isMobile) setSelectedNodeId(null);
    },
    [focusCuratedPathTarget, isMobile, setSelectedNodeId]
  );
  const fitToScreenRef = useRef(interactions.handleFitToScreen);
  fitToScreenRef.current = interactions.handleFitToScreen;

  useEffect(() => {
    if (layoutMode !== "cognitive" && layoutMode !== "spatial") return;
    const previousFocus = cancelFocusRef.current;
    const timeout = window.setTimeout(
      () => {
        if (cancelFocusRef.current === previousFocus) fitToScreenRef.current();
      },
      reducedMotion ? 0 : 320
    );
    return () => window.clearTimeout(timeout);
  }, [cancelFocusRef, isMobile, layoutMode, reducedMotion]);

  // Opened on one subject: fill the canvas with it instead of its corner of the whole.
  useEffect(() => {
    if (!requestedDomainId || requestedFocusNodeId || state.isLoading) return;
    const timeout = window.setTimeout(() => fitToScreenRef.current(), reducedMotion ? 0 : 320);
    return () => window.clearTimeout(timeout);
  }, [reducedMotion, requestedDomainId, requestedFocusNodeId, state.isLoading]);

  useGraphRouteFocus({
    nodes,
    selection,
    requestedGraphView,
    layoutMode,
    visibleNodeIds,
    isLoading: state.isLoading,
    focusCuratedPathTarget,
  });

  const handleCrossDomainToggle = () => {
    setCrossDomainOnly((current) => !current);
  };

  const handleKnowledgeLevelChange = (level: KnowledgeLevel | null) => {
    if (level) setLayoutMode("cognitive");
    let nextParams = new URLSearchParams(searchParams.toString());
    nextParams.delete("path");
    nextParams.delete("focus");
    nextParams.delete("confluence");
    if (
      ["curated-path", "continuum-node", "knowledge-confluence"].includes(
        nextParams.get("source") ?? ""
      )
    ) {
      nextParams.delete("source");
    }
    if (level) {
      nextParams.set("level", String(level));
      nextParams = writeGraphViewUrlState(nextParams, "cognitive", 0, null);
    } else {
      nextParams.delete("level");
    }
    router.push(graphHref(pathname, nextParams), { scroll: false });
  };

  const handleFrontierStatusChange = (status: KnowledgeFrontierStatus | null) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    setSelectedType(null);
    setSelectedNodeId(null);
    if (status) {
      nextParams.set("frontier", status);
      nextParams.delete("path");
      nextParams.delete("confluence");
      nextParams.delete("focus");
      nextParams.set("source", "knowledge-frontier");
    } else {
      nextParams.delete("frontier");
      if (nextParams.get("source") === "knowledge-frontier") nextParams.delete("source");
    }
    router.push(graphHref(pathname, nextParams), { scroll: false });
  };

  const handleCuratedPathChange = (pathId: string | null) => {
    let nextParams = new URLSearchParams(searchParams.toString());
    setSelectedType(null);
    if (pathId) {
      setLayoutMode("cognitive");
      nextParams.delete("focus");
      nextParams.delete("domain");
      nextParams.delete("confluence");
      nextParams.delete("frontier");
      nextParams.set("path", pathId);
      nextParams.set("level", "5");
      nextParams.set("source", "curated-path");
      nextParams = writeGraphViewUrlState(nextParams, "cognitive", 0, null);
    } else {
      nextParams.delete("path");
      if (nextParams.get("source") === "curated-path") nextParams.delete("source");
    }
    router.push(graphHref(pathname, nextParams), { scroll: false });
  };

  const handleLayoutModeChange = (mode: GraphLayoutMode) => {
    setLayoutMode(mode);
    const nextParams = writeGraphViewUrlState(
      new URLSearchParams(searchParams.toString()),
      mode,
      spatialRotation,
      mode === "spatial" ? (spatialProjection?.frontDomainId ?? null) : null,
      mode === "spatial" ? spatialLevel : null
    );
    if (
      mode !== "cognitive" &&
      mode !== "spatial" &&
      (activeCuratedPath || activeConfluence || requestedFocusNodeId)
    ) {
      nextParams.delete("path");
      nextParams.delete("focus");
      nextParams.delete("confluence");
      if (
        ["curated-path", "continuum-node", "knowledge-confluence"].includes(
          nextParams.get("source") ?? ""
        )
      ) {
        nextParams.delete("source");
      }
    }
    // A delayed navigation must not restore the view over a newer interaction.
    const nextView = parseGraphViewUrlState(nextParams);
    if (mode === "spatial") setSpatialRotation(nextView.spatialRotation);
    setSpatialLevel(nextView.spatialLevel);
    markAppliedView(nextParams);
    router.push(graphHref(pathname, nextParams), { scroll: false });
  };

  const handleSpatialLevelChange = (level: KnowledgeLevel | null) => {
    if (!spatialProjection) return;
    setSpatialLevel(level);
    const nextParams = writeGraphViewUrlState(
      new URLSearchParams(searchParams.toString()),
      "spatial",
      spatialRotation,
      spatialProjection.frontDomainId,
      level
    );
    markAppliedView(nextParams);
    router.push(`${pathname}?${nextParams.toString()}`, { scroll: false });
  };

  const handleConfluenceExit = () => {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.delete("confluence");
    nextParams.delete("focus");
    if (nextParams.get("source") === "knowledge-confluence") nextParams.delete("source");
    clearAppliedConfluence();
    setSelectedNodeId(null);
    router.push(graphHref(pathname, nextParams), { scroll: false });
  };

  const onDomainToggleWithAnimation = (domain: string) => {
    const prev = state.activeDomains;
    const next = new Set(prev);
    const isRemoving = next.has(domain);
    if (isRemoving) {
      if (next.size > 1) next.delete(domain);
    } else {
      next.add(domain);
    }
    state.setActiveDomains(next);
    handleDomainToggle(domain, prev, next);
    if (requestedDomainId) {
      const nextParams = new URLSearchParams(searchParams.toString());
      nextParams.delete("domain");
      if (nextParams.get("source") === "terrain-diagnostic") nextParams.delete("source");
      router.replace(graphHref(pathname, nextParams), { scroll: false });
      clearAppliedDomain();
    }
  };

  const spatialMinimap = useMemo(
    () => buildSpatialMinimap(state.filteredNodes, spatialProjection),
    [spatialProjection, state.filteredNodes]
  );
  const spatialSummary = useMemo(() => {
    if (!spatialProjection || !state.activeDomains.has(spatialProjection.frontDomainId))
      return null;
    return buildSpatialDomainSummary(
      state.filteredNodes,
      state.filteredEdges,
      spatialProjection.frontDomainId,
      spatialProjection.importanceByNode
    );
  }, [spatialProjection, state.activeDomains, state.filteredEdges, state.filteredNodes]);
  const { targetNodeIds } = cognitiveSubgraph;
  const visibleTargetCount = useMemo(() => {
    if (!knowledgeLevel) return 0;
    return state.filteredNodes.reduce((count, { id }) => count + Number(targetNodeIds.has(id)), 0);
  }, [knowledgeLevel, state.filteredNodes, targetNodeIds]);

  const readyReportedRef = useRef(false);
  useEffect(() => {
    if (state.isLoading || readyReportedRef.current) return;
    readyReportedRef.current = true;
    onReady?.();
  }, [state.isLoading, onReady]);

  return (
    <div className="bg-bg-deep text-fg-primary flex min-h-0 w-full flex-1 flex-col">
      <GraphA11yAnnouncer {...state.announcerProps} focusedLabel={interactions.focusedLabel} />

      <div className="border-border-faint bg-bg-base relative z-40 shrink-0 border-b px-3 py-2 sm:px-4">
        <GraphFilterBar
          activeDomains={state.activeDomains}
          onDomainToggle={onDomainToggleWithAnimation}
          selectedType={selectedType}
          onTypeChange={setSelectedType}
          knowledgeLevel={knowledgeLevel}
          onKnowledgeLevelChange={handleKnowledgeLevelChange}
          frontierStatus={frontierStatus}
          frontierSummary={frontier.summary}
          onFrontierStatusChange={handleFrontierStatusChange}
          searchQuery={state.searchQuery}
          onSearchChange={interactions.handleSearchChange}
          searchResults={state.searchResults}
          onSearchSelect={interactions.handleSearchSelect}
          zoom={state.zoom}
          onZoomIn={interactions.handleZoomIn}
          onZoomOut={interactions.handleZoomOut}
          onFitToScreen={interactions.handleFitToScreen}
          crossDomainOnly={crossDomainOnly}
          onCrossDomainToggle={handleCrossDomainToggle}
          layoutMode={layoutMode}
          onLayoutModeChange={handleLayoutModeChange}
          curatedPaths={CURATED_LEARNING_PATHS}
          activeCuratedPathId={activeCuratedPath?.id ?? null}
          onCuratedPathChange={handleCuratedPathChange}
          isMobile={isMobile}
          nodes={state.filteredNodes}
          pathStartId={state.pathStartId}
          pathEndId={state.pathEndId}
          pathEndpointsVisible={state.pathEndpointsVisible}
          pathResult={state.pathResult}
          onPathFind={state.handlePathFind}
          onPathClear={state.handlePathClear}
          nodeMap={state.nodeMap}
          edgeLabelMap={state.edgeLabelMap}
          tours={THOUGHT_TOURS}
          onTourSelect={state.handleTourSelect}
          onTourStepSelect={focusTourStep}
          isGraphReady={!state.isLoading}
          detailPanelOpen={Boolean(state.selectedNode)}
        />
      </div>

      {activeConfluence ? (
        <ConfluenceGraphNotice
          confluence={activeConfluence}
          highlightedNodeCount={activeConfluenceNodeIds.length}
          onExit={handleConfluenceExit}
        />
      ) : null}

      {/* From md up the filter bar can take much of a short window;
          the page scrolls then, rather than squeezing the canvas to a strip. */}
      <div className="relative flex min-h-0 flex-1 md:min-h-[22.5rem]">
        <GraphCanvasViewport
          state={state}
          interactions={interactions}
          layoutMode={layoutMode}
          knowledgeLevel={knowledgeLevel}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          spatialProjection={spatialProjection}
          spatialSummary={spatialSummary}
          spatialMinimap={spatialMinimap}
          spatialRotation={spatialRotation}
          spatialLevel={spatialLevel}
          setSpatialRotation={setSpatialRotation}
          handleSpatialLevelChange={handleSpatialLevelChange}
          legend={
            <GraphLegend
              nodeCounts={state.nodeCounts}
              edgeCounts={state.edgeCounts}
              knowledgeLevel={knowledgeLevel}
              targetNodeCount={visibleTargetCount}
            />
          }
        />

        <GraphDetailPanel
          node={state.selectedNode}
          connectedNodes={state.connectedNodes}
          connectedEdges={state.connectedEdges}
          prerequisitePathNodes={activeCuratedTraceNodes ?? state.prerequisitePathNodes}
          sceneNodeIds={visibleNodeIds}
          frontierState={selectedFrontierState}
          frontierGapNodes={selectedFrontierGapNodes}
          onSetMastered={(mastered) => {
            if (state.selectedNodeId) setKnowledgeNodeMastered(state.selectedNodeId, mastered);
          }}
          curatedPath={activeCuratedPath}
          onClose={interactions.handleDetailPanelClose}
          onNodeClick={interactions.handleDetailNodeClick}
          onTraceStepClick={focusCuratedPathTarget}
          isMobile={isMobile}
        />
      </div>
    </div>
  );
}
