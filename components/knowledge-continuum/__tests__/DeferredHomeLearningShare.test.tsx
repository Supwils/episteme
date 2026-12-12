// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { StrictMode, type AnchorHTMLAttributes } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET as getPlanner } from "@/app/api/knowledge-continuum/planner/route";
import { GET as getConfluences } from "@/app/api/knowledge-continuum/confluences/route";
import { GET as getConfluence } from "@/app/api/knowledge-confluences/[id]/route";
import { GET as getLearningTarget } from "@/app/api/learning-targets/route";
import { DeferredHomeKnowledgeContinuum } from "@/components/DeferredHomeKnowledgeContinuum";

vi.mock("next/link", () => ({
  default: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} />,
}));

const darwinShare = "/?learn=all&learnTarget=lifescience%3Adarwin&learnAnchor=lifescience%3Adarwin";
const planSettings = "&learnStart=2&learnMinutes=20";
const observe = vi.fn();

function openHome(url: string) {
  window.history.replaceState({}, "", url);
  const fetch = vi.fn(async (path: string) => {
    const destination = new URL(path, window.location.href);
    if (destination.pathname === "/api/knowledge-continuum/planner") return getPlanner();
    if (destination.pathname === "/api/knowledge-continuum/confluences") return getConfluences();
    if (destination.pathname === "/api/knowledge-confluences/ai-governance") {
      return getConfluence(new Request(destination), {
        params: Promise.resolve({ id: "ai-governance" }),
      });
    }
    if (destination.pathname === "/api/learning-targets") {
      return getLearningTarget(new Request(destination));
    }
    return new Response(null, { status: 404 });
  });
  vi.stubGlobal("fetch", fetch);
  render(
    <StrictMode>
      <DeferredHomeKnowledgeContinuum />
    </StrictMode>
  );
  return fetch;
}

beforeEach(() => {
  window.localStorage.clear();
  observe.mockClear();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe = observe;
      disconnect() {}
    }
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  window.history.replaceState({}, "", "/");
});

