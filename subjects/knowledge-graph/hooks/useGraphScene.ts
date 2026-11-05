import { useMemo } from "react";
import type { GraphNode, GraphEdge } from "../data/types";
import type { KnowledgeLevel } from "@/lib/knowledge-levels";
import type { KnowledgeConfluenceDefinition } from "@/lib/knowledge-confluence";
import type { LayoutConfig } from "@/lib/graph-engine";
import { buildCognitiveSubgraph } from "../data/cognitive-metadata";
import { buildCognitiveLayoutPositions, type GraphLayoutMode } from "../lib/cognitive-layout";
import { buildSpatialGraphProjection } from "../lib/spatial-layout";
import { buildSpatialDomainSummary } from "../lib/spatial-aggregation";
import { getCuratedConfluenceBridgeEdges } from "../data/curated-confluences";
import { buildSceneEdges } from "../lib/graph-scene-model";
import { CLUSTER_CENTERS } from "../lib/constants";

type SceneInputs = {
  frontierNodes: GraphNode[];
  edges: GraphEdge[];
  selectedType: GraphNode["type"] | null;
  knowledgeLevel: KnowledgeLevel | null;
  layoutMode: GraphLayoutMode;
  activeConfluence: KnowledgeConfluenceDefinition | undefined;
  activeConfluenceNodeIdSet: Set<string>;
  isMobile: boolean;
  spatialRotation: number;
  spatialLevel: KnowledgeLevel | null;
};

// Keep each expensive projection memoized independently: rotating the spatial view
// must not rebuild the frontier classification or the cognitive subgraph.
export function useGraphScene({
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
}: SceneInputs) {
  const graphFilterLevel = layoutMode === "spatial" ? null : knowledgeLevel;

  const cognitiveSubgraph = useMemo(
    () => buildCognitiveSubgraph(frontierNodes, graphFilterLevel, selectedType),
    [frontierNodes, graphFilterLevel, selectedType]
  );
  const visibleNodes = cognitiveSubgraph.nodes;
  const visibleNodeIds = useMemo(
    () => new Set(visibleNodes.map((node) => node.id)),
    [visibleNodes]
  );
  const visibleEdges = useMemo(
    () =>
      buildSceneEdges(
        edges,
        visibleNodeIds,
        activeConfluence ? getCuratedConfluenceBridgeEdges(activeConfluence) : []
      ),
    [activeConfluence, edges, visibleNodeIds]
  );
  const cognitivePositions = useMemo(
    () =>
      layoutMode === "cognitive"
        ? buildCognitiveLayoutPositions(
            visibleNodes,
            visibleEdges,
            isMobile ? "vertical" : "horizontal"
          )
        : undefined,
    [isMobile, layoutMode, visibleEdges, visibleNodes]
  );
  const spatialProjection = useMemo(
    () =>
      layoutMode === "spatial"
        ? buildSpatialGraphProjection(visibleNodes, visibleEdges, spatialRotation)
        : undefined,
    [layoutMode, spatialRotation, visibleEdges, visibleNodes]
  );
  const spatialFrontDomainId = spatialProjection?.frontDomainId ?? null;
  const spatialSummary = useMemo(
    () =>
      spatialProjection && spatialFrontDomainId
        ? buildSpatialDomainSummary(
            visibleNodes,
            visibleEdges,
            spatialFrontDomainId,
            spatialProjection.importanceByNode
          )
        : null,
    [spatialFrontDomainId, spatialProjection, visibleEdges, visibleNodes]
  );
  const deterministicPositions = spatialProjection?.positions ?? cognitivePositions;
  const forceLayoutConfig = useMemo<Partial<LayoutConfig> | undefined>(
    () =>
      layoutMode === "cluster"
        ? {
            clusterMode: true,
            clusterCenters: CLUSTER_CENTERS,
            clusterStrength: 0.5,
          }
        : undefined,
    [layoutMode]
  );
  const emphasizedNodeIds = useMemo(() => {
    const emphasized = new Set<string>(
      activeConfluence
        ? activeConfluenceNodeIdSet
        : layoutMode === "cognitive" && knowledgeLevel
          ? cognitiveSubgraph.targetNodeIds
          : []
    );
    if (layoutMode === "spatial" && spatialFrontDomainId && spatialLevel) {
      for (const node of visibleNodes) {
        if (node.domain === spatialFrontDomainId && (node.knowledgeLevel ?? 2) === spatialLevel) {
          emphasized.add(node.id);
        }
      }
    }
    return emphasized;
  }, [
    activeConfluence,
    activeConfluenceNodeIdSet,
    cognitiveSubgraph.targetNodeIds,
    knowledgeLevel,
    layoutMode,
    spatialFrontDomainId,
    spatialLevel,
    visibleNodes,
  ]);

  return {
    cognitiveSubgraph,
    visibleNodes,
    visibleNodeIds,
    visibleEdges,
    spatialProjection,
    spatialSummary,
    deterministicPositions,
    forceLayoutConfig,
    emphasizedNodeIds,
  };
}

export type GraphScene = ReturnType<typeof useGraphScene>;
