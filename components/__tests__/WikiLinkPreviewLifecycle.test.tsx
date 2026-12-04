// @vitest-environment happy-dom
import React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WikiLinkPreview } from "../markdown/MarkdownInteractions";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

// Each scenario uses a different domain because successful shards are shared.
function setup(domain: string, article = false) {
  vi.useFakeTimers();
  const href = `/${domain}/concepts/example`;
  let release!: (response: unknown) => void;
  const fetchMock = vi.fn().mockReturnValue(
    new Promise((resolve) => {
      release = resolve;
    })
  );
  vi.stubGlobal("fetch", fetchMock);
  const linkPreview = <WikiLinkPreview href={href} label="预览条目" />;
  const view = render(
    article ? (
      <article className="article-reading-surface">
        <p>
          {linkPreview}
          <a href="/other">其他正文链接</a>
        </p>
      </article>
    ) : (
      linkPreview
    )
  );
  const link = screen.getByRole("link", { name: "预览条目" });
  return {
    ...view,
    link,
    fetchMock,
    finish: () =>
      act(async () =>
        release({ ok: true, json: async () => ({ [href]: { t: "标题", e: "摘要", d: domain } }) })
      ),
  };
}

describe("wiki preview request lifecycle", () => {
  it.each([
    { domain: "philosophy", event: "leave" },
    { domain: "economics", event: "blur" },
  ])(
    "ignores a late response after $event but allows a fresh interaction",
    async ({ domain, event }) => {
      const { link, fetchMock, finish } = setup(domain);
      fireEvent.focus(link);
      await act(async () => vi.advanceTimersByTimeAsync(200));
      expect(fetchMock).toHaveBeenCalledTimes(1);
      if (event === "leave") fireEvent.mouseLeave(link.parentElement!);
      else fireEvent.blur(link);
      await finish();
      expect(screen.queryByRole("tooltip")).toBeNull();
      fireEvent.focus(link);
      await act(async () => vi.advanceTimersByTimeAsync(200));
      expect(screen.getByRole("tooltip")).toBeTruthy();
      expect(fetchMock).toHaveBeenCalledTimes(1);
    }
  );

  it("invalidates a pending touch preview on an outside tap", async () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    const { link, finish } = setup("psychology");
    fireEvent.click(link, { detail: 1 });
    fireEvent.pointerDown(document.body);
    await finish();
    expect(screen.queryByRole("group", { name: "预览条目的阅读预览" })).toBeNull();
    fireEvent.click(link, { detail: 1 });
    await act(async () => {});
    expect(screen.getByRole("group", { name: "预览条目的阅读预览" })).toBeTruthy();
  });

  it.each([
    { detail: 0 },
    { detail: 1, altKey: true },
    { detail: 1, ctrlKey: true },
    { detail: 1, metaKey: true },
    { detail: 1, shiftKey: true },
  ])("preserves native link activation on touch for %o", (click) => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    const { link, fetchMock } = setup("touch-activation");

    expect(fireEvent.click(link, click)).toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.queryByRole("group", { name: "预览条目的阅读预览" })).toBeNull();
  });

  it("allows a second tap to follow the link while its shard is still pending", async () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    const { link, fetchMock, finish } = setup("touch-pending");

    expect(fireEvent.click(link, { detail: 1 })).toBe(false);
    expect(fireEvent.click(link, { detail: 2 })).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await finish();
    expect(screen.queryByRole("group", { name: "预览条目的阅读预览" })).toBeNull();
  });

  it("does not announce an expanded preview when its request fails", async () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    render(<WikiLinkPreview href="/touch-offline/concepts/example" label="预览条目" />);
    const link = screen.getByRole("link", { name: "预览条目" });

    expect(fireEvent.click(link, { detail: 1 })).toBe(false);
    await act(async () => {});
    expect(link.getAttribute("aria-expanded")).toBe("false");
    expect(fireEvent.click(link, { detail: 1 })).toBe(true);
  });

  it.each(["focus", "hover"])(
    "dismisses a desktop preview opened by %s with Escape",
    async (trigger) => {
      const { link, finish } = setup(`desktop-escape-${trigger}`);
      if (trigger === "focus") act(() => link.focus());
      else fireEvent.mouseEnter(link.parentElement!);
      await act(async () => vi.advanceTimersByTimeAsync(200));
      await finish();
      const previouslyFocused = document.activeElement;
      expect(screen.getByRole("tooltip")).toBeTruthy();

      fireEvent.keyDown(previouslyFocused ?? document.body, { key: "Escape" });

      expect(screen.queryByRole("tooltip")).toBeNull();
      expect(link.hasAttribute("aria-describedby")).toBe(false);
      expect(document.activeElement).toBe(previouslyFocused);
    }
  );

  it.each([0, 200])("cancels a desktop preview on Escape after %i ms", async (elapsed) => {
    const { link, fetchMock, finish } = setup(`pending-escape-${elapsed}`);
    fireEvent.mouseEnter(link.parentElement!);
    await act(async () => vi.advanceTimersByTimeAsync(elapsed));
    expect(fetchMock).toHaveBeenCalledTimes(elapsed === 0 ? 0 : 1);

    fireEvent.keyDown(document.body, { key: "Escape" });
    await finish();
    await act(async () => vi.advanceTimersByTimeAsync(200));
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(elapsed === 0 ? 0 : 1);
  });

  it("does not show the old href's preview after the link changes", async () => {
    const { link, rerender, finish } = setup("medicine");
    fireEvent.focus(link);
    await act(async () => vi.advanceTimersByTimeAsync(200));
    rerender(<WikiLinkPreview href="/chemistry/concepts/new" label="新条目" />);
    await finish();
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("keeps a touch preview inside the viewport when the link is near its right edge", async () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    const viewport = vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(390);
    const { link, finish } = setup("touch-viewport");
    const bounds = vi
      .spyOn(link.parentElement!, "getBoundingClientRect")
      .mockReturnValue(new DOMRect(320, 80, 40, 20));

    fireEvent.click(link, { detail: 1 });
    await finish();

    const preview = screen.getByRole("group", { name: "预览条目的阅读预览" });
    expect(preview.getAttribute("data-placement")).toBe("below");
    expect(preview.style.width).toBe("312px");
    expect(preview.style.left).toBe("-254px");

    viewport.mockReturnValue(360);
    bounds.mockReturnValue(new DOMRect(300, 80, 40, 20));
    act(() => window.dispatchEvent(new Event("resize")));
    expect(preview.style.width).toBe("288px");
    expect(preview.style.left).toBe("-240px");
  });

  it("clears the hover delay when unmounted before the request starts", async () => {
    const { link, unmount, fetchMock } = setup("engineering");
    fireEvent.focus(link);
    unmount();
    await act(async () => vi.advanceTimersByTimeAsync(200));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("keeps a wide preview open across the gap in both directions without covering nearby links", async () => {
    vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(1440);
    const { link, finish } = setup("wide-preview", true);
    const wrapper = link.parentElement!;
    const article = link.closest("article")!;
    vi.spyOn(wrapper, "getBoundingClientRect").mockReturnValue(new DOMRect(300, 140, 70, 20));
    vi.spyOn(link, "getBoundingClientRect").mockReturnValue(new DOMRect(300, 140, 70, 20));
    vi.spyOn(link.closest("p")!, "getBoundingClientRect").mockReturnValue(
      new DOMRect(200, 120, 700, 40)
    );
    vi.spyOn(article, "getBoundingClientRect").mockReturnValue(new DOMRect(200, 100, 700, 500));
    fireEvent.mouseEnter(wrapper);
    await act(async () => vi.advanceTimersByTimeAsync(200));
    await finish();
    const preview = screen.getByRole("tooltip");
    expect(preview.getAttribute("data-placement")).toBe("margin");
    expect(preview.className).toContain("pointer-events-auto");
    vi.spyOn(preview, "getBoundingClientRect").mockReturnValue(new DOMRect(924, 120, 256, 110));

    fireEvent.mouseLeave(wrapper, { clientX: 371, clientY: 152 });
    fireEvent.mouseMove(document.body, { clientX: 630, clientY: 155 });
    await act(async () => vi.advanceTimersByTimeAsync(2000));
    expect(screen.getByRole("tooltip")).toBe(preview);
    fireEvent.mouseMove(preview, { clientX: 940, clientY: 162 });
    fireEvent.mouseLeave(preview, { clientX: 923, clientY: 156 });
    fireEvent.mouseMove(document.body, { clientX: 730, clientY: 157 });
    expect(screen.getByRole("tooltip")).toBe(preview);

    const other = screen.getByRole("link", { name: "其他正文链接" });
    fireEvent.mouseMove(other, { clientX: 625, clientY: 155 });
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(other.getAttribute("href")).toBe("/other");
  });

  it("keeps a below-link preview open across its visual area while preserving underlying links", async () => {
    vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(900);
    const { link, finish } = setup("below-preview", true);
    const wrapper = link.parentElement!;
    vi.spyOn(wrapper, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 120, 50, 20));
    fireEvent.mouseEnter(wrapper);
    await act(async () => vi.advanceTimersByTimeAsync(200));
    await finish();
    const preview = screen.getByRole("tooltip");
    expect(preview.className).toContain("pointer-events-none");
    vi.spyOn(link, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 120, 50, 20));
    vi.spyOn(preview, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 146, 320, 110));

    fireEvent.mouseLeave(wrapper, { clientX: 125, clientY: 141 });
    fireEvent.mouseMove(document.body, { clientX: 180, clientY: 144 });
    expect(screen.getByRole("tooltip")).toBe(preview);
    fireEvent.mouseMove(document.body, { clientX: 200, clientY: 180 });
    await act(async () => vi.advanceTimersByTimeAsync(2000));
    expect(screen.getByRole("tooltip")).toBe(preview);
    const other = screen.getByRole("link", { name: "其他正文链接" });
    fireEvent.mouseMove(other, { clientX: 210, clientY: 185 });
    expect(fireEvent.click(other)).toBe(true);
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("dismisses as soon as the pointer leaves the opposite side of the trigger", async () => {
    vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(900);
    const { link, finish } = setup("preview-away", true);
    const wrapper = link.parentElement!;
    vi.spyOn(wrapper, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 120, 50, 20));
    vi.spyOn(link, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 120, 50, 20));
    fireEvent.mouseEnter(wrapper);
    await act(async () => vi.advanceTimersByTimeAsync(200));
    await finish();
    vi.spyOn(screen.getByRole("tooltip"), "getBoundingClientRect").mockReturnValue(
      new DOMRect(100, 146, 320, 110)
    );

    fireEvent.mouseLeave(wrapper, { clientX: 125, clientY: 118 });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
});
