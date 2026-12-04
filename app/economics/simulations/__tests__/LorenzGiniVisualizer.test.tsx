// @vitest-environment happy-dom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { LorenzGiniVisualizer } from "../LorenzGiniVisualizer";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("draws a Lorenz curve with the selected Gini coefficient", () => {
  type Point = { x: number; y: number };
  let currentPath: Point[] = [];
  let curve: Point[] = [];
  const addPoint = (x: number, y: number) => currentPath.push({ x, y });
  const context = {
    beginPath: () => (currentPath = []),
    moveTo: addPoint,
    lineTo: addPoint,
    stroke: () => {
      if (currentPath.length > 2) curve = currentPath;
    },
    clearRect: vi.fn(),
    setLineDash: vi.fn(),
    closePath: vi.fn(),
    fill: vi.fn(),
    fillText: vi.fn(),
    save: vi.fn(),
    translate: vi.fn(),
    rotate: vi.fn(),
    restore: vi.fn(),
  };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    context as unknown as CanvasRenderingContext2D
  );
  render(<LorenzGiniVisualizer />);

  function expectGini(value: string) {
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain(`基尼系数${value}`);
    const start = curve[0]!;
    const end = curve.at(-1)!;
    const width = end.x - start.x;
    const height = start.y - end.y;
    const normalizedArea = curve.slice(1).reduce((area, point, index) => {
      const previous = curve[index]!;
      const meanIncome = (2 * start.y - previous.y - point.y) / (2 * height);
      return area + ((point.x - previous.x) / width) * meanIncome;
    }, 0);
    expect(1 - 2 * normalizedArea).toBeCloseTo(Number(value), 3);
  }

  const slider = screen.getByRole("slider");
  expectGini("0.40");
  fireEvent.change(slider, { target: { value: "0.05" } });
  expectGini("0.05");
  fireEvent.change(slider, { target: { value: "0.85" } });
  expectGini("0.85");
  fireEvent.change(slider, { target: { value: "0" } });
  expectGini("0.00");
  expect(screen.getByRole("status").textContent).toContain("50.0%");
  fireEvent.change(slider, { target: { value: "0.99" } });
  expectGini("0.99");
  fireEvent.change(slider, { target: { value: "1" } });
  expectGini("1.00");
  expect(screen.getByRole("status").textContent).toContain("0.0%");
});
