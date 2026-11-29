// @vitest-environment happy-dom
import React from "react";
import { act, render, screen, fireEvent, cleanup, waitFor, within } from "@testing-library/react";
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { WikiLinkPreview } from "../markdown/MarkdownInteractions";

const PREVIEWS = {
  "/sociology/concepts/social-capital": {
    t: "社会资本",
    e: "关系网络中的信任、互惠与机会。",
    d: "sociology",
  },
};

function mockTouch(matches: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: query === "(hover: none)" ? matches : false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    onchange: null,
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
}

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve(PREVIEWS) }))
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("WikiLinkPreview touch behavior", () => {
  it("first tap on a touch device opens the preview card instead of navigating", async () => {
    mockTouch(true);
    render(<WikiLinkPreview href="/sociology/concepts/social-capital" label="社会资本" />);

    const link = screen.getByRole("link", { name: "社会资本" });
    fireEvent.click(link, { detail: 1 });

    // Navigation suppressed on first tap; preview card appears with a go-link.
    const card = await screen.findByRole("group", { name: "社会资本的阅读预览" });
    const follow = within(card).getByRole("link", { name: "前往阅读 →" });
    expect(link.getAttribute("aria-expanded")).toBe("true");
    expect(link.getAttribute("aria-controls")).toBe(card.id);
    expect(link.hasAttribute("aria-describedby")).toBe(false);

    act(() => follow.focus());
    expect(document.activeElement).toBe(follow);
    fireEvent.keyDown(follow, { key: "Escape" });
    expect(screen.queryByRole("group", { name: "社会资本的阅读预览" })).toBeNull();
    expect(document.activeElement).toBe(link);
  });

  it("hover still drives the preview on non-touch devices", async () => {
    mockTouch(false);
    render(<WikiLinkPreview href="/sociology/concepts/social-capital" label="社会资本" />);

    fireEvent.mouseEnter(screen.getByRole("link", { name: "社会资本" }));
    await waitFor(() => expect(screen.getByRole("tooltip")).toBeTruthy());
    // Desktop tooltip has no go-link (the hovered link itself navigates).
    expect(screen.queryByText("前往阅读 →")).toBeNull();
  });
});
