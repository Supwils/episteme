// @vitest-environment happy-dom
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { buildCatalogKnowledgeGapPlan } from "../knowledge-gap-plan-catalog";
import {
  createKnowledgeGapJourney,
  updateKnowledgeGapCheckpoint,
  type KnowledgeGapJourney,
} from "../knowledge-gap-journey";
import {
  createKnowledgeGapJourneyArchive,
  MAX_KNOWLEDGE_GAP_JOURNEYS,
} from "../knowledge-gap-journey-archive";
import {
  KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY,
  importKnowledgeGapJourneyArchive,
  migrateSavedKnowledgeGapJourney,
  removeKnowledgeGapJourney,
  retryKnowledgeGapJourneyWrites,
  saveKnowledgeGapJourney,
  usePendingKnowledgeGapJourneyWrites,
  resetKnowledgeGapJourneys,
  setKnowledgeGapCheckpoint,
  setKnowledgeGapCheckpointNote,
  useKnowledgeGapJourney,
} from "../knowledge-gap-journey-store";
import {
  KNOWLEDGE_PROFILE_STORAGE_KEY,
  resetKnowledgeProfile,
  setKnowledgeNodeMastered,
} from "../knowledge-profile";
import {
  createLocalRouteArchive,
  parseLocalRouteArchive,
  LOCAL_ROUTE_ARCHIVE_FORMAT,
} from "../local-route-archive";
import {
  MENTAL_HEALTH_COMPARISON_STORAGE_KEY,
  replaceMentalHealthComparisonRecord,
  resetMentalHealthComparisonRecord,
  type MentalHealthComparisonRecord,
} from "../mental-health-tour-comparison-store";
import {
  ADOLESCENT_SERVICE_LAB_STORAGE_KEY,
  importAdolescentServiceLabSnapshots,
  removeAdolescentServiceLabSnapshot,
  resetAdolescentServiceLabSnapshots,
  saveAdolescentServiceLabSnapshot,
  useAdolescentServiceLabSnapshots,
  type AdolescentServiceLabSnapshot,
} from "@/lib/medicine/adolescent-service-lab-store";

const journey = createKnowledgeGapJourney(
  buildCatalogKnowledgeGapPlan("political-science:security-dilemma-war-peace", [], 45),
  "2026-07-20T00:00:00.000Z"
);

const comparison: MentalHealthComparisonRecord = {
  schemaVersion: 1,
  checkedIds: ["rights-and-agency", "social-support"],
  updatedAt: "2026-07-20T01:00:00.000Z",
};

function snapshot(id: string, savedAt: string): AdolescentServiceLabSnapshot {
  return {
    id,
    savedAt,
    constraints: {
      budgetUnits: 24,
      equityWeight: 2,
      minimumUnderservedShare: 0.4,
      requireCompletePathway: true,
    },
    sensitivityOptionId: "community-youth-outreach",
    costMultiplier: 1,
    effectMultiplier: 1.25,
  };
}

const baseSections = {
  journeys: [journey],
  comparison,
  serviceLabSnapshots: [snapshot("lab-a", "2026-07-20T02:00:00.000Z")],
};

beforeEach(() => {
  window.localStorage.clear();
  resetKnowledgeGapJourneys();
  resetKnowledgeProfile();
  resetMentalHealthComparisonRecord();
  resetAdolescentServiceLabSnapshots();
});

