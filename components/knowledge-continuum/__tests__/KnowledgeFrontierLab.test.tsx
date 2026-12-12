// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildKnowledgeFrontierView } from "@/lib/knowledge-frontier-catalog";
import { buildCatalogKnowledgeGapPlan } from "@/lib/knowledge-gap-plan-catalog";
import {
  KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY,
  resetKnowledgeGapJourneys,
  saveKnowledgeGapJourney,
} from "@/lib/knowledge-gap-journey-store";
import { resetKnowledgeProfile, setKnowledgeNodeMastered } from "@/lib/knowledge-profile";
import { KnowledgeFrontierLab } from "../KnowledgeFrontierLab";
import { KnowledgeGapPlanPanel } from "../KnowledgeGapPlanPanel";

vi.mock("next/link", () => ({
  default: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} />,
}));

const targetId = "computer-science:ada-lovelace";
const plan = buildCatalogKnowledgeGapPlan(targetId, [], 45);
const view = buildKnowledgeFrontierView([], { status: "ready", query: plan.target.label });
const heading = `通往“${plan.target.label}”的精确补缺路线`;

function stubPlanRequest() {
  const requestPlan = vi.fn(async () => Response.json(plan));
  vi.stubGlobal("fetch", async (path: string) => {
    if (path === "/api/knowledge-frontier") return Response.json(view);
    if (path === "/api/knowledge-frontier/plan") return requestPlan();
    if (path === "/api/knowledge-frontier/journeys") {
      return Response.json({ plans: [plan], unavailableTargetIds: [] });
    }
    return new Response(null, { status: 404 });
  });
  return requestPlan;
}

async function openFromFrontier() {
  const result = await screen.findByTestId(`frontier-result-${targetId}`);
  const button = within(result).getByRole("button", { name: "查看学习路线" });
  fireEvent.click(button);
  return button;
}

