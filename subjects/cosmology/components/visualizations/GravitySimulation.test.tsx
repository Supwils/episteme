// @vitest-environment happy-dom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useReducedMotion } from "framer-motion";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GravitySimulation } from "./GravitySimulation";

vi.mock("framer-motion", async (original) => ({
  ...(await original<typeof import("framer-motion")>()),
  useReducedMotion: vi.fn(),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function earthPosition() {
  const circle = screen
    .getByText("地球", { selector: "text" })
    .parentElement!.querySelector("circle")!;
  return { x: Number(circle.getAttribute("cx")), y: Number(circle.getAttribute("cy")) };
}

describe("gravity lab under prefers-reduced-motion", () => {
  it("explains the preference in visible text and advances by explicit steps without animating", () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    const frame = vi.spyOn(window, "requestAnimationFrame");
    render(<GravitySimulation />);

    expect(screen.getByText(/系统已开启「减少动效」/).textContent).toContain("单步");
    const start = earthPosition();
    fireEvent.click(screen.getByRole("button", { name: /单步/ }));
    const stepped = earthPosition();

    // Ten days on a 365-day orbit of radius 149.6 units is an arc of about 25.7 units.
    expect(Math.hypot(stepped.x - start.x, stepped.y - start.y)).toBeCloseTo(25.7, 0);
    expect(Math.hypot(stepped.x - 300, stepped.y - 300)).toBeCloseTo(149.6, 0);
    expect(frame).not.toHaveBeenCalled();
  });

  it("still lets the reader start and stop a run themselves", () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    const frame = vi.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
    render(<GravitySimulation />);

    const run = screen.getByRole<HTMLButtonElement>("button", { name: "运行" });
    expect(run.disabled).toBe(false);
    expect(frame).not.toHaveBeenCalled();
    fireEvent.click(run);
    expect(frame).toHaveBeenCalledTimes(1);
    expect(screen.getByRole<HTMLButtonElement>("button", { name: /单步/ }).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "停止" }));
    expect(screen.getByRole("button", { name: "运行" })).toBeTruthy();
  });

  it("shows no reduced-motion note to other readers", () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    render(<GravitySimulation />);

    expect(screen.queryByText(/减少动效/)).toBeNull();
    expect(screen.getByRole("button", { name: /单步/ })).toBeTruthy();
  });
});
