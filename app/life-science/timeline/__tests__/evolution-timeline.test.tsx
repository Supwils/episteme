// @vitest-environment happy-dom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { EvolutionTimeline } from "@/subjects/life-science/components/visualizations/EvolutionTimeline";
import { getAllEras } from "@/subjects/life-science/lib/eras";
import { ERAS as HOME_ERAS } from "@/subjects/life-science/lib/home-data";
import {
  getTimelineChronology,
  getTimelinePreviews,
} from "@/subjects/life-science/lib/timeline-events";
import {
  assignTimelineLanes,
  timelineAgeMa,
  timelinePosition,
} from "@/subjects/life-science/lib/timeline-events/chronology";

beforeEach(() => window.history.replaceState(null, "", "/life-science/timeline"));
afterEach(cleanup);

describe("chronological timeline", () => {
  it("interprets ordinary years as well as 亿/万 and keeps the latest events within the chart", () => {
    expect(timelineAgeMa("5000 年前")).toBeCloseTo(0.005, 8);
    expect(timelineAgeMa("１.１７ 万年前")).toBeCloseTo(0.0117, 8);
    expect(timelineAgeMa("5.4 亿年前")).toBe(540);
    expect(timelineAgeMa("约 24.3 亿年前")).toBe(2430);
    expect(timelineAgeMa("至少 14.2 万年前")).toBeCloseTo(0.142, 8);
    expect(timelineAgeMa("约 7–5 万年前")).toBeCloseTo(0.06, 8);
    expect(timelineAgeMa("前寒武纪")).toBeNull();

    const dates = getTimelineChronology();
    const coordinates = dates.map(({ ageMa }) => {
      expect(ageMa).not.toBeNull();
      return timelinePosition(ageMa!, 4600);
    });
    expect(coordinates).toEqual([...coordinates].sort((a, b) => a - b));
    expect(coordinates[0]).toBeGreaterThanOrEqual(0);
    expect(coordinates.at(-1)).toBeLessThan(1);
    expect(dates.at(-1)?.event.id).toBe("first-civilization");
    expect(dates.find(({ event }) => event.id === "homo-sapiens")?.ageMa).toBeCloseTo(0.315, 8);
    const holoceneIndex = dates.findIndex(({ event }) => event.id === "holocene");
    expect(dates[holoceneIndex - 1]?.event.id).toBe("agricultural-revolution");
    expect(timelinePosition(0, 4600)).toBe(1);
    expect(timelinePosition(4600, 4600)).toBe(0);
    const markers = [64, 64, 81, 102, 141].map((x) => ({ x }));
    expect(assignTimelineLanes(markers, 38).map(({ lane }) => lane)).toEqual([0, 1, 2, 0, 0]);
  });

  it("keeps linked human evolution events reachable after narrowing the fossil title", () => {
    const chronology = getTimelineChronology();
    const humanFossil = chronology.find(({ event }) => event.id === "homo-sapiens")?.event;
    expect(humanFossil?.event).toBe("杰贝尔伊罗的早期智人");
    const connected = chronology
      .filter(({ event }) => event.connections.includes(humanFossil!.event))
      .map(({ event }) => event.id);
    expect(connected.sort()).toEqual([
      "first-art",
      "first-fire",
      "first-stone-tools",
      "holocene",
      "human-chimp-split",
      "out-of-africa",
    ]);
  });

  it("opens a recent event from the keyboard, links to the event page and returns focus on close", () => {
    render(<EvolutionTimeline events={getTimelinePreviews()} />);
    const oldest = screen.getByRole("button", { name: /地球形成，45 亿年前/ });
    act(() => oldest.focus());
    expect(fireEvent.keyDown(oldest, { key: "ArrowLeft", altKey: true })).toBe(true);
    fireEvent.keyDown(oldest, { key: "End" });
    const recent = screen.getByRole("button", { name: "文明起源，5000 年前" });
    expect(document.activeElement).toBe(recent);
    fireEvent.click(recent);
    expect(screen.getByRole("heading", { name: "文明起源" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "阅读事件详情" }).getAttribute("href")).toBe(
      "/life-science/timeline/first-civilization"
    );

    fireEvent.click(screen.getByRole("button", { name: "关闭事件预览" }));
    expect(document.activeElement).toBe(recent);
    expect(screen.queryByRole("heading", { name: "文明起源" })).toBeNull();
  });

  it("filters the picker and chart together and clears a selection that is filtered out", () => {
    render(<EvolutionTimeline events={getTimelinePreviews()} />);
    const picker = screen.getByRole<HTMLSelectElement>("combobox", { name: "定位事件" });
    fireEvent.change(picker, { target: { value: "first-civilization" } });
    expect(screen.getByRole("button", { name: "文明起源，5000 年前", pressed: true })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "地球", pressed: false }));
    expect(picker.value).toBe("");
    expect(screen.queryByRole("heading", { name: "文明起源" })).toBeNull();
    expect(screen.queryByRole("button", { name: "文明起源，5000 年前" })).toBeNull();
    expect(screen.getByRole("button", { name: /地球形成/ })).toBeTruthy();
  });

  it("returns focus to the picker after a picker selection and toggles markers on repeat activation", () => {
    render(<EvolutionTimeline events={getTimelinePreviews()} />);
    const picker = screen.getByRole<HTMLSelectElement>("combobox", { name: "定位事件" });
    picker.focus();
    fireEvent.change(picker, { target: { value: "first-civilization" } });
    const close = screen.getByRole("button", { name: "关闭事件预览" });
    close.focus();
    fireEvent.click(close);
    expect(document.activeElement).toBe(picker);
    const marker = screen.getByRole("button", { name: "文明起源，5000 年前" });
    expect(marker.tabIndex).toBe(0);
    fireEvent.click(marker);
    expect(marker.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(marker);
    expect(marker.getAttribute("aria-pressed")).toBe("false");
    expect(screen.queryByRole("button", { name: "关闭事件预览" })).toBeNull();
  });

  it("restores the event from the address and preserves the remaining query and fragment", () => {
    window.history.replaceState(null, "", "?event=first-civilization&from=home#timeline-chart");
    render(<EvolutionTimeline events={getTimelinePreviews()} />);
    const picker = screen.getByRole<HTMLSelectElement>("combobox", { name: "定位事件" });
    expect(picker.value).toBe("first-civilization");
    expect(screen.getByRole("heading", { name: "文明起源" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "地球", pressed: false }));
    expect(new URL(window.location.href).search).toBe("?from=home");
    expect(window.location.hash).toBe("#timeline-chart");

    act(() => {
      window.history.replaceState(null, "", "?event=cambrian-explosion&from=home#timeline-chart");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(picker.value).toBe("cambrian-explosion");
    expect(screen.getByRole("heading", { name: "寒武纪大爆发" })).toBeTruthy();
  });

  it("places each home era shortcut at an event within the corresponding era band", () => {
    const events = new Map(getTimelinePreviews().map((event) => [event.id, event]));
    const bands = getAllEras();
    expect(HOME_ERAS.map(({ key }) => key)).toEqual(bands.map(({ id }) => id));
    for (const entry of HOME_ERAS) {
      const band = bands.find(({ id }) => id === entry.key)!;
      const url = new URL(entry.href, "https://example.org");
      const preview = events.get(url.searchParams.get("event") ?? "");
      expect(url.pathname).toBe("/life-science/timeline");
      expect(url.hash).toBe("#timeline-chart");
      expect(preview?.ageMa).toBeGreaterThanOrEqual(band.endMYA - 0.0000001);
      expect(preview?.ageMa).toBeLessThanOrEqual(band.startMYA + 0.0000001);
    }
  });
});
