// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("framer-motion", () => import("./motion-stub"));

import TrolleyProblem from "../TrolleyProblem";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const pullButton = () => screen.getByRole<HTMLButtonElement>("button", { name: "拉动杠杆" });
const dontPullButton = () => screen.getByRole<HTMLButtonElement>("button", { name: "不拉杠杆" });

describe("TrolleyProblem choice", () => {
  it("keeps the first choice when the other button is clicked during the lever delay", () => {
    render(<TrolleyProblem />);
    fireEvent.click(pullButton());
    fireEvent.click(dontPullButton());

    expect(screen.queryByText("你没有拉动杠杆。")).toBeNull();
    expect(pullButton().disabled).toBe(true);
    expect(dontPullButton().disabled).toBe(true);

    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(screen.getByText("你拉动了杠杆。")).toBeTruthy();
    expect(screen.queryByText("你没有拉动杠杆。")).toBeNull();
  });

  it("leaves no pending outcome behind after unmount", () => {
    const { unmount } = render(<TrolleyProblem />);
    fireEvent.click(pullButton());
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("starts clean after reset", () => {
    render(<TrolleyProblem />);
    fireEvent.click(dontPullButton());
    expect(screen.getByText("你没有拉动杠杆。")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "重新选择" }));
    expect(pullButton().disabled).toBe(false);
    expect(dontPullButton().disabled).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe("TrolleyProblem figures", () => {
  it("labels the split as illustrative and cites Foot only for the thought experiment", () => {
    render(<TrolleyProblem />);
    fireEvent.click(dontPullButton());

    expect(screen.getByText(/示意数据 · Illustrative/)).toBeTruthy();
    expect(screen.getByText(/并非真实调查结果。思想实验出自 Foot \(1967\)/)).toBeTruthy();
    expect(screen.queryByText(/调查数据|Survey Results|基于哲学课堂调查|Hauser/)).toBeNull();
  });
});
