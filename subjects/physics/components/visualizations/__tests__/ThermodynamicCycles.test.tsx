// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import {
  adiabaticPath,
  carnotCyclePoints,
  carnotEnergy,
  isothermalPath,
  type CarnotParams,
} from "../experiment-models";
import { ThermodynamicCycles } from "../ThermodynamicCycles";

afterEach(cleanup);

function setSlider(name: string, value: number) {
  fireEvent.change(screen.getByRole("slider", { name }), { target: { value: String(value) } });
}

it("opens up the compressed ends of the cycle in log coordinates while retaining the energy result", () => {
  render(<ThermodynamicCycles />);
  setSlider("T_h (热源)", 1000);
  setSlider("T_c (冷源)", 200);
  setSlider("V_B / V_A", 8);

  const graph = screen.getByRole("img", { name: /卡诺循环压强体积图/ });
  const plotX = (label: string) => Number(within(graph).getByText(label).getAttribute("x"));
  const hasFilledArea = () =>
    [...graph.querySelectorAll("path")].some((path) =>
      path.getAttribute("fill")?.startsWith("url(")
    );
  expect(plotX("B") - plotX("A")).toBeLessThan(10);
  expect(hasFilledArea()).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "双对数坐标" }));
  expect(plotX("B") - plotX("A")).toBeGreaterThan(150);
  expect(hasFilledArea()).toBe(false);
  expect(screen.getByText(/η = .*80\.0%/)).toBeTruthy();
});

it("links the highlighted adiabat to its zero heat flow and signed work", () => {
  render(<ThermodynamicCycles />);
  const stage = screen.getByRole("button", { name: "绝热膨胀 B→C" });
  fireEvent.click(stage);
  expect(stage.getAttribute("aria-pressed")).toBe("true");
  expect(
    screen.getByRole("img", { name: /卡诺循环压强体积图/ }).querySelector("path[marker-end]")
  ).toBeTruthy();
  const row = within(screen.getByRole("table", { name: "每个阶段的能量变化" })).getByRole("row", {
    name: /B→C/,
  });
  const cells = within(row)
    .getAllByRole("cell")
    .map((cell) => Number(cell.textContent));
  expect(cells[0]).toBe(0);
  expect(cells[1]).toBeGreaterThan(0);
  expect(cells[2]).toBe(-cells[1]!);
});

it.each([
  { T_h: 600, T_c: 300, V_a: 0.001, V_b: 0.004, n: 1 },
  { T_h: 1000, T_c: 200, V_a: 0.001, V_b: 0.008, n: 1 },
  { T_h: 400, T_c: 350, V_a: 0.001, V_b: 0.002, n: 1 },
] satisfies CarnotParams[])(
  "matches the independently integrated PV curve at $T_h K / $T_c K",
  (params) => {
    const [a, b, c, d] = carnotCyclePoints(params);
    const sampledCurves = [
      isothermalPath(a!.x, b!.x, a!.y, 200),
      adiabaticPath(b!.x, c!.x, b!.y, 200),
      isothermalPath(c!.x, d!.x, c!.y, 200),
      adiabaticPath(d!.x, a!.x, d!.y, 200),
    ];
    const energy = carnotEnergy(params);
    let integratedNet = 0;
    for (const [index, curve] of sampledCurves.entries()) {
      const integratedWork = curve.slice(1).reduce((work, point, before) => {
        const previous = curve[before]!;
        return work + ((point.v - previous.v) * (point.p + previous.p)) / 2;
      }, 0);
      const { heat, work, deltaU } = energy.stages[index]!;
      expect(deltaU).toBeCloseTo(heat - work, 8);
      expect(integratedWork / work).toBeCloseTo(1, 3);
      integratedNet += integratedWork;
    }
    expect(integratedNet / energy.work).toBeCloseTo(1, 3);
    expect(energy.stages.reduce((sum, stage) => sum + stage.deltaU, 0)).toBe(0);
  }
);
