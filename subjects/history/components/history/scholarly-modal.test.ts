// @vitest-environment happy-dom
import { screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanupScholarly, renderScholarly } from "../../page-renderers/scholarly";

import { cleanupTimeline, renderTimeline } from "../../page-renderers/timeline";

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
  document.body.innerHTML = '<div class="human-history-root"><div id="app"></div></div>';
  renderScholarly();
});

afterEach(() => {
  cleanupScholarly();
  document.body.replaceChildren();
  vi.restoreAllMocks();
});

describe("history lecture dialog placement", () => {
  it("mounts inside the history root, where its styles and theme variables are scoped", async () => {
    screen.getByRole("button", { name: /农业革命/ }).click();
    await screen.findByRole("button", { name: "分页阅读" });

    const root = document.querySelector(".human-history-root");
    expect(document.querySelector(".scholarly-overlay")?.parentElement === root).toBe(true);
  });

  it("falls back to the body when the history root is absent", async () => {
    document.querySelector(".human-history-root")!.replaceWith(document.getElementById("app")!);
    screen.getByRole("button", { name: /农业革命/ }).click();
    await screen.findByRole("button", { name: "分页阅读" });

    expect(document.querySelector(".scholarly-overlay")?.parentElement === document.body).toBe(
      true
    );
  });
});

describe("history lecture reading mode", () => {
  const visiblePageNumbers = () =>
    [...document.querySelectorAll<HTMLElement>(".sch-page")]
      .filter((page) => !page.hidden)
      .map((page) => page.querySelector(".sch-page-num")?.textContent);

  it("resumes the last lecture page from the timeline and returns focus to Continue", async () => {
    screen.getByRole("button", { name: /农业革命/ }).click();
    (await screen.findByRole("button", { name: "分页阅读" })).click();
    screen.getByRole("button", { name: "下一页" }).click();
    screen.getByRole("button", { name: "下一页" }).click();
    screen.getByRole("button", { name: "关闭" }).click();
    expect(JSON.parse(localStorage.getItem("history-continue-reading")!)).toMatchObject({
      title: "农业革命",
      page: 2,
      type: "scholarly",
    });
    cleanupScholarly();
    renderTimeline();
    try {
      const resume = screen.getByRole("button", { name: "继续" });
      resume.focus();
      resume.click();
      await screen.findByRole("button", { name: "连续阅读" });
      expect(visiblePageNumbers()).toEqual(["03"]);
      const close = screen.getByRole("button", { name: "关闭" });
      close.focus();
      close.click();
      expect(document.activeElement).toBe(resume);
    } finally {
      cleanupTimeline();
    }
  });

  it.each(["pagehide", "route cleanup"])("records the open lecture on %s", async (leave) => {
    screen.getByRole("button", { name: /农业革命/ }).click();
    (await screen.findByRole("button", { name: "分页阅读" })).click();
    screen.getByRole("button", { name: "下一页" }).click();
    if (leave === "pagehide") window.dispatchEvent(new Event("pagehide"));
    else cleanupScholarly();
    expect(JSON.parse(localStorage.getItem("history-continue-reading") ?? "null")).toMatchObject({
      title: "农业革命",
      page: 1,
      type: "scholarly",
    });
  });

  it("saves the section at the reading line when closing a continuous lecture", async () => {
    screen.getByRole("button", { name: /农业革命/ }).click();
    await screen.findByRole("button", { name: "分页阅读" });
    const pages = document.querySelectorAll<HTMLElement>(".sch-page");
    pages.forEach((page, index) =>
      vi
        .spyOn(page, "getBoundingClientRect")
        .mockReturnValue(new DOMRect(0, 100 * (index - 2) - 20, 350, 100))
    );
    screen.getByRole("button", { name: "关闭" }).click();
    expect(JSON.parse(localStorage.getItem("history-continue-reading")!).page).toBe(2);
  });

  it("pages through the lecture one page at a time and returns to the full text in place", async () => {
    screen.getByRole("button", { name: /农业革命/ }).click();
    const modeToggle = await screen.findByRole("button", { name: "分页阅读" });
    const overlay = document.querySelector(".scholarly-overlay");
    const pager = document.querySelector<HTMLElement>(".sch-pager")!;

    expect(modeToggle.textContent).toBe("分页阅读");
    expect(visiblePageNumbers()).toHaveLength(9);
    expect(pager.hidden).toBe(true);

    modeToggle.click();
    expect(modeToggle.textContent).toBe("连续阅读");
    expect(pager.hidden).toBe(false);
    expect(visiblePageNumbers()).toEqual(["01"]);
    expect(pager.querySelector(".sch-pager-status")?.textContent).toBe("第 1 / 9 页");
    const prev = screen.getByRole("button", { name: "上一页" });
    const next = screen.getByRole("button", { name: "下一页" });
    expect(prev.getAttribute("aria-disabled")).toBe("true");

    prev.click();
    expect(visiblePageNumbers()).toEqual(["01"]);
    next.click();
    next.click();
    expect(visiblePageNumbers()).toEqual(["03"]);
    expect(pager.querySelector(".sch-pager-status")?.textContent).toBe("第 3 / 9 页");
    expect(prev.getAttribute("aria-disabled")).toBe("false");

    for (let i = 0; i < 10; i++) next.click();
    expect(visiblePageNumbers()).toEqual(["09"]);
    expect(next.getAttribute("aria-disabled")).toBe("true");

    modeToggle.click();
    expect(visiblePageNumbers()).toHaveLength(9);
    expect(pager.hidden).toBe(true);
    expect(document.querySelector(".scholarly-overlay") === overlay).toBe(true);
  });
});

