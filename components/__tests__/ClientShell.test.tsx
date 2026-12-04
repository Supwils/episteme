// @vitest-environment happy-dom
import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const nav = vi.hoisted(() => ({ pathname: "/", params: new URLSearchParams() }));
const chunks = vi.hoisted(() => ({ requested: [] as string[] }));

vi.mock("next/navigation", () => ({
  usePathname: () => nav.pathname,
  useSearchParams: () => nav.params,
}));

// Stands in for next/dynamic: a chunk is requested when its component first mounts.
vi.mock("next/dynamic", () => ({
  default: (loader: () => Promise<React.ComponentType>) =>
    function Lazy() {
      const [Loaded, setLoaded] = React.useState<React.ComponentType | null>(null);
      React.useEffect(() => {
        let mounted = true;
        chunks.requested.push(String(loader));
        void loader().then((component) => mounted && setLoaded(() => component));
        return () => {
          mounted = false;
        };
      }, []);
      return Loaded ? <Loaded /> : null;
    },
}));

vi.mock("../ReadingPathBar", () => ({ ReadingPathBar: () => <nav aria-label="阅读路线" /> }));
vi.mock("../ScrollToTop", () => ({ ScrollToTop: () => null }));
vi.mock("../narration/NarrationPlayer", () => ({ NarrationPlayer: () => null }));
vi.mock("../SearchLauncher", () => ({ SearchLauncher: () => null }));
vi.mock("../NavigationProgress", () => ({ NavigationProgress: () => null }));
vi.mock("../motion/RevealObserver", () => ({ RevealObserver: () => null }));

import { ClientShell } from "../ClientShell";
import { READING_PATHS } from "@/lib/reading-paths";

const chapter = "/education/learning-foundations/what-is-learning";
const barRequests = () => chunks.requested.filter((loader) => loader.includes("ReadingPathBar"));

function mountShell(pathname: string, query = "") {
  nav.pathname = pathname;
  nav.params = new URLSearchParams(query);
  return render(<ClientShell />);
}

beforeEach(() => {
  chunks.requested.length = 0;
});

afterEach(() => {
  cleanup();
  document.body.replaceChildren();
});

/**
 * The shell is on every route. The reading bar's chunk holds every route's
 * chapter titles and blurbs (46 KB, 18 KB gzipped, in the 2026-12-01 build),
 * and the shell used to request it on each first page view.
 */
describe("ClientShell reading bar", () => {
  it("still requests the other lazy parts (guard against a vacuous pass)", () => {
    mountShell("/");
    expect(chunks.requested.some((loader) => loader.includes("ScrollToTop"))).toBe(true);
  });

  it.each(["/", "/read", "/education", "/education/learning-foundations"])(
    "does not request the bar on %s, which is too shallow to be a chapter",
    (pathname) => {
      mountShell(pathname);
      expect(barRequests()).toEqual([]);
    }
  );

  it("does not request the bar on an article that ends with the in-page invite", () => {
    document.body.innerHTML = '<nav class="article-exits"></nav>';
    mountShell(chapter);
    expect(barRequests()).toEqual([]);
  });

  it("shows the bar on a chapter that has no exits of its own", async () => {
    mountShell(chapter);
    expect(await screen.findByRole("navigation", { name: "阅读路线" })).toBeDefined();
  });

  it("shows the bar when the reader enters a route without leaving the page", async () => {
    document.body.innerHTML = '<nav class="article-exits"></nav>';
    const view = mountShell(chapter);
    expect(barRequests()).toEqual([]);
    nav.params = new URLSearchParams("path=from-learning-to-comparison&step=1");
    view.rerender(<ClientShell />);
    expect(await screen.findByRole("navigation", { name: "阅读路线" })).toBeDefined();
  });

  it("keeps the bar mounted once loaded, so it decides for itself on later pages", async () => {
    const view = mountShell(chapter);
    await screen.findByRole("navigation", { name: "阅读路线" });
    nav.pathname = "/";
    view.rerender(<ClientShell />);
    expect(screen.getByRole("navigation", { name: "阅读路线" })).toBeDefined();
    expect(barRequests()).toHaveLength(1);
  });

  // The depth shortcut must never hide a chapter: every one of them has to reach the bar.
  it("requests the bar on every chapter of every reading route", () => {
    const missed = READING_PATHS.flatMap((path) => path.steps).filter((step) => {
      chunks.requested.length = 0;
      const view = mountShell(encodeURI(step.href));
      view.unmount();
      return barRequests().length !== 1;
    });
    expect(missed.map((step) => step.href)).toEqual([]);
  });
});
