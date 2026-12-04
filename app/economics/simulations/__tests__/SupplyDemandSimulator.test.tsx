// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { SupplyDemandSimulator } from "../SupplyDemandSimulator";

afterEach(cleanup);

function adjust(control: RegExp, value: number) {
  fireEvent.change(screen.getByRole("slider", { name: control }), {
    target: { value: String(value) },
  });
}

it("plots the positive equilibrium throughout the slider range and exposes the result as text", () => {
  render(<SupplyDemandSimulator />);
  expect(screen.getByRole("status").textContent).toContain("交易量 50.0，价格 50.0");

  adjust(/需求截距/, 150);
  adjust(/需求斜率/, 0.3);
  adjust(/供给截距/, 0);
  adjust(/供给斜率/, 0.2);
  expect(screen.getByRole("status").textContent).toContain("交易量 300.0，价格 60.0");
  const chart = screen.getByRole("img", { name: "供需曲线图" });
  const equilibrium = chart.querySelector("circle")!;
  const demand = chart.querySelector('line[stroke="var(--color-accent-copper)"]')!;
  const supply = chart.querySelector('line[stroke="var(--color-accent-green)"]')!;
  const x = Number(equilibrium.getAttribute("cx"));
  const y = Number(equilibrium.getAttribute("cy"));
  for (const curve of [demand, supply]) {
    const x1 = Number(curve.getAttribute("x1"));
    const x2 = Number(curve.getAttribute("x2"));
    const y1 = Number(curve.getAttribute("y1"));
    const y2 = Number(curve.getAttribute("y2"));
    expect(x).toBeGreaterThan(x1);
    expect(x).toBeLessThan(x2);
    expect(y).toBeCloseTo(y1 + ((x - x1) / (x2 - x1)) * (y2 - y1), 6);
  }
});

it("shows when there is no positive trading quantity", () => {
  render(<SupplyDemandSimulator />);
  adjust(/需求截距/, 40);
  adjust(/供给截距/, 50);
  expect(screen.getByRole("status").textContent).toContain("没有正交易量的均衡");
  expect(screen.getByRole("img", { name: "供需曲线图" }).querySelector("circle")).toBeNull();
});
