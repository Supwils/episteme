// @vitest-environment happy-dom
import React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { GraphNode } from "@/lib/graph-engine";
import { buildKnowledgeGapPlan } from "@/lib/knowledge-gap-plan";
import { buildCatalogKnowledgeGapPlan } from "@/lib/knowledge-gap-plan-catalog";
import { createKnowledgeGapJourneyArchive } from "@/lib/knowledge-gap-journey-archive";
import { createLocalRouteArchive } from "@/lib/local-route-archive";
import {
  MENTAL_HEALTH_COMPARISON_STORAGE_KEY,
  resetMentalHealthComparisonRecord,
} from "@/lib/mental-health-tour-comparison-store";
import {
  ADOLESCENT_SERVICE_LAB_STORAGE_KEY,
  importAdolescentServiceLabSnapshots,
  MAX_ADOLESCENT_SERVICE_LAB_SNAPSHOTS,
  resetAdolescentServiceLabSnapshots,
  type AdolescentServiceLabSnapshot,
} from "@/lib/medicine/adolescent-service-lab-store";
import {
  resetKnowledgeGapJourneys,
  saveKnowledgeGapJourney,
  setKnowledgeGapCheckpointNote,
  KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY,
} from "@/lib/knowledge-gap-journey-store";
import {
  createKnowledgeGapJourney,
  updateKnowledgeGapCheckpoint,
  type KnowledgeGapJourney,
} from "@/lib/knowledge-gap-journey";
import { KnowledgeJourneyArchiveActions } from "../KnowledgeJourneyArchiveActions";
import { KnowledgeJourneyLibrary } from "../KnowledgeJourneyLibrary";

function node(id: string, level: 1 | 2, prerequisiteIds: string[] = []): GraphNode {
  return {
    id,
    label: id,
    domain: "sociology",
    type: "concept",
    slug: id,
    tags: [],
    description: id,
    knowledgeLevel: level,
    knowledgeLevelSource: "curated",
    prerequisiteIds,
    evidenceMode: "comparative",
  };
}

const plan = buildKnowledgeGapPlan(
  [node("root", 1), node("target", 2, ["root"])],
  [],
  "target",
  [],
  45
);

beforeEach(() => {
  resetKnowledgeGapJourneys();
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ plans: [plan], unavailableTargetIds: [] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    )
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  resetKnowledgeGapJourneys();
  vi.unstubAllGlobals();
});

