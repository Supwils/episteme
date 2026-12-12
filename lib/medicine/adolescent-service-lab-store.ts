"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  ADOLESCENT_SERVICE_OPTIONS,
  type AdolescentServiceConstraints,
  type AdolescentServiceOptionId,
} from "./adolescent-service-portfolio";

export const ADOLESCENT_SERVICE_LAB_STORAGE_KEY = "uk-adolescent-service-lab-v1";
export const MAX_ADOLESCENT_SERVICE_LAB_SNAPSHOTS = 8;

export interface AdolescentServiceLabSnapshot {
  id: string;
  savedAt: string;
  constraints: AdolescentServiceConstraints;
  sensitivityOptionId: AdolescentServiceOptionId;
  costMultiplier: number;
  effectMultiplier: number;
}

interface AdolescentServiceLabStore {
  version: 1;
  snapshots: readonly AdolescentServiceLabSnapshot[];
}

const EMPTY_STORE: AdolescentServiceLabStore = { version: 1, snapshots: [] };
const OPTION_IDS = new Set(ADOLESCENT_SERVICE_OPTIONS.map((option) => option.id));

function isTimestamp(value: unknown): value is string {
  return typeof value === "string" && !Number.isNaN(Date.parse(value));
}

function inRange(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;
}

export function isAdolescentServiceLabSnapshot(
  value: unknown
): value is AdolescentServiceLabSnapshot {
  if (!value || typeof value !== "object") return false;
  const snapshot = value as Partial<AdolescentServiceLabSnapshot>;
  const constraints = snapshot.constraints as Partial<AdolescentServiceConstraints> | undefined;
  return (
    typeof snapshot.id === "string" &&
    snapshot.id.length > 0 &&
    isTimestamp(snapshot.savedAt) &&
    !!constraints &&
    typeof constraints === "object" &&
    inRange(constraints.budgetUnits, 12, 36) &&
    Number.isInteger(constraints.budgetUnits) &&
    inRange(constraints.equityWeight, 1, 3) &&
    inRange(constraints.minimumUnderservedShare, 0.2, 0.65) &&
    typeof constraints.requireCompletePathway === "boolean" &&
    typeof snapshot.sensitivityOptionId === "string" &&
    OPTION_IDS.has(snapshot.sensitivityOptionId as AdolescentServiceOptionId) &&
    inRange(snapshot.costMultiplier, 0.5, 1.5) &&
    inRange(snapshot.effectMultiplier, 0.5, 1.5)
  );
}

export function recentAdolescentServiceLabSnapshots(
  snapshots: readonly AdolescentServiceLabSnapshot[]
): readonly AdolescentServiceLabSnapshot[] {
  return snapshots
    .slice()
    .sort((left, right) => Date.parse(right.savedAt) - Date.parse(left.savedAt))
    .slice(0, MAX_ADOLESCENT_SERVICE_LAB_SNAPSHOTS);
}

function readStore(): AdolescentServiceLabStore | null {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(ADOLESCENT_SERVICE_LAB_STORAGE_KEY);
  } catch {
    return null;
  }
  try {
    if (!raw) return EMPTY_STORE;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return EMPTY_STORE;
    const snapshots = (parsed as { snapshots?: unknown }).snapshots;
    if (!Array.isArray(snapshots)) return EMPTY_STORE;
    return {
      version: 1,
      snapshots: recentAdolescentServiceLabSnapshots(
        snapshots.filter(isAdolescentServiceLabSnapshot)
      ),
    };
  } catch {
    return EMPTY_STORE;
  }
}

const listeners = new Set<() => void>();
const pendingSnapshots = new Map<string, AdolescentServiceLabSnapshot | null>();
let pendingReset = false;
let storeSnapshot: AdolescentServiceLabStore =
  typeof window === "undefined" ? EMPTY_STORE : (readStore() ?? EMPTY_STORE);

function latestSnapshots(stored: AdolescentServiceLabStore | null) {
  if (!stored || pendingReset) return storeSnapshot.snapshots;
  if (pendingSnapshots.size === 0) return stored.snapshots;

  const snapshots = new Map(stored.snapshots.map((snapshot) => [snapshot.id, snapshot]));
  for (const [id, snapshot] of pendingSnapshots) {
    if (snapshot) snapshots.set(id, snapshot);
    else snapshots.delete(id);
  }
  return recentAdolescentServiceLabSnapshots([...snapshots.values()]);
}

