// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { onRouterTransitionStart } from "@/instrumentation-client";

const route = vi.hoisted(() => ({ pathname: "/current", search: "" }));

vi.mock("next/navigation", () => ({
  usePathname: () => route.pathname,
  useSearchParams: () => new URLSearchParams(route.search),
}));

import { NavigationProgress } from "../NavigationProgress";

// Let the document-level listener classify the click before canceling the test navigation.
const preventTestNavigation = (event: Event) => event.preventDefault();
afterEach(() => {
  window.removeEventListener("click", preventTestNavigation);
  cleanup();
});
beforeEach(() => {
  route.pathname = "/current";
  route.search = "";
  window.history.replaceState({}, "", "/current");
  window.addEventListener("click", preventTestNavigation);
});

describe("NavigationProgress", () => {
  it("announces a same-origin page transition", () => {
    render(
      <>
        <NavigationProgress />
        <a href="/search">下一页</a>
      </>
    );

    fireEvent.click(screen.getByRole("link", { name: "下一页" }));
    expect(screen.getByRole("status", { name: "正在打开页面" })).toBeDefined();
  });

  it("ignores canceled, hash-only, external, modified and new-context clicks", () => {
    render(
      <>
        <NavigationProgress />
        <a href="/current#section">本页章节</a>
        <a href="https://example.com">外站</a>
        <a href="/search">新标签页</a>
        <a href="/search" target="article-preview">
          新窗口
        </a>
        <a href="/search" onClick={(event) => event.preventDefault()}>
          预览
        </a>
      </>
    );

    fireEvent.click(screen.getByRole("link", { name: "本页章节" }));
    fireEvent.click(screen.getByRole("link", { name: "外站" }));
    fireEvent.click(screen.getByRole("link", { name: "新标签页" }), { ctrlKey: true });
    fireEvent.click(screen.getByRole("link", { name: "新窗口" }));
    fireEvent.click(screen.getByRole("link", { name: "预览" }));
    expect(screen.queryByRole("status")).toBeNull();
  });

  it.each(["push", "replace"] as const)(
    "clears after a query-only App Router %s commits",
    (type) => {
      const { rerender } = render(<NavigationProgress />);

      act(() => onRouterTransitionStart("/current?path=physics", type));
      expect(screen.getByRole("status", { name: "正在打开页面" })).toBeDefined();

      route.search = "path=physics";
      rerender(<NavigationProgress />);
      expect(screen.queryByRole("status")).toBeNull();
    }
  );

  it("ignores App Router hash-only, external and history traversals", () => {
    render(<NavigationProgress />);
    act(() => {
      onRouterTransitionStart("#section", "push");
      onRouterTransitionStart("https://example.com/search", "replace");
      onRouterTransitionStart("/search", "traverse");
    });
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("clears App Router progress when no navigation commits", () => {
    vi.useFakeTimers();
    try {
      render(<NavigationProgress />);
      act(() => onRouterTransitionStart("/search", "push"));
      expect(screen.getByRole("status")).toBeDefined();
      act(() => vi.advanceTimersByTime(6_000));
      expect(screen.queryByRole("status")).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });
});
