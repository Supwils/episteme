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
type ReplayGuard = (store: KnowledgeGapJourneyStore) => boolean;
type PendingNote = {
  id: string;
  capturedAt: string;
  fingerprint: string;
  step: string;
  original: string;
  draft: string;
  title: string;
  fromEditor: boolean;
};
type PendingChange = {
  apply: StoreChange;
  replacementKey?: string;
  canReplay?: ReplayGuard;
  note?: PendingNote;
  targetId?: string;
};
type NoteConflict = { note: PendingNote; saved: string | null; draft: string; title: string };
const pendingChanges: PendingChange[] = [];
let noteConflict: NoteConflict | null = null;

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

// Keep the local draft exportable if replay would overwrite a competing edit.
function latestStore(stored: KnowledgeGapJourneyStore | null): KnowledgeGapJourneyStore | null {
  if (!stored) return null;
  let current = stored;
  noteConflict = null;
  for (const change of pendingChanges) {
    const note = change.note;
    if (note) {
      const route = current.journeys[note.id];
      const draft = note.draft;
      const saved =
        route &&
        route.capturedAt === note.capturedAt &&
        route.relationFingerprint === note.fingerprint
          ? (route.checkpoints[note.step]?.note ?? "")
          : null;
      if (saved !== note.original && saved !== draft) {
        noteConflict = { note, saved, draft, title: note.title };
        return null;
      }
    }
    if (change.canReplay && !change.canReplay(current)) return null;
    current = change.apply(current);
  }
  return current;
}

function updateStore(
  change: StoreChange,
  { replacementKey, canReplay, note, targetId }: Omit<PendingChange, "apply"> = {}
): void {
  const stored = readStore();
  const merged = latestStore(stored);
  const current = merged ?? storeSnapshot;
  const next = change(current);
  storeSnapshot = next;
  if (next !== current || note?.fromEditor) {
    // A structural change can change the meaning of an older evidence edit.
    if (replacementKey) {
      for (let index = pendingChanges.length - 1; index >= 0; index -= 1) {
        const previousKey = pendingChanges[index]?.replacementKey;
        if (!previousKey) break;
        if (previousKey !== replacementKey) continue;
        const priorNote = pendingChanges[index]?.note;
        if (note && priorNote) {
          priorNote.draft = note.draft;
          note = priorNote;
        }
        pendingChanges.splice(index, 1);
        break;
      }
    }
    pendingChanges.push({ apply: change, replacementKey, canReplay, note, targetId });
    if (note && noteConflict?.note === note) {
      noteConflict = { ...noteConflict, draft: note.draft };
    }
  }
  // A focused editor may still hold the value from before a storage event.
  if (note && merged && !latestStore(stored)) {
    notify();
    return;
  }
  if (merged && pendingChanges.length > 0) {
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
  storeSnapshot = latestStore(readStore()) ?? storeSnapshot;
  notify();
}

function subscribe(listener: () => void): () => void {
  if (listeners.size === 0) {
    window.addEventListener("storage", handleStorage);
    storeSnapshot = latestStore(readStore()) ?? storeSnapshot;
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
  };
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
  change: (latest: KnowledgeGapJourney, now: string) => KnowledgeGapJourney,
  evidenceField?: readonly [stepId: string, field: KnowledgeGapCheckpointKey | "note"],
  note?: PendingNote
): void {
  const id = journey.target.id;
  const now = new Date().toISOString();
  const replacementKey = evidenceField
    ? JSON.stringify([id, journey.capturedAt, journey.relationFingerprint, ...evidenceField])
    : undefined;
  updateStore(
    (store) => {
      const latest = Object.hasOwn(store.journeys, id) ? store.journeys[id] : undefined;
      if (
        !latest ||
        latest.capturedAt !== journey.capturedAt ||
        latest.relationFingerprint !== journey.relationFingerprint
      )
        return store;
      const next = change(latest, now);
      return next === latest ? store : withJourney(store, next);
    },
    { replacementKey, note, targetId: id }
  );
}

export function useJourneyNoteConflict() {
  return useSyncExternalStore(
    subscribe,
    () => noteConflict,
    () => null
  );
}

export function resolveJourneyNoteConflict(conflict: NoteConflict, keepDraft: boolean) {
  // A second tab can still edit the note while the reader compares the two versions.
  const stored = readStore();
  if (!stored) return;
  const merged = latestStore(stored);
  if (
    merged ||
    !noteConflict ||
    noteConflict.note !== conflict.note ||
    noteConflict.saved !== conflict.saved ||
    noteConflict.draft !== conflict.draft
  ) {
    if (merged) storeSnapshot = merged;
    notify();
    return;
  }
  const index = pendingChanges.findIndex((change) => change.note === conflict.note);
  if (index < 0) return;
  if (keepDraft) {
    if (conflict.saved === null) return;
    conflict.note.original = conflict.saved;
  } else pendingChanges.splice(index, 1);
  retryAfterResolution(stored);
}

function retryAfterResolution(stored: KnowledgeGapJourneyStore) {
  storeSnapshot = latestStore(stored) ?? storeSnapshot;
  if (pendingChanges.length) retryKnowledgeGapJourneyWrites();
  else notify();
}

export function usePendingKnowledgeGapJourneyWrites(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => pendingChanges.length > 0,
    () => false
  );
}