describe("KnowledgeJourneyLibrary", () => {
  it("shows the remaining routes when the selected domain disappears", () => {
    saveKnowledgeGapJourney(plan);
    saveKnowledgeGapJourney(
      buildCatalogKnowledgeGapPlan("economics:us-macro-diagnosis-2026", [], 45)
    );
    render(
      <KnowledgeJourneyLibrary
        knownIds={[]}
        canCheckVersions={false}
        masteredIds={new Set()}
        onOpenJourney={vi.fn()}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: "打开档案库" }));
    const filter = screen.getByLabelText("路线学科筛选");
    fireEvent.change(filter, { target: { value: plan.target.domainId } });
    fireEvent.click(screen.getByRole("button", { name: "删除" }));
    fireEvent.click(screen.getByRole("button", { name: "确认删除" }));
    expect(screen.queryByText(/显示 1\/1 条/)).not.toBeNull();
    expect(filter).toHaveProperty("value", "all");
  });

  it("requires a new confirmation if another tab replaces the route", () => {
    saveKnowledgeGapJourney(plan);
    render(
      <KnowledgeJourneyLibrary
        knownIds={[]}
        canCheckVersions={false}
        masteredIds={new Set()}
        onOpenJourney={vi.fn()}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: "打开档案库" }));
    fireEvent.click(screen.getByRole("button", { name: "删除" }));
    const key = KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY;
    const replacement = createKnowledgeGapJourney(plan, "2026-01-01T00:00:00.000Z");
    localStorage.setItem(key, JSON.stringify({ version: 1, journeys: { target: replacement } }));
    act(() => window.dispatchEvent(new StorageEvent("storage", { key })));
    expect(screen.queryByRole("button", { name: "确认删除" })).toBeNull();
  });

  it("keeps verified plans available after a local evidence edit", async () => {
    saveKnowledgeGapJourney(plan);
    render(
      <KnowledgeJourneyLibrary knownIds={[]} masteredIds={new Set()} onOpenJourney={vi.fn()} />
    );
    fireEvent.click(screen.getByRole("button", { name: "打开档案库" }));
    const open = screen.getByRole("button", { name: "打开路线详情" });
    await waitFor(() => expect(open).toHaveProperty("disabled", false));

    const key = KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY;
    const { journeys } = JSON.parse(localStorage.getItem(key)!) as {
      journeys: Record<string, KnowledgeGapJourney>;
    };
    act(() =>
      setKnowledgeGapCheckpointNote(journeys[plan.target.id]!, plan.steps[0]!.id, "新的证据")
    );

    expect(localStorage.getItem(key)).toContain('"note":"新的证据"');
    expect(fetch).toHaveBeenCalledOnce();
    expect(open).toHaveProperty("disabled", false);
  });
  it("renders an archived target with an ordinary object method name as unavailable", async () => {
    const old = { ...plan, target: { ...plan.target, id: "constructor", label: "旧路线" } };
    saveKnowledgeGapJourney(old);
    vi.mocked(fetch).mockResolvedValueOnce(
      Response.json({ plans: [], unavailableTargetIds: ["constructor"] })
    );
    render(
      <KnowledgeJourneyLibrary knownIds={[]} masteredIds={new Set()} onOpenJourney={vi.fn()} />
    );
    fireEvent.click(screen.getByRole("button", { name: "打开档案库" }));
    await screen.findByText("版本不可核对");
    expect(screen.getByRole("button", { name: "导出路线档案" })).toHaveProperty("disabled", false);
  });

  it("checks healthy journeys alongside an archived ID outside the request limit", async () => {
    const oversized = "x".repeat(201);
    saveKnowledgeGapJourney({ ...plan, target: { ...plan.target, id: oversized } });
    saveKnowledgeGapJourney(plan);
    render(
      <KnowledgeJourneyLibrary knownIds={[]} masteredIds={new Set()} onOpenJourney={vi.fn()} />
    );
    fireEvent.click(screen.getByRole("button", { name: "打开档案库" }));
    await waitFor(() => expect(fetch).toHaveBeenCalledOnce());
    const body = JSON.parse(String(vi.mocked(fetch).mock.calls[0]![1]?.body));
    expect(body.journeys).toEqual([{ targetId: plan.target.id, minutes: plan.totalMinutes }]);
    expect(window.localStorage.getItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY)).toContain(oversized);
  });

  it("withdraws the old migration when the updated profile cannot be checked", async () => {
    saveKnowledgeGapJourney(plan);
    const revised = { ...plan, version: { ...plan.version, fingerprint: "revised" } };
    vi.mocked(fetch)
      .mockResolvedValueOnce(Response.json({ plans: [revised], unavailableTargetIds: [] }))
      .mockRejectedValueOnce(new Error("offline"));
    const library = (knownIds: string[]) => (
      <KnowledgeJourneyLibrary
        knownIds={knownIds}
        masteredIds={new Set(knownIds)}
        onOpenJourney={vi.fn()}
      />
    );
    const { rerender } = render(library([]));
    fireEvent.click(screen.getByRole("button", { name: "打开档案库" }));
    await screen.findByRole("button", { name: "迁移当前路线" });
    rerender(library(["root"]));
    await screen.findByRole("alert");
    expect(screen.queryByRole("button", { name: "迁移当前路线" })).toBeNull();
    expect(screen.getByLabelText("target路线档案")).toBeDefined();
  });

  it.each(["edges", "relationReleases"])(
    "preserves healthy local journeys when another journey has malformed %s",
    (field) => {
      const keptPlan = buildCatalogKnowledgeGapPlan(
        "political-science:security-dilemma-war-peace",
        [],
        45
      );
      const kept = updateKnowledgeGapCheckpoint(
        createKnowledgeGapJourney(keptPlan),
        keptPlan.steps[0]!.id,
        { reading: true, note: "已核对正文" }
      );
      const damaged = createKnowledgeGapJourney(
        buildCatalogKnowledgeGapPlan("economics:us-macro-diagnosis-2026", [], 45)
      );
      render(
        <KnowledgeJourneyLibrary knownIds={[]} masteredIds={new Set()} onOpenJourney={vi.fn()} />
      );

      window.localStorage.setItem(
        KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY,
        JSON.stringify({
          version: 1,
          journeys: {
            [kept.target.id]: kept,
            [damaged.target.id]: { ...damaged, [field]: [null] },
          },
        })
      );
      act(() => {
        window.dispatchEvent(
          new StorageEvent("storage", { key: KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY })
        );
      });
      expect(screen.getByText(/本机保存 1\/16 条路线/)).toBeDefined();

      act(() => saveKnowledgeGapJourney(plan));
      const stored = JSON.parse(window.localStorage.getItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY)!);
      expect(stored.journeys[kept.target.id]).toEqual(kept);
      expect(stored.journeys[plan.target.id]).toBeDefined();
      expect(stored.journeys[damaged.target.id]).toBeUndefined();
    }
  );

  it("loads versions on demand and filters a route by lifecycle and evidence", async () => {
    saveKnowledgeGapJourney(plan);
    render(
      <KnowledgeJourneyLibrary knownIds={[]} masteredIds={new Set()} onOpenJourney={vi.fn()} />
    );

    expect(fetch).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "打开档案库" }));
    await screen.findByText("当前版本");
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(screen.getByText("尚未记录 · 0/8")).toBeDefined();
    expect(screen.getByText("root · 阅读正文")).toBeDefined();

    fireEvent.change(screen.getByLabelText("路线版本状态筛选"), {
      target: { value: "pending" },
    });
    expect(screen.getByText("没有符合当前筛选的路线。")).toBeDefined();
    fireEvent.change(screen.getByLabelText("路线版本状态筛选"), {
      target: { value: "current" },
    });
    expect(screen.getByLabelText("target路线档案")).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "删除" }));
    fireEvent.click(screen.getByRole("button", { name: "确认删除" }));
    expect(screen.getByText("尚未保存学习路线。")).toBeDefined();
  });

  it("previews an import conflict and applies only the explicit replacement choice", async () => {
    saveKnowledgeGapJourney(plan);
    render(
      <KnowledgeJourneyLibrary knownIds={[]} masteredIds={new Set()} onOpenJourney={vi.fn()} />
    );
    fireEvent.click(screen.getByRole("button", { name: "打开档案库" }));
    await screen.findByText("当前版本");

    const incoming = updateKnowledgeGapCheckpoint(
      createKnowledgeGapJourney(plan, "2026-07-13T02:00:00.000Z"),
      "root",
      { reading: true },
      "2026-07-13T02:10:00.000Z"
    );
    const file = new File(
      [JSON.stringify(createKnowledgeGapJourneyArchive([incoming]))],
      "routes.json",
      { type: "application/json" }
    );
    fireEvent.change(screen.getByLabelText("导入路线档案 JSON"), {
      target: { files: [file] },
    });

    await screen.findByText("导入前预览");
    expect(screen.getByText(/新增 0 条，冲突 1 条/)).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "采用导入版本" }));
    fireEvent.click(screen.getByRole("button", { name: "确认导入" }));
    await waitFor(() =>
      expect(window.localStorage.getItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY)).toContain(
        '"reading":true'
      )
    );
    fireEvent.click(screen.getByRole("button", { name: "清空全部路线" }));
    fireEvent.click(screen.getByRole("button", { name: "确认清空" }));
    expect(window.localStorage.getItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY)).toContain(
      '"journeys":{}'
    );
  });

  it.each([null, MENTAL_HEALTH_COMPARISON_STORAGE_KEY, ADOLESCENT_SERVICE_LAB_STORAGE_KEY])(
    "reports partial archive persistence for %j without touching the mastered profile",
    async (failedKey) => {
      resetMentalHealthComparisonRecord();
      resetAdolescentServiceLabSnapshots();
      saveKnowledgeGapJourney(plan);
      render(
        <KnowledgeJourneyLibrary knownIds={[]} masteredIds={new Set()} onOpenJourney={vi.fn()} />
      );
      fireEvent.click(screen.getByRole("button", { name: "打开档案库" }));
      await screen.findByText("当前版本");

      const incoming = createLocalRouteArchive({
        journeys: [
          updateKnowledgeGapCheckpoint(
            createKnowledgeGapJourney(plan, "2026-07-20T02:00:00.000Z"),
            "root",
            { reading: true },
            "2026-07-20T02:10:00.000Z"
          ),
        ],
        comparison: {
          schemaVersion: 1,
          checkedIds: ["rights-and-agency"],
          updatedAt: "2026-07-20T03:00:00.000Z",
        },
        serviceLabSnapshots: [
          {
            id: "lab-unified-1",
            savedAt: "2026-07-20T04:00:00.000Z",
            constraints: {
              budgetUnits: 24,
              equityWeight: 2,
              minimumUnderservedShare: 0.4,
              requireCompletePathway: true,
            },
            sensitivityOptionId: "community-youth-outreach",
            costMultiplier: 1,
            effectMultiplier: 1.25,
          },
        ],
      });
      const file = new File([JSON.stringify(incoming)], "routes.json", {
        type: "application/json",
      });
      fireEvent.change(screen.getByLabelText("导入路线档案 JSON"), {
        target: { files: [file] },
      });

      await screen.findByText("导入前预览");
      expect(screen.getByText(/档案含双路线核对记录 1 项/)).toBeDefined();
      expect(screen.getByText(/档案含服务实验快照 1 份，其中新增 1 份/)).toBeDefined();
      expect(screen.getByText(/不会改动「已掌握」档案/)).toBeDefined();

      fireEvent.click(screen.getByRole("button", { name: "采用导入版本" }));
      if (failedKey) {
        const write = window.localStorage.setItem.bind(window.localStorage);
        vi.spyOn(window.localStorage, "setItem").mockImplementation((key, value) => {
          if (key === failedKey) throw new DOMException("Storage full", "QuotaExceededError");
          write(key, value);
        });
      }
      fireEvent.click(screen.getByRole("button", { name: "确认导入" }));

      await waitFor(() =>
        expect(window.localStorage.getItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY)).toContain(
          '"reading":true'
        )
      );
      if (failedKey) {
        const warning = screen.getByText(/只保留在当前页面/);
        expect(warning.getAttribute("role")).toBe("alert");
        expect(warning.textContent).toContain(
          failedKey === MENTAL_HEALTH_COMPARISON_STORAGE_KEY ? "双路线核对记录" : "服务实验快照"
        );
        expect(screen.getByRole("button", { name: "导出路线档案" })).toHaveProperty(
          "disabled",
          false
        );
      }
      const comparison = window.localStorage.getItem(MENTAL_HEALTH_COMPARISON_STORAGE_KEY);
      const snapshots = window.localStorage.getItem(ADOLESCENT_SERVICE_LAB_STORAGE_KEY);
      if (failedKey === MENTAL_HEALTH_COMPARISON_STORAGE_KEY) expect(comparison).toBeNull();
      else expect(comparison).toContain("rights-and-agency");
      if (failedKey === ADOLESCENT_SERVICE_LAB_STORAGE_KEY)
        expect(snapshots).not.toContain("lab-unified-1");
      else expect(snapshots).toContain("lab-unified-1");
      expect(window.localStorage.getItem("uk-knowledge-profile-v1")).toBeNull();
    }
  );

  it("previews only the latest file when an older archive finishes reading later", async () => {
    resetMentalHealthComparisonRecord();
    const archive = (checkedIds: string[]) =>
      JSON.stringify(
        createLocalRouteArchive({
          journeys: [],
          comparison: { schemaVersion: 1, checkedIds, updatedAt: "2026-11-25T00:00:00Z" },
          serviceLabSnapshots: [],
        })
      );
    let finishOlder!: (text: string) => void;
    const slow = new File(["waiting"], "older.json");
    Object.defineProperty(slow, "text", {
      value: () => new Promise<string>((resolve) => (finishOlder = resolve)),
    });

    render(<KnowledgeJourneyArchiveActions journeys={[]} />);
    const input = screen.getByLabelText("导入路线档案 JSON");
    fireEvent.change(input, {
      target: { files: [new File([archive(["rights-and-agency"])], "initial.json")] },
    });
    await screen.findByText("导入前预览");
    fireEvent.change(input, { target: { files: [slow] } });
    expect(screen.queryByRole("button", { name: "确认导入" })).toBeNull();
    const newest = ["rights-and-agency", "care-continuity"];
    fireEvent.change(input, {
      target: { files: [new File([archive(newest)], "newest.json")] },
    });
    await screen.findByText(/双路线核对记录 2 项/);
    await act(async () => finishOlder(archive(["unit-of-analysis"])));

    expect(screen.getByText(/双路线核对记录 2 项/)).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "确认导入" }));
    expect(
      JSON.parse(window.localStorage.getItem(MENTAL_HEALTH_COMPARISON_STORAGE_KEY)!)
    ).toMatchObject({
      checkedIds: newest,
    });
  });

  it.each([
    {
      entry: "oldest",
      second: 0,
      added: 0,
      detail: "超出上限的 1 份导入快照不会保留。",
      evicted: "incoming",
    },
    {
      entry: "newest",
      second: 9,
      added: 1,
      detail: "导入后将移除本机 1 份较早的快照。",
      evicted: "existing-0",
    },
  ])("shows which snapshots are retained when importing the $entry at capacity", async (test) => {
    resetAdolescentServiceLabSnapshots();
    const snapshot = (id: string, second: number): AdolescentServiceLabSnapshot => ({
      id,
      savedAt: `2026-07-20T02:00:0${second}.000Z`,
      constraints: {
        budgetUnits: 24,
        equityWeight: 2,
        minimumUnderservedShare: 0.4,
        requireCompletePathway: true,
      },
      sensitivityOptionId: "community-youth-outreach",
      costMultiplier: 1,
      effectMultiplier: 1.25,
    });
    const existing = Array.from({ length: MAX_ADOLESCENT_SERVICE_LAB_SNAPSHOTS }, (_, index) =>
      snapshot(`existing-${index}`, index + 1)
    );
    importAdolescentServiceLabSnapshots(existing);
    const archive = createLocalRouteArchive({
      journeys: [],
      comparison: null,
      serviceLabSnapshots: [snapshot("incoming", test.second)],
    });

    render(<KnowledgeJourneyArchiveActions journeys={[]} />);
    fireEvent.change(screen.getByLabelText("导入路线档案 JSON"), {
      target: { files: [new File([JSON.stringify(archive)], "snapshots.json")] },
    });
    await screen.findByText("导入前预览");
    const preview = screen.getByText(/档案含服务实验快照 1 份/);
    expect(preview.textContent).toContain(`其中新增 ${test.added} 份`);
    expect(preview.textContent).toContain(test.detail);

    fireEvent.click(screen.getByRole("button", { name: "确认导入" }));
    const stored = JSON.parse(window.localStorage.getItem(ADOLESCENT_SERVICE_LAB_STORAGE_KEY)!);
    expect(stored.snapshots).toHaveLength(MAX_ADOLESCENT_SERVICE_LAB_SNAPSHOTS);
    const expected = [...existing, ...archive.serviceLabSnapshots].filter(
      ({ id }) => id !== test.evicted
    );
    expect(stored.snapshots).toEqual(expect.arrayContaining(expected));
  });
});

it("distinguishes an oversized route archive from invalid JSON", async () => {
  render(<KnowledgeJourneyArchiveActions journeys={[]} />);
  const file = new File([" ".repeat(1_000_000) + "{}"], "routes.json");
  fireEvent.change(screen.getByLabelText("导入路线档案 JSON"), { target: { files: [file] } });
  expect((await screen.findByRole("alert")).textContent).toContain("1 MB");
});
