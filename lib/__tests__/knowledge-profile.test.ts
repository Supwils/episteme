// @vitest-environment happy-dom
import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import {
  KNOWLEDGE_PROFILE_FORMAT,
  KNOWLEDGE_PROFILE_STORAGE_KEY,
  replaceKnowledgeProfile,
  resetKnowledgeProfile,
  useKnowledgeProfile,
} from "../knowledge-profile";

const entry = { nodeId: "socrates", confirmedAt: "2026-10-05T00:00:00.000Z" };
const invalidEntries = [
  { ...entry, nodeId: "x".repeat(201) },
  { ...entry, confirmedAt: "x".repeat(41) },
];

afterEach(() => {
  resetKnowledgeProfile();
  window.localStorage.clear();
});

describe("knowledge profile backups", () => {
  it("recovers valid records when reading older browser storage", () => {
    const { result, unmount } = renderHook(useKnowledgeProfile);
    act(() => {
      localStorage.setItem(
        KNOWLEDGE_PROFILE_STORAGE_KEY,
        JSON.stringify({ entries: [entry, ...invalidEntries] })
      );
      window.dispatchEvent(new StorageEvent("storage", { key: KNOWLEDGE_PROFILE_STORAGE_KEY }));
    });
    expect(result.current.entries).toEqual([entry]);
    unmount();
  });

  it.each([
    { journeys: [] },
    { entries: [] },
    { entries: "invalid" },
    { entries: [entry, ...invalidEntries] },
    { format: "another-archive", version: 1, entries: [entry] },
    { format: KNOWLEDGE_PROFILE_FORMAT, version: 2, entries: [entry] },
    { format: KNOWLEDGE_PROFILE_FORMAT, entries: [entry] },
  ])("preserves the current profile when an archive is invalid", (archive) => {
    const snapshot = replaceKnowledgeProfile({ entries: [entry] });
    const before = localStorage.getItem(KNOWLEDGE_PROFILE_STORAGE_KEY);
    expect(() => replaceKnowledgeProfile(archive)).toThrow();
    expect(localStorage.getItem(KNOWLEDGE_PROFILE_STORAGE_KEY)).toBe(before);
    const { result, unmount } = renderHook(useKnowledgeProfile);
    expect(result.current).toBe(snapshot);
    unmount();
  });

  it("can restore an explicitly identified empty backup", () => {
    replaceKnowledgeProfile({ entries: [entry] });
    expect(
      replaceKnowledgeProfile({ format: KNOWLEDGE_PROFILE_FORMAT, version: 1, entries: [] }).entries
    ).toEqual([]);
  });
});
