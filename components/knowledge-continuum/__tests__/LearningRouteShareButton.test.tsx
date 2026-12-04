// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DeferredHomeKnowledgeContinuum } from "@/components/DeferredHomeKnowledgeContinuum";
import { LearningRouteShareButton } from "../LearningRouteShareButton";

const state = { mode: "curated", filter: null, targetId: null, anchorNodeId: null } as const;

afterEach(() => {
  cleanup();
  Reflect.deleteProperty(navigator, "clipboard");
  Reflect.deleteProperty(document, "execCommand");
  window.history.replaceState(null, "", "/");
});

describe("sharing a learning route", () => {
  it("opens the copied planner route after visiting a homepage confluence", async () => {
    const source =
      "/?confluence=ai-governance&confluenceMinutes=45&source=home-confluence&view=compact#knowledge-confluence";
    window.history.replaceState(null, "", source);
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(
      <LearningRouteShareButton
        state={{ ...state, mode: "all-nodes", targetId: "lifescience:darwin" }}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: "复制当前路线链接" }));
    await screen.findByRole("button", { name: "路线链接已复制" });
    const url = new URL(writeText.mock.calls[0]![0]);
    expect(Object.fromEntries(url.searchParams)).toEqual({
      view: "compact",
      learn: "all",
      learnTarget: "lifescience:darwin",
    });
    expect(url.hash).toBe("#knowledge-continuum");
    expect(window.location.href).toBe(new URL(source, url.origin).href);
  });

  it("gives the homepage landing point a server-rendered target", () => {
    const markup = renderToStaticMarkup(<DeferredHomeKnowledgeContinuum />);
    const serverDocument = new DOMParser().parseFromString(markup, "text/html");
    const landing = serverDocument.getElementById("knowledge-continuum");
    expect(landing?.dataset.testid).toBe("home-knowledge-continuum");
    expect(landing?.textContent).toContain("从儿童好奇到研究前沿");
  });

  it.each([
    { source: "/", fragment: "#knowledge-continuum" },
    { source: "/#reader-note", fragment: "#reader-note" },
    { source: "/#", fragment: "#" },
    { source: "/knowledge-profile", fragment: "" },
  ])("adds a landing point only to a new homepage share: $source", async ({ source, fragment }) => {
    const current = new URL(source, window.location.origin);
    current.searchParams.set("view", "compact");
    window.history.replaceState(null, "", current.href);
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    const targetId = "lifescience:darwin";
    render(
      <LearningRouteShareButton
        state={{
          mode: "all-nodes",
          filter: null,
          targetId,
          anchorNodeId: targetId,
          startLevel: 2,
          minutes: 20,
        }}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "复制当前路线链接" }));
    await screen.findByRole("button", { name: "路线链接已复制" });
    const copied = new URL(writeText.mock.calls[0]![0]);
    expect(copied.pathname).toBe(current.pathname);
    expect(copied.hash || (copied.href.endsWith("#") ? "#" : "")).toBe(fragment);
    expect(Object.fromEntries(copied.searchParams)).toEqual({
      view: "compact",
      learn: "all",
      learnTarget: targetId,
      learnAnchor: targetId,
      learnStart: "2",
      learnMinutes: "20",
    });
    expect(window.location.href).toBe(current.href);
  });

  it.each([
    [true, "路线链接已复制"],
    [false, "复制失败，可手动复制"],
  ])("reports whether the fallback actually copied (%s)", async (success, feedback) => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error("clipboard unavailable")) },
    });
    const copy = vi.fn(() => success);
    Object.defineProperty(document, "execCommand", { configurable: true, value: copy });

    render(<LearningRouteShareButton state={state} />);
    const button = screen.getByRole("button", { name: "复制当前路线链接" });
    button.focus();
    fireEvent.click(button);

    await waitFor(() => expect(button.textContent).toBe(feedback));
    expect(copy).toHaveBeenCalledWith("copy");
    expect(document.activeElement).toBe(button);
    expect(document.querySelector("textarea")).toBeNull();
  });

  it("offers the actual route for manual copying when both clipboard attempts fail", async () => {
    window.history.replaceState(null, "", "/?view=compact#reader-note");
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error("clipboard unavailable")) },
    });
    Object.defineProperty(document, "execCommand", { configurable: true, value: () => false });
    const targetId = "lifescience:darwin";
    render(<LearningRouteShareButton state={{ ...state, mode: "all-nodes", targetId }} />);

    const button = screen.getByRole("button", { name: "复制当前路线链接" });
    button.focus();
    fireEvent.click(button);
    const input = (await screen.findByRole("textbox", {
      name: "手动复制路线链接",
    })) as HTMLInputElement;

    expect(input.readOnly).toBe(true);
    const route = new URL(input.value);
    expect(route.hash).toBe("#reader-note");
    expect(route.searchParams.get("view")).toBe("compact");
    expect(route.searchParams.get("learnTarget")).toBe(targetId);
    expect(document.activeElement).toBe(button);
  });
});
