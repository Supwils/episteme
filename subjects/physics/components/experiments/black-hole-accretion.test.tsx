// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { BlackHoleAccretion } from "./BlackHoleAccretion";

let reducedMotion = false;
vi.mock("./use-experiment-reduced-motion", () => ({
  useExperimentReducedMotion: () => reducedMotion,
}));

afterEach(() => {
  cleanup();
  reducedMotion = false;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function recordCanvas() {
  let width = 640;
  let height = 360;
  let arcs: number[][] = [];
  const context = {
    scale: () => {},
    beginPath: () => {},
    arc: (x: number, y: number, radius: number) => {
      arcs.push([x, y, radius]);
    },
    fill: () => {},
    fillRect: () => {
      arcs = [];
    },
    fillText: () => {},
    moveTo: () => {},
    lineTo: () => {},
    stroke: () => {},
    createRadialGradient: () => ({ addColorStop: () => {} }),
  };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    context as unknown as CanvasRenderingContext2D
  );
  vi.spyOn(HTMLCanvasElement.prototype, "getBoundingClientRect").mockImplementation(
    () => new DOMRect(0, 0, width, height)
  );

  return {
    frame: () => arcs.map((arc) => arc.map((coordinate) => Number(coordinate.toFixed(5)))),
    resize(nextWidth: number, nextHeight: number) {
      width = nextWidth;
      height = nextHeight;
      fireEvent(window, new Event("resize"));
    },
  };
}

function controlFrames() {
  let now = 0;
  let nextId = 0;
  const pending = new Map<number, FrameRequestCallback>();
  vi.spyOn(performance, "now").mockImplementation(() => now);
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    pending.set(++nextId, callback);
    return nextId;
  });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => pending.delete(id));
  return {
    pending,
    playOneSecond(refreshRate: number) {
      act(() => {
        for (let frame = 0; frame < refreshRate; frame++) {
          now += 1000 / refreshRate;
          const frames = [...pending.values()];
          pending.clear();
          frames.forEach((callback) => callback(now));
        }
      });
    },
  };
}

it("keeps the stars fixed and preserves the paused disk while toggling the jets", () => {
  reducedMotion = true;
  const canvas = recordCanvas();
  render(<BlackHoleAccretion />);
  const initial = canvas.frame();
  fireEvent.click(screen.getByRole("button", { name: "推进0.25秒" }));
  expect(screen.getByText("演示时间 0.25 s")).toBeTruthy();
  const advanced = canvas.frame();
  expect(advanced.slice(0, 80)).toEqual(initial.slice(0, 80));
  expect(advanced).not.toEqual(initial);

  const toggle = screen.getByRole("button", { name: "显示喷流" });
  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-pressed")).toBe("false");
  expect(canvas.frame()).toHaveLength(advanced.length - 80);
  fireEvent.click(toggle);
  expect(canvas.frame()).toEqual(advanced);

  fireEvent.click(screen.getByRole("button", { name: "重置" }));
  expect(canvas.frame()).toEqual(initial);
  expect(screen.getByText("演示时间 0.00 s")).toBeTruthy();
});

it("draws the same scene after one second at either refresh rate", () => {
  const canvas = recordCanvas();
  const clock = controlFrames();
  render(<BlackHoleAccretion />);
  const playForOneSecond = (refreshRate: number) => {
    fireEvent.click(screen.getByRole("button", { name: "开始演示" }));
    clock.playOneSecond(refreshRate);
    fireEvent.click(screen.getByRole("button", { name: "暂停" }));
    expect(clock.pending.size).toBe(0);
    expect(screen.getByText("演示时间 1.00 s")).toBeTruthy();
    return canvas.frame();
  };
  const first = playForOneSecond(60);
  fireEvent.click(screen.getByRole("button", { name: "重置" }));
  expect(playForOneSecond(120)).toEqual(first);
});

it("rescales the current illustration at half size and stops when reduced motion turns on", () => {
  const canvas = recordCanvas();
  const clock = controlFrames();
  const { rerender } = render(<BlackHoleAccretion />);
  fireEvent.click(screen.getByRole("button", { name: "开始演示" }));
  clock.playOneSecond(60);
  const large = canvas.frame();
  reducedMotion = true;
  rerender(<BlackHoleAccretion />);
  expect(clock.pending.size).toBe(0);
  canvas.resize(320, 180);
  const small = canvas.frame();
  expect(small).toHaveLength(large.length);
  for (let i = 0; i < large.length; i++) {
    expect(small[i]![0]).toBeCloseTo(large[i]![0]! / 2, 4);
    expect(small[i]![1]).toBeCloseTo(large[i]![1]! / 2, 4);
  }
  expect(screen.getByText("演示时间 1.00 s")).toBeTruthy();
});
