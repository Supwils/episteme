// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  KNOWLEDGE_PROFILE_FORMAT,
  KNOWLEDGE_PROFILE_STORAGE_KEY,
  replaceKnowledgeProfile,
  resetKnowledgeProfile,
  setKnowledgeNodeMastered,
  useKnowledgeProfile,
} from "../knowledge-profile";

const entry = { nodeId: "socrates", confirmedAt: "2026-10-05T00:00:00.000Z" };
const invalidEntries = [
  { ...entry, nodeId: "x".repeat(201) },
  { ...entry, confirmedAt: "x".repeat(41) },
];

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  resetKnowledgeProfile();
  window.localStorage.clear();
});

describe("knowledge profile updates", () => {
  it("preserves a confirmation from another tab even before the storage event", () => {
    const { result, unmount } = renderHook(useKnowledgeProfile);
    const solarSystem = { ...entry, nodeId: "physics:T6" };
    const agriculture = "history:agricultural-revolution";
    window.localStorage.setItem(
      KNOWLEDGE_PROFILE_STORAGE_KEY,
      JSON.stringify({ version: 1, entries: [solarSystem] })
    );
    act(() => setKnowledgeNodeMastered(agriculture, true));
    expect(result.current.entries.map((item) => item.nodeId)).toEqual([
      solarSystem.nodeId,
      agriculture,
    ]);

    window.localStorage.setItem(
      KNOWLEDGE_PROFILE_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        entries: [solarSystem, { ...entry, nodeId: agriculture }, entry],
      })
    );
    act(() => setKnowledgeNodeMastered(agriculture, false));
    expect(result.current.entries).toEqual([solarSystem, entry]);
    unmount();
  });

  it("keeps unpersisted edits during cross-tab sync and after storage recovers", () => {
    const { result, unmount } = renderHook(useKnowledgeProfile);
    const write = vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
      throw new Error("Storage quota exceeded");
    });
    act(() => setKnowledgeNodeMastered(entry.nodeId, true));
    write.mockRestore();
    const other = { ...entry, nodeId: "aristotle" };
    window.localStorage.setItem(
      KNOWLEDGE_PROFILE_STORAGE_KEY,
      JSON.stringify({ version: 1, entries: [other] })
    );
    act(() =>
      window.dispatchEvent(new StorageEvent("storage", { key: KNOWLEDGE_PROFILE_STORAGE_KEY }))
    );
    expect(result.current.entries.map((item) => item.nodeId)).toEqual([other.nodeId, entry.nodeId]);
    act(() => setKnowledgeNodeMastered("plato", true));
    expect(
      JSON.parse(window.localStorage.getItem(KNOWLEDGE_PROFILE_STORAGE_KEY)!).entries.map(
        (item: { nodeId: string }) => item.nodeId
      )
    ).toEqual([other.nodeId, entry.nodeId, "plato"]);
    unmount();
  });

  it("honors an explicit reset that occurred while storage was unavailable", () => {
    const { result, unmount } = renderHook(useKnowledgeProfile);
    act(() => replaceKnowledgeProfile({ entries: [entry] }));
    const write = vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
      throw new Error("Storage quota exceeded");
    });
    act(() => resetKnowledgeProfile());
    write.mockRestore();
    act(() => setKnowledgeNodeMastered("plato", true));
    expect(result.current.entries.map((item) => item.nodeId)).toEqual(["plato"]);
    unmount();
  });

  it("does not erase a saved profile if its latest entries cannot be read", () => {
    const { result } = renderHook(useKnowledgeProfile);
    const existing = JSON.stringify({ version: 1, entries: [entry] });
    window.localStorage.setItem(KNOWLEDGE_PROFILE_STORAGE_KEY, existing);
    const read = vi.spyOn(window.localStorage, "getItem").mockImplementation(() => {
      throw new Error("Storage read unavailable");
    });
    act(() => setKnowledgeNodeMastered("plato", true));
    expect(result.current.entries.map(({ nodeId }) => nodeId)).toContain("plato");
    read.mockRestore();
    expect(window.localStorage.getItem(KNOWLEDGE_PROFILE_STORAGE_KEY)).toBe(existing);

    act(() => setKnowledgeNodeMastered("aristotle", true));
    expect(result.current.entries.map(({ nodeId }) => nodeId)).toEqual([
      "socrates",
      "plato",
      "aristotle",
    ]);
  });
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
    expect(result.current).toEqual(snapshot);
    unmount();
  });

  it("can restore an explicitly identified empty backup", () => {
    replaceKnowledgeProfile({ entries: [entry] });
    expect(
      replaceKnowledgeProfile({ format: KNOWLEDGE_PROFILE_FORMAT, version: 1, entries: [] }).entries
    ).toEqual([]);
  });
});
