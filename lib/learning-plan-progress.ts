"use client";

import { useSyncExternalStore } from "react";
import type { LearningPlanSelection } from "@/lib/knowledge-learning-plan";

const PROGRESS_KEY = "uk-learning-plan-progress";
const SELECTION_KEY = "uk-learning-plan-selection";
const TARGET_SELECTION_KEY = "uk-learning-target-selection";

export type LearningTargetSelection = {
  mode: "curated" | "all-nodes";
  targetId: string | null;
  anchorNodeId?: string | null;
};

type PlanProgressMap = Record<string, readonly string[]>;
type PlanProgressEdits = { reset: boolean; steps: Map<string, boolean> };

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

/** A stored step list must be strings. `new Set(number)` throws and blanks the route. */
function completedStepIds(value: unknown): readonly string[] | null {
  if (!Array.isArray(value)) return null;
  const ids = value.filter((item): item is string => typeof item === "string" && item.length > 0);
  return ids.length === value.length ? ids : null;
}

function readProgress(): PlanProgressMap | null {
  if (typeof window === "undefined") return null;
  let stored: string | null;
  try {
    stored = window.localStorage.getItem(PROGRESS_KEY);
  } catch {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(stored ?? "{}");
    if (!isRecord(parsed)) return {};
    const clean: PlanProgressMap = {};
    for (const [planId, steps] of Object.entries(parsed)) {
      const ids = completedStepIds(steps);
      if (ids) clean[planId] = ids;
    }
    return clean;
  } catch {
    return {};
  }
}

const EMPTY_PROGRESS: PlanProgressMap = {};
let progressMap = readProgress() ?? EMPTY_PROGRESS;
const listeners = new Set<() => void>();
const pendingProgress = new Map<string, PlanProgressEdits>();

function latestProgress(stored = readProgress()): PlanProgressMap {
  if (!stored) return { ...progressMap };
  for (const [planId, edits] of pendingProgress) {
    if (edits.reset) delete stored[planId];
    if (edits.steps.size === 0) continue;
    const completed = new Set(stored[planId] ?? []);
    for (const [nodeId, isComplete] of edits.steps) {
      if (isComplete) completed.add(nodeId);
      else completed.delete(nodeId);
    }
    stored[planId] = [...completed];
  }
  return stored;
}

function notify(): void {
  for (const listener of listeners) listener();
}

function syncProgress(event: StorageEvent): void {
  if (event.key !== null && event.key !== PROGRESS_KEY) return;
  progressMap = latestProgress();
  notify();
}

function subscribe(listener: () => void): () => void {
  if (listeners.size === 0) {
    window.addEventListener("storage", syncProgress);
    progressMap = latestProgress();
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", syncProgress);
  };
}

function saveProgress(latest: PlanProgressMap, canWrite: boolean): void {
  progressMap = latest;
  if (canWrite) {
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progressMap));
      pendingProgress.clear();
    } catch {
      // Progress remains usable for the current page when storage is unavailable.
    }
  }
  notify();
}

export function setLearningPlanStepCompleted(
  planId: string,
  nodeId: string,
  isComplete: boolean
): void {
  const stored = readProgress();
  const latest = latestProgress(stored);
  const completed = new Set(latest[planId] ?? []);
  if (isComplete) completed.add(nodeId);
  else completed.delete(nodeId);
  latest[planId] = [...completed];

  const edits = pendingProgress.get(planId) ?? { reset: false, steps: new Map() };
  edits.steps.set(nodeId, isComplete);
  pendingProgress.set(planId, edits);
  saveProgress(latest, stored !== null);
}

export function resetLearningPlanProgress(planId: string): void {
  const stored = readProgress();
  const latest = latestProgress(stored);
  delete latest[planId];
  pendingProgress.set(planId, { reset: true, steps: new Map() });
  saveProgress(latest, stored !== null);
}

export function useLearningPlanProgress(planId: string): readonly string[] {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => progressMap,
    () => EMPTY_PROGRESS
  );
  return snapshot[planId] ?? [];
}

export function loadLearningPlanSelection(): LearningPlanSelection | null {
  try {
    const raw = window.localStorage.getItem(SELECTION_KEY);
    return raw ? (JSON.parse(raw) as LearningPlanSelection) : null;
  } catch {
    return null;
  }
}

export function saveLearningPlanSelection(selection: LearningPlanSelection): void {
  try {
    window.localStorage.setItem(SELECTION_KEY, JSON.stringify(selection));
  } catch {
    // Selection persistence is optional when storage is unavailable.
  }
}

export function loadLearningTargetSelection(): LearningTargetSelection | null {
  try {
    const raw = window.localStorage.getItem(TARGET_SELECTION_KEY);
    return raw ? (JSON.parse(raw) as LearningTargetSelection) : null;
  } catch {
    return null;
  }
}

export function saveLearningTargetSelection(selection: LearningTargetSelection): void {
  try {
    window.localStorage.setItem(TARGET_SELECTION_KEY, JSON.stringify(selection));
  } catch {
    // Target selection persistence is optional when storage is unavailable.
  }
}
