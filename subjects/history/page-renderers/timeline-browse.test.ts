// @vitest-environment happy-dom
import { gsap } from "gsap";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanupTimeline, renderTimeline } from "./timeline";

function era(id: string): HTMLElement {
  return document.querySelector<HTMLElement>(`#era-${id}`)!;
}

function regionTab(section: HTMLElement, name: string): HTMLButtonElement | undefined {
  return [...section.querySelectorAll<HTMLButtonElement>(".region-tab")].find((tab) =>
    tab.textContent?.includes(name)
  );
}

function search(query: string) {
  const input = document.querySelector<HTMLInputElement>(".timeline-search input")!;
  input.value = query;
  input.dispatchEvent(new Event("input"));
}

function yearLabel(title: string): string {
  return document.querySelector(`.tl-event[data-title="${title}"] .tl-year`)!.textContent!;
}

// Both label forms on one scale, using the renderer's own rule that a BCE year
// lies 2000 years further back than its number.
function yearsAgo(label: string): number {
  const figure = Number(label.replace(/\D/g, ""));
  return label.startsWith("公元前") ? figure + 2000 : figure;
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
});

describe("history timeline region tabs", () => {
  it("gives every region a tab, so the tab counts add up to the era total", () => {
    renderTimeline();
    const sections = [...document.querySelectorAll<HTMLElement>(".timeline-era-section")];
    expect(sections.length).toBeGreaterThan(0);
    for (const section of sections) {
      const [all, ...regions] = [...section.querySelectorAll(".rt-count")].map((count) =>
        Number(count.textContent)
      );
      expect(
        regions.reduce((sum, count) => sum + count, 0),
        section.id
      ).toBe(all);
    }

    const prehistoric = era("prehistoric");
    regionTab(prehistoric, "大洋洲")!.click();
    const shown = [...prehistoric.querySelectorAll<HTMLElement>(".tl-event")].map(
      (item) => item.dataset.title
    );
    expect(shown).toContain("撒胡尔早期定居");
    expect(String(shown.length)).toBe(
      regionTab(prehistoric, "大洋洲")!.querySelector(".rt-count")!.textContent
    );
  });

  it("shows the remaining hits when a search leaves the chosen region empty", () => {
    renderTimeline();
    regionTab(era("classical"), "非洲")!.click();
    search("秦");

    const classical = era("classical");
    expect(regionTab(classical, "非洲")).toBeUndefined();
    const active = classical.querySelector(".region-tab.active");
    expect(active?.textContent).toContain("全部");
    const shown = classical.querySelectorAll(".tl-event").length;
    expect(shown).toBeGreaterThan(0);
    expect(String(shown)).toBe(active?.querySelector(".rt-count")?.textContent);

    search("");
    expect(era("classical").querySelector(".region-tab.active")?.textContent).toContain("非洲");
  });
});

describe("history timeline year labels", () => {
  it("keeps the prehistoric labels in chronological order across the two notations", () => {
    renderTimeline();
    expect(yearLabel("农业革命")).toBe(`约${(12000).toLocaleString()}年前`);
    expect(yearLabel("控制用火")).toBe(`约${(400000).toLocaleString()}年前`);
    expect(yearLabel("杰里科建城")).toBe("公元前9000年");

    const labels = [...era("prehistoric").querySelectorAll(".tl-event .tl-year")].map(
      (node) => node.textContent!
    );
    const scale = labels.map(yearsAgo);
    expect(scale).toEqual([...scale].sort((a, b) => b - a));
  });
});

describe("history timeline detail card with motion enabled", () => {
  it("collapses the loading card of the event that was clicked twice, not an earlier card still animating out", async () => {
    vi.mocked(window.matchMedia).mockReturnValue({ matches: false } as MediaQueryList);
    // Exit tweens are held open so the earlier card is still in the DOM, as it is
    // for 300 ms in a browser, then finished by hand.
    const finishExits: Array<() => void> = [];
    vi.spyOn(gsap, "fromTo").mockImplementation(() => ({}) as gsap.core.Tween);
    vi.spyOn(gsap, "to").mockImplementation((_target, vars) => {
      finishExits.push(() => (vars as gsap.TweenVars).onComplete?.());
      return {} as gsap.core.Tween;
    });

    renderTimeline();
    const [first, second] = [...era("classical").querySelectorAll<HTMLElement>(".tl-event")] as [
      HTMLElement,
      HTMLElement,
    ];
    first.click();
    await vi.dynamicImportSettled();
    expect(document.querySelectorAll(".paginated-card")).toHaveLength(1);

    second.click();
    second.click();
    await vi.dynamicImportSettled();
    finishExits.forEach((finish) => finish());

    expect(document.querySelector(".paginated-card")).toBeNull();
    expect(second.classList.contains("expanded")).toBe(false);
  });
});

describe("timeline filter scope", () => {
  function selectEra(label: string) {
    [...document.querySelectorAll<HTMLButtonElement>(".timeline-filters button")]
      .find((button) => button.textContent === label)!
      .click();
  }

  it("reports only events shown for the selected era and region", () => {
    renderTimeline();
    selectEra("远古时期");
    search("辛亥革命");
    expect(document.querySelector(".timeline-empty")).toBeTruthy();
    const count = () => Number(document.querySelector(".timeline-summary strong")!.textContent);
    expect(count()).toBe(0);
    search("");
    regionTab(era("prehistoric"), "大洋洲")!.click();
    expect(count()).toBe(document.querySelectorAll(".tl-event").length);
  });

  it("uses the year scale to reach another era while an era filter is active", () => {
    renderTimeline();
    selectEra("远古时期");
    const modern = [...document.querySelectorAll<HTMLButtonElement>(".ys-seg")].find(
      (button) => button.textContent === "现代"
    )!;
    modern.click();
    expect(era("modern")).toBeTruthy();
    search("农业革命");
    expect(modern.disabled).toBe(true);
  });

  it("reports dates from the visible events, including single-year and empty searches", () => {
    renderTimeline();
    const span = () =>
      document.querySelector(".timeline-summary > div:last-child strong")?.textContent;
    expect(span()).toContain(yearLabel("控制用火"));
    search("辛亥革命");
    expect(span()).toBe(yearLabel("辛亥革命"));
    search("无此事件标题");
    expect(span()).toBe("—");
  });

  it("keeps an open event when another era changes regions", async () => {
    renderTimeline();
    document
      .querySelector<HTMLElement>('.tl-event[data-title="辛亥革命"] .tl-expand-hint')!
      .click();
    await vi.dynamicImportSettled();
    regionTab(era("prehistoric"), "大洋洲")!.click();
    expect(document.querySelector(".pc-title")?.textContent).toBe("辛亥革命");
  });

  it("leaves animations outside the timeline running when it unmounts", () => {
    renderTimeline();
    const shell = document.body.appendChild(document.createElement("aside"));
    const tween = gsap.to(shell, { opacity: 0, duration: 2, paused: true });
    const item = document.querySelector(".tl-event")!;
    const inside = gsap.to(item, { opacity: 0, duration: 2, paused: true });
    try {
      expect(gsap.getTweensOf(item)).toContain(inside);
      cleanupTimeline();
      expect(gsap.getTweensOf(item)).not.toContain(inside);
      expect(gsap.getTweensOf(shell)).toContain(tween);
    } finally {
      tween.kill();
      inside.kill();
    }
  });
});
