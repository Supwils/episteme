"use client";

import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { KNOWLEDGE_STAGES } from "@/lib/knowledge-continuum";
import {
  LEARNING_PLAN_DURATIONS,
  type LearningPlanCatalog,
  type LearningPlanSelection,
} from "@/lib/knowledge-learning-plan";
import type { KnowledgeBranchTarget, KnowledgeTargetFilter } from "@/lib/knowledge-branch";
import {
  loadLearningPlanSelection,
  loadLearningTargetSelection,
  saveLearningPlanSelection,
  saveLearningTargetSelection,
  type LearningTargetSelection,
} from "@/lib/learning-plan-progress";
import {
  buildLearningRouteUrl,
  hasLearningRouteUrlState,
  parseLearningRouteUrlState,
  type LearningRouteUrlState,
} from "@/lib/learning-route-url";

type StateSetter<T> = Dispatch<SetStateAction<T>>;

export type LearningTargetFailure = { message: string; retry?: () => void };

export function useLearningPlannerPersistence({
  catalog,
  defaultSelection,
  selection,
  setSelection,
  mode,
  setMode,
  branchTarget,
  activeAnchorId,
  terrainFilter,
  setTerrainFilter,
  preserveTargetSelection,
  setTargetError,
  loadBranchTarget,
}: {
  catalog: LearningPlanCatalog;
  defaultSelection: LearningPlanSelection;
  selection: LearningPlanSelection;
  setSelection: StateSetter<LearningPlanSelection>;
  mode: LearningTargetSelection["mode"];
  setMode: StateSetter<LearningTargetSelection["mode"]>;
  branchTarget: KnowledgeBranchTarget | null;
  activeAnchorId: string | null;
  terrainFilter: KnowledgeTargetFilter | null;
  setTerrainFilter: StateSetter<KnowledgeTargetFilter | null>;
  preserveTargetSelection: boolean;
  setTargetError: StateSetter<LearningTargetFailure | null>;
  loadBranchTarget: (
    targetId: string,
    preferredAnchorId?: string | null
  ) => Promise<boolean | null>;
}): (update: Partial<LearningPlanSelection>) => void {
  const [restored, setRestored] = useState(false);
  const preferences = useRef(defaultSelection);

  useEffect(() => {
    let active = true;
    const loadRestoredTarget = async (
      targetId: string,
      anchorId: string | null,
      shared: boolean
    ) => {
      if (!active) return;
      try {
        const found = await loadBranchTarget(targetId, anchorId);
        if (!active || found === null) return;
        if (found) {
          setTargetError(null);
        } else if (shared) {
          setTargetError({ message: "分享链接中的知识节点已不可用，请重新选择目标。" });
        } else {
          setTargetError(null);
          setMode("curated");
        }
      } catch {
        if (active) {
          setTargetError({
            message: shared ? "暂时无法载入分享路线。" : "暂时无法载入上次保存的路线。",
            retry: () => void loadRestoredTarget(targetId, anchorId, shared),
          });
        }
      }
    };

    const restore = async () => {
      const savedPlan = loadLearningPlanSelection();
      const validGoal = savedPlan && catalog.goals.some((goal) => goal.id === savedPlan.goalId);
      const validLevel =
        savedPlan && KNOWLEDGE_STAGES.some((stage) => stage.id === savedPlan.startLevel);
      const validMinutes =
        savedPlan &&
        LEARNING_PLAN_DURATIONS.some((duration) => duration.minutes === savedPlan.minutes);
      const searchParams = new URLSearchParams(window.location.search);
      const hasUrlState = hasLearningRouteUrlState(searchParams);
      const urlState = parseLearningRouteUrlState(searchParams);
      const localSelection =
        savedPlan && validGoal && validLevel && validMinutes ? savedPlan : defaultSelection;
      preferences.current = localSelection;
      setSelection({
        ...localSelection,
        startLevel: urlState.startLevel ?? localSelection.startLevel,
        minutes: urlState.minutes ?? localSelection.minutes,
      });
      const savedTarget = loadLearningTargetSelection();
      const restoredMode = hasUrlState ? urlState.mode : (savedTarget?.mode ?? "curated");
      const restoredTargetId = hasUrlState ? urlState.targetId : savedTarget?.targetId;
      const restoredAnchorId = hasUrlState ? urlState.anchorNodeId : savedTarget?.anchorNodeId;
      if (hasUrlState) setTerrainFilter(urlState.filter);
      if (restoredMode === "all-nodes" && active) setMode("all-nodes");

      if (restoredMode === "all-nodes" && restoredTargetId) {
        // Let a replayed mount effect clean up before starting the request.
        await Promise.resolve();
        await loadRestoredTarget(restoredTargetId, restoredAnchorId ?? null, hasUrlState);
      }
      if (active) setRestored(true);
    };
    void restore();
    return () => {
      active = false;
    };
  }, [
    catalog.goals,
    defaultSelection,
    loadBranchTarget,
    setMode,
    setSelection,
    setTargetError,
    setTerrainFilter,
  ]);

  useEffect(() => {
    if (!restored) return;
    // Keep the unresolved target in the copied URL and local selection until it can load.
    if (mode === "all-nodes" && preserveTargetSelection) return;
    saveLearningTargetSelection({
      mode,
      targetId: branchTarget?.id ?? null,
      anchorNodeId: activeAnchorId,
    });
    const url = new URL(window.location.href);
    const sharedSelection = parseLearningRouteUrlState(url.searchParams);
    const routeState: LearningRouteUrlState = {
      mode,
      filter: terrainFilter,
      targetId: mode === "all-nodes" ? (branchTarget?.id ?? null) : null,
      anchorNodeId: mode === "all-nodes" ? activeAnchorId : null,
      startLevel: sharedSelection.startLevel ? selection.startLevel : undefined,
      minutes: sharedSelection.minutes ? selection.minutes : undefined,
    };
    const nextUrl = new URL(buildLearningRouteUrl(url.href, routeState));
    window.history.replaceState(
      window.history.state,
      "",
      `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`
    );
  }, [
    activeAnchorId,
    branchTarget?.id,
    mode,
    preserveTargetSelection,
    restored,
    selection.minutes,
    selection.startLevel,
    terrainFilter,
  ]);

  return function changeSelection(update: Partial<LearningPlanSelection>) {
    setSelection((current) => ({ ...current, ...update }));
    preferences.current = { ...preferences.current, ...update };
    saveLearningPlanSelection(preferences.current);
  };
}
