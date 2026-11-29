"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { KnowledgeGapPlan } from "./knowledge-gap-plan";
import {
  createKnowledgeGapJourney,
  keepPreviousKnowledgeGapJourney,
  migrateKnowledgeGapJourney,
  updateKnowledgeGapJourneyBudget,
  updateKnowledgeGapCheckpoint,
  type KnowledgeGapCheckpointKey,
  type KnowledgeGapJourney,
} from "./knowledge-gap-journey";
import {
  compareKnowledgeGapJourneyRecency,
  isKnowledgeGapJourney,
  MAX_KNOWLEDGE_GAP_JOURNEYS,
  mergeKnowledgeGapJourneyArchive,
  type KnowledgeGapJourneyArchive,
  type KnowledgeGapJourneyConflictResolution,
} from "./knowledge-gap-journey-archive";

export const KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY = "uk-knowledge-gap-journeys-v1";
interface KnowledgeGapJourneyStore {
  version: 1;
  journeys: Readonly<Record<string, KnowledgeGapJourney>>;
}

const EMPTY_STORE: KnowledgeGapJourneyStore = { version: 1, journeys: {} };
type StoreChange = (current: KnowledgeGapJourneyStore) => KnowledgeGapJourneyStore;

const listeners = new Set<() => void>();
const pendingChanges: StoreChange[] = [];
let storageListenerAttached = false;

function normalizeStore(value: unknown): KnowledgeGapJourneyStore {
  if (!value || typeof value !== "object") return EMPTY_STORE;
  const journeys = (value as { journeys?: unknown }).journeys;
  if (!journeys || typeof journeys !== "object" || Array.isArray(journeys)) return EMPTY_STORE;
  const validJourneys = Object.values(journeys).filter(isKnowledgeGapJourney);
  return {
    version: 1,
    journeys: Object.fromEntries(validJourneys.map((journey) => [journey.target.id, journey])),
  };
}

function readStore(): KnowledgeGapJourneyStore | null {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY);
  } catch {
    return null;
  }
  try {
    return raw ? normalizeStore(JSON.parse(raw)) : EMPTY_STORE;
  } catch {
    return EMPTY_STORE;
  }
}

let storeSnapshot = typeof window === "undefined" ? EMPTY_STORE : (readStore() ?? EMPTY_STORE);

function notify(): void {
  for (const listener of listeners) listener();
}

function latestStore(stored: KnowledgeGapJourneyStore | null): KnowledgeGapJourneyStore {
  return stored
    ? pendingChanges.reduce((current, change) => change(current), stored)
    : storeSnapshot;
}

function updateStore(change: StoreChange): void {
  const stored = readStore();
  const current = latestStore(stored);
  const next = change(current);
  storeSnapshot = next;
  if (next !== current) pendingChanges.push(change);
  if (stored && pendingChanges.length > 0) {
    try {
      window.localStorage.setItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY, JSON.stringify(next));
      pendingChanges.length = 0;
    } catch {
      // Replay the original edits on the next readable snapshot instead of overwriting it.
    }
  }
  notify();
}

function handleStorage(event: StorageEvent): void {
  if (event.key !== null && event.key !== KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY) return;
  storeSnapshot = latestStore(readStore());
  notify();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (!storageListenerAttached) {
    window.addEventListener("storage", handleStorage);
    storageListenerAttached = true;
  }
  return () => listeners.delete(listener);
}

function withJourney(
  store: KnowledgeGapJourneyStore,
  journey: KnowledgeGapJourney
): KnowledgeGapJourneyStore {
  const journeys = { ...store.journeys, [journey.target.id]: journey };
  const retained = Object.values(journeys)
    .sort(compareKnowledgeGapJourneyRecency)
    .slice(0, MAX_KNOWLEDGE_GAP_JOURNEYS);
  return {
    version: 1,
    journeys: Object.fromEntries(retained.map((item) => [item.target.id, item])),
  };
}

