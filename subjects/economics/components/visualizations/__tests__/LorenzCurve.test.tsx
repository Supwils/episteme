// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { LorenzCurve } from "../LorenzCurve";

afterEach(cleanup);

function expectCurveArea(gini: number) {
  const figure = screen.getByRole("img");
  const line = figure.querySelector('path[fill="none"]')!;
  const coordinates = line
    .getAttribute("d")!
    .match(/-?\d+(?:\.\d+)?/g)!
    .map(Number);
  const [startX = 0, startY = 0] = coordinates;
  const width = coordinates.at(-2)! - startX;
  const height = startY - coordinates.at(-1)!;
  const equality = figure.querySelector('line[stroke-dasharray="6 4"]')!;
  expect(Number(equality.getAttribute("y1"))).toBe(startY);
  expect(Number(equality.getAttribute("y2"))).toBe(startY - height);
  let area = 0;
  for (let i = 2; i < coordinates.length; i += 2) {
    const dx = (coordinates[i]! - coordinates[i - 2]!) / width;
    const meanIncome = (2 * startY - coordinates[i - 1]! - coordinates[i + 1]!) / (2 * height);
    area += dx * meanIncome;
  }
  expect(1 - 2 * area).toBeCloseTo(gini, 3);
}

it("matches the displayed Gini coefficient, including both theoretical extremes", () => {
  render(<LorenzCurve />);
  const slider = screen.getByRole<HTMLInputElement>("slider");
  expectCurveArea(Number(slider.value));
  for (const gini of [0, 0.99, 1]) {
    fireEvent.change(slider, { target: { value: String(gini) } });
    expect(Number(slider.value)).toBe(gini);
    expectCurveArea(gini);
  }
});

it("makes the historical sample, exact coefficient and source accessible", () => {
  render(<LorenzCurve />);
  const brazil = screen.getByRole("button", { name: /巴西.*2024.*0\.503/ });
  fireEvent.click(brazil);
  expect(brazil.getAttribute("aria-pressed")).toBe("true");
  expectCurveArea(0.503);
  expect(screen.getByRole("link", { name: "世界银行基尼指数" }).getAttribute("href")).toContain(
    "SI.POV.GINI"
  );
});
