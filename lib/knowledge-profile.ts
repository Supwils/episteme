"use client";

import { useSyncExternalStore } from "react";
import { MAX_KNOWLEDGE_ID_LENGTH } from "./knowledge-profile-limits";

export const KNOWLEDGE_PROFILE_STORAGE_KEY = "uk-knowledge-profile-v1";
export const KNOWLEDGE_PROFILE_FORMAT = "episteme-knowledge-profile";

export interface KnowledgeProfileEntry {
  nodeId: string;
  confirmedAt: string;
}

export interface KnowledgeProfileSnapshot {
  version: 1;
  entries: readonly KnowledgeProfileEntry[];
}

const EMPTY_PROFILE: KnowledgeProfileSnapshot = { version: 1, entries: [] };
const MAX_CONFIRMED_AT_LENGTH = 40;
const listeners = new Set<() => void>();
const pendingEntries = new Map<string, KnowledgeProfileEntry | null>();
let pendingReplacement = false;
let profileSnapshot = readProfile() ?? EMPTY_PROFILE;

function isProfileEntry(value: unknown): value is KnowledgeProfileEntry {
  if (!value || typeof value !== "object") return false;
  const { nodeId, confirmedAt } = value as Partial<KnowledgeProfileEntry>;
  return (
    typeof nodeId === "string" &&
    nodeId.length > 0 &&
    nodeId.length <= MAX_KNOWLEDGE_ID_LENGTH &&
    typeof confirmedAt === "string" &&
    confirmedAt.length > 0 &&
    confirmedAt.length <= MAX_CONFIRMED_AT_LENGTH
  );
}

function profileFromEntries(entries: readonly KnowledgeProfileEntry[]): KnowledgeProfileSnapshot {
  const unique = new Map<string, KnowledgeProfileEntry>();
  for (const { nodeId, confirmedAt } of entries) {
    unique.set(nodeId, { nodeId, confirmedAt });
  }
  return { version: 1, entries: [...unique.values()] };
}

function readProfile(): KnowledgeProfileSnapshot | null {
  if (typeof window === "undefined") return null;
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(KNOWLEDGE_PROFILE_STORAGE_KEY);
  } catch {
    return null;
  }
  try {
    const entries: unknown = raw ? JSON.parse(raw)?.entries : null;
    return Array.isArray(entries)
      ? profileFromEntries(entries.filter(isProfileEntry))
      : EMPTY_PROFILE;
  } catch {
    return EMPTY_PROFILE;
  }
}

function latestEntries(
  stored = pendingReplacement ? null : readProfile()
): Map<string, KnowledgeProfileEntry> {
  const entries = new Map(
    (stored ?? profileSnapshot).entries.map((entry) => [entry.nodeId, entry])
  );
  if (stored) {
    for (const [nodeId, entry] of pendingEntries) {
      if (entry) entries.set(nodeId, entry);
      else entries.delete(nodeId);
    }
  }
  return entries;
}

function notify(): void {
  for (const listener of listeners) listener();
}

function persist(next: KnowledgeProfileSnapshot, canWrite: boolean): void {
  profileSnapshot = next;
  if (canWrite) {
    try {
      window.localStorage.setItem(KNOWLEDGE_PROFILE_STORAGE_KEY, JSON.stringify(next));
      pendingEntries.clear();
      pendingReplacement = false;
    } catch {
      // The in-memory profile remains usable when browser storage is unavailable.
    }
  }
  notify();
}

function refreshProfile(): void {
  profileSnapshot = { version: 1, entries: [...latestEntries().values()] };
}

function handleStorage(event: StorageEvent): void {
  if (event.key !== null && event.key !== KNOWLEDGE_PROFILE_STORAGE_KEY) return;
  refreshProfile();
  notify();
}

function subscribe(listener: () => void): () => void {
  if (listeners.size === 0) {
    window.addEventListener("storage", handleStorage);
    refreshProfile();
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
  };
}

export function useKnowledgeProfile(): KnowledgeProfileSnapshot {
  return useSyncExternalStore(
    subscribe,
    () => profileSnapshot,
    () => EMPTY_PROFILE
  );
}

export function usePendingKnowledgeProfileWrites(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => pendingReplacement || pendingEntries.size > 0,
    () => false
  );
}

export function retryKnowledgeProfileWrite(): void {
  if (!pendingReplacement && !pendingEntries.size) return;
  const stored = pendingReplacement ? null : readProfile();
  persist(
    { version: 1, entries: [...latestEntries(stored).values()] },
    pendingReplacement || stored !== null
  );
}

export function setKnowledgeNodeMastered(nodeId: string, mastered: boolean): void {
  const stored = pendingReplacement ? null : readProfile();
  const entries = latestEntries(stored);
  const entry = mastered ? { nodeId, confirmedAt: new Date().toISOString() } : null;
  pendingEntries.set(nodeId, entry);
  if (entry) entries.set(nodeId, entry);
  else entries.delete(nodeId);
  persist({ version: 1, entries: [...entries.values()] }, pendingReplacement || stored !== null);
}

function replaceProfile(next: KnowledgeProfileSnapshot): void {
  pendingEntries.clear();
  pendingReplacement = true;
  persist(next, true);
}

export function replaceKnowledgeProfile(value: unknown): KnowledgeProfileSnapshot {
  if (!value || typeof value !== "object") throw new Error("Invalid knowledge profile");
  const { format, version, entries } = value as Record<string, unknown>;
  // Early exports have only entries. An empty unlabelled list cannot identify a profile.
  if (
    (format !== undefined && format !== KNOWLEDGE_PROFILE_FORMAT) ||
    (version !== undefined && version !== 1) ||
    (format === KNOWLEDGE_PROFILE_FORMAT && version !== 1) ||
    !Array.isArray(entries) ||
    (entries.length === 0 && format !== KNOWLEDGE_PROFILE_FORMAT) ||
    !entries.every(isProfileEntry)
  ) {
    throw new Error("Invalid knowledge profile");
  }
  const normalized = profileFromEntries(entries);
  replaceProfile(normalized);
  return normalized;
}

export function resetKnowledgeProfile(): void {
  replaceProfile(EMPTY_PROFILE);
}
