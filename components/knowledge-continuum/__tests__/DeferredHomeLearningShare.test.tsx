// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { StrictMode, type AnchorHTMLAttributes } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET as getPlanner } from "@/app/api/knowledge-continuum/planner/route";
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