beforeEach(() => {
  resetKnowledgeGapJourneys();
  resetKnowledgeProfile();
  vi.stubGlobal("IntersectionObserver", undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  window.localStorage.clear();
  vi.unstubAllGlobals();
});

describe("KnowledgeFrontierLab gap routes", () => {
  it("distinguishes steps outside the selected budget from the allocated prefix", () => {
    const longPlan = buildCatalogKnowledgeGapPlan("literature:distant-reading", [], 20);
    render(
      <KnowledgeGapPlanPanel
        plan={longPlan}
        loading={false}
        failed={false}
        minutes={20}
        onMinutesChange={() => {}}
        masteredIds={new Set()}
        onConfirmMastered={() => {}}
        onClose={() => {}}
      />
    );

    expect(screen.getByText(/本轮安排前 20 步/)).toBeTruthy();
    expect(screen.getAllByText("本轮未排入")).toHaveLength(longPlan.steps.length - 20);
    expect(screen.queryByText("0m")).toBeNull();
    expect(screen.getAllByText(longPlan.target.label)).toHaveLength(2);
  });
  it("names the mastery change before a reader chooses a recommended node", async () => {
    stubPlanRequest();
    render(<KnowledgeFrontierLab />);
    await screen.findByTestId(`frontier-result-${targetId}`);
    const label = view.recommendations[0]!.label;
    const matches = screen.getAllByRole("button", { name: new RegExp(label) });
    expect(matches.some((button) => button.textContent?.includes("确认我已掌握"))).toBe(true);
  });

  it("waits for the new duration before offering to save the route", async () => {
    const requestPlan = stubPlanRequest();
    render(<KnowledgeFrontierLab />);
    await openFromFrontier();
    await screen.findByRole("button", { name: "保存为学习路线" });
    let finish!: (response: Response) => void;
    requestPlan.mockImplementationOnce(
      () =>
        new Promise<Response>((resolve) => {
          finish = resolve;
        })
    );
    fireEvent.click(screen.getByRole("button", { name: "20 分钟" }));
    expect(screen.queryByRole("button", { name: "保存为学习路线" })).toBeNull();
    await act(async () => finish(Response.json({ ...plan, totalMinutes: 20 })));
    fireEvent.click(screen.getByRole("button", { name: "保存为学习路线" }));
    expect(screen.getByText(/已记录 0 项证据/).textContent).toContain("20m");
  });

  it("keeps focus in a route note while a same-target plan refreshes", async () => {
    const requestPlan = stubPlanRequest();
    render(<KnowledgeFrontierLab />);
    await openFromFrontier();
    fireEvent.click(await screen.findByRole("button", { name: "保存为学习路线" }));
    const note = screen.getByRole("textbox", { name: /证据备注/ });
    note.focus();
    fireEvent.change(note, { target: { value: "正在记录" } });

    await act(async () => setKnowledgeNodeMastered("philosophy:socrates", true));

    expect(requestPlan).toHaveBeenCalledTimes(2);
    expect(document.activeElement).toBe(note);
    expect(note).toHaveProperty("value", "正在记录");
  });

  it("warns that a quota failure left edited evidence only in this page", async () => {
    stubPlanRequest();
    render(<KnowledgeFrontierLab />);
    await openFromFrontier();
    fireEvent.click(await screen.findByRole("button", { name: "保存为学习路线" }));
    const key = KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY;
    const saved = window.localStorage.getItem(key);
    const write = vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
      throw new DOMException("Storage full", "QuotaExceededError");
    });

    fireEvent.click(screen.getByRole("checkbox", { name: /阅读正文/ }));
    expect(screen.getByText(/只保留在当前页面/).getAttribute("role")).toBe("alert");
    expect(window.localStorage.getItem(key)).toBe(saved);

    write.mockRestore();
    fireEvent.click(screen.getByRole("checkbox", { name: /完成练习/ }));
    expect(window.localStorage.getItem(key)).toContain('"reading":true,"practice":true');
    expect(screen.queryByText(/只保留在当前页面/)).toBeNull();
  });

  it("saves the original note after storage recovers and restores it when the route reopens", async () => {
    stubPlanRequest();
    const first = render(<KnowledgeFrontierLab />);
    await openFromFrontier();
    fireEvent.click(await screen.findByRole("button", { name: "保存为学习路线" }));
    const field = screen.getByRole("textbox", { name: /证据备注/ });
    const note = "断开后仍可继续阅读的笔记";
    const blocked = vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
      throw new DOMException("Storage full", "QuotaExceededError");
    });
    fireEvent.change(field, { target: { value: note } });
    fireEvent.blur(field);
    const key = KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY;
    expect(window.localStorage.getItem(key)).not.toContain(note);
    const retry = screen.getByRole("button", { name: "重试保存路线档案" });
    fireEvent.click(retry);
    expect(screen.getByRole("alert").textContent).toContain("浏览器未能保存路线档案");
    blocked.mockRestore();
    fireEvent.click(retry);
    expect(window.localStorage.getItem(key)).toContain(note);
    expect(screen.queryByRole("alert")).toBeNull();
    first.unmount();
    render(<KnowledgeFrontierLab />);
    await openFromFrontier();
    expect(await screen.findByRole("textbox", { name: /证据备注/ })).toHaveProperty("value", note);
  });

  it("keeps the selected duration when the previous route response arrives last", async () => {
    const requestPlan = stubPlanRequest();
    let finish!: (response: Response) => void;
    requestPlan.mockImplementationOnce(
      () =>
        new Promise<Response>((resolve) => {
          finish = resolve;
        })
    );
    requestPlan.mockResolvedValueOnce(Response.json({ ...plan, totalMinutes: 20 }));
    render(<KnowledgeFrontierLab />);
    await openFromFrontier();
    await waitFor(() => expect(requestPlan).toHaveBeenCalledTimes(1));
    fireEvent.click(screen.getByRole("button", { name: "20 分钟" }));
    await screen.findByText("20m");
    await act(async () => finish(Response.json(plan)));
    expect(screen.queryByText("20m")).toBeTruthy();
  });

  it("returns to the last populated page after revoking its only mastered node", async () => {
    const ids = buildKnowledgeFrontierView([], { status: "ready", limit: 13 }).results.map(
      ({ id }) => id
    );
    ids.forEach((id) => setKnowledgeNodeMastered(id, true));
    vi.stubGlobal("fetch", async (_url: string, options: RequestInit) => {
      const { knownIds, filter } = JSON.parse(String(options.body));
      return Response.json(buildKnowledgeFrontierView(knownIds, filter));
    });
    render(<KnowledgeFrontierLab />);
    fireEvent.click(await screen.findByRole("button", { name: "已掌握 13" }));
    await screen.findByText("1–12 / 13");
    fireEvent.click(screen.getByRole("button", { name: "下一页" }));
    await screen.findByText("13–13 / 13");
    fireEvent.click(screen.getByRole("button", { name: "撤销确认" }));
    await screen.findByText("1–12 / 12");
    expect(screen.getByRole("button", { name: "上一页" })).toHaveProperty("disabled", true);
  });

  it("keeps saved routes available for backup when the frontier cannot load", async () => {
    saveKnowledgeGapJourney(plan);
    const request = vi.fn(async () => new Response(null, { status: 503 }));
    vi.stubGlobal("fetch", request);
    render(<KnowledgeFrontierLab />);
    await screen.findByRole("alert");
    fireEvent.click(screen.getByRole("button", { name: "打开档案库" }));
    expect(screen.getByLabelText(`${plan.target.label}路线档案`)).toBeDefined();
    expect(screen.getByRole("button", { name: /导出路线档案/ })).toHaveProperty("disabled", false);
    expect(request).toHaveBeenCalledTimes(1);
    request.mockResolvedValueOnce(Response.json(view));
    fireEvent.click(screen.getByRole("button", { name: "重新计算" }));
    await screen.findByText("全图状态");
    expect(screen.queryByRole("button", { name: "收起档案库" })).toBeTruthy();
  });

  it.each(["frontier", "archive"])(
    "retains an already loaded route reopened from %s",
    async (source) => {
      const requestPlan = stubPlanRequest();
      if (source === "archive") saveKnowledgeGapJourney(plan);
      render(<KnowledgeFrontierLab />);
      const frontierButton = await openFromFrontier();
      await screen.findByRole("heading", { name: heading });

      if (source === "archive") {
        fireEvent.click(screen.getByRole("button", { name: "打开档案库" }));
        const archiveButton = screen.getByRole("button", { name: "打开路线详情" });
        await waitFor(() => expect(archiveButton).toHaveProperty("disabled", false));
        fireEvent.click(archiveButton);
      } else {
        fireEvent.click(frontierButton);
      }

      expect(screen.getByRole("heading", { name: heading })).toBeDefined();
      expect(requestPlan).toHaveBeenCalledTimes(1);
    }
  );

  it("retries opening the same route after a failed request", async () => {
    const requestPlan = stubPlanRequest();
    requestPlan.mockResolvedValueOnce(new Response(null, { status: 503 }));
    render(<KnowledgeFrontierLab />);
    const button = await openFromFrontier();
    await screen.findByRole("alert");

    fireEvent.click(button);

    await screen.findByRole("heading", { name: heading });
    expect(requestPlan).toHaveBeenCalledTimes(2);
  });
});

