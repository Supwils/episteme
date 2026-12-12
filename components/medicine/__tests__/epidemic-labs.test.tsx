// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, expect, it, vi } from "vitest";
import { EpidemicCurve } from "../EpidemicCurve";
import { SIRSimulator } from "../SIRSimulator";

beforeAll(() => {
  // The simulator draws on a canvas; the readouts under test are plain text.
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
});

afterEach(cleanup);

function setSlider(label: string, value: number) {
  fireEvent.change(screen.getByLabelText(new RegExp(label)), { target: { value: String(value) } });
}

function percentAfter(label: string): number {
  const text = document.body.textContent ?? "";
  const match = new RegExp(`${label}\\s*([\\d.]+)%`).exec(text);
  if (!match) throw new Error(`no "${label}" readout in: ${text.slice(0, 200)}`);
  return Number(match[1]);
}

it("does not count vaccinated people as infected in the epidemic curve", () => {
  render(<EpidemicCurve />);
  setSlider("初始免疫比例", 0.8);
  // R₀ 2.5 with 80% immune is far below the epidemic threshold.
  expect(percentAfter("累计感染")).toBeLessThan(1);
  expect(percentAfter("峰值感染")).toBeLessThan(1);
});

it("keeps the simulator's population at 100% under extreme transmission", () => {
  render(<SIRSimulator />);
  setSlider("基本传染数", 18);
  setSlider("传染期", 1);
  expect(percentAfter("感染高峰")).toBeLessThanOrEqual(100);
  expect(percentAfter("累计感染")).toBeLessThanOrEqual(100);
});

it("counts people still infectious on the last day as having been infected", () => {
  render(<SIRSimulator />);
  setSlider("基本传染数", 2);
  setSlider("传染期", 21);
  // Day 180 of a slow epidemic: 59% have recovered, about 69% have been infected.
  expect(percentAfter("累计感染")).toBeGreaterThan(65);
});

it("calls an effective reproduction number of 1.00 the threshold, not growth", () => {
  render(<SIRSimulator />);
  setSlider("疫苗接种率", 0.6);
  expect(document.body.textContent).toContain("1.00");
  expect(document.body.textContent).toContain("≈ 1");
  expect(document.body.textContent).not.toContain("> 1：疫情会扩散");
});

it("shows a zero peak when the entire population starts immune", () => {
  render(<SIRSimulator />);
  setSlider("疫苗接种率", 1);
  expect(percentAfter("感染高峰")).toBe(0);
});

it.each([
  [SIRSimulator, 1.6, 18, 37],
  [EpidemicCurve, 1.5, 19, 20],
] as const)(
  "reports the cumulative fraction at the plotted endpoint",
  (Lab, r0, days, expectedPercent) => {
    render(<Lab />);
    setSlider("基本传染数", r0);
    setSlider("传染期", days);
    expect(percentAfter("累计感染")).toBe(expectedPercent);
  }
);
