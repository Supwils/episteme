// @vitest-environment happy-dom
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { MaslowHierarchy } from "../MaslowHierarchy";

// Reports the pyramid as on screen at once, which is what starts the fill sequence.
class VisibleAtOnceObserver {
  constructor(private readonly callback: (entries: { isIntersecting: boolean }[]) => void) {}
  observe() {
    this.callback([{ isIntersecting: true }]);
  }
  disconnect() {}
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("IntersectionObserver", VisibleAtOnceObserver);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

const LEVELS_APEX_TO_BASE = [
  "自我实现 (Self-Actualization)",
  "尊重需求 (Esteem)",
  "社交需求 (Love & Belonging)",
  "安全需求 (Safety)",
  "生理需求 (Physiological)",
];

function bandBox(name: string) {
  const points = screen.getByRole("button", { name }).getAttribute("points") ?? "";
  const pairs = points.split(" ").map((pair) => pair.split(",").map(Number));
  const xs = pairs.map((pair) => pair[0]!);
  const ys = pairs.map((pair) => pair[1]!);
  return {
    top: Math.min(...ys),
    bottom: Math.max(...ys),
    width: Math.max(...xs) - Math.min(...xs),
  };
}

function viewBox() {
  const svg = screen.getByRole("group", { name: "马斯洛需求层次金字塔" });
  const [x, y, width, height] = svg.getAttribute("viewBox")!.split(" ").map(Number);
  return { svg, left: x!, top: y!, right: x! + width!, bottom: y! + height! };
}

it("stacks the needs from the physiological base up to self-actualization at the apex", () => {
  render(<MaslowHierarchy />);
  const bands = LEVELS_APEX_TO_BASE.map(bandBox);

  for (let i = 1; i < bands.length; i++) {
    expect(bands[i]!.top).toBe(bands[i - 1]!.bottom);
    expect(bands[i]!.width).toBeGreaterThan(bands[i - 1]!.width);
  }
  expect(bands[0]!.top).toBe(0);
  expect(bands.at(-1)!.bottom).toBe(360);
  expect(bands.at(-1)!.width).toBe(400);
});

it("glows the apex band once filled, not the base", () => {
  render(<MaslowHierarchy />);
  act(() => {
    vi.runAllTimers();
  });
  const glowing = LEVELS_APEX_TO_BASE.filter((name) =>
    screen.getByRole("button", { name }).getAttribute("filter")
  );
  expect(glowing).toEqual(["自我实现 (Self-Actualization)"]);
});

it("anchors every label, English ones included, inside the drawing", () => {
  render(<MaslowHierarchy />);
  const box = viewBox();
  const labels = [...box.svg.querySelectorAll("text")];

  expect(labels.map((label) => label.textContent)).toEqual(
    expect.arrayContaining(["Self-Actualization", "Physiological", "生理需求"])
  );
  for (const label of labels) {
    const x = Number(label.getAttribute("x"));
    const y = Number(label.getAttribute("y"));
    expect(x, label.textContent ?? "").toBeGreaterThan(box.left);
    expect(x, label.textContent ?? "").toBeLessThan(box.right);
    expect(y, label.textContent ?? "").toBeGreaterThan(box.top);
    expect(y, label.textContent ?? "").toBeLessThan(box.bottom);
  }
});

it("gives each band a focus ring that does not depend on SVG outlines", () => {
  render(<MaslowHierarchy />);
  for (const name of LEVELS_APEX_TO_BASE) {
    expect(screen.getByRole("button", { name }).getAttribute("class")).toMatch(
      /focus-visible:\[stroke:/
    );
  }
});