function notify(): void {
  for (const listener of listeners) listener();
}

function persist(
  next: AdolescentServiceLabStore,
  previous: readonly AdolescentServiceLabSnapshot[] = [],
  canWrite = true
): void {
  const previousIds = new Set(previous.map((snapshot) => snapshot.id));
  const nextIds = new Set(next.snapshots.map((snapshot) => snapshot.id));
  for (const id of previousIds) {
    if (!nextIds.has(id)) pendingSnapshots.set(id, null);
  }
  for (const snapshot of next.snapshots) {
    if (!previousIds.has(snapshot.id)) pendingSnapshots.set(snapshot.id, snapshot);
  }
  storeSnapshot = next;
  if (canWrite) {
    try {
      window.localStorage.setItem(ADOLESCENT_SERVICE_LAB_STORAGE_KEY, JSON.stringify(next));
      pendingSnapshots.clear();
      pendingReset = false;
    } catch {
      // Keep the pending edits available until a write succeeds.
    }
  }
  notify();
}

function updateSnapshots(
  change: (
    current: readonly AdolescentServiceLabSnapshot[]
  ) => readonly AdolescentServiceLabSnapshot[]
): void {
  const stored = readStore();
  const current = latestSnapshots(stored);
  persist({ version: 1, snapshots: change(current) }, current, stored !== null || pendingReset);
}

function handleStorage(event: StorageEvent): void {
  if (event.key !== null && event.key !== ADOLESCENT_SERVICE_LAB_STORAGE_KEY) return;
  storeSnapshot = { version: 1, snapshots: latestSnapshots(readStore()) };
  notify();
}

function subscribe(listener: () => void): () => void {
  if (listeners.size === 0) {
    window.addEventListener("storage", handleStorage);
    storeSnapshot = { version: 1, snapshots: latestSnapshots(readStore()) };
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
  };
}

export function useAdolescentServiceLabSnapshots(): readonly AdolescentServiceLabSnapshot[] {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => storeSnapshot,
    () => EMPTY_STORE
  );
  return useMemo(() => snapshot.snapshots, [snapshot]);
}

export function usePendingAdolescentServiceLabWrites(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => pendingReset || pendingSnapshots.size > 0,
    () => false
  );
}

export function retryAdolescentServiceLabWrites(): void {
  if (pendingReset || pendingSnapshots.size) updateSnapshots((current) => current);
}

export function saveAdolescentServiceLabSnapshot(
  input: Omit<AdolescentServiceLabSnapshot, "id" | "savedAt">
): AdolescentServiceLabSnapshot {
  const snapshot: AdolescentServiceLabSnapshot = {
    ...input,
    id: `lab-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    savedAt: new Date().toISOString(),
  };
  updateSnapshots((current) => recentAdolescentServiceLabSnapshots([snapshot, ...current]));
  return snapshot;
}

export function removeAdolescentServiceLabSnapshot(id: string): void {
  updateSnapshots((current) => current.filter((snapshot) => snapshot.id !== id));
}

export function mergeAdolescentServiceLabSnapshots(
  existing: readonly AdolescentServiceLabSnapshot[],
  incoming: readonly AdolescentServiceLabSnapshot[]
): readonly AdolescentServiceLabSnapshot[] {
  const merged = new Map(existing.map((snapshot) => [snapshot.id, snapshot]));
  for (const snapshot of incoming) {
    if (!merged.has(snapshot.id)) merged.set(snapshot.id, snapshot);
  }
  return recentAdolescentServiceLabSnapshots([...merged.values()]);
}

export function importAdolescentServiceLabSnapshots(
  incoming: readonly AdolescentServiceLabSnapshot[]
): void {
  updateSnapshots((current) => mergeAdolescentServiceLabSnapshots(current, incoming));
}

export function resetAdolescentServiceLabSnapshots(): void {
  pendingSnapshots.clear();
  pendingReset = true;
  persist(EMPTY_STORE);
}
