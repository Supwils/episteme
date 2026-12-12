// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { CavendishExperiment } from "./CavendishExperiment";
import { RutherfordScattering } from "./RutherfordScattering";
import { WaveInterference } from "./WaveInterference";

let pending: FrameRequestCallback | undefined;
let now: number;

beforeEach(() => {
  now = 0;
  pending = undefined;
  vi.spyOn(performance, "now").mockImplementation(() => now);
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    pending = callback;
    return 1;
  });
  vi.stubGlobal("cancelAnimationFrame", () => {
    pending = undefined;
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function advanceFrames(frames: number) {
  for (let index = 0; index < frames; index++) {
    const frame = pending;
    expect(frame).toBeDefined();
    pending = undefined;
    now += 50;
    act(() => frame?.(now));
  }
}

function hideTab() {
  vi.spyOn(document, "hidden", "get").mockReturnValue(true);
  act(() => document.dispatchEvent(new Event("visibilitychange")));
  expect(pending).toBeUndefined();
}

it.each([
  {
    name: "torsion balance",
    Experiment: CavendishExperiment,
    start: "放置大铅球",
    elapsed: "演示时间 0.1s",
  },
  {
    name: "wave interference",
    Experiment: WaveInterference,
    start: "开始干涉",
    elapsed: "时间 0.1 s",
  },
])(
  "publishes the current $name frame when a tab is hidden between UI updates",
  ({ Experiment, start, elapsed }) => {
    render(<Experiment />);
    fireEvent.click(screen.getByRole("button", { name: start }));
    advanceFrames(1);
    expect(screen.queryByText(elapsed)).toBeNull();

    hideTab();

    expect(screen.getByText(elapsed)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "暂停" })).toBeNull();
  }
);

it("publishes particles already on screen when the Rutherford simulation is hidden", () => {
  render(<RutherfordScattering />);
  fireEvent.click(screen.getByRole("button", { name: "发射α粒子" }));
  advanceFrames(5);
  const emitted = within(screen.getByText("已发射").parentElement!);
  expect(emitted.getByText("0")).toBeTruthy();

  hideTab();

  expect(emitted.getByText("1")).toBeTruthy();
  expect(screen.getByRole("button", { name: "继续发射" })).toBeTruthy();
});
