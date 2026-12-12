"use client";

import { useMemo, useSyncExternalStore } from "react";
import { MENTAL_HEALTH_COMPARISON_CHECKPOINTS } from "./mental-health-tour-comparison";

export const MENTAL_HEALTH_COMPARISON_STORAGE_KEY = "uk-mental-health-tour-comparison-v1";

export interface MentalHealthComparisonRecord {
  schemaVersion: 1;
  checkedIds: readonly string[];
  updatedAt: string;
}

const VALID_CHECKPOINT_IDS = new Set(
  MENTAL_HEALTH_COMPARISON_CHECKPOINTS.map((checkpoint) => checkpoint.id)
);

export function isMentalHealthComparisonRecord(
  value: unknown
): value is MentalHealthComparisonRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<MentalHealthComparisonRecord>;
  return (
    record.schemaVersion === 1 &&
    Array.isArray(record.checkedIds) &&
    record.checkedIds.every((id) => typeof id === "string" && VALID_CHECKPOINT_IDS.has(id)) &&
    new Set(record.checkedIds).size === record.checkedIds.length &&
    typeof record.updatedAt === "string" &&
    !Number.isNaN(Date.parse(record.updatedAt))
  );
}

function readRecord(): MentalHealthComparisonRecord | null | undefined {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(MENTAL_HEALTH_COMPARISON_STORAGE_KEY);
  } catch {
    return undefined;
  }
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return isMentalHealthComparisonRecord(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

const listeners = new Set<() => void>();
const pendingChecks = new Map<string, boolean>();
let pendingReplacement = false;
let recordSnapshot: MentalHealthComparisonRecord | null =
  typeof window === "undefined" ? null : (readRecord() ?? null);

function notify(): void {
  for (const listener of listeners) listener();
}

function latestRecord(
  stored: MentalHealthComparisonRecord | null | undefined
): MentalHealthComparisonRecord | null {
  if (pendingReplacement || stored === undefined) return recordSnapshot;
  if (pendingChecks.size === 0 || !recordSnapshot) return stored;

  const checkedIds = new Set(stored?.checkedIds);
  for (const [id, checked] of pendingChecks) {
    if (checked) checkedIds.add(id);
    else checkedIds.delete(id);
  }
  return { ...recordSnapshot, checkedIds: [...checkedIds] };
}

function persist(next: MentalHealthComparisonRecord | null, canWrite: boolean): void {
  recordSnapshot = next;
  if (canWrite) {
    try {
      if (next) {
        window.localStorage.setItem(MENTAL_HEALTH_COMPARISON_STORAGE_KEY, JSON.stringify(next));
      } else {
        window.localStorage.removeItem(MENTAL_HEALTH_COMPARISON_STORAGE_KEY);
      }
      pendingChecks.clear();
      pendingReplacement = false;
    } catch {
      // The in-memory record remains usable when browser storage is unavailable.
    }
  }
  notify();
}

function handleStorage(event: StorageEvent): void {
  if (event.key !== null && event.key !== MENTAL_HEALTH_COMPARISON_STORAGE_KEY) return;
  recordSnapshot = latestRecord(readRecord());
  notify();
}

function subscribe(listener: () => void): () => void {
  if (listeners.size === 0) {
    window.addEventListener("storage", handleStorage);
    recordSnapshot = latestRecord(readRecord());
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
  };
}

export function readMentalHealthComparisonRecord(): MentalHealthComparisonRecord | null {
  return recordSnapshot;
}

export function useMentalHealthComparisonRecord(): MentalHealthComparisonRecord | null {
  return useSyncExternalStore(
    subscribe,
    () => recordSnapshot,
    () => null
  );
}

export function usePendingMentalHealthComparisonWrites(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => pendingReplacement || pendingChecks.size > 0,
    () => false
  );
}

export function useMentalHealthComparisonCheckedIds(): ReadonlySet<string> {
  const record = useSyncExternalStore(
    subscribe,
    () => recordSnapshot,
    () => null
  );
  return useMemo(() => new Set(record?.checkedIds ?? []), [record]);
}

export function setMentalHealthComparisonCheckpoint(checkpointId: string, checked: boolean): void {
  if (!VALID_CHECKPOINT_IDS.has(checkpointId)) return;
  const stored = readRecord();
  const checkedIds = new Set(latestRecord(stored)?.checkedIds);
  if (checked) checkedIds.add(checkpointId);
  else checkedIds.delete(checkpointId);
  pendingChecks.set(checkpointId, checked);
  persist(
    { schemaVersion: 1, checkedIds: [...checkedIds], updatedAt: new Date().toISOString() },
    pendingReplacement || stored !== undefined
  );
}

function replaceRecord(next: MentalHealthComparisonRecord | null): void {
  pendingChecks.clear();
  pendingReplacement = true;
  persist(next, true);
}

export function replaceMentalHealthComparisonRecord(record: MentalHealthComparisonRecord): void {
  replaceRecord(record.checkedIds.length > 0 ? record : null);
}

export function resetMentalHealthComparisonRecord(): void {
  replaceRecord(null);
}
