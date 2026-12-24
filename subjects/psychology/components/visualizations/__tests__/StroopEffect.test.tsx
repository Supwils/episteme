// @vitest-environment happy-dom
import type { ReactNode } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import StroopEffect from "../StroopEffect";

const motionPreference = vi.hoisted(() => ({ reduce: false }));

vi.mock("framer-motion", async (importOriginal) => ({
  ...(await importOriginal<typeof import("framer-motion")>()),
  AnimatePresence: ({ children }: { children: ReactNode }) => children,
}));
vi.mock("@/lib/use-prefers-reduced-motion", () => ({
  usePrefersReducedMotion: () => motionPreference.reduce,
}));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  motionPreference.reduce = false;
});

const lab = () => screen.getByRole("group", { name: "Stroop 效应实验" });

// Word and ink are random, so a test that needs a right or a wrong answer reads the ink first.
function answerChoices() {
  const ink = lab().querySelector<HTMLElement>("span.text-5xl")!.style.color;
  return screen.getAllByRole("button", { name: /^选择颜色/ }).map((button) => ({
    button,
    digit: button.querySelector("kbd")!.textContent!,
    shortcut: button.getAttribute("aria-keyshortcuts"),
    correct: button.querySelector<HTMLElement>("div")!.style.backgroundColor === ink,
  }));
}

function finishTrials(durations: number[], wrongTrials: number[] = []) {
  vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout", "performance"] });
  render(<StroopEffect />);
  fireEvent.click(screen.getByRole("button", { name: "开始测试" }));
  durations.forEach((duration, trial) => {
    act(() => vi.advanceTimersByTime(duration));
    const answerCorrectly = !wrongTrials.includes(trial);
    fireEvent.click(answerChoices().find(({ correct }) => correct === answerCorrectly)!.button);
    act(() => vi.advanceTimersByTime(300));
  });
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

it("averages reaction time over correct trials only", () => {
  // Two slow errors in the congruent block would lift its mean from 500 to 875 ms.
  finishTrials([...Array(6).fill(500), 2000, 2000, ...Array(8).fill(700)], [6, 7]);
  expect(screen.getByText("500")).toBeTruthy();
  expect(screen.getByText("700")).toBeTruthy();
  expect(screen.getByText(/不一致条件下反应时间/).textContent).toContain("慢了 200ms");
  expect(screen.getByText("准确率 75%")).toBeTruthy();
  expect(screen.getByText("准确率 100%")).toBeTruthy();
});

it("shows a dash and no comparison for a block without a correct answer", () => {
  finishTrials(Array(16).fill(600), [8, 9, 10, 11, 12, 13, 14, 15]);
  const [congruent, incongruent] = ["Congruent", "Incongruent"].map(
    (name) => screen.getByText(name).parentElement!.parentElement!
  );
  expect(congruent!.querySelector("p")!.textContent).toBe("600ms");
  expect(incongruent!.querySelector("p")!.textContent).toBe("—");
  expect(screen.getByText("准确率 0%")).toBeTruthy();
  expect(screen.queryByText(/不一致条件下反应时间/)).toBeNull();
  expect(screen.getByText(/无法比较两种条件的反应时间/)).toBeTruthy();
  expect(lab().textContent).not.toMatch(/NaN|-600|快了|慢了/);
});

it("says that the fixed block order lets practice into the difference", () => {
  finishTrials(Array(16).fill(600));
  expect(screen.getByText(/两轮顺序固定.*练习/)).toBeTruthy();
});

it("skips every entrance animation when the reader prefers reduced motion", () => {
  motionPreference.reduce = true;
  const atRest = (element: Element | null) => {
    const { opacity, transform, width } = (element as HTMLElement).style;
    return opacity !== "0" && ["", "none"].includes(transform) && width !== "0px";
  };
  vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout", "performance"] });
  render(<StroopEffect />);
  expect(atRest(lab().firstElementChild)).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "开始测试" }));
  for (let trial = 0; trial < 16; trial++) {
    expect(atRest(lab().firstElementChild)).toBe(true);
    expect(atRest(lab().querySelector("span.text-5xl")!.parentElement)).toBe(true);
    act(() => vi.advanceTimersByTime(600));
    fireEvent.click(answerChoices().find(({ correct }) => correct)!.button);
    act(() => vi.advanceTimersByTime(300));
  }
  expect(atRest(lab().firstElementChild)).toBe(true);
  const bars = lab().querySelectorAll(".h-full.rounded-full");
  expect(bars).toHaveLength(2);
  for (const bar of bars) expect((bar as HTMLElement).style.width).toBe("100%");
});