describe("history lecture dialog focus", () => {
  it("returns the reader to the trigger after navigating the real lecture and closing", async () => {
    const trigger = screen.getByRole("button", { name: /农业革命/ });
    expect(trigger.textContent).toContain("9页");
    expect(screen.getByRole("button", { name: /启蒙运动/ }).textContent).toContain("2页");
    expect(document.querySelector(".scholarly-header .section-sub")?.textContent).toContain(
      "按主题分节"
    );
    trigger.focus();
    trigger.click();
    const modeToggle = await screen.findByRole("button", { name: "分页阅读" });
    await waitFor(() =>
      expect(
        document.activeElement === document.querySelector(".scholarly-overlay .modal-close")
      ).toBe(true)
    );
    expect(document.querySelector(".sch-head-title")?.textContent).toBe("农业革命");

    modeToggle.focus();
    modeToggle.click();
    expect(document.activeElement === modeToggle).toBe(true);
    screen.getByRole("button", { name: "下一页" }).click();

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(document.querySelector(".scholarly-overlay")).toBeNull();
    expect(document.activeElement === trigger).toBe(true);
  });

  it("keeps focus on the current article control if it is already outside the dialog", async () => {
    const trigger = screen.getByRole("button", { name: /农业革命/ });
    const articleControl = document.createElement("button");
    document.body.appendChild(articleControl);
    trigger.focus();
    trigger.click();
    await screen.findByRole("button", { name: "分页阅读" });
    await waitFor(() =>
      expect(
        document.activeElement === document.querySelector(".scholarly-overlay .modal-close")
      ).toBe(true)
    );
    articleControl.focus();

    document.querySelector<HTMLButtonElement>(".scholarly-overlay .modal-close")!.click();
    expect(document.querySelector(".scholarly-overlay")).toBeNull();
    expect(document.activeElement === articleControl).toBe(true);
  });

  it("lets an open native search dialog handle its own Escape key", async () => {
    screen.getByRole("button", { name: /农业革命/ }).click();
    await screen.findByRole("button", { name: "分页阅读" });
    const search = document.createElement("dialog");
    search.setAttribute("open", "");
    const input = document.createElement("input");
    search.appendChild(input);
    document.body.appendChild(search);

    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(Boolean(document.querySelector(".scholarly-overlay"))).toBe(true);

    search.remove();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(document.querySelector(".scholarly-overlay")).toBeNull();
  });

  it("keeps Tab inside the dialog instead of walking to the page behind it", async () => {
    screen.getByRole("button", { name: /农业革命/ }).click();
    await screen.findByRole("button", { name: "分页阅读" });
    const overlay = document.querySelector<HTMLElement>(".scholarly-overlay")!;
    const controls = [...overlay.querySelectorAll<HTMLElement>("a[href], button")].filter(
      (node) => !node.closest("[hidden]")
    );
    const first = controls[0]!;
    const last = controls[controls.length - 1]!;

    last.focus();
    const forward = new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true });
    last.dispatchEvent(forward);
    expect(forward.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(first);

    const back = new KeyboardEvent("keydown", {
      key: "Tab",
      shiftKey: true,
      bubbles: true,
      cancelable: true,
    });
    first.dispatchEvent(back);
    expect(back.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(last);
  });
});