describe("journey storage", () => {
  const stepId = journey.steps[0]!.id;
  const other = createKnowledgeGapJourney(
    buildCatalogKnowledgeGapPlan("economics:us-macro-diagnosis-2026", [], 45)
  );
  const withRemoteNote = updateKnowledgeGapCheckpoint(journey, stepId, { note: "另页笔记" });

  function writeFromOtherTab(...journeys: KnowledgeGapJourney[]) {
    window.localStorage.setItem(
      KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        journeys: Object.fromEntries(journeys.map((entry) => [entry.target.id, entry])),
      })
    );
  }

  function persistedJourneys(): Record<string, KnowledgeGapJourney> {
    return JSON.parse(window.localStorage.getItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY)!).journeys;
  }

  it("does not let a replayed checkbox mask someone else's note before deletion", () => {
    importKnowledgeGapJourneyArchive({ journeys: [journey] }, "keep-existing");
    const write = vi.spyOn(localStorage, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    setKnowledgeGapCheckpoint(journey, stepId, "reading", true);
    removeKnowledgeGapJourney(journey.target.id);
    write.mockRestore();
    writeFromOtherTab(withRemoteNote);
    retryKnowledgeGapJourneyWrites();
    expect(persistedJourneys()[journey.target.id]?.checkpoints[stepId]?.note).toBe("另页笔记");
  });

  it("preserves a recreated route when a failed deletion is retried", () => {
    importKnowledgeGapJourneyArchive({ journeys: [journey] }, "keep-existing");
    const write = vi.spyOn(localStorage, "setItem").mockImplementationOnce(() => {
      throw new Error("quota");
    });
    removeKnowledgeGapJourney(journey.target.id);
    write.mockRestore();
    const replacement = { ...withRemoteNote, capturedAt: withRemoteNote.updatedAt };
    writeFromOtherTab(replacement);
    retryKnowledgeGapJourneyWrites();
    expect(persistedJourneys()[journey.target.id]).toEqual(replacement);
  });

  it("does not clear routes saved in another tab after a failed reset", () => {
    importKnowledgeGapJourneyArchive({ journeys: [journey] }, "keep-existing");
    const write = vi.spyOn(localStorage, "setItem").mockImplementationOnce(() => {
      throw new Error("quota");
    });
    resetKnowledgeGapJourneys();
    write.mockRestore();
    writeFromOtherTab(journey, other);
    retryKnowledgeGapJourneyWrites();
    expect(Object.values(persistedJourneys())).toEqual([other]);
  });

  it("refreshes journeys when the first reader subscribes", () => {
    writeFromOtherTab(journey);
    const hook = renderHook(() => useKnowledgeGapJourney(journey.target.id));
    expect(hook.result.current).toEqual(journey);
    hook.unmount();
  });

  it("keeps conflicting notes available locally without overwriting the other tab", () => {
    importKnowledgeGapJourneyArchive({ journeys: [journey] }, "keep-existing");
    const hook = renderHook(() => ({
      route: useKnowledgeGapJourney(journey.target.id),
      pending: usePendingKnowledgeGapJourneyWrites(),
    }));
    const write = vi.spyOn(localStorage, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    act(() => setKnowledgeGapCheckpointNote(journey, stepId, "草稿"));
    write.mockRestore();
    writeFromOtherTab(withRemoteNote);
    act(retryKnowledgeGapJourneyWrites);
    expect(persistedJourneys()[journey.target.id]).toEqual(withRemoteNote);
    expect(hook.result.current.route?.checkpoints[stepId]?.note).toBe("草稿");
    expect(hook.result.current.pending).toBe(true);
    hook.unmount();
    writeFromOtherTab(journey);
    retryKnowledgeGapJourneyWrites();
  });

  it("retains a draft when another tab fills the last slot", () => {
    const plan = buildCatalogKnowledgeGapPlan(journey.target.id, [], 45);
    const hook = renderHook(() => useKnowledgeGapJourney(journey.target.id));
    const write = vi.spyOn(localStorage, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    act(() => saveKnowledgeGapJourney(plan));
    act(() => setKnowledgeGapCheckpointNote(hook.result.current!, stepId, "新路线备注"));
    write.mockRestore();
    const full = Array.from({ length: MAX_KNOWLEDGE_GAP_JOURNEYS }, (_, i) => ({
      ...other,
      target: { ...other.target, id: String(i) },
    }));
    writeFromOtherTab(...full);
    act(() => window.dispatchEvent(new StorageEvent("storage")));
    act(retryKnowledgeGapJourneyWrites);
    expect(hook.result.current?.checkpoints[stepId]?.note).toBe("新路线备注");
    expect(Object.keys(persistedJourneys())).toHaveLength(full.length);
    writeFromOtherTab(...full.slice(1));
    act(retryKnowledgeGapJourneyWrites);
    expect(persistedJourneys()[journey.target.id]?.checkpoints[stepId]?.note).toBe("新路线备注");
    hook.unmount();
  });

  it("can discard a pending route at capacity and still replay an unrelated checkbox", () => {
    const plan = buildCatalogKnowledgeGapPlan(journey.target.id, [], 45);
    importKnowledgeGapJourneyArchive({ journeys: [other] }, "keep-existing");
    const hook = renderHook(() => useKnowledgeGapJourney(journey.target.id));
    const write = vi.spyOn(localStorage, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    act(() => saveKnowledgeGapJourney(plan));
    act(() => setKnowledgeGapCheckpointNote(hook.result.current!, stepId, "临时备注"));
    const otherStep = other.steps[0]!.id;
    act(() => setKnowledgeGapCheckpoint(other, otherStep, "reading", true));
    write.mockRestore();
    const rest = Array.from({ length: MAX_KNOWLEDGE_GAP_JOURNEYS - 1 }, (_, index) => ({
      ...other,
      target: { ...other.target, id: String(index) },
    }));
    writeFromOtherTab(other, ...rest);
    act(retryKnowledgeGapJourneyWrites);
    act(() => removeKnowledgeGapJourney(journey.target.id));
    expect(persistedJourneys()[other.target.id]?.checkpoints[otherStep]?.reading).toBe(true);
    expect(Object.keys(persistedJourneys())).toHaveLength(MAX_KNOWLEDGE_GAP_JOURNEYS);
    hook.unmount();
  });

  it("can remove a pending journey after coalescing edits in a different order", () => {
    importKnowledgeGapJourneyArchive({ journeys: [journey] }, "keep-existing");
    const write = vi.spyOn(localStorage, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    setKnowledgeGapCheckpoint(journey, stepId, "reading", true);
    setKnowledgeGapCheckpoint(journey, journey.steps[1]!.id, "reading", true);
    setKnowledgeGapCheckpoint(journey, stepId, "reading", false);
    write.mockRestore();
    removeKnowledgeGapJourney(journey.target.id);
    expect(Object.keys(persistedJourneys())).toHaveLength(0);
  });

  it("merges a checkbox with the latest note and routes before the storage event arrives", () => {
    importKnowledgeGapJourneyArchive({ journeys: [journey] }, "keep-existing");
    writeFromOtherTab(withRemoteNote, other);

    setKnowledgeGapCheckpoint(journey, stepId, "reading", true);

    expect(persistedJourneys()[journey.target.id]?.checkpoints[stepId]).toMatchObject({
      reading: true,
      note: "另页笔记",
    });
    expect(persistedJourneys()[other.target.id]).toEqual(other);
  });

  it("does not restore a route removed in a different tab and respects import conflict choices", () => {
    importKnowledgeGapJourneyArchive({ journeys: [journey] }, "keep-existing");
    writeFromOtherTab(other);

    setKnowledgeGapCheckpoint(journey, stepId, "reading", true);
    expect(Object.values(persistedJourneys())).toEqual([other]);
    writeFromOtherTab(withRemoteNote, other);
    importKnowledgeGapJourneyArchive({ journeys: [journey] }, "keep-existing");
    expect(persistedJourneys()[journey.target.id]).toEqual(withRemoteNote);
    importKnowledgeGapJourneyArchive({ journeys: [journey] }, "replace-existing");
    expect(persistedJourneys()[journey.target.id]).toEqual(journey);
    removeKnowledgeGapJourney(journey.target.id);
    expect(Object.values(persistedJourneys())).toEqual([other]);
  });

  it("migrates from the latest evidence and ignores edits still pointing to the previous version", () => {
    const plan = buildCatalogKnowledgeGapPlan(journey.target.id, [], 45);
    const next = { ...plan, version: { ...plan.version, fingerprint: "next-route" } };
    importKnowledgeGapJourneyArchive({ journeys: [journey] }, "keep-existing");
    writeFromOtherTab(withRemoteNote, other);

    migrateSavedKnowledgeGapJourney(journey, next);
    setKnowledgeGapCheckpointNote(journey, stepId, "旧页面笔记");

    expect(persistedJourneys()[journey.target.id]).toMatchObject({
      capturedAt: journey.capturedAt,
      relationFingerprint: next.version.fingerprint,
      checkpoints: { [stepId]: { note: "另页笔记" } },
    });
    expect(persistedJourneys()[other.target.id]).toEqual(other);
  });

  it("preserves local field changes through read and write failures without replacing a remote note", () => {
    importKnowledgeGapJourneyArchive({ journeys: [journey] }, "keep-existing");
    const { result } = renderHook(() => useKnowledgeGapJourney(journey.target.id));
    writeFromOtherTab(withRemoteNote, other);
    const storage = window.localStorage;
    const read = vi.spyOn(storage, "getItem").mockImplementation(() => {
      throw new Error("read unavailable");
    });
    try {
      act(() => setKnowledgeGapCheckpoint(journey, stepId, "reading", true));
      expect(result.current?.checkpoints[stepId]?.reading).toBe(true);
    } finally {
      read.mockRestore();
    }
    expect(persistedJourneys()[journey.target.id]).toEqual(withRemoteNote);

    const write = vi.spyOn(storage, "setItem").mockImplementation(() => {
      throw new Error("write unavailable");
    });
    try {
      act(() => setKnowledgeGapCheckpoint(journey, stepId, "practice", true));
      expect(result.current?.checkpoints[stepId]).toMatchObject({
        reading: true,
        practice: true,
        note: "另页笔记",
      });
    } finally {
      write.mockRestore();
    }
    writeFromOtherTab(
      updateKnowledgeGapCheckpoint(withRemoteNote, stepId, { note: "另页新笔记" }),
      other
    );
    act(() => setKnowledgeGapCheckpointNote(journey, journey.steps[1]!.id, "当前页备注"));
    expect(persistedJourneys()[journey.target.id]?.checkpoints[stepId]).toMatchObject({
      reading: true,
      practice: true,
      note: "另页新笔记",
    });
    expect(persistedJourneys()[other.target.id]).toEqual(other);
  });
});

describe("service snapshot storage", () => {
  const original = snapshot("original", "2026-07-20T00:00:00.000Z");
  const otherTab = snapshot("other-tab", "2026-07-20T02:00:00.000Z");

  function writeFromOtherTab(snapshots: readonly AdolescentServiceLabSnapshot[]) {
    window.localStorage.setItem(
      ADOLESCENT_SERVICE_LAB_STORAGE_KEY,
      JSON.stringify({ version: 1, snapshots })
    );
  }

  function persistedSnapshots(): AdolescentServiceLabSnapshot[] {
    return JSON.parse(window.localStorage.getItem(ADOLESCENT_SERVICE_LAB_STORAGE_KEY)!).snapshots;
  }

  it("loads the latest snapshots when the lab opens after storage changed", () => {
    writeFromOtherTab([otherTab]);
    const hook = renderHook(useAdolescentServiceLabSnapshots);
    expect(hook.result.current).toEqual([otherTab]);
    hook.unmount();
  });

  it("keeps another tab's save and removal before its storage event arrives", () => {
    importAdolescentServiceLabSnapshots([original]);
    writeFromOtherTab([otherTab]);

    const saved = saveAdolescentServiceLabSnapshot(original);

    expect(persistedSnapshots()).toHaveLength(2);
    expect(persistedSnapshots()).toEqual(expect.arrayContaining([saved, otherTab]));
  });

  it("removes one snapshot without overwriting an unseen tab addition", () => {
    importAdolescentServiceLabSnapshots([original]);
    writeFromOtherTab([original, otherTab]);

    removeAdolescentServiceLabSnapshot(original.id);

    expect(persistedSnapshots()).toEqual([otherTab]);
  });

  it("replays pending additions and removals after snapshot storage recovers", () => {
    importAdolescentServiceLabSnapshots([original]);
    const { result, unmount } = renderHook(useAdolescentServiceLabSnapshots);
    const pending = snapshot("pending", "2026-07-20T03:00:00.000Z");
    const write = vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
      throw new Error("Storage quota exceeded");
    });
    try {
      act(() => removeAdolescentServiceLabSnapshot(original.id));
      act(() => importAdolescentServiceLabSnapshots([pending]));
      expect(result.current).toEqual([pending]);
    } finally {
      write.mockRestore();
    }

    writeFromOtherTab([original, otherTab]);
    act(() => {
      window.dispatchEvent(
        new StorageEvent("storage", { key: ADOLESCENT_SERVICE_LAB_STORAGE_KEY })
      );
    });
    expect(result.current).toEqual([pending, otherTab]);
    const duplicate = { ...otherTab, costMultiplier: 1.5 };
    act(() => importAdolescentServiceLabSnapshots([duplicate]));
    expect(persistedSnapshots()).toEqual([pending, otherTab]);
    unmount();
  });

  it("keeps an explicit reset when snapshot storage denies the first write", () => {
    importAdolescentServiceLabSnapshots([original]);
    const write = vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
      throw new Error("Storage quota exceeded");
    });
    try {
      resetAdolescentServiceLabSnapshots();
    } finally {
      write.mockRestore();
    }
    expect(persistedSnapshots()).toEqual([original]);

    importAdolescentServiceLabSnapshots([otherTab]);
    expect(persistedSnapshots()).toEqual([otherTab]);
  });

  it("keeps snapshot edits in memory when reading the latest storage is denied", () => {
    importAdolescentServiceLabSnapshots([original]);
    writeFromOtherTab([original, otherTab]);
    const pending = snapshot("pending", "2026-07-20T03:00:00.000Z");
    const read = vi.spyOn(window.localStorage, "getItem").mockImplementation(() => {
      throw new Error("Storage access denied");
    });
    const write = vi.spyOn(window.localStorage, "setItem");
    try {
      importAdolescentServiceLabSnapshots([pending]);
      expect(write).not.toHaveBeenCalled();
    } finally {
      read.mockRestore();
      write.mockRestore();
    }
    expect(persistedSnapshots()).toEqual([original, otherTab]);

    removeAdolescentServiceLabSnapshot(original.id);
    expect(persistedSnapshots()).toEqual([pending, otherTab]);
  });
});

