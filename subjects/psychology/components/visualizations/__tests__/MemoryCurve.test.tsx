// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import MemoryCurve, { savingsRetention } from "../MemoryCurve";

afterEach(cleanup);

// Ebbinghaus (1885), savings after each delay; the curve is his own fit to these, not the data.
const MEASURED_SAVINGS = [
  [20 / 60, 58.2],
  [1, 44.2],
  [24, 33.7],
  [31 * 24, 21.1],
] as const;
const FIT_TOLERANCE = 3.5;
const DAY_30_RETENTION = [21, 40, 63, 81, 81] as const;

const setReviews = (count: number) =>
  fireEvent.change(screen.getByRole("slider", { name: "复习次数" }), {
    target: { value: String(count) },
  });

// Reads the chart back through its own axis labels, so the tests see what a reader sees.
function readChart() {
  const chart = screen.getByRole("img");
  const labels = Array.from(chart.querySelectorAll("text"));
  const attr = (text: string, name: string) =>
    Number(labels.find((label) => label.textContent === text)!.getAttribute(name));
  const [startX, day30X, zeroY, fullY] = [
    attr("0", "x"),
    attr("1月", "x"),
    attr("0%", "y"),
    attr("100%", "y"),
  ];
  const curve = (index: number) =>
    chart
      .querySelectorAll("path[fill='none']")
      [index]!.getAttribute("d")!
      .replace(/^M /, "")
      .split(" L ")
      .map((pair) => pair.split(" ").map(Number) as [number, number]);
  return {
    noReview: () => curve(0),
    reviewed: () => curve(1),
    hourToX: (hour: number) => startX + (hour / 720) * (day30X - startX),
    retention: (y: number) => ((zeroY - y) / (zeroY - fullY)) * 100,
  };
}

function plottedAt(points: [number, number][], x: number): number {
  const after = points.findIndex(([px]) => px >= x);
  const [x1, y1] = points[after]!;
  if (x1 === x) return y1;
  const [x0, y0] = points[after - 1]!;
  return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
}

it.each(MEASURED_SAVINGS)(
  "keeps the no-review model near the savings Ebbinghaus measured after %f h",
  (hours, measured) => {
    expect(Math.abs(savingsRetention(hours) - measured)).toBeLessThan(FIT_TOLERANCE);
  }
);

it("reads 100% up to the first minute, where the fit has no value", () => {
  expect([0, 0.5 / 60, 1 / 60].map((hours) => savingsRetention(hours))).toEqual([100, 100, 100]);
});

it("plots the no-review line through the measured savings despite the steep first hour", () => {
  render(<MemoryCurve />);
  const chart = readChart();
  for (const [hours, measured] of MEASURED_SAVINGS.filter(([hours]) => hours <= 720)) {
    const plotted = chart.retention(plottedAt(chart.noReview(), chart.hourToX(hours)));
    expect(Math.abs(plotted - measured), `${hours} h`).toBeLessThan(FIT_TOLERANCE);
    expect(plotted, `${hours} h`).toBeCloseTo(savingsRetention(hours), 0);
  }
});

it.each([1, 2, 3, 4])("follows the no-review curve until the first of %i reviews", (reviews) => {
  render(<MemoryCurve />);
  setReviews(reviews);
  const chart = readChart();
  const reviewed = chart.reviewed();
  const firstReviewX = Number(screen.getByRole("img").querySelector("circle")!.getAttribute("cx"));
  const beforeReview = reviewed.slice(0, reviewed.findIndex(([x]) => x === firstReviewX) + 1);
  expect(beforeReview.length).toBeGreaterThan(10);
  for (const [x, y] of beforeReview) {
    const unreviewed = chart.retention(plottedAt(chart.noReview(), x));
    expect(Math.abs(chart.retention(y) - unreviewed)).toBeLessThan(0.5);
  }
});

it("writes coordinates at a precision the server and the browser compute alike", () => {
  render(<MemoryCurve />);
  setReviews(4);
  const chart = readChart();
  const coordinates = [...chart.noReview(), ...chart.reviewed()].flat();
  expect(coordinates.length).toBeGreaterThan(400);
  for (const coordinate of coordinates) expect(String(coordinate)).toMatch(/^\d+(\.\d{1,4})?$/);
});

it.each(DAY_30_RETENTION.map((expected, reviews) => [reviews, expected] as const))(
  "shows spaced reviews raising day-30 retention: %i reviews leave about %i%%",
  (reviews, expected) => {
    render(<MemoryCurve />);
    setReviews(reviews);
    const readout = screen.getByText("30天后记忆保留率").nextElementSibling!.textContent!;
    expect(Math.abs(parseInt(readout, 10) - expected)).toBeLessThanOrEqual(2);
  }
);

