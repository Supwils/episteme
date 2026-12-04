// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanupLessons, renderLessons } from "./lessons";

function statTotal(label: string): number {
  const stat = [...document.querySelectorAll(".ls-stat")].find(
    (item) => item.querySelector("span")?.textContent === label
  );
  return Number(stat?.querySelector("strong")?.textContent);
}

function headers(selector: string): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>(selector)];
}

beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
  vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
});

afterEach(() => {
  cleanupLessons();
  vi.restoreAllMocks();
});

describe("history lessons disclosure headers", () => {
  it("renders every theme and case header as a button that names the panel it opens", () => {
    renderLessons();
    const themes = headers(".ls-lesson-head");
    const cases = headers(".ls-case-head");
    expect(themes).toHaveLength(statTotal("历史主题"));
    expect(cases).toHaveLength(statTotal("历史案例"));

    const panels = new Set<Element>();
    for (const [head, card, body] of [
      ...themes.map((head) => [head, ".ls-lesson-card", ".ls-lesson-body"] as const),
      ...cases.map((head) => [head, ".ls-case-card", ".ls-case-body"] as const),
    ]) {
      expect(head.tagName).toBe("BUTTON");
      expect(head.getAttribute("type")).toBe("button");
      expect(head.getAttribute("aria-expanded")).toBe("false");
      const panel = document.getElementById(head.getAttribute("aria-controls")!);
      expect(panel).toBe(head.closest(card)!.querySelector(body));
      panels.add(panel!);
    }
    expect(panels.size).toBe(themes.length + cases.length);
  });

  it("keeps aria-expanded in step with the open theme, one theme at a time", () => {
    renderLessons();
    const [first, second] = headers(".ls-lesson-head") as [HTMLElement, HTMLElement];
    const isOpen = (head: HTMLElement) =>
      head.closest(".ls-lesson-card")!.classList.contains("expanded");

    first.click();
    expect(first.getAttribute("aria-expanded")).toBe("true");
    expect(isOpen(first)).toBe(true);

    second.click();
    expect(first.getAttribute("aria-expanded")).toBe("false");
    expect(isOpen(first)).toBe(false);
    expect(second.getAttribute("aria-expanded")).toBe("true");

    second.click();
    expect(second.getAttribute("aria-expanded")).toBe("false");
    expect(isOpen(second)).toBe(false);
  });

  it("opens and closes a case from its own button without touching its siblings", () => {
    renderLessons();
    const [first, second] = headers(".ls-case-head") as [HTMLElement, HTMLElement];

    first.click();
    expect(first.getAttribute("aria-expanded")).toBe("true");
    expect(first.closest(".ls-case-card")!.classList.contains("expanded")).toBe(true);
    expect(second.getAttribute("aria-expanded")).toBe("false");

    first.click();
    expect(first.getAttribute("aria-expanded")).toBe("false");
    expect(first.closest(".ls-case-card")!.classList.contains("expanded")).toBe(false);
  });

  it("links related figures and events to their own pages", () => {
    renderLessons();
    const chips = headers(".ls-ref-chip");
    expect(chips.length).toBeGreaterThan(0);
    for (const chip of chips) {
      const section = chip.classList.contains("ls-ref-event") ? "events" : "figures";
      expect(chip.tagName).toBe("A");
      expect(chip.getAttribute("href")).toMatch(new RegExp(`^/human-history/${section}/.+`));
    }
  });
});
