// @vitest-environment happy-dom
import React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET as getLearningTarget } from "@/app/api/learning-targets/route";
import { KnowledgeLearningPlanner } from "@/components/knowledge-continuum/KnowledgeLearningPlanner";
import { KNOWLEDGE_LEVELS } from "@/lib/knowledge-levels";
import { buildPersonalLearningPlan } from "@/lib/knowledge-learning-plan";
import { buildLearningPlanCatalog } from "@/lib/knowledge-learning-plan-catalog";
import {
  buildKnowledgeBranchCatalog,
  toKnowledgeTargetSearchResult,
} from "@/lib/knowledge-branch-catalog";
import { buildKnowledgeTerrainSnapshot } from "@/lib/knowledge-terrain";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={typeof href === "string" ? href : undefined} {...props}>
      {children}
    </a>
  ),
}));

const catalog = buildLearningPlanCatalog();
const branchCatalog = buildKnowledgeBranchCatalog();
const terrain = buildKnowledgeTerrainSnapshot(branchCatalog);
const aiEthics = branchCatalog.targets.find((target) => target.id === "philosophy:ai-ethics")!;
const bodyEvidence = branchCatalog.targets.find(
  (target) => target.id === "medicine:body-disease-evidence"
)!;

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState({}, "", "/");
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("KnowledgeLearningPlanner", () => {
  it("renders a complete default route with an exact time budget", () => {
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
    expect(screen.getByRole("heading", { name: "把一个问题编排成可学习的路线" })).toBeDefined();
    expect(screen.getByText("我们怎样从观察天空，走到检验宇宙最深层的规律？")).toBeDefined();
    expect(screen.getAllByRole("checkbox")).toHaveLength(5);
    expect(screen.getByText(/从 L1 到 L5 · 5 步/)).toBeDefined();
    expect(screen.getByText(/共 45 分钟/)).toBeDefined();
  });

  it("rebuilds and persists a route from the selected start, goal and duration", () => {
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
    fireEvent.change(screen.getByLabelText("学习起点"), { target: { value: "3" } });
    fireEvent.change(screen.getByLabelText("目标问题"), {
      target: { value: "people-institutions" },
    });
    fireEvent.click(screen.getByRole("button", { name: "20 分钟" }));

    expect(screen.getAllByRole("checkbox")).toHaveLength(3);
    expect(screen.getByText(/从 L3 到 L5 · 3 步 · 3 门学科 · 共 20 分钟/)).toBeDefined();
    expect(screen.getByRole("heading", { name: "市场失灵理论" })).toBeDefined();
    expect(screen.getByRole("heading", { name: "政治学的比较方法" })).toBeDefined();
    expect(screen.getByRole("heading", { name: "平台治理前沿" })).toBeDefined();

    const checkbox = screen.getByRole("checkbox", { name: "标记“市场失灵理论”为已完成" });
    fireEvent.click(checkbox);
    expect(screen.getByText("1/3")).toBeDefined();
    expect(window.localStorage.getItem("uk-learning-plan-progress")).toContain(
      "economics:market-failures"
    );
    expect(window.localStorage.getItem("uk-learning-plan-selection")).toContain(
      "people-institutions"
    );

    const graphLinks = screen.getAllByRole("link", { name: "看图谱" });
    expect(graphLinks[1]?.getAttribute("href")).toBe(
      "/knowledge-graph?path=people-institutions&focus=political-science%3Acomparative-method&source=learning-plan"
    );
    fireEvent.click(screen.getByRole("button", { name: "重置当前路线进度" }));
    expect(screen.getByText("0/3")).toBeDefined();
  });

  it.each([true, false])(
    "applies the reader's explicit checkbox state (%s) after an unseen same-step update",
    (desired) => {
      const key = "uk-learning-plan-progress";
      const plan = buildPersonalLearningPlan(catalog, {
        goalId: catalog.goals[0]!.id,
        startLevel: 1,
        minutes: 45,
      });
      const first = plan.steps[0]!;
      window.localStorage.setItem(
        key,
        JSON.stringify({ [plan.id]: desired ? [] : [first.nodeId] })
      );
      render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
      const checkbox = screen.getAllByRole("checkbox")[0] as HTMLInputElement;
      expect(checkbox.checked).toBe(!desired);

      const latest = { [plan.id]: desired ? [first.nodeId] : [], "other plan": ["kept"] };
      window.localStorage.setItem(key, JSON.stringify(latest));
      fireEvent.click(checkbox);

      expect(checkbox.checked).toBe(desired);
      expect(JSON.parse(window.localStorage.getItem(key)!)).toEqual(latest);
    }
  );

  it("searches all graph nodes and marks the inferred branch boundary", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL | Request) => {
        const url = new URL(String(input), "https://episteme.test");
        if (url.searchParams.has("id")) {
          return new Response(JSON.stringify({ target: aiEthics }), { status: 200 });
        }
        return new Response(
          JSON.stringify({ results: [toKnowledgeTargetSearchResult(aiEthics)] }),
          { status: 200 }
        );
      })
    );
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
    fireEvent.click(screen.getByRole("button", { name: "全部节点" }));
    const search = screen.getByRole("combobox", { name: "搜索全部知识节点" });
    fireEvent.focus(search);
    fireEvent.change(search, { target: { value: "AI 伦理" } });
    await screen.findByRole("option", { name: /AI 伦理/ });
    fireEvent.keyDown(search, { key: "ArrowDown" });
    expect(search.getAttribute("aria-activedescendant")).toBeTruthy();
    fireEvent.keyDown(search, { key: "Enter" });

    await waitFor(() => expect(screen.getAllByText("直接旁支").length).toBeGreaterThan(0));
    expect(screen.getByText(/以下步骤沿图谱关系进入推断旁支/)).toBeDefined();
    expect(screen.getAllByText("推断旁支").length).toBeGreaterThan(0);
    // 每个计划步骤一个复选框；步数随锚点 tie-break 变化，故不写死
    expect(screen.getAllByRole("checkbox").length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByRole("link", { name: "看图谱" }).at(-1)?.getAttribute("href")).toContain(
      "focus=philosophy%3Aai-ethics"
    );
  });

  it("keeps the latest selected node when the shared route body arrives late", async () => {
    window.history.replaceState(
      {},
      "",
      `/?learn=all&learnTarget=${encodeURIComponent(aiEthics.id)}`
    );
    let finishShared!: (value: { target: typeof aiEthics }) => void;
    const sharedBody = vi.fn(
      () => new Promise<{ target: typeof aiEthics }>((resolve) => (finishShared = resolve))
    );
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string) => {
        const target = new URL(input, "https://episteme.test").searchParams.get("id");
        if (target === aiEthics.id) return { ok: true, status: 200, json: sharedBody };
        return Response.json(
          target === bodyEvidence.id
            ? { target: bodyEvidence }
            : { results: [toKnowledgeTargetSearchResult(bodyEvidence)] }
        );
      })
    );
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
    await waitFor(() => expect(sharedBody).toHaveBeenCalledOnce());
    const search = screen.getByRole("combobox", { name: "搜索全部知识节点" });
    fireEvent.focus(search);
    fireEvent.change(search, { target: { value: bodyEvidence.label } });
    fireEvent.click(await screen.findByRole("option", { name: new RegExp(bodyEvidence.label) }));
    await screen.findAllByRole("heading", { name: bodyEvidence.label });

    await act(async () => finishShared({ target: aiEthics }));
    expect(screen.queryAllByRole("heading", { name: bodyEvidence.label }).length).toBeGreaterThan(
      0
    );
    expect(new URLSearchParams(window.location.search).get("learnTarget")).toBe(bodyEvidence.id);
  });

  it("makes a shared route with a hanging body retryable without dropping its target", async () => {
    vi.useFakeTimers();
    window.history.replaceState(
      {},
      "",
      `/?learn=all&learnTarget=${encodeURIComponent(bodyEvidence.id)}`
    );
    const body = vi.fn(() => new Promise(() => {}));
    const fetchTarget = vi
      .fn()
      .mockResolvedValueOnce({ ok: true, status: 200, json: body })
      .mockResolvedValueOnce(Response.json({ target: bodyEvidence }));
    vi.stubGlobal("fetch", fetchTarget);
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);

    await act(async () => vi.advanceTimersByTimeAsync(29_999));
    expect(body).toHaveBeenCalledOnce();
    expect(screen.queryByText("正在构建节点接入路线…")).toBeTruthy();
    await act(async () => vi.advanceTimersByTimeAsync(1));
    expect(screen.queryByText("暂时无法载入分享路线。")).toBeTruthy();
    expect(new URLSearchParams(window.location.search).get("learnTarget")).toBe(bodyEvidence.id);

    await act(async () => fireEvent.click(screen.getByRole("button", { name: "重试载入" })));
    expect(screen.queryAllByRole("heading", { name: bodyEvidence.label }).length).toBeGreaterThan(
      0
    );
    expect(fetchTarget).toHaveBeenCalledTimes(2);
  });

  it("keeps a shared route whose body finishes as the timeout fires", async () => {
    vi.useFakeTimers();
    window.history.replaceState(
      {},
      "",
      `/?learn=all&learnTarget=${encodeURIComponent(bodyEvidence.id)}`
    );
    let finishBody!: (value: { target: typeof bodyEvidence }) => void;
    const body = new Promise<{ target: typeof bodyEvidence }>((resolve) => {
      finishBody = resolve;
    });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, status: 200, json: () => body }));
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
    await act(async () => {
      await Promise.resolve();
      finishBody({ target: bodyEvidence });
    });
    await act(async () => vi.advanceTimersByTimeAsync(30_000));
    expect(screen.queryAllByRole("heading", { name: bodyEvidence.label }).length).toBeGreaterThan(
      0
    );
    expect(screen.queryByText("暂时无法载入分享路线。")).toBeNull();
  });

  it("discards a pending selection when going back to the route already on screen", async () => {
    const firstUrl = `/?learn=all&learnTarget=${encodeURIComponent(aiEthics.id)}`;
    window.history.replaceState({}, "", firstUrl);
    let finishSelection!: (value: Response) => void;
    const pending = new Promise<Response>((resolve) => {
      finishSelection = resolve;
    });
    vi.stubGlobal("fetch", async (input: string) => {
      const id = new URL(input, window.location.href).searchParams.get("id");
      if (id === aiEthics.id) return Response.json({ target: aiEthics });
      if (id === bodyEvidence.id) return pending;
      return Response.json({ results: [toKnowledgeTargetSearchResult(bodyEvidence)] });
    });
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
    await screen.findAllByRole("heading", { name: aiEthics.label });
    const restoredUrl = window.location.href;
    window.history.pushState({}, "", `${restoredUrl}#knowledge-continuum`);
    const search = screen.getByRole("combobox", { name: "搜索全部知识节点" });
    fireEvent.focus(search);
    fireEvent.change(search, { target: { value: bodyEvidence.label } });
    fireEvent.click(await screen.findByRole("option", { name: new RegExp(bodyEvidence.label) }));
    expect(screen.getByText("正在构建节点接入路线…")).toBeTruthy();
    act(() => {
      window.history.replaceState({}, "", restoredUrl);
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    await act(async () => finishSelection(Response.json({ target: bodyEvidence })));
    expect(window.location.href).toBe(restoredUrl);
    expect(screen.getAllByRole("heading", { name: aiEthics.label }).length).toBeGreaterThan(0);
  });

  it("reports a target search failure without an unhandled rejection", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(null, { status: 503 }))
    );
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
    fireEvent.click(screen.getByRole("button", { name: "全部节点" }));
    const search = screen.getByRole("combobox", { name: "搜索全部知识节点" });
    fireEvent.focus(search);
    fireEvent.change(search, { target: { value: "不存在的请求" } });
    expect((await screen.findByRole("status")).textContent).toContain("节点搜索暂时不可用");
  });

  it("turns a terrain cell into a scoped full-graph search", () => {
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
    const cell = screen.getByRole("button", {
      name: /社会学，方法建模，\d+个知识节点/,
    });
    fireEvent.click(cell);
    expect(screen.getByRole("button", { name: "全部节点" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(screen.getByText(/搜索全部知识节点 · 社会学 \/ L4 方法建模/)).toBeDefined();
    expect(window.location.search).toContain("learnDomain=sociology");
    expect(window.location.search).toContain("learnLevel=4");
  });

  it("normalizes each subject independently and exposes inventory diagnostics", () => {
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
    fireEvent.click(screen.getByRole("button", { name: "学科内结构" }));
    expect(screen.getByText(/每个学科独立归一化/)).toBeDefined();
    // Copy expectations are derived from the live terrain data (pinned by
    // aggregate-snapshot.json in the lib tests), so content changes never
    // touch this file — the component just has to render its props.
    const history = terrain.domains.find((domain) => domain.id === "history")!;
    const dominantCell = history.cells.reduce((largest, cell) =>
      cell.total > largest.total ? cell : largest
    );
    const dominantStage = KNOWLEDGE_LEVELS[dominantCell.level - 1]!;
    const dominantPct = Math.round((dominantCell.total / history.total) * 100);
    const dominantButton = screen.getByRole("button", {
      name: `人类历史，${dominantStage.label}，${dominantCell.total}个知识节点，占该学科当前接入层${dominantPct}%`,
    });
    expect(dominantButton.textContent).toBe(`${dominantPct}%`);
    expect(screen.getByRole("heading", { name: "知识库存诊断" })).toBeDefined();
    const diagnostics = screen.getByTestId("knowledge-terrain-diagnostics");
    expect(diagnostics.textContent).toContain(`${terrain.summary.diagnosticCount} 条可复核信号`);
    expect(diagnostics.textContent).toContain(
      `${terrain.summary.highPriorityDiagnosticCount}条高优先`
    );
    expect(screen.getByText(/不能解读为学科重要性/)).toBeDefined();
  });

  it("compares equal-distance anchors and persists an alternative route", async () => {
    window.localStorage.setItem(
      "uk-learning-target-selection",
      JSON.stringify({ mode: "all-nodes", targetId: bodyEvidence.id, anchorNodeId: null })
    );
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ target: bodyEvidence }), { status: 200 }))
    );
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);

    await screen.findByRole("heading", { name: "同距锚点比较" });
    const alternative = bodyEvidence.anchorCandidates[1]!;
    const alternativeButton = screen.getByRole("button", {
      name: `选择锚点“${alternative.anchorLabel}”`,
    });
    fireEvent.click(alternativeButton);
    expect(alternativeButton.getAttribute("aria-pressed")).toBe("true");
    await waitFor(() =>
      expect(window.localStorage.getItem("uk-learning-target-selection")).toContain(
        alternative.anchorNodeId
      )
    );
  });

  it("restores a shared terrain target and anchor from the URL", async () => {
    const alternative = bodyEvidence.anchorCandidates[1]!;
    window.history.replaceState(
      {},
      "",
      `/?learn=all&learnDomain=medicine&learnLevel=1&learnTarget=${encodeURIComponent(
        bodyEvidence.id
      )}&learnAnchor=${encodeURIComponent(alternative.anchorNodeId)}`
    );
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ target: bodyEvidence }), { status: 200 }))
    );
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);

    const alternativeButton = await screen.findByRole("button", {
      name: `选择锚点“${alternative.anchorLabel}”`,
    });
    expect(alternativeButton.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/搜索全部知识节点 · 医学与公共卫生 \/ L1 直觉启蒙/)).toBeDefined();
    expect(window.location.search).toContain(
      `learnAnchor=${encodeURIComponent(alternative.anchorNodeId)}`
    );
    expect(screen.getByRole("button", { name: "复制当前路线链接" })).toBeDefined();
  });

  it("copies and reloads Darwin's route without overwriting recipient preferences", async () => {
    vi.stubGlobal("fetch", (path: string) =>
      getLearningTarget(new Request(new URL(path, window.location.href)))
    );
    const clipboard = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue(undefined);
    window.history.replaceState(
      { retained: true },
      "",
      "/?learn=all&learnTarget=lifescience%3Adarwin&ref=notes#learning-planner"
    );
    const sender = render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
    await screen.findByText(/从 L1 人工骨架出发 · 2 步.*共 45 分钟/);
    fireEvent.change(screen.getByLabelText("学习起点"), { target: { value: "2" } });
    fireEvent.click(screen.getByRole("button", { name: "20 分钟" }));
    expect(screen.getByText(/从 L2 人工骨架出发 · 1 步.*共 20 分钟/)).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "复制当前路线链接" }));
    await screen.findByRole("button", { name: "路线链接已复制" });
    const copied = new URL(clipboard.mock.calls[0]![0]);
    expect(copied.searchParams.get("learnStart")).toBe("2");
    expect(copied.searchParams.get("learnMinutes")).toBe("20");
    expect(copied.searchParams.get("ref")).toBe("notes");
    expect(copied.hash).toBe("#learning-planner");
    sender.unmount();

    const preferences = { goalId: catalog.goals[0]!.id, startLevel: 1, minutes: 45 };
    const preferenceKey = "uk-learning-plan-selection";
    window.localStorage.setItem(preferenceKey, JSON.stringify(preferences));
    window.history.replaceState({ retained: true }, "", copied.href);
    const recipient = render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
    await screen.findByText(/从 L2 人工骨架出发 · 1 步.*共 20 分钟/);
    expect(window.localStorage.getItem(preferenceKey)).toBe(JSON.stringify(preferences));
    expect(window.history.state).toEqual({ retained: true });
    recipient.unmount();

    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
    await screen.findByText(/从 L2 人工骨架出发 · 1 步.*共 20 分钟/);
    fireEvent.click(screen.getByRole("button", { name: "90 分钟" }));
    await screen.findByText(/从 L2 人工骨架出发 · 1 步.*共 90 分钟/);
    expect(window.localStorage.getItem(preferenceKey)).toBe(
      JSON.stringify({ ...preferences, minutes: 90 })
    );
    expect(new URLSearchParams(window.location.search).get("learnMinutes")).toBe("90");
  });

  it.each(["", "&learnStart=9&learnMinutes=30"])(
    "uses local preferences for old or invalid shared settings: %s",
    async (settings) => {
      vi.stubGlobal("fetch", (path: string) =>
        getLearningTarget(new Request(new URL(path, window.location.href)))
      );
      const preferences = { goalId: catalog.goals[0]!.id, startLevel: 1, minutes: 90 };
      const preferenceKey = "uk-learning-plan-selection";
      window.localStorage.setItem(preferenceKey, JSON.stringify(preferences));
      window.history.replaceState(
        {},
        "",
        `/?learn=all&learnTarget=lifescience%3Adarwin${settings}`
      );

      render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);

      await screen.findByText(/从 L1 人工骨架出发 · 2 步.*共 90 分钟/);
      expect(window.localStorage.getItem(preferenceKey)).toBe(JSON.stringify(preferences));
      expect(new URLSearchParams(window.location.search).has("learnStart")).toBe(false);
      expect(new URLSearchParams(window.location.search).has("learnMinutes")).toBe(false);
    }
  );

  it("preserves the shared anchor and saved target through a transient restoration failure", async () => {
    const alternative = bodyEvidence.anchorCandidates[1]!;
    const storedTarget = { mode: "all-nodes", targetId: aiEthics.id, anchorNodeId: null };
    window.localStorage.setItem("uk-learning-target-selection", JSON.stringify(storedTarget));
    const params = new URLSearchParams({
      learn: "all",
      learnTarget: bodyEvidence.id,
      learnAnchor: alternative.anchorNodeId,
      learnLevel: "2",
      view: "compact",
    });
    window.history.replaceState({}, "", `/?${params}#learning-planner`);
    const originalHref = window.location.href;
    let releaseRetry!: (response: Response) => void;
    const retryResponse = new Promise<Response>((resolve) => {
      releaseRetry = resolve;
    });
    const fetchTarget = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockReturnValueOnce(retryResponse);
    vi.stubGlobal("fetch", fetchTarget);
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);

    expect((await screen.findByRole("alert")).textContent).toContain("暂时");
    expect(screen.queryByRole("button", { name: "复制当前路线链接" })).toBeNull();
    expect(window.location.href).toBe(originalHref);
    expect(JSON.parse(window.localStorage.getItem("uk-learning-target-selection")!)).toEqual(
      storedTarget
    );

    fireEvent.click(screen.getByRole("button", { name: "重试载入" }));
    expect(screen.getByRole("status").textContent).toContain("正在构建");
    expect(window.location.href).toBe(originalHref);
    await act(async () => {
      releaseRetry(new Response(JSON.stringify({ target: bodyEvidence }), { status: 200 }));
    });
    const alternativeButton = await screen.findByRole("button", {
      name: `选择锚点“${alternative.anchorLabel}”`,
    });
    expect(alternativeButton.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "复制当前路线链接" })).toBeTruthy();
    expect(fetchTarget).toHaveBeenCalledTimes(2);
    expect(fetchTarget.mock.calls[0]).toEqual(fetchTarget.mock.calls[1]);
    expect(window.location.hash).toBe("#learning-planner");
    expect(new URLSearchParams(window.location.search).get("learnAnchor")).toBe(
      alternative.anchorNodeId
    );
    expect(new URLSearchParams(window.location.search).get("view")).toBe("compact");
    expect(JSON.parse(window.localStorage.getItem("uk-learning-target-selection")!)).toMatchObject({
      targetId: bodyEvidence.id,
      anchorNodeId: alternative.anchorNodeId,
    });
  });

  it("retires a manual copy when the reader changes the route's time budget", async () => {
    window.history.replaceState({}, "", "/?learnTarget=lifescience%3Adarwin&learnMinutes=20");
    vi.stubGlobal("fetch", (path: string) =>
      getLearningTarget(new Request(new URL(path, window.location.href)))
    );
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("unavailable"));
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);
    fireEvent.click(await screen.findByRole("button", { name: "复制当前路线链接" }));
    const manual = await screen.findByRole<HTMLInputElement>("textbox", {
      name: "手动复制路线链接",
    });
    expect(new URL(manual.value).searchParams.get("learnMinutes")).toBe("20");
    fireEvent.click(screen.getByRole("button", { name: "90 分钟" }));
    expect(screen.queryByRole("textbox", { name: "手动复制路线链接" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "复制当前路线链接" }));
    const updated = await screen.findByRole<HTMLInputElement>("textbox", {
      name: "手动复制路线链接",
    });
    expect(new URL(updated.value).searchParams.get("learnMinutes")).toBe("90");
  });

  it("offers target reselection for a confirmed missing shared node", async () => {
    window.history.replaceState(
      {},
      "",
      "/?learn=all&learnTarget=retired%3Aunknown#learning-planner"
    );
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 404 })));
    render(<KnowledgeLearningPlanner catalog={catalog} terrain={terrain} />);

    expect((await screen.findByRole("alert")).textContent).toContain("请重新选择目标");
    expect(screen.queryByRole("button", { name: "重试载入" })).toBeNull();
    expect(screen.getByRole("combobox", { name: "搜索全部知识节点" })).toBeDefined();
  });
});
