// @vitest-environment happy-dom
import type { ReactNode } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import StroopEffect from "../StroopEffect";

vi.mock("framer-motion", async (importOriginal) => ({
  ...(await importOriginal<typeof import("framer-motion")>()),
  AnimatePresence: ({ children }: { children: ReactNode }) => children,
}));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function finishTrials(durations: number[]) {
  vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"] });
  render(<StroopEffect />);
  fireEvent.click(screen.getByRole("button", { name: "开始测试" }));
  for (const duration of durations) {
    act(() => vi.advanceTimersByTime(duration));
    fireEvent.click(screen.getByRole("button", { name: "选择颜色 红" }));
    act(() => vi.advanceTimersByTime(300));
  }
}

it.each([
  [600, "快了 300ms"],
  [900, "相同"],
  [1200, "慢了 300ms"],
] as const)(
  "describes the measured difference with an incongruent time of %i ms",
  (time, expected) => {
    finishTrials([...Array(8).fill(900), ...Array(8).fill(time)]);
    expect(screen.getByText(/不一致条件下反应时间/).textContent).toContain(expected);
  }
);

it("compares the two means at the precision displayed in the result cards", () => {
  finishTrials([800, 800, 800, 800, 800, 801, 801, 801, 800, 800, 800, 801, 801, 801, 801, 801]);
  expect(screen.getByText("800")).toBeTruthy();
  expect(screen.getByText("801")).toBeTruthy();
  expect(screen.getByText(/不一致条件下反应时间/).textContent).toContain("慢了 1ms");
});
