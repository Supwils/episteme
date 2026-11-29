// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildKnowledgeFrontierView } from "@/lib/knowledge-frontier-catalog";
import { buildCatalogKnowledgeGapPlan } from "@/lib/knowledge-gap-plan-catalog";
import {
  resetKnowledgeGapJourneys,
  saveKnowledgeGapJourney,
} from "@/lib/knowledge-gap-journey-store";
import { resetKnowledgeProfile } from "@/lib/knowledge-profile";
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
