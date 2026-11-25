"use client";

import { useSyncExternalStore } from "react";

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
const MAX_NODE_ID_LENGTH = 200;
const MAX_CONFIRMED_AT_LENGTH = 40;
const listeners = new Set<() => void>();
let storageListenerAttached = false;
let profileSnapshot = typeof window === "undefined" ? EMPTY_PROFILE : readProfile();

function isProfileEntry(value: unknown): value is KnowledgeProfileEntry {
  if (!value || typeof value !== "object") return false;
  const { nodeId, confirmedAt } = value as Partial<KnowledgeProfileEntry>;
  return (
    typeof nodeId === "string" &&
    nodeId.length > 0 &&
    nodeId.length <= MAX_NODE_ID_LENGTH &&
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

function readProfile(): KnowledgeProfileSnapshot {
  try {
    const raw = window.localStorage.getItem(KNOWLEDGE_PROFILE_STORAGE_KEY);
    const entries: unknown = raw ? JSON.parse(raw)?.entries : null;
    return Array.isArray(entries)
      ? profileFromEntries(entries.filter(isProfileEntry))
      : EMPTY_PROFILE;
  } catch {
    return EMPTY_PROFILE;
  }
}

function notify(): void {
  for (const listener of listeners) listener();
}

function persist(next: KnowledgeProfileSnapshot): void {
  profileSnapshot = next;
  try {
    window.localStorage.setItem(KNOWLEDGE_PROFILE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // The in-memory profile remains usable when browser storage is unavailable.
  }
  notify();
}

function handleStorage(event: StorageEvent): void {
  if (event.key !== KNOWLEDGE_PROFILE_STORAGE_KEY) return;
  profileSnapshot = readProfile();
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

export function useKnowledgeProfile(): KnowledgeProfileSnapshot {
  return useSyncExternalStore(
    subscribe,
    () => profileSnapshot,
    () => EMPTY_PROFILE
  );
}

export function setKnowledgeNodeMastered(nodeId: string, mastered: boolean): void {
  const entries = new Map(profileSnapshot.entries.map((entry) => [entry.nodeId, entry]));
  if (mastered) entries.set(nodeId, { nodeId, confirmedAt: new Date().toISOString() });
  else entries.delete(nodeId);
  persist({ version: 1, entries: [...entries.values()] });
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
  persist(normalized);
  return normalized;
}

export function resetKnowledgeProfile(): void {
  persist(EMPTY_PROFILE);
}
