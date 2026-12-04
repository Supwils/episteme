// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { WaveInterference } from "./WaveInterference";
import {
  buildInterferenceField,
  relativeInterferenceIntensity,
  waveComponentsAt,
} from "./wave-interference-model";

vi.mock("./use-experiment-canvas", () => ({
  useExperimentCanvas: () => ({ canvasRef: null, render: () => {}, stop: () => {} }),
}));

const parameters = { wavelength: 30, separation: 80, phaseOffset: 0 };
const intensityAt = (x: number, y: number, phaseOffset: number) => {
  const { real, imaginary } = waveComponentsAt(x, y, { ...parameters, phaseOffset });
  return relativeInterferenceIntensity(real, imaginary);
};

afterEach(cleanup);

it("gives the expected center intensity for in-phase, quarter-cycle and opposite sources", () => {
  expect(intensityAt(0, 0, 0)).toBeCloseTo(0.2, 12);
  expect(intensityAt(0, 0, Math.PI / 2)).toBeCloseTo(0.1, 12);
  expect(intensityAt(0, 0, Math.PI)).toBeCloseTo(0, 12);
  expect(intensityAt(10, 0, Math.PI)).toBeGreaterThan(0.1);
});

it("agrees with the numerical average of squared displacement over an entire cycle", () => {
  const phi = 0.7;
  const { real, imaginary } = waveComponentsAt(12, -9, { ...parameters, phaseOffset: phi });
  const r1 = Math.hypot(12 + 40, -9);
  const r2 = Math.hypot(12 - 40, -9);
  const steps = 360;
  let sumOfSquares = 0;
  for (let index = 0; index < steps; index++) {
    const theta = (2 * Math.PI * index) / steps;
    const displacement =
      Math.sqrt(8 / r1) * Math.cos((2 * Math.PI * r1) / 30 - theta) +
      Math.sqrt(8 / r2) * Math.cos((2 * Math.PI * r2) / 30 - theta + phi);
    sumOfSquares += displacement * displacement;
  }
  expect(relativeInterferenceIntensity(real, imaginary)).toBeCloseTo(
    sumOfSquares / (2 * steps),
    12
  );
});

it("stores the center observation at the center pixel of an odd-sized field", () => {
  const field = buildInterferenceField(5, 3, parameters);
  const midpoint = 7;
  expect(
    relativeInterferenceIntensity(field.real[midpoint]!, field.imaginary[midpoint]!)
  ).toBeCloseTo(0.2, 7);
});

it("lets readers measure phase cancellation in the stationary intensity view", () => {
  render(<WaveInterference />);
  expect(screen.getByText("20.0%")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "平均强度" }));
  expect(screen.getByRole("img", { name: /相对平均强度/ })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "反相 180°" }));
  expect(screen.getByText("0.0%")).toBeTruthy();
  expect(screen.getByRole("slider", { name: "相位差 Δφ" }).getAttribute("aria-valuetext")).toBe(
    "180 度"
  );
  expect(screen.queryByRole("button", { name: "开始干涉" })).toBeNull();
});

it("stops playback when opening the intensity view and waits for a new play action", () => {
  render(<WaveInterference />);
  fireEvent.click(screen.getByRole("button", { name: "开始干涉" }));
  expect(screen.getByRole("button", { name: "暂停" })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "平均强度" }));
  fireEvent.click(screen.getByRole("button", { name: "瞬时位移" }));
  expect(screen.getByRole("button", { name: "开始干涉" })).toBeTruthy();
});
