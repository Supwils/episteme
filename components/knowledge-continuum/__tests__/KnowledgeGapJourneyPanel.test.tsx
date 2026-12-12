// @vitest-environment happy-dom
import React from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  renderHook,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { COGNITIVE_NODES } from "@/lib/cognitive-nodes";
import type { GraphNode } from "@/lib/graph-engine";
import { MAX_KNOWLEDGE_GAP_JOURNEYS } from "@/lib/knowledge-gap-journey-archive";
import { buildKnowledgeGapPlan } from "@/lib/knowledge-gap-plan";
import { buildCatalogKnowledgeGapPlan } from "@/lib/knowledge-gap-plan-catalog";
import {
  createKnowledgeGapJourney,
  migrateKnowledgeGapJourney,
  updateKnowledgeGapCheckpoint,
  type KnowledgeGapJourney,
} from "@/lib/knowledge-gap-journey";
import {
  KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY,
  importKnowledgeGapJourneyArchive,
  resetKnowledgeGapJourneys,
  saveKnowledgeGapJourney,
  setKnowledgeGapCheckpoint,
  useJourneyNoteConflict,
  resolveJourneyNoteConflict,
} from "@/lib/knowledge-gap-journey-store";
import { KnowledgeGapJourneyPanel } from "../KnowledgeGapJourneyPanel";

function node(id: string, level: 1 | 2 | 3, prerequisiteIds: string[] = []): GraphNode {
  return {
    id,
    label: id,
    domain: "economics",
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

const nodes = [node("root", 1), node("old-step", 2, ["root"]), node("new-step", 2, ["root"])];
const firstPlan = buildKnowledgeGapPlan(
  [...nodes, node("target", 3, ["old-step"])],
  [],
  "target",
  [],
  45
);
const nextPlan = buildKnowledgeGapPlan(
  [...nodes, node("target", 3, ["new-step"])],
  [],
  "target",
  [],
  45
);
const securityPlan = buildCatalogKnowledgeGapPlan(
  "political-science:security-dilemma-war-peace",
  [],
  45
);

function storedJourneys(): Record<string, KnowledgeGapJourney> {
  const raw = window.localStorage.getItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY);
  return (JSON.parse(raw ?? "null") as { journeys: Record<string, KnowledgeGapJourney> }).journeys;
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  resetKnowledgeGapJourneys();
  window.localStorage.clear();
});

