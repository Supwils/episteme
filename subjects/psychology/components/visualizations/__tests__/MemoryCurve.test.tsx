// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import MemoryCurve from "../MemoryCurve";

afterEach(cleanup);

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

it("draws the day-30 review up to the displayed retention", () => {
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
  expect(screen.getByText("4次复习").parentElement!.textContent).toBe("100%4次复习");
});