export function retryKnowledgeGapJourneyWrites(): void {
  if (pendingChanges.length > 0) updateStore((current) => current);
}

export function useKnowledgeGapJourney(targetId: string): KnowledgeGapJourney | null {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => storeSnapshot,
    () => EMPTY_STORE
  );
  return Object.hasOwn(snapshot.journeys, targetId) ? snapshot.journeys[targetId]! : null;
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

function sameRevision(
  left: KnowledgeGapJourney | undefined,
  right: KnowledgeGapJourney | undefined
) {
  if (
    !left ||
    !right ||
    left.target.id !== right.target.id ||
    left.capturedAt !== right.capturedAt ||
    left.updatedAt !== right.updatedAt ||
    left.relationFingerprint !== right.relationFingerprint ||
    left.totalMinutes !== right.totalMinutes
  )
    return false;
  // Replaying an earlier checkbox edit changes the timestamp but preserves remote evidence.
  const ids = Object.keys(left.checkpoints);
  return (
    ids.length === Object.keys(right.checkpoints).length &&
    ids.every((id) => {
      const a = left.checkpoints[id]!;
      const b = right.checkpoints[id];
      return (
        b &&
        a.note === b.note &&
        a.reading === b.reading &&
        a.practice === b.practice &&
        a.explanation === b.explanation &&
        a.sourceCheck === b.sourceCheck
      );
    })
  );
}

export function saveKnowledgeGapJourney(
  plan: KnowledgeGapPlan,
  expectedOldest?: KnowledgeGapJourney
): void {
  const journey = createKnowledgeGapJourney(plan);
  const canSave = (store: KnowledgeGapJourneyStore) => {
    if (Object.hasOwn(store.journeys, journey.target.id)) return false;
    const current = Object.values(store.journeys);
    return (
      current.length < MAX_KNOWLEDGE_GAP_JOURNEYS ||
      sameRevision(current.sort(compareKnowledgeGapJourneyRecency).at(-1), expectedOldest)
    );
  };
  updateStore((store) => (canSave(store) ? withJourney(store, journey) : store), {
    canReplay: canSave,
    targetId: journey.target.id,
  });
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
  updateJourney(
    journey,
    (latest, now) => updateKnowledgeGapCheckpoint(latest, stepId, { [key]: checked }, now),
    [stepId, key]
  );
}

export function setKnowledgeGapCheckpointNote(
  journey: KnowledgeGapJourney,
  stepId: string,
  note: string,
  original?: string
): void {
  updateJourney(
    journey,
    (latest, now) =>
      updateKnowledgeGapCheckpoint(latest, stepId, { note: note.slice(0, 500) }, now),
    [stepId, "note"],
    {
      id: journey.target.id,
      title: journey.target.label,
      capturedAt: journey.capturedAt,
      fingerprint: journey.relationFingerprint,
      step: stepId,
      original: original ?? journey.checkpoints[stepId]?.note ?? "",
      draft: note.slice(0, 500),
      fromEditor: original !== undefined,
    }
  );
}

// A retry must never delete a replacement or notes written after confirmation.
function removeConfirmedJourneys(confirmed: readonly KnowledgeGapJourney[]): void {
  // Discarding an unsaved draft must also release a blocked insertion at capacity.
  for (const journey of confirmed) {
    const id = journey.target.id;
    const start = pendingChanges.findIndex((entry) => entry.targetId === id && entry.canReplay);
    if (start < 0) continue;
    for (let i = pendingChanges.length - 1; i >= start; i--) {
      if (pendingChanges[i]?.targetId === id) pendingChanges.splice(i, 1);
    }
  }
  updateStore((store) => {
    const journeys = { ...store.journeys };
    for (const journey of confirmed) {
      const id = journey.target.id;
      if (sameRevision(journeys[id], journey)) delete journeys[id];
    }
    return { version: 1, journeys };
  });
}

export function removeKnowledgeGapJourney(targetId: string): void {
  const journey = storeSnapshot.journeys[targetId];
  if (journey) removeConfirmedJourneys([journey]);
}

export function resetKnowledgeGapJourneys(
  confirmed: readonly KnowledgeGapJourney[] = Object.values(storeSnapshot.journeys)
): void {
  removeConfirmedJourneys(confirmed);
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
