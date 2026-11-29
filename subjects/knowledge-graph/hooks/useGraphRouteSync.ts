import { useCallback, useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { GraphNode } from "../data/types";
import type { GraphLayoutMode } from "../lib/cognitive-layout";
import { writeGraphViewUrlState, type GraphViewUrlState } from "../lib/graph-view-url-state";
import type { GraphSelection } from "./useGraphSelection";

type RouteContext = {
  nodes: GraphNode[];
  selection: GraphSelection;
  requestedGraphView: { state: GraphViewUrlState };
};

export function useGraphRouteNormalization({
  nodes,
  selection,
  requestedGraphView,
  setLayoutMode,
  activeDomains,
  setActiveDomains,
}: RouteContext & {
  setLayoutMode: (mode: GraphLayoutMode) => void;
  activeDomains: Set<string>;
  setActiveDomains: (domains: Set<string>) => void;
}) {
  const {
    requestedFrontierValue,
    requestedFrontierStatus,
    requestedConfluenceId,
    activeConfluence,
    activeConfluenceTargetNodeId,
    requestedFocusNodeId,
    activeConfluenceNodeIdSet,
    requestedDomainId,
    requestedDomainIsValid,
  } = selection;
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const appliedDomainRef = useRef<{ id: string; previousDomains: Set<string> | null } | null>(null);
  const appliedConfluenceRef = useRef<string | null>(null);
  useEffect(() => {
    if (!requestedFrontierValue || requestedFrontierStatus) return;
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.delete("frontier");
    if (nextParams.get("source") === "knowledge-frontier") nextParams.delete("source");
    const query = nextParams.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [pathname, requestedFrontierStatus, requestedFrontierValue, router, searchParams]);

  useEffect(() => {
    if (requestedConfluenceId && !activeConfluence) {
      const nextParams = new URLSearchParams(searchParams.toString());
      nextParams.delete("confluence");
      if (nextParams.get("source") === "knowledge-confluence") nextParams.delete("source");
      const query = nextParams.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
      return;
    }
    if (!activeConfluence || !activeConfluenceTargetNodeId) {
      appliedConfluenceRef.current = null;
      return;
    }

    const requestedFocusIsValid = requestedFocusNodeId
      ? activeConfluenceNodeIdSet.has(requestedFocusNodeId)
      : false;
    const nextFocus = requestedFocusIsValid ? requestedFocusNodeId! : activeConfluenceTargetNodeId;
    const spatialViewRequested = requestedGraphView.state.layoutMode === "spatial";
    if (
      (spatialViewRequested ? searchParams.has("level") : searchParams.get("level") !== "5") ||
      searchParams.get("focus") !== nextFocus ||
      searchParams.has("path") ||
      (requestedGraphView.state.layoutMode !== null &&
        requestedGraphView.state.layoutMode !== "cognitive" &&
        requestedGraphView.state.layoutMode !== "spatial")
    ) {
      let nextParams = new URLSearchParams(searchParams.toString());
      if (spatialViewRequested) {
        nextParams.delete("level");
      } else {
        nextParams.set("level", "5");
      }
      nextParams.set("focus", nextFocus);
      nextParams.delete("path");
      nextParams.set("source", "knowledge-confluence");
      if (requestedGraphView.state.layoutMode !== "spatial") {
        nextParams = writeGraphViewUrlState(nextParams, "cognitive", 0, null);
      }
      router.replace(`${pathname}?${nextParams.toString()}`, { scroll: false });
      return;
    }

    if (requestedGraphView.state.layoutMode !== "spatial") {
      setLayoutMode("cognitive");
    }
    if (appliedConfluenceRef.current !== activeConfluence.id) {
      const domains = new Set(
        nodes.filter((node) => activeConfluenceNodeIdSet.has(node.id)).map((node) => node.domain)
      );
      if (domains.size > 0) setActiveDomains(domains);
      appliedConfluenceRef.current = activeConfluence.id;
    }
  }, [
    activeConfluence,
    activeConfluenceNodeIdSet,
    activeConfluenceTargetNodeId,
    nodes,
    pathname,
    requestedConfluenceId,
    requestedFocusNodeId,
    requestedGraphView.state.layoutMode,
    router,
    searchParams,
    setActiveDomains,
    setLayoutMode,
  ]);

  useEffect(() => {
    if (requestedDomainId && !requestedDomainIsValid) {
      const nextParams = new URLSearchParams(searchParams.toString());
      nextParams.delete("domain");
      if (nextParams.get("source") === "terrain-diagnostic") nextParams.delete("source");
      const query = nextParams.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
      return;
    }
    if (!requestedDomainId) {
      const previousDomains = appliedDomainRef.current?.previousDomains;
      appliedDomainRef.current = null;
      if (previousDomains && !activeConfluence) setActiveDomains(previousDomains);
      return;
    }
    if (appliedDomainRef.current?.id === requestedDomainId) return;
    appliedDomainRef.current = {
      id: requestedDomainId,
      previousDomains: appliedDomainRef.current?.previousDomains ?? activeDomains,
    };
    setActiveDomains(new Set([requestedDomainId]));
  }, [
    activeConfluence,
    activeDomains,
    pathname,
    requestedDomainId,
    requestedDomainIsValid,
    router,
    searchParams,
    setActiveDomains,
  ]);

  const clearAppliedDomain = useCallback(() => {
    // Keep the current id until the URL update arrives, so it cannot undo a manual toggle.
    if (appliedDomainRef.current) appliedDomainRef.current.previousDomains = null;
  }, []);
  const clearAppliedConfluence = useCallback(() => {
    appliedConfluenceRef.current = null;
  }, []);
  return { clearAppliedDomain, clearAppliedConfluence };
}

export function useGraphRouteFocus({
  nodes,
  selection,
  requestedGraphView,
  layoutMode,
  visibleNodeIds,
  isLoading,
  focusCuratedPathTarget,
}: RouteContext & {
  layoutMode: GraphLayoutMode;
  visibleNodeIds: Set<string>;
  isLoading: boolean;
  focusCuratedPathTarget: (id: string) => void;
}) {
  const {
    requestedCuratedPathId,
    activeCuratedPath,
    activeCuratedTargetStep,
    requestedFocusNodeId,
    activeCuratedFocusStep,
    activeConfluence,
    knowledgeLevel,
  } = selection;
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const appliedCuratedPathRef = useRef<string | null>(null);
  const appliedFocusNodeRef = useRef<string | null>(null);
  useEffect(() => {
    if (requestedCuratedPathId && !activeCuratedPath) {
      const nextParams = new URLSearchParams(searchParams.toString());
      nextParams.delete("path");
      if (nextParams.get("source") === "curated-path") nextParams.delete("source");
      const query = nextParams.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
      return;
    }

    if (
      activeCuratedPath &&
      ((requestedGraphView.state.layoutMode === "spatial"
        ? searchParams.has("level")
        : searchParams.get("level") !== String(activeCuratedTargetStep?.level ?? 5)) ||
        (requestedFocusNodeId && !activeCuratedFocusStep))
    ) {
      const nextParams = new URLSearchParams(searchParams.toString());
      if (requestedGraphView.state.layoutMode === "spatial") {
        nextParams.delete("level");
      } else {
        nextParams.set("level", String(activeCuratedTargetStep?.level ?? 5));
      }
      if (requestedFocusNodeId && !activeCuratedFocusStep) nextParams.delete("focus");
      nextParams.set("source", "curated-path");
      const query = nextParams.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
      return;
    }

    if (!activeCuratedPath) {
      appliedCuratedPathRef.current = null;
      return;
    }
    const targetNodeId = activeCuratedTargetStep?.nodeId;
    const appliedKey = targetNodeId ? `${activeCuratedPath.id}:${targetNodeId}` : null;
    if (isLoading || !appliedKey || appliedCuratedPathRef.current === appliedKey) return;

    if (!targetNodeId || !visibleNodeIds.has(targetNodeId)) return;
    appliedCuratedPathRef.current = appliedKey;
    focusCuratedPathTarget(targetNodeId);
  }, [
    activeCuratedPath,
    activeCuratedFocusStep,
    activeCuratedTargetStep,
    focusCuratedPathTarget,
    pathname,
    requestedCuratedPathId,
    requestedFocusNodeId,
    requestedGraphView.state.layoutMode,
    router,
    searchParams,
    isLoading,
    visibleNodeIds,
  ]);

  useEffect(() => {
    if (activeCuratedPath) return;
    if (!requestedFocusNodeId) {
      appliedFocusNodeRef.current = null;
      return;
    }

    const focusNode = nodes.find((node) => node.id === requestedFocusNodeId);
    if (!focusNode) {
      const nextParams = new URLSearchParams(searchParams.toString());
      nextParams.delete("focus");
      if (nextParams.get("source") === "continuum-node") nextParams.delete("source");
      const query = nextParams.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
      return;
    }
    if (
      layoutMode !== "spatial" &&
      !activeConfluence &&
      focusNode.knowledgeLevel !== knowledgeLevel
    ) {
      const nextParams = new URLSearchParams(searchParams.toString());
      nextParams.set("level", String(focusNode.knowledgeLevel));
      router.replace(`${pathname}?${nextParams.toString()}`, { scroll: false });
      return;
    }
    if (
      isLoading ||
      appliedFocusNodeRef.current === requestedFocusNodeId ||
      !visibleNodeIds.has(requestedFocusNodeId)
    ) {
      return;
    }
    appliedFocusNodeRef.current = requestedFocusNodeId;
    focusCuratedPathTarget(requestedFocusNodeId);
  }, [
    activeCuratedPath,
    activeConfluence,
    focusCuratedPathTarget,
    knowledgeLevel,
    layoutMode,
    nodes,
    pathname,
    requestedFocusNodeId,
    router,
    searchParams,
    isLoading,
    visibleNodeIds,
  ]);
}
