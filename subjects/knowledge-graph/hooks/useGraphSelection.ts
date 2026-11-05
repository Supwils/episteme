import { useMemo } from "react";
import type { ReadonlyURLSearchParams } from "next/navigation";
import type { GraphNode } from "../data/types";
import { parseKnowledgeLevel } from "@/lib/knowledge-levels";
import { useKnowledgeProfile } from "@/lib/knowledge-profile";
import {
  buildKnowledgeFrontierOverview,
  KNOWLEDGE_FRONTIER_STATUS_META,
  type KnowledgeFrontierStatus,
} from "@/lib/knowledge-frontier";
import { CURATED_LEARNING_PATHS } from "../data/curated-learning-paths";
import {
  getCuratedConfluenceNodeIds,
  getCuratedConfluenceEdgeKeys,
  getCuratedConfluenceTargetNodeId,
  getCuratedKnowledgeConfluence,
} from "../data/curated-confluences";

function parseFrontierStatus(value: string | null): KnowledgeFrontierStatus | null {
  return value && Object.hasOwn(KNOWLEDGE_FRONTIER_STATUS_META, value)
    ? (value as KnowledgeFrontierStatus)
    : null;
}

export function useGraphSelection(nodes: GraphNode[], searchParams: ReadonlyURLSearchParams) {
  const requestedCuratedPathId = searchParams.get("path");
  const requestedFocusNodeId = searchParams.get("focus");
  const requestedDomainId = searchParams.get("domain");
  const requestedConfluenceId = searchParams.get("confluence");
  const requestedFrontierValue = searchParams.get("frontier");
  const requestedFrontierStatus = parseFrontierStatus(requestedFrontierValue);
  const profile = useKnowledgeProfile();
  const knownIds = useMemo(() => profile.entries.map((entry) => entry.nodeId), [profile.entries]);
  const frontier = useMemo(
    () => buildKnowledgeFrontierOverview(nodes, knownIds),
    [knownIds, nodes]
  );
  const activeConfluence = getCuratedKnowledgeConfluence(requestedConfluenceId);
  const activeConfluenceNodeIds = useMemo(
    () => (activeConfluence ? getCuratedConfluenceNodeIds(activeConfluence) : []),
    [activeConfluence]
  );
  const activeConfluenceNodeIdSet = useMemo(
    () => new Set(activeConfluenceNodeIds),
    [activeConfluenceNodeIds]
  );
  const activeConfluenceEdgeKeys = useMemo(
    () => (activeConfluence ? getCuratedConfluenceEdgeKeys(activeConfluence) : new Set<string>()),
    [activeConfluence]
  );
  const activeConfluenceTargetNodeId = activeConfluence
    ? getCuratedConfluenceTargetNodeId(activeConfluence)
    : null;
  const requestedDomainIsValid = requestedDomainId
    ? nodes.some((node) => node.domain === requestedDomainId)
    : false;
  const activeCuratedPath = activeConfluence
    ? undefined
    : CURATED_LEARNING_PATHS.find((path) => path.id === requestedCuratedPathId);
  const activeCuratedFocusStep = activeCuratedPath?.steps.find(
    (step) => step.nodeId === requestedFocusNodeId
  );
  const activeCuratedTargetStep = activeCuratedFocusStep ?? activeCuratedPath?.steps.at(-1);
  const frontierStatus = activeConfluence || activeCuratedPath ? null : requestedFrontierStatus;
  const frontierNodes = useMemo(
    () =>
      frontierStatus
        ? nodes.filter((node) => frontier.statuses.get(node.id) === frontierStatus)
        : nodes,
    [frontier.statuses, frontierStatus, nodes]
  );
  const activeCuratedTraceNodes = useMemo(() => {
    if (!activeCuratedPath || !activeCuratedTargetStep) return null;
    const targetIndex = activeCuratedPath.steps.indexOf(activeCuratedTargetStep);
    const nodeMap = new Map(nodes.map((node) => [node.id, node]));
    return activeCuratedPath.steps
      .slice(0, targetIndex + 1)
      .map((step) => nodeMap.get(step.nodeId))
      .filter((node): node is GraphNode => Boolean(node));
  }, [activeCuratedPath, activeCuratedTargetStep, nodes]);
  const knowledgeLevel = activeConfluence
    ? 5
    : activeCuratedPath
      ? (activeCuratedTargetStep?.level ?? 5)
      : parseKnowledgeLevel(searchParams.get("level"));
  return {
    requestedCuratedPathId,
    requestedFocusNodeId,
    requestedDomainId,
    requestedConfluenceId,
    requestedFrontierValue,
    requestedFrontierStatus,
    frontier,
    activeConfluence,
    activeConfluenceNodeIds,
    activeConfluenceNodeIdSet,
    activeConfluenceEdgeKeys,
    activeConfluenceTargetNodeId,
    requestedDomainIsValid,
    activeCuratedPath,
    activeCuratedFocusStep,
    activeCuratedTargetStep,
    frontierStatus,
    frontierNodes,
    activeCuratedTraceNodes,
    knowledgeLevel,
  };
}

export type GraphSelection = ReturnType<typeof useGraphSelection>;
