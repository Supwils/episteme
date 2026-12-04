// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildKnowledgeFrontierView } from "@/lib/knowledge-frontier-catalog";
import { buildCatalogKnowledgeGapPlan } from "@/lib/knowledge-gap-plan-catalog";
import {
  resetKnowledgeGapJourneys,
  saveKnowledgeGapJourney,
} from "@/lib/knowledge-gap-journey-store";
import { resetKnowledgeProfile, setKnowledgeNodeMastered } from "@/lib/knowledge-profile";
import { KnowledgeFrontierLab } from "../KnowledgeFrontierLab";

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
  window.localStorage.clear();
  vi.unstubAllGlobals();
});

describe("KnowledgeFrontierLab gap routes", () => {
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
