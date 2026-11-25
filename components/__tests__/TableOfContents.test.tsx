// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TableOfContents } from "../TableOfContents";

vi.mock("@/lib/scroll-frame", () => ({
  subscribeToScrollFrame: () => () => {},
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  document.body.style.removeProperty("overflow-y");
});

let desktop: MediaQueryList;
beforeEach(() => {
  desktop = window.matchMedia("(min-width: 64rem)");
  Object.defineProperty(desktop, "matches", { configurable: true, value: false });
  vi.spyOn(window, "matchMedia").mockReturnValue(desktop);
  document.body.innerHTML = `
    <main>
      <h2 id="one">第一</h2>
      <h3 id="two">第二</h3>
    </main>
  `;
});

describe("mobile table of contents sheet", () => {
  it("traps tab inside the dialog and restores focus to the trigger", async () => {
    render(<TableOfContents />);
    const trigger = await screen.findByRole("button", { name: "目录" });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = await screen.findByRole("dialog", { name: "目录" });
    expect(document.body.style.overflowY).toBe("hidden");
    expect(trigger.hasAttribute("inert")).toBe(true);

    const close = within(dialog).getByRole("button", { name: "关闭" });
    const lastLink = within(dialog).getByRole("link", { name: "第二" });
    lastLink.focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(document.activeElement).toBe(close);
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(lastLink);

    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(document.activeElement).toBe(trigger);
    expect(document.body.style.overflowY).toBe("");
  });

  it("releases its scroll lock at the desktop breakpoint", async () => {
    document.body.style.overflowY = "scroll";
    render(<TableOfContents />);
    fireEvent.click(await screen.findByRole("button", { name: "目录" }));
    await screen.findByRole("dialog");
    expect(document.documentElement.style.overflowY).toBe("hidden");
    Object.defineProperty(desktop, "matches", { configurable: true, value: true });
    act(() => desktop.dispatchEvent(new Event("change")));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.body.style.overflowY).toBe("scroll");
    expect(document.documentElement.style.overflowY).toBe("");
  });

  it("focuses the selected heading after releasing the sheet", async () => {
    render(<TableOfContents />);
    fireEvent.click(await screen.findByRole("button", { name: "目录" }));
    fireEvent.click(within(await screen.findByRole("dialog")).getByRole("link", { name: "第二" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(document.getElementById("two"));
    expect(document.activeElement?.getAttribute("tabindex")).toBe("-1");
    expect(window.location.hash).toBe("#two");
    expect(document.body.style.overflowY).toBe("");
  });

  it("closes on backdrop click", async () => {
    render(<TableOfContents />);
    fireEvent.click(await screen.findByRole("button", { name: "目录" }));
    expect(await screen.findByRole("dialog")).toBeTruthy();
    fireEvent.click(screen.getByRole("presentation"));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("table of contents labels", () => {
  it("prefers the heading's plain data-toc-label over its rendered math text", async () => {
    document.body.innerHTML = `
      <main>
        <h2 id="zeta" data-toc-label="ζ 函数"><span>ζ\\zetaζ</span> 函数<a data-heading-anchor>#</a></h2>
      </main>
    `;
    render(<TableOfContents />);
    fireEvent.click(await screen.findByRole("button", { name: "目录" }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("link", { name: "ζ 函数" })).toBeTruthy();
  });
});