it("warns about unsaved mastery edits and clears the warning after a successful write", async () => {
  stubPlanRequest();
  render(<KnowledgeFrontierLab />);
  const write = vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
    throw new DOMException("Storage full", "QuotaExceededError");
  });
  await act(async () => setKnowledgeNodeMastered(targetId, true));
  expect(screen.getByRole("alert").textContent).toContain("浏览器未能保存掌握记录");
  expect(screen.getByRole("button", { name: "导出档案" })).toHaveProperty("disabled", false);
  write.mockRestore();
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "重试保存掌握记录" })));
  expect(screen.queryByText(/浏览器未能保存掌握记录/)).toBeNull();
  expect(window.localStorage.getItem("uk-knowledge-profile-v1")).toContain(targetId);
});

it.each(["使用本机备注", "保留本页备注"])(
  "resolves a pending note conflict via %s",
  async (choice) => {
    stubPlanRequest();
    render(<KnowledgeFrontierLab />);
    await openFromFrontier();
    fireEvent.click(await screen.findByRole("button", { name: "保存为学习路线" }));
    const field = screen.getByRole("textbox", { name: /证据备注/ });
    const key = KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY;
    const write = vi.spyOn(localStorage, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    fireEvent.click(screen.getByRole("checkbox", { name: /阅读正文/ }));
    fireEvent.change(field, { target: { value: "本页草稿" } });
    fireEvent.blur(field);
    write.mockRestore();
    const stored = JSON.parse(localStorage.getItem(key)!);
    const step = plan.steps[0]!.id;
    const record = stored.journeys[targetId];
    record.checkpoints[step] = {
      reading: false,
      practice: true,
      explanation: false,
      sourceCheck: false,
      note: "另一页笔记",
      updatedAt: new Date().toISOString(),
    };
    const publish = () => {
      localStorage.setItem(key, JSON.stringify(stored));
      act(() => window.dispatchEvent(new StorageEvent("storage", { key })));
    };
    publish();
    expect(screen.getByRole("alert").textContent).toContain("另一页笔记");
    expect(screen.getByRole("alert").textContent).toContain("本页草稿");
    record.checkpoints[step].note = "又一次更新";
    localStorage.setItem(key, JSON.stringify(stored));
    fireEvent.click(screen.getByRole("button", { name: choice }));
    expect(screen.getByRole("alert").textContent).toContain("又一次更新");
    fireEvent.click(screen.getByRole("button", { name: choice }));
    expect(screen.queryByRole("alert")).toBeNull();
    expect(
      JSON.parse(localStorage.getItem(key)!).journeys[targetId].checkpoints[step]
    ).toMatchObject({
      reading: true,
      practice: true,
      note: choice === "使用本机备注" ? "又一次更新" : "本页草稿",
    });
  }
);

it("allows discarding a stranded note after another tab deletes its route", async () => {
  stubPlanRequest();
  render(<KnowledgeFrontierLab />);
  await openFromFrontier();
  fireEvent.click(await screen.findByRole("button", { name: "保存为学习路线" }));
  const field = screen.getByRole("textbox", { name: /证据备注/ });
  const write = vi.spyOn(localStorage, "setItem").mockImplementation(() => {
    throw new Error("quota");
  });
  fireEvent.change(field, { target: { value: "失去路线的备注" } });
  fireEvent.blur(field);
  write.mockRestore();
  localStorage.removeItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY);
  act(() =>
    window.dispatchEvent(new StorageEvent("storage", { key: KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY }))
  );
  expect(screen.getByRole("alert").textContent).toContain("失去路线的备注");
  fireEvent.click(screen.getByRole("button", { name: "放弃此备注" }));
  expect(screen.queryByRole("alert")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "保存为学习路线" }));
  expect(localStorage.getItem(KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY)).toContain(targetId);
});

it("keeps an unblurred draft copyable when its route is deleted remotely", async () => {
  stubPlanRequest();
  render(<KnowledgeFrontierLab />);
  await openFromFrontier();
  fireEvent.click(await screen.findByRole("button", { name: "保存为学习路线" }));
  const field = screen.getByRole("textbox", { name: /证据备注/ });
  field.focus();
  fireEvent.change(field, { target: { value: "还没有移开焦点" } });
  const key = KNOWLEDGE_GAP_JOURNEY_STORAGE_KEY;
  localStorage.removeItem(key);
  act(() => window.dispatchEvent(new StorageEvent("storage", { key })));
  expect(field.isConnected).toBe(false);
  expect(screen.queryByRole("alert")?.textContent ?? "").toContain("还没有移开焦点");
  fireEvent.click(screen.getByRole("button", { name: "放弃此备注" }));
  expect(screen.queryByRole("alert")).toBeNull();
  expect(localStorage.getItem(key)).toBeNull();
});