function startWithFakeTimers() {
  vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout", "performance"] });
  render(<StroopEffect />);
  fireEvent.click(screen.getByRole("button", { name: "开始测试" }));
}

it("answers all sixteen trials from the number keys without leaving the lab", () => {
  startWithFakeTimers();
  for (let trial = 0; trial < 16; trial++) {
    act(() => vi.advanceTimersByTime(900));
    expect(document.activeElement).toBe(lab());
    fireEvent.keyDown(document.activeElement!, {
      key: answerChoices().find(({ correct }) => correct)!.digit,
    });
    act(() => vi.advanceTimersByTime(300));
  }
  // The clock still runs from the moment each stimulus mounts, not from the previous answer.
  expect(screen.getAllByText("900")).toHaveLength(2);
  expect(screen.getByText(/不一致条件下反应时间/).textContent).toContain("相同");
});

it("scores the colour whose digit is printed on its button", () => {
  startWithFakeTimers();
  for (let trial = 0; trial < 16; trial++) {
    act(() => vi.advanceTimersByTime(500));
    const choices = answerChoices();
    expect(choices.map(({ digit }) => digit)).toEqual(["1", "2", "3", "4"]);
    expect(choices.map(({ shortcut }) => shortcut)).toEqual(["1", "2", "3", "4"]);
    fireEvent.keyDown(lab(), { key: choices.find(({ correct }) => correct)!.digit });
    act(() => vi.advanceTimersByTime(300));
  }
  expect(screen.getAllByText("准确率 100%")).toHaveLength(2);
});

it("moves focus back to the lab when an answer was given on a focused button", () => {
  startWithFakeTimers();
  const red = screen.getByRole("button", { name: "选择颜色 红" });
  red.focus();
  fireEvent.click(red);
  act(() => vi.advanceTimersByTime(300));
  expect(screen.getByText("2/8")).toBeTruthy();
  expect(document.activeElement).toBe(lab());
});

it("ignores held-down and modified digit keys", () => {
  startWithFakeTimers();
  fireEvent.keyDown(lab(), { key: "1", repeat: true });
  fireEvent.keyDown(lab(), { key: "1", ctrlKey: true });
  fireEvent.keyDown(lab(), { key: "5" });
  act(() => vi.advanceTimersByTime(300));
  expect(screen.getByText("1/8")).toBeTruthy();
});

it("excludes time spent in another tab from the response", () => {
  vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout", "performance"] });
  const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  try {
    render(<StroopEffect />);
    fireEvent.click(screen.getByRole("button", { name: "开始测试" }));
    hidden.mockReturnValue(true);
    fireEvent(document, new Event("visibilitychange"));
    act(() => vi.advanceTimersByTime(8000));
    hidden.mockReturnValue(false);
    fireEvent(document, new Event("visibilitychange"));
    for (let i = 0; i < 16; i++) {
      act(() => vi.advanceTimersByTime(600));
      fireEvent.click(answerChoices().find(({ correct }) => correct)!.button);
      act(() => vi.advanceTimersByTime(300));
    }
    expect(screen.getByText(/不一致条件下反应时间/).textContent).toContain("相同");
  } finally {
    hidden.mockRestore();
  }
});