describe("KnowledgeGapJourneyPanel", () => {
  it("does not replay superseded evidence edits when a reader alternates fields", () => {
    saveKnowledgeGapJourney(firstPlan);
    saveKnowledgeGapJourney(securityPlan);
    const journey = storedJourneys()[firstPlan.target.id]!;
    const write = vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
      throw new DOMException("Storage full", "QuotaExceededError");
    });
    const parse = vi.spyOn(Date, "parse");
    setKnowledgeGapCheckpoint(journey, "root", "reading", true);
    setKnowledgeGapCheckpoint(journey, "root", "practice", true);
    parse.mockClear();
    setKnowledgeGapCheckpoint(journey, "root", "reading", false);
    const initialCalls = parse.mock.calls.length;
    for (let index = 0; index < 15; index += 1) {
      parse.mockClear();
      setKnowledgeGapCheckpoint(journey, "root", "reading", index % 2 === 0);
      setKnowledgeGapCheckpoint(journey, "root", "practice", index % 2 !== 0);
    }
    expect(parse.mock.calls.length).toBeLessThanOrEqual(initialCalls * 2 + 4);
    write.mockRestore();
    setKnowledgeGapCheckpoint(journey, "root", "sourceCheck", true);
    expect(storedJourneys()[firstPlan.target.id]?.checkpoints.root).toMatchObject({
      reading: true,
      practice: false,
      sourceCheck: true,
    });
  });
  it("preserves the archive order when leaving a blank note unchanged", () => {
    const otherPlans = COGNITIVE_NODES.filter(
      (node) => node.knowledgeLevel && node.id !== securityPlan.target.id
    )
      .slice(0, MAX_KNOWLEDGE_GAP_JOURNEYS)
      .map((node) => buildCatalogKnowledgeGapPlan(node.id, [], 45));
    const archive = [securityPlan, ...otherPlans.slice(0, -1)].map((plan, index) =>
      createKnowledgeGapJourney(plan, `2026-01-${String(index + 1).padStart(2, "0")}T00:00:00.000Z`)
    );
    importKnowledgeGapJourneyArchive({ journeys: archive }, "keep-existing");
    render(
      <KnowledgeGapJourneyPanel
        plan={securityPlan}
        masteredIds={new Set()}
        onConfirmMastered={vi.fn()}
      />
    );

    const note = screen.getAllByRole("textbox")[0]!;
    fireEvent.focus(note);
    fireEvent.blur(note);
    expect(storedJourneys()[securityPlan.target.id]).toEqual(archive[0]);

    const newPlan = otherPlans.at(-1)!;
    cleanup();
    render(
      <KnowledgeGapJourneyPanel
        plan={newPlan}
        masteredIds={new Set()}
        onConfirmMastered={vi.fn()}
      />
    );
    expect(screen.queryByText(/将移除.*备注/)).not.toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /替换并保存/ }));
    const retained = storedJourneys();
    expect(Object.keys(retained)).toHaveLength(MAX_KNOWLEDGE_GAP_JOURNEYS);
    expect(retained[newPlan.target.id]).toBeDefined();
    expect(retained[otherPlans[0]!.target.id]).toBeDefined();
    expect(retained[securityPlan.target.id]).toBeUndefined();
  });

  it("saves edits and removal while leaving a non-empty unchanged note alone", () => {
    const instant = "2026-01-01T00:00:00.000Z";
    const stepId = securityPlan.steps[0]!.id;
    const archived = updateKnowledgeGapCheckpoint(
      createKnowledgeGapJourney(securityPlan, instant),
      stepId,
      { note: "已检查原始材料" },
      instant
    );
    importKnowledgeGapJourneyArchive({ journeys: [archived] }, "keep-existing");
    render(
      <KnowledgeGapJourneyPanel
        plan={securityPlan}
        masteredIds={new Set()}
        onConfirmMastered={vi.fn()}
      />
    );

    const note = screen.getAllByRole("textbox")[0]!;
    fireEvent.focus(note);
    fireEvent.blur(note);
    expect(storedJourneys()[securityPlan.target.id]).toEqual(archived);

    fireEvent.change(note, { target: { value: "已补充第二手资料" } });
    fireEvent.blur(note);
    expect(storedJourneys()[securityPlan.target.id]?.checkpoints[stepId]?.note).toBe(
      "已补充第二手资料"
    );

    fireEvent.change(note, { target: { value: "" } });
    fireEvent.blur(note);
    expect(storedJourneys()[securityPlan.target.id]?.checkpoints[stepId]?.note).toBe("");
  });

  it("persists a focused note on pagehide without requiring a blur", () => {
    const saved = createKnowledgeGapJourney(securityPlan);
    importKnowledgeGapJourneyArchive({ journeys: [saved] }, "keep-existing");
    render(
      <KnowledgeGapJourneyPanel
        plan={securityPlan}
        masteredIds={new Set()}
        onConfirmMastered={vi.fn()}
      />
    );
    const field = screen.getAllByRole<HTMLTextAreaElement>("textbox")[0]!;
    field.focus();
    fireEvent.change(field, { target: { value: "刷新前写下的证据" } });
    act(() => {
      window.dispatchEvent(new Event("pagehide"));
    });
    expect(storedJourneys()[saved.target.id]?.checkpoints[saved.steps[0]!.id]?.note).toBe(
      "刷新前写下的证据"
    );
  });

  it("does not replay a flushed note over another tab's edit after a back-forward cache restore", () => {
    const saved = createKnowledgeGapJourney(firstPlan);
    importKnowledgeGapJourneyArchive({ journeys: [saved] }, "keep-existing");
    render(
      <KnowledgeGapJourneyPanel
        plan={firstPlan}
        masteredIds={new Set()}
        onConfirmMastered={vi.fn()}
      />
    );
    const field = screen.getAllByRole<HTMLTextAreaElement>("textbox")[0]!;
    field.focus();
    fireEvent.change(field, { target: { value: "离开前的笔记" } });
    act(() => {
      window.dispatchEvent(Object.assign(new Event("pagehide"), { persisted: true }));
    });
    expect(storedJourneys().target?.checkpoints.root?.note).toBe("离开前的笔记");

    const newer = updateKnowledgeGapCheckpoint(storedJourneys().target!, "root", {
      note: "另一页补充后的笔记",
    });
    localStorage.setItem(
      KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY,
      JSON.stringify({ version: 1, journeys: { target: newer } })
    );
    act(() => {
      window.dispatchEvent(Object.assign(new Event("pageshow"), { persisted: true }));
      window.dispatchEvent(new StorageEvent("storage", { key: KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY }));
    });
    fireEvent.blur(field);
    expect(storedJourneys().target?.checkpoints.root?.note).toBe("另一页补充后的笔记");
    expect(field.value).toBe("另一页补充后的笔记");
  });

  it("keeps a note being typed when another tab updates the saved evidence", () => {
    const saved = createKnowledgeGapJourney(securityPlan);
    const stepId = saved.steps[0]!.id;
    importKnowledgeGapJourneyArchive({ journeys: [saved] }, "keep-existing");
    render(
      <KnowledgeGapJourneyPanel
        plan={securityPlan}
        masteredIds={new Set()}
        onConfirmMastered={vi.fn()}
      />
    );

    const field = screen.getAllByRole<HTMLTextAreaElement>("textbox")[0]!;
    fireEvent.focus(field);
    fireEvent.change(field, { target: { value: "当前页正在填写的笔记" } });
    const remote = updateKnowledgeGapCheckpoint(saved, stepId, {
      note: "另一页笔记",
      reading: true,
    });
    act(() => {
      window.localStorage.setItem(
        KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY,
        JSON.stringify({ version: 1, journeys: { [saved.target.id]: remote } })
      );
      window.dispatchEvent(new StorageEvent("storage", { key: KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY }));
    });

    expect(field.value).toBe("当前页正在填写的笔记");
    fireEvent.blur(field);
    expect(storedJourneys()[saved.target.id]?.checkpoints[stepId]?.note).toBe("另一页笔记");
    const conflict = renderHook(useJourneyNoteConflict);
    expect(conflict.result.current?.draft).toBe("当前页正在填写的笔记");
    act(() => resolveJourneyNoteConflict(conflict.result.current!, true));
    expect(storedJourneys()[saved.target.id]?.checkpoints[stepId]).toMatchObject({
      note: "当前页正在填写的笔记",
      reading: true,
    });
  });

  it("keeps a focused draft for a surviving step when another tab migrates the route", () => {
    const saved = createKnowledgeGapJourney(firstPlan);
    importKnowledgeGapJourneyArchive({ journeys: [saved] }, "keep-existing");
    render(
      <KnowledgeGapJourneyPanel
        plan={nextPlan}
        masteredIds={new Set()}
        onConfirmMastered={vi.fn()}
      />
    );
    const field = screen
      .getByRole("checkbox", { name: "target：阅读正文" })
      .closest("li")!
      .querySelector("textarea")!;
    field.focus();
    fireEvent.change(field, { target: { value: "迁移中保留的证据" } });
    const migrated = migrateKnowledgeGapJourney(saved, nextPlan);
    act(() => {
      localStorage.setItem(
        KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY,
        JSON.stringify({ version: 1, journeys: { target: migrated } })
      );
      window.dispatchEvent(new StorageEvent("storage", { key: KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY }));
    });
    expect(field.isConnected).toBe(true);
    expect(field.value).toBe("迁移中保留的证据");
    fireEvent.blur(field);
    expect(storedJourneys().target?.checkpoints.target?.note).toBe(field.value);
  });

  it("separates evidence from mastery and requires an explicit route migration", async () => {
    const onConfirmMastered = vi.fn();
    const { rerender } = render(
      <KnowledgeGapJourneyPanel
        plan={firstPlan}
        masteredIds={new Set()}
        onConfirmMastered={onConfirmMastered}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "保存为学习路线" }));
    const reading = await screen.findByRole("checkbox", { name: "target：阅读正文" });
    fireEvent.click(reading);
    expect(onConfirmMastered).not.toHaveBeenCalled();
    expect(window.localStorage.getItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY)).toContain(
      '"reading":true'
    );

    fireEvent.click(screen.getByRole("button", { name: "target：确认已掌握" }));
    expect(onConfirmMastered).toHaveBeenCalledWith("target");

    rerender(
      <KnowledgeGapJourneyPanel
        plan={nextPlan}
        masteredIds={new Set()}
        onConfirmMastered={onConfirmMastered}
      />
    );
    expect(screen.getByText("检测到新的路线版本，旧快照尚未改写")).toBeDefined();
    expect(screen.getByRole("status").textContent).toContain("新增：new-step");
    expect(screen.getByRole("status").textContent).toContain("移除：old-step");
    expect(screen.getByRole("status").textContent).toContain("请先导出路线档案");
    expect(screen.getAllByText("old-step").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: "继续旧版路线" }));
    await screen.findByText("你已选择继续旧版路线");
    expect(screen.getAllByText("old-step").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: "迁移到当前路线" }));
    await waitFor(() => expect(screen.queryByText("你已选择继续旧版路线")).toBeNull());
    expect(screen.getByText("new-step")).toBeDefined();
    expect(screen.queryByText("old-step")).toBeNull();
  });
});
