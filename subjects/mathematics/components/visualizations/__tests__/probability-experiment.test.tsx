// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProbabilityVisualizer from "../ProbabilityVisualizer";
import { appendDraws, draw, emptyRun } from "../probability-experiment";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("probability experiment", () => {
  it("preserves exact counts and the first observation when thinning a long trace", () => {
    const draws = Array.from({ length: 10_001 }, (_, index) => index % 2);
    const run = appendDraws(emptyRun("coin"), draws);
    expect(run.counts).toEqual([5001, 5000]);
    expect(run.samples.length).toBeLessThanOrEqual(128);
    expect(run.samples[0]).toEqual({ total: 1, counts: [1, 0] });
    expect(run.samples.slice(1).every((s) => s.total % run.stride === 0)).toBe(true);
    expect(appendDraws(appendDraws(emptyRun("coin"), draws.slice(0, 99)), draws.slice(99))).toEqual(
      run
    );
    expect(draw("coin", 0, 0)).toBe(1);
    expect(draw("coin", 100, 0.9999)).toBe(0);
  });
  it("keeps both views of a sample and starts a fresh run when the model changes", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.25);
    render(<ProbabilityVisualizer />);
    fireEvent.click(screen.getByRole("button", { name: "10 次" }));
    expect(screen.getByRole("button", { name: "正面 10 次" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "反面 0 次" }));
    expect(screen.getByText(/本轮反面出现 0 \/ 10 次/)).toBeTruthy();
    const inspector = screen.getByRole("slider", { name: "回看采样点" });
    fireEvent.change(inspector, { target: { value: "2" } });
    expect(inspector.getAttribute("aria-valuetext")).toBe("第 3 次，反面 0 次，占 0.0%");
    fireEvent.change(screen.getByRole("slider", { name: /每次抛出正面的概率/ }), {
      target: { value: "0" },
    });
    fireEvent.click(screen.getByRole("button", { name: "1 次" }));
    expect(screen.getByRole("button", { name: "反面 1 次" })).toBeTruthy();
  });
  it("stops automatic draws when switching experiments or resetting", () => {
    vi.useFakeTimers();
    render(<ProbabilityVisualizer />);
    fireEvent.click(screen.getByRole("button", { name: "自动运行" }));
    act(() => vi.advanceTimersByTime(250));
    expect(screen.getByText(/本轮正面出现 .* \/ 10 次/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "掷骰子" }));
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByRole("button", { name: "6 点 0 次" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "抽牌" }));
    fireEvent.click(screen.getByRole("button", { name: "自动运行" }));
    const reset = screen.getByRole("button", { name: "重置" });
    reset.focus();
    fireEvent.click(reset);
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "1 次" }));
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByRole("button", { name: "梅花 0 次" })).toBeTruthy();
    expect(reset.hasAttribute("disabled")).toBe(true);

    const tenDraws = screen.getByRole("button", { name: "10 次" });
    tenDraws.focus();
    fireEvent.click(tenDraws);
    fireEvent.click(reset);
    expect(document.activeElement).toBe(tenDraws);
  });
});