function updateJourney(
  journey: KnowledgeGapJourney,
  change: (latest: KnowledgeGapJourney, now: string) => KnowledgeGapJourney
): void {
  const id = journey.target.id;
  const now = new Date().toISOString();
  updateStore((store) => {
    const latest = Object.hasOwn(store.journeys, id) ? store.journeys[id] : undefined;
    if (
      !latest ||
      latest.capturedAt !== journey.capturedAt ||
      latest.relationFingerprint !== journey.relationFingerprint
    )
      return store;
    const next = change(latest, now);
    return next === latest ? store : withJourney(store, next);
  });
}

export function useKnowledgeGapJourney(targetId: string): KnowledgeGapJourney | null {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => storeSnapshot,
    () => EMPTY_STORE
  );
  return snapshot.journeys[targetId] ?? null;
}

export function useKnowledgeGapJourneys(): readonly KnowledgeGapJourney[] {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => storeSnapshot,
    () => EMPTY_STORE
  );
  return useMemo(
    () => Object.values(snapshot.journeys).sort(compareKnowledgeGapJourneyRecency),
    [snapshot]
  );
}

export function saveKnowledgeGapJourney(plan: KnowledgeGapPlan): void {
  const journey = createKnowledgeGapJourney(plan);
  updateStore((store) =>
    Object.hasOwn(store.journeys, journey.target.id) ? store : withJourney(store, journey)
  );
}

export function migrateSavedKnowledgeGapJourney(
  journey: KnowledgeGapJourney,
  plan: KnowledgeGapPlan
): void {
  updateJourney(journey, (latest, now) => migrateKnowledgeGapJourney(latest, plan, now));
}

export function keepSavedKnowledgeGapJourney(
  journey: KnowledgeGapJourney,
  currentFingerprint: string
): void {
  updateJourney(journey, (latest, now) =>
    keepPreviousKnowledgeGapJourney(latest, currentFingerprint, now)
  );
}

export function updateSavedKnowledgeGapJourneyBudget(
  journey: KnowledgeGapJourney,
  plan: KnowledgeGapPlan
): void {
  if (journey.relationFingerprint !== plan.version.fingerprint) return;
  updateJourney(journey, (latest, now) =>
    updateKnowledgeGapJourneyBudget(latest, plan.totalMinutes, now)
  );
}

export function setKnowledgeGapCheckpoint(
  journey: KnowledgeGapJourney,
  stepId: string,
  key: KnowledgeGapCheckpointKey,
  checked: boolean
): void {
  updateJourney(journey, (latest, now) =>
    updateKnowledgeGapCheckpoint(latest, stepId, { [key]: checked }, now)
  );
}

export function setKnowledgeGapCheckpointNote(
  journey: KnowledgeGapJourney,
  stepId: string,
  note: string
): void {
  updateJourney(journey, (latest, now) =>
    updateKnowledgeGapCheckpoint(latest, stepId, { note: note.slice(0, 500) }, now)
  );
}

export function removeKnowledgeGapJourney(targetId: string): void {
  updateStore((store) => {
    if (!Object.hasOwn(store.journeys, targetId)) return store;
    const { [targetId]: _removed, ...remaining } = store.journeys;
    return { version: 1, journeys: remaining };
  });
}

export function resetKnowledgeGapJourneys(): void {
  pendingChanges.length = 0;
  updateStore(() => ({ ...EMPTY_STORE }));
}

export function importKnowledgeGapJourneyArchive(
  archive: Pick<KnowledgeGapJourneyArchive, "journeys">,
  resolution: KnowledgeGapJourneyConflictResolution
): void {
  updateStore((store) => {
    const merged = mergeKnowledgeGapJourneyArchive(
      Object.values(store.journeys),
      archive.journeys,
      resolution
    );
    return {
      version: 1,
      journeys: Object.fromEntries(merged.map((journey) => [journey.target.id, journey])),
    };
  });
}
