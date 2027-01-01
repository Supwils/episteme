// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanupTimeline, renderTimeline } from "./timeline";

const progressKey = "history-continue-reading";
const title = "辛亥革命";

function click<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector)!;
  element.click();
  return element;
}

beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
  localStorage.clear();
  vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
  vi.useFakeTimers();
});

afterEach(() => {
  cleanupTimeline();
  vi.useRealTimers();
  vi.restoreAllMocks();
  window.history.replaceState(null, "", "/");
});

describe("history timeline reading progress", () => {
  it("reopens the real saved event at the page where the reader stopped", async () => {
    renderTimeline();
    click(`.tl-event[data-title="${title}"]`);
    await vi.dynamicImportSettled();
    click(".pc-next");
    click(".pc-next");
    expect(document.querySelector(".pc-page-title")?.textContent).toBe("社会文化变迁");
    expect(JSON.parse(localStorage.getItem(progressKey)!)).toMatchObject({ title, page: 2 });

    cleanupTimeline();
    renderTimeline();
    click(".timeline-continue-btn");
    await vi.advanceTimersByTimeAsync(320);

    expect(document.querySelector(".pc-page-title")?.textContent).toBe("社会文化变迁");
    expect(document.querySelector<HTMLButtonElement>(".pc-prev")?.disabled).toBe(false);
    expect(document.querySelector(".pc-dot.active")).toBe(document.querySelectorAll(".pc-dot")[2]);
    click(".pc-prev");
    expect(document.querySelector(".pc-page-title")?.textContent).toBe("革命多重目标与内在张力");
  });

  it("continues from the latest page without remounting the timeline", async () => {
    renderTimeline();
    click(`.tl-event[data-title="${title}"]`);
    await vi.dynamicImportSettled();
    click(".pc-next");
    click(".pc-close");
    const resume = document.querySelector<HTMLButtonElement>(".timeline-continue-btn")!;
    expect(resume).toBeTruthy();
    click(".timeline-continue-btn");
    await vi.advanceTimersByTimeAsync(320);
    await vi.dynamicImportSettled();
    expect(document.querySelector(".pc-page-title")?.textContent).toBe("革命多重目标与内在张力");
    click(".pc-next");
    expect(document.querySelector(".timeline-continue-btn")).toBe(resume);
    click(".pc-close");
    click(".timeline-continue-btn");
    await vi.advanceTimersByTimeAsync(320);
    expect(document.querySelector(".pc-page-title")?.textContent).toBe("社会文化变迁");
  });

  it("starts at the first page when an old bookmark has an invalid page", async () => {
    localStorage.setItem(progressKey, JSON.stringify({ title, page: "broken", type: "timeline" }));
    renderTimeline();
    click(".timeline-continue-btn");
    await vi.advanceTimersByTimeAsync(320);

    expect(document.querySelector(".pc-page-title")?.textContent).toBe("1911年10月10日：武昌首义");
    expect(document.querySelector<HTMLButtonElement>(".pc-prev")?.disabled).toBe(true);
  });

  it("reveals a saved event that the current timeline search filtered out", async () => {
    localStorage.setItem(progressKey, JSON.stringify({ title, page: 2, type: "timeline" }));
    renderTimeline();
    const search = document.querySelector<HTMLInputElement>(".timeline-search input")!;
    search.value = "没有匹配的事件标题";
    search.dispatchEvent(new Event("input"));
    expect(document.querySelector(`.tl-event[data-title="${title}"]`)).toBeNull();
    click(".timeline-continue-btn");
    await vi.advanceTimersByTimeAsync(320);
    await vi.dynamicImportSettled();

    expect(search.value).toBe("");
    expect(document.querySelector(".pc-page-title")?.textContent).toBe("社会文化变迁");
  });

  it("drops a delayed initial event when the reader leaves and returns to the timeline", async () => {
    const eventUrl = `/human-history/timeline?event=${encodeURIComponent(title)}`;
    window.history.replaceState(null, "", eventUrl);
    renderTimeline();
    await vi.advanceTimersByTimeAsync(100);
    cleanupTimeline();
    window.history.replaceState(null, "", "/human-history/timeline");
    renderTimeline();
    await vi.advanceTimersByTimeAsync(500);
    await vi.dynamicImportSettled();

    expect(document.querySelector(".pc-title")?.textContent).toBeUndefined();

    window.history.replaceState(null, "", eventUrl);
    renderTimeline();
    await vi.advanceTimersByTimeAsync(500);
    await vi.dynamicImportSettled();
    expect(document.querySelector(".pc-title")?.textContent).toBe(title);
  });

  it.each([40, 180])("keeps the event chosen %d ms after following a link", async (delay) => {
    window.history.replaceState(null, "", "/human-history/timeline?event=控制用火");
    renderTimeline();
    await vi.advanceTimersByTimeAsync(delay);
    click(`.tl-event[data-title="${title}"] .tl-expand-hint`);
    await vi.advanceTimersByTimeAsync(500);
    await vi.dynamicImportSettled();
    expect(document.querySelector(".pc-title")?.textContent).toBe(title);
  });

  it("cancels fragment scrolling when the reader leaves the timeline", async () => {
    window.history.replaceState(null, "", "/human-history/timeline#era-modern");
    renderTimeline();
    cleanupTimeline();
    document.body.innerHTML = '<section id="era-modern"></section>';
    const scroll = vi.spyOn(document.querySelector("section")!, "scrollIntoView");
    await vi.advanceTimersByTimeAsync(100);
    expect(scroll).not.toHaveBeenCalled();
  });

  it("lets the reader focus search while the shared event is still waiting", async () => {
    window.history.replaceState(null, "", "/human-history/timeline?event=控制用火");
    renderTimeline();
    await vi.advanceTimersByTimeAsync(150);
    const search = document.querySelector<HTMLInputElement>("input[type=search]")!;
    search.focus();
    await vi.advanceTimersByTimeAsync(500);
    await vi.dynamicImportSettled();
    expect(document.activeElement === search).toBe(true);
    expect(document.querySelector(".paginated-card")).toBeNull();
  });

  it("respects reduced motion when opening a shared era", async () => {
    window.history.replaceState(null, "", "/human-history/timeline#modern");
    renderTimeline();
    const scroll = vi.spyOn(document.querySelector("#era-modern")!, "scrollIntoView");
    await vi.advanceTimersByTimeAsync(100);
    expect(scroll).toHaveBeenCalledWith({ behavior: "auto", block: "start" });
  });

  it("names the event's page buttons and tracks the current page for keyboard readers", async () => {
    renderTimeline();
    click(`.tl-event[data-title="${title}"]`);
    await vi.dynamicImportSettled();
    const first = document.querySelector<HTMLButtonElement>('.pc-dot[aria-label="第 1 页"]');
    expect(first?.getAttribute("aria-current")).toBe("page");

    const fourth = click<HTMLButtonElement>('.pc-dot[aria-label="第 4 页"]');
    expect(fourth.getAttribute("aria-current")).toBe("page");
    expect(first?.hasAttribute("aria-current")).toBe(false);
    expect(document.querySelector(".pc-page-title")?.textContent).toBe("历史评价与连续性问题");
  });

  it("lets a keyboard reader open and close a detailed event from its own button", async () => {
    renderTimeline();
    const button = document.querySelector<HTMLButtonElement>(
      `.tl-event[data-title="${title}"] button[aria-label="${title}的详细历史"]`
    );
    expect(button?.getAttribute("aria-expanded")).toBe("false");
    button!.focus();
    button!.click();
    expect(button?.getAttribute("aria-expanded")).toBe("true");
    await vi.dynamicImportSettled();

    const detail = document.querySelector<HTMLElement>(".paginated-card")!;
    expect(detail.querySelector(".pc-title")?.textContent).toBe(title);
    expect(document.activeElement === detail).toBe(true);
    detail.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(document.querySelector(".paginated-card")).toBeNull();
    expect(button?.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement === button).toBe(true);
  });

  it("calls the filter detailed events since it includes paginated explanations", () => {
    renderTimeline();
    const toggle = document.querySelector<HTMLButtonElement>(".timeline-depth-toggle")!;
    expect(toggle.textContent).toContain("只看有详解的事件");
    const detailTotal = [...document.querySelectorAll(".timeline-summary > div")].find(
      (item) => item.querySelector("span")?.textContent === "有详解的事件"
    );
    toggle.click();
    expect(detailTotal?.querySelector("strong")?.textContent).toBe(
      String(document.querySelectorAll(".tl-event").length)
    );
    const event = document.querySelector('.tl-event[data-title="控制用火"]');
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
    expect(event?.querySelector(".tl-expand-hint")?.textContent).toContain("详细历史");
    expect(event?.querySelector(".scholarly-btn")).toBeNull();
  });

  it("keeps focus in the search field once the reader leaves the loading card", async () => {
    renderTimeline();
    click(`.tl-event[data-title="${title}"] .tl-expand-hint`);
    const search = document.querySelector<HTMLInputElement>(".timeline-search input")!;
    expect(document.activeElement?.classList.contains("timeline-detail-loading")).toBe(true);
    search.focus();
    await vi.dynamicImportSettled();

    expect(document.querySelector(".pc-title")?.textContent).toBe(title);
    expect(document.activeElement === search).toBe(true);
  });

  it("opens a shared event from the query string and ignores leftover session keys", async () => {
    sessionStorage.setItem("open-timeline-event", title);
    window.history.replaceState(null, "", "/human-history/timeline");
    renderTimeline();
    await vi.advanceTimersByTimeAsync(500);
    await vi.dynamicImportSettled();
    expect(document.querySelector(".pc-title")?.textContent).toBeUndefined();

    cleanupTimeline();
    window.history.replaceState(
      null,
      "",
      `/human-history/timeline?event=${encodeURIComponent(title)}`
    );
    renderTimeline();
    await vi.advanceTimersByTimeAsync(500);
    await vi.dynamicImportSettled();
    expect(document.querySelector(".pc-title")?.textContent).toBe(title);
  });
});