describe("local route archive", () => {
  it("round-trips journeys, comparison records and service lab snapshots", () => {
    const archive = createLocalRouteArchive(baseSections, "2026-07-20T03:00:00.000Z");
    const parsed = parseLocalRouteArchive(JSON.parse(JSON.stringify(archive)));

    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.archive.format).toBe(LOCAL_ROUTE_ARCHIVE_FORMAT);
    expect(parsed.archive.journeys.map((item) => item.target.id)).toEqual([journey.target.id]);
    expect(parsed.archive.comparison).toEqual(comparison);
    expect(parsed.archive.serviceLabSnapshots).toEqual(baseSections.serviceLabSnapshots);
  });

  it("omits an empty comparison record and caps service lab snapshots", () => {
    const archive = createLocalRouteArchive(
      {
        journeys: [],
        comparison: { schemaVersion: 1, checkedIds: [], updatedAt: "2026-07-20T01:00:00.000Z" },
        serviceLabSnapshots: Array.from({ length: 10 }, (_, index) =>
          snapshot(`lab-${index}`, `2026-07-20T0${index % 10}:00:00.000Z`)
        ),
      },
      "2026-07-20T03:00:00.000Z"
    );

    expect(archive.comparison).toBeNull();
    expect(archive.serviceLabSnapshots).toHaveLength(8);
    expect(parseLocalRouteArchive(JSON.parse(JSON.stringify(archive))).ok).toBe(true);
  });

  it("retains newer imported service snapshots across timezone offsets", () => {
    const older = snapshot("older", "2026-07-20T10:00:00+08:00");
    const newer = snapshot("newer", "2026-07-20T09:00:00+01:00");
    importAdolescentServiceLabSnapshots([
      older,
      ...Array.from({ length: 7 }, (_, index) =>
        snapshot(`recent-${index}`, `2026-07-20T${11 + index}:00:00.000Z`)
      ),
    ]);
    const archive = createLocalRouteArchive({ ...baseSections, serviceLabSnapshots: [newer] });
    const parsed = parseLocalRouteArchive(JSON.parse(JSON.stringify(archive)));
    if (!parsed.ok) throw new Error(parsed.error);
    importAdolescentServiceLabSnapshots(parsed.archive.serviceLabSnapshots);

    const stored = JSON.parse(window.localStorage.getItem(ADOLESCENT_SERVICE_LAB_STORAGE_KEY)!);
    expect(stored.snapshots).toHaveLength(8);
    expect(stored.snapshots).not.toContainEqual(older);
    expect(stored.snapshots.at(-1)).toEqual(newer);
  });

  it("exports the latest service snapshots in UTC order and preserves input order for ties", () => {
    const older = snapshot("older", "2026-07-20T10:00:00+08:00");
    const first = snapshot("first", "2026-07-20T09:00:00+01:00");
    const second = snapshot("second", "2026-07-20T10:00:00+02:00");
    const serviceLabSnapshots = [
      older,
      first,
      second,
      ...Array.from({ length: 6 }, (_, index) =>
        snapshot(`recent-${index}`, `2026-07-20T${11 + index}:00:00.000Z`)
      ),
    ];
    const offsetArchive = createLocalRouteArchive({ ...baseSections, serviceLabSnapshots });
    const utcArchive = createLocalRouteArchive({
      ...baseSections,
      serviceLabSnapshots: serviceLabSnapshots.map((entry) => ({
        ...entry,
        savedAt: new Date(entry.savedAt).toISOString(),
      })),
    });
    expect(offsetArchive.serviceLabSnapshots).toHaveLength(8);
    expect(offsetArchive.serviceLabSnapshots.map(({ id }) => id)).toEqual(
      utcArchive.serviceLabSnapshots.map(({ id }) => id)
    );
    expect(offsetArchive.serviceLabSnapshots.slice(-2)).toEqual([first, second]);
  });

  it("migrates legacy journey-only archives into the unified shape", () => {
    const legacy = createKnowledgeGapJourneyArchive([journey], "2026-07-13T03:00:00.000Z");
    const parsed = parseLocalRouteArchive(JSON.parse(JSON.stringify(legacy)));

    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.archive.format).toBe(LOCAL_ROUTE_ARCHIVE_FORMAT);
    expect(parsed.archive.journeys).toHaveLength(1);
    expect(parsed.archive.comparison).toBeNull();
    expect(parsed.archive.serviceLabSnapshots).toEqual([]);
  });

  it("retains the newer imported journey across timezone offsets at capacity", () => {
    const older = { ...journey, updatedAt: "2026-07-20T10:00:00+08:00" };
    const newer = createKnowledgeGapJourney(
      buildCatalogKnowledgeGapPlan("economics:us-macro-diagnosis-2026", [], 45),
      "2026-07-20T09:00:00+01:00"
    );
    const recent = Array.from({ length: MAX_KNOWLEDGE_GAP_JOURNEYS - 1 }, (_, index) => ({
      ...journey,
      target: { ...journey.target, id: `recent-${index}` },
      updatedAt: new Date(Date.UTC(2026, 6, 21, index)).toISOString(),
    }));
    importKnowledgeGapJourneyArchive({ journeys: [older, ...recent] }, "keep-existing");

    const archive = createLocalRouteArchive({ ...baseSections, journeys: [newer] });
    const parsed = parseLocalRouteArchive(JSON.parse(JSON.stringify(archive)));
    if (!parsed.ok) throw new Error(parsed.error);
    importKnowledgeGapJourneyArchive(parsed.archive, "keep-existing");

    const stored = JSON.parse(window.localStorage.getItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY)!);
    expect(Object.keys(stored.journeys)).toHaveLength(MAX_KNOWLEDGE_GAP_JOURNEYS);
    expect(stored.journeys[older.target.id]).toBeUndefined();
    expect(stored.journeys[newer.target.id]).toEqual(newer);
  });

  it("rejects malformed unified archives section by section", () => {
    const base = createLocalRouteArchive(baseSections, "2026-07-20T03:00:00.000Z");
    const roundTrip = (value: unknown) => parseLocalRouteArchive(JSON.parse(JSON.stringify(value)));

    expect(roundTrip({ ...base, format: "something-else" })).toEqual({
      ok: false,
      error: "invalid-format",
    });
    expect(roundTrip({ ...base, version: 2 })).toEqual({
      ok: false,
      error: "unsupported-version",
    });
    expect(
      roundTrip({
        ...base,
        comparison: {
          schemaVersion: 1,
          checkedIds: ["unknown-checkpoint"],
          updatedAt: "2026-07-20T01:00:00.000Z",
        },
      })
    ).toEqual({
      ok: false,
      error: "invalid-comparison",
    });
    expect(
      roundTrip({
        ...base,
        serviceLabSnapshots: [
          { ...snapshot("lab-a", "2026-07-20T02:00:00.000Z"), costMultiplier: 9 },
        ],
      })
    ).toEqual({ ok: false, error: "invalid-service-lab-snapshots" });
    expect(
      roundTrip({
        ...base,
        serviceLabSnapshots: [
          snapshot("lab-dup", "2026-07-20T02:00:00.000Z"),
          snapshot("lab-dup", "2026-07-20T02:10:00.000Z"),
        ],
      })
    ).toEqual({ ok: false, error: "duplicate-service-lab-snapshots" });
    expect(
      roundTrip({
        ...base,
        serviceLabSnapshots: Array.from({ length: 9 }, (_, index) =>
          snapshot(`lab-${index}`, "2026-07-20T02:00:00.000Z")
        ),
      })
    ).toEqual({ ok: false, error: "too-many-service-lab-snapshots" });
  });

  it("imports every section without ever touching the mastered profile", () => {
    setKnowledgeNodeMastered("political-science:public-policy", true);
    const before = window.localStorage.getItem(KNOWLEDGE_PROFILE_STORAGE_KEY);

    const parsed = parseLocalRouteArchive(
      JSON.parse(JSON.stringify(createLocalRouteArchive(baseSections)))
    );
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;

    importKnowledgeGapJourneyArchive(parsed.archive, "keep-existing");
    if (parsed.archive.comparison) replaceMentalHealthComparisonRecord(parsed.archive.comparison);
    importAdolescentServiceLabSnapshots(parsed.archive.serviceLabSnapshots);

    expect(window.localStorage.getItem(KNOWLEDGE_PROFILE_STORAGE_KEY)).toBe(before);
    expect(window.localStorage.getItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY)).toContain(
      journey.target.id
    );
    expect(window.localStorage.getItem(MENTAL_HEALTH_COMPARISON_STORAGE_KEY)).toContain(
      "rights-and-agency"
    );
    expect(window.localStorage.getItem(ADOLESCENT_SERVICE_LAB_STORAGE_KEY)).toContain("lab-a");

    const exported = JSON.stringify(createLocalRouteArchive(baseSections));
    expect(exported).not.toContain("entries");
    expect(exported).not.toContain(KNOWLEDGE_PROFILE_STORAGE_KEY);
  });
});