it("reports the model parameter reached on arriving at day 30, like the retention card", () => {
  render(<MemoryCurve />);
  const card = () => screen.getByText("示意模型参数 k").nextElementSibling!.textContent;
  const seen = [0, 1, 2, 3, 4].map((reviews) => {
    setReviews(reviews);
    return card();
  });
  expect(seen).toEqual([
    "1×每次复习 ×2.5",
    "2.5×每次复习 ×2.5",
    "6.3×每次复习 ×2.5",
    "15.6×每次复习 ×2.5",
    "15.6×第4次复习前 · 每次复习 ×2.5",
  ]);
});

it("credits the no-review curve to Ebbinghaus and calls the review effect illustrative", () => {
  render(<MemoryCurve />);
  const background = screen.getByText("科学背景").nextElementSibling!.textContent!;
  expect(background).toContain("Ebbinghaus, H. (1885). Über das Gedächtnis");
  expect(background).toContain("示意模型");
  expect(background).toContain("不是实测常数");
  expect(background).not.toMatch(/指数衰减|稳定度/);
});

it("marks the retention immediately before each review", () => {
  render(<MemoryCurve />);
  fireEvent.change(screen.getByRole("slider", { name: "复习次数" }), { target: { value: "4" } });
  const chart = screen.getByRole("img");
  const curve = chart.querySelectorAll("path[fill='none']")[1]!;
  const points = curve
    .getAttribute("d")!
    .split(" L ")
    .slice(1)
    .map((pair) => pair.split(" ").map(Number));
  const markers = chart.querySelectorAll("circle");
  expect(markers).toHaveLength(4);
  for (const marker of markers) {
    const markerX = Number(marker.getAttribute("cx"));
    const startOfJump = points.find(([x]) => x === markerX)!;
    expect(Number(marker.getAttribute("cy"))).toBeCloseTo(startOfJump[1]!, 8);
  }
});

it("draws the day-30 review as a reset above the retention measured on arrival", () => {
  render(<MemoryCurve />);
  const slider = screen.getByRole("slider", { name: "复习次数" });
  const chart = screen.getByRole("img");
  fireEvent.change(slider, { target: { value: "3" } });
  const curve = chart.querySelectorAll("path[fill='none']")[1]!;
  const before = curve.getAttribute("d");
  const maxY = Array.from(chart.querySelectorAll("text"))
    .find((tick) => tick.textContent === "100%")!
    .getAttribute("y");
  fireEvent.change(slider, { target: { value: "4" } });
  const after = curve.getAttribute("d")!;
  expect(after).not.toBe(before);
  const [xBefore, yBefore, xAfter, yAfter] = after
    .split(" L ")
    .slice(-2)
    .join(" ")
    .split(" ")
    .map(Number);
  expect(xAfter).toBe(xBefore);
  expect(yAfter).toBe(Number(maxY));
  expect(yBefore).toBeGreaterThan(yAfter!);
  expect(screen.getByText("第4次复习前").parentElement!.textContent).toBe("81%第4次复习前");
});

it("prints every review interval in a whole unit", () => {
  render(<MemoryCurve />);
  for (const chip of ["第1次复习：1小时", "第2次复习：1天", "第3次复习：1周", "第4次复习：30天"]) {
    expect(screen.getByText(chip)).toBeTruthy();
  }
});

it.each([0, 1, 2, 3, 4])(
  "reads out the retention the chart plots at day 30 with %i reviews",
  (reviews) => {
    render(<MemoryCurve />);
    fireEvent.change(screen.getByRole("slider", { name: "复习次数" }), {
      target: { value: String(reviews) },
    });
    const chart = screen.getByRole("img");
    const labels = Array.from(chart.querySelectorAll("text"));
    const attr = (text: string, name: string) =>
      Number(labels.find((label) => label.textContent === text)!.getAttribute(name));
    const day30X = attr("1月", "x");
    const curve = chart.querySelectorAll("path[fill='none']")[reviews === 0 ? 0 : 1]!;
    const arrival = curve
      .getAttribute("d")!
      .replace(/^M /, "")
      .split(" L ")
      .map((pair) => pair.split(" ").map(Number))
      .find(([x]) => x === day30X)!;
    const zeroY = attr("0%", "y");
    const plotted = ((zeroY - arrival[1]!) / (zeroY - attr("100%", "y"))) * 100;
    const readout = screen.getByText("30天后记忆保留率").nextElementSibling!.textContent!;
    expect(readout.startsWith(`${Math.round(plotted)}%`)).toBe(true);
    if (reviews === 4) {
      const marker = Array.from(chart.querySelectorAll("circle")).find(
        (circle) => Number(circle.getAttribute("cx")) === day30X
      )!;
      expect(Number(marker.getAttribute("cy"))).toBeCloseTo(arrival[1]!, 8);
      expect(readout).toBe("81%第4次复习前");
    }
  }
);
