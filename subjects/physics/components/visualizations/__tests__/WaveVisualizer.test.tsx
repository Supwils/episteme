// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { WaveVisualizer } from "../WaveVisualizer";

let reducedMotion = false;
vi.mock("@/lib/use-prefers-reduced-motion", () => ({
  usePrefersReducedMotion: () => reducedMotion,
}));

afterEach(() => {
  cleanup();
  reducedMotion = false;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function setSlider(name: string, value: number) {
  fireEvent.change(screen.getByRole("slider", { name }), { target: { value: String(value) } });
}

function curvePoints(diagram: string, color: string) {
  const path = screen.getByRole("img", { name: diagram }).querySelector(`path[stroke="${color}"]`);
  return path!
    .getAttribute("d")!
    .split(" ")
    .map((point) => point.slice(1).split(",").map(Number));
}

it("matches the spatial wavelength and temporal period of a traveling wave", () => {
  reducedMotion = true;
  render(<WaveVisualizer />);
  const name = "单波的位移曲线";
  const wave = () => curvePoints(name, "#6ad0ff");
  const step = screen.getByRole("button", { name: "前进一步" });

  expect(screen.getByText("360.0 图示单位")).toBeTruthy();
  expect(screen.getByText("1.00 s")).toBeTruthy();
  expect(wave()[25]).toEqual([130, 70]);
  expect(wave()[125]).toEqual([490, 70]);
  fireEvent.click(step);
  fireEvent.click(step);
  expect(wave()[0]).toEqual([40, 230]);

  setSlider("频率 f", 2);
  expect(screen.getByText("180.0 图示单位")).toBeTruthy();
  expect(screen.getByText("0.50 s")).toBeTruthy();
  expect(screen.getByText("360 图示单位/s")).toBeTruthy();
  expect(wave()[0]).toEqual([40, 150]);
  expect(wave()[50]).toEqual([220, 150]);
});

it("shows interfering phases and keeps the largest combined wave in the plot", () => {
  render(<WaveVisualizer />);
  fireEvent.click(screen.getByRole("button", { name: "叠加" }));
  setSlider("频率 f₂", 1);
  setSlider("振幅 A₁", 120);
  setSlider("振幅 A₂", 120);
  const combinedY = () => curvePoints("两列波及其合成位移曲线", "#22c55e").map(([, y]) => y!);
  expect(Math.min(...combinedY())).toBe(30);
  expect(Math.max(...combinedY())).toBe(270);
  setSlider("相位 φ₂", 3.14);
  expect(screen.getByText(/sin\(2π·1\.0·\(x\/360 − t\) \+ 3\.14\)/)).toBeTruthy();
  expect(Math.max(...combinedY()) - Math.min(...combinedY())).toBeLessThan(0.2);
});

it("labels the same fixed-string nodes and antinodes that the graph draws", () => {
  render(<WaveVisualizer />);
  fireEvent.click(screen.getByRole("button", { name: "驻波" }));
  const graph = within(screen.getByRole("img", { name: "两端固定的驻波位移曲线" }));
  for (const harmonics of [1, 3, 8]) {
    setSlider("谐波 n", harmonics);
    expect(
      screen.getByText(new RegExp(`${harmonics + 1} 个波节（含两端）和 ${harmonics} 个波腹`))
    ).toBeTruthy();
    expect(graph.getAllByText("N")).toHaveLength(harmonics + 1);
    expect(graph.getAllByText("A")).toHaveLength(harmonics);
  }
});

it("uses the same selected spectrum band for frequency, wavelength and the control label", () => {
  render(<WaveVisualizer />);
  fireEvent.click(screen.getByRole("button", { name: "电磁谱" }));
  const ultraviolet = screen.getByRole("button", { name: "紫外线" });
  fireEvent.click(ultraviolet);
  expect(ultraviolet.getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByRole("slider", { name: "电磁波段" }).getAttribute("aria-valuetext")).toBe(
    "紫外线"
  );
  expect(screen.getByText("999.3 THz")).toBeTruthy();
  expect(screen.getByText("300 nm")).toBeTruthy();
});

it("cancels ongoing frames when reduced motion is enabled and permits a manual step", () => {
  let callback: FrameRequestCallback | undefined;
  vi.spyOn(performance, "now").mockReturnValue(0);
  vi.stubGlobal("requestAnimationFrame", (frame: FrameRequestCallback) => {
    callback = frame;
    return 1;
  });
  const cancel = vi.fn(() => {
    callback = undefined;
  });
  vi.stubGlobal("cancelAnimationFrame", cancel);

  const { rerender } = render(<WaveVisualizer />);
  fireEvent.click(screen.getByRole("button", { name: "播放" }));
  act(() => callback!(250));
  expect(screen.getByText("t = 0.25 s")).toBeTruthy();
  reducedMotion = true;
  rerender(<WaveVisualizer />);
  expect(cancel).toHaveBeenCalledWith(1);
  expect(callback).toBeUndefined();
  fireEvent.click(screen.getByRole("button", { name: "前进一步" }));
  expect(screen.getByText("t = 0.38 s")).toBeTruthy();
});