describe("cold-opening a homepage learning route", () => {
  it("leaves an unknown confluence link on the homepage", () => {
    const scroll = vi.spyOn(HTMLElement.prototype, "scrollIntoView");
    openHome("/?confluence=unknown");
    expect(scroll).not.toHaveBeenCalled();
  });

  it("activates the confluence breadcrumb landing without scrolling into the observer", async () => {
    const scroll = vi.spyOn(HTMLElement.prototype, "scrollIntoView");
    const fetch = openHome("/?confluence=ai-governance&confluenceMinutes=45#knowledge-confluence");
    const tab = await screen.findByRole("tab", { name: /多学科汇流/ });
    expect(tab.getAttribute("aria-selected")).toBe("true");
    const detail = await getConfluence(new Request(window.location.href), {
      params: Promise.resolve({ id: "ai-governance" }),
    });
    const { confluence } = await detail.json();
    await screen.findByRole("heading", { name: confluence.question });
    for (const control of screen.getAllByRole("tab")) {
      const panel = document.getElementById(control.getAttribute("aria-controls")!);
      expect(panel?.getAttribute("aria-labelledby")).toBe(control.id);
      expect(panel?.hidden).toBe(control !== tab);
    }
    expect(fetch.mock.calls.map(([path]) => path)).toContain(
      "/api/knowledge-continuum/confluences"
    );
    expect(scroll.mock.contexts).toContain(document.getElementById("knowledge-continuum"));
  });

  it("restores the shared planner tab and its settings on history traversal", async () => {
    openHome(darwinShare + planSettings);
    await screen.findByText(/从 L2 人工骨架出发 · 1 步.*共 20 分钟/);
    fireEvent.click(screen.getByRole("tab", { name: /多学科汇流/ }));
    expect(screen.getByRole("tab", { name: /多学科汇流/ }).getAttribute("aria-selected")).toBe(
      "true"
    );
    const panel = screen.getByRole("tabpanel");
    fireEvent.click(within(panel).getByRole("button"));
    fireEvent.click(await within(panel).findByRole("link", { name: /AI 治理/ }));
    expect(new URLSearchParams(location.search).get("confluence")).toBe("ai-governance");
    act(() => {
      window.history.replaceState({}, "", darwinShare);
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    const planner = screen.getByRole("tab", { name: /地形与路线/ });
    expect(planner.getAttribute("aria-selected")).toBe("true");
    await within(screen.getByRole("tabpanel")).findByText(/从 L1 人工骨架出发 · 2 步.*共 45 分钟/);
  });

  it("keeps the displayed route in the address bar when returning from a confluence", async () => {
    openHome(darwinShare + planSettings + "&view=compact");
    await screen.findByText(/从 L2 人工骨架出发 · 1 步.*共 20 分钟/);
    const confluence = screen.getByRole("tab", { name: /多学科汇流/ });
    fireEvent.click(confluence);
    const panel = screen.getByRole("tabpanel");
    fireEvent.click(within(panel).getByRole("button"));
    fireEvent.click(await within(panel).findByRole("link", { name: /AI 治理/ }));
    await within(panel).findByRole("heading", { level: 4, name: /^怎样让 AI/ });
    fireEvent.click(screen.getByRole("tab", { name: /地形与路线/ }));
    const url = new URL(window.location.href);
    expect(url.searchParams.has("confluence")).toBe(false);
    expect(url.searchParams.get("learnTarget")).toBe("lifescience:darwin");
    expect(url.searchParams.get("view")).toBe("compact");
    expect(url.hash).toBe("#knowledge-continuum");
    fireEvent.click(screen.getByRole("button", { name: "策展问题" }));
    const curated = window.location.href;
    fireEvent.click(confluence);
    expect(new URL(window.location.href).searchParams.get("confluence")).toBe("ai-governance");
    act(() => {
      window.history.replaceState({}, "", curated);
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(screen.getByRole("tab", { name: /地形与路线/ }).getAttribute("aria-selected")).toBe(
      "true"
    );
    expect(within(screen.getByRole("tabpanel")).getByLabelText("目标问题")).toBeTruthy();
    cleanup();
    openHome(curated);
    await screen.findByLabelText("目标问题");
    expect(screen.getByRole("tab", { name: /地形与路线/ }).getAttribute("aria-selected")).toBe(
      "true"
    );
  });

  it.each([
    { suffix: "", fragment: "", steps: /从 L1 人工骨架出发 · 2 步.*共 45 分钟/ },
    {
      suffix: `${planSettings}#knowledge-continuum`,
      fragment: "#knowledge-continuum",
      steps: /从 L2 人工骨架出发 · 1 步.*共 20 分钟/,
    },
    {
      suffix: `${planSettings}#reader-note`,
      fragment: "#reader-note",
      steps: /从 L2 人工骨架出发 · 1 步.*共 20 分钟/,
    },
  ])("opens the actual Darwin share without intersection: $fragment", async (fixture) => {
    const scroll = vi.spyOn(HTMLElement.prototype, "scrollIntoView");
    const fetch = openHome(`${darwinShare}${fixture.suffix}`);

    await screen.findByText(fixture.steps);
    expect(screen.getByRole("tab", { name: /地形与路线/ }).getAttribute("aria-selected")).toBe(
      "true"
    );
    expect(fetch.mock.calls.map(([path]) => path)).toEqual([
      "/api/knowledge-continuum/planner",
      "/api/learning-targets?id=lifescience%3Adarwin",
    ]);
    expect(window.location.hash).toBe(fixture.fragment);
    if (fixture.fragment) {
      expect(scroll).not.toHaveBeenCalled();
    } else {
      expect(scroll).toHaveBeenCalledTimes(1);
      expect(scroll).toHaveBeenCalledWith({ behavior: "instant", block: "start" });
      expect(scroll.mock.contexts[0]).toBe(document.getElementById("knowledge-continuum"));
    }
  });

  it.each(["/", "/?learn=all&learnDomain=unknown&learnLevel=9&learnAnchor=orphan"])(
    "keeps an ordinary or invalid homepage intersection-lazy: %s",
    (url) => {
      const scroll = vi.spyOn(HTMLElement.prototype, "scrollIntoView");
      const fetch = openHome(url);
      const landing = document.getElementById("knowledge-continuum");

      expect(observe).toHaveBeenCalledWith(landing);
      expect(screen.getByRole("button", { name: "展开交互图谱" })).toBeDefined();
      expect(screen.queryByRole("tab", { name: /地形与路线/ })).toBeNull();
      expect(fetch).not.toHaveBeenCalled();
      expect(scroll).not.toHaveBeenCalled();
    }
  );
});
