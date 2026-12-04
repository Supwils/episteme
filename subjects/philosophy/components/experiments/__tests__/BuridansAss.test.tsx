// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("framer-motion", () => import("./motion-stub"));

import BuridansAss from "../BuridansAss";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function setSlider(name: RegExp, value: number) {
  fireEvent.change(screen.getByRole("slider", { name }), { target: { value: String(value) } });
}

function decide() {
  fireEvent.click(screen.getByRole("button", { name: "让驴做决定" }));
  act(() => {
    vi.advanceTimersByTime(1200);
  });
}

describe("BuridansAss decision", () => {
  it.each([
    [30, -30],
    [-30, 30],
  ])("starves when distance %i and quality %i cancel out", (distance, quality) => {
    render(<BuridansAss />);
    setSlider(/距离差异/, distance);
    setSlider(/质量差异/, quality);
    decide();

    expect(screen.getByText("驴无法做出决定，最终饿死了。")).toBeTruthy();
    expect(screen.queryByText(/打破对称/)).toBeNull();
  });

  it("lets the sign of the net pull decide once it clears the threshold", () => {
    render(<BuridansAss />);
    setSlider(/距离差异/, 30);
    setSlider(/质量差异/, -20);
    decide();
    expect(screen.getByText("驴走向了右边的干草。")).toBeTruthy();

    setSlider(/距离差异/, -30);
    setSlider(/质量差异/, 20);
    decide();
    expect(screen.getByText("驴走向了左边的干草。")).toBeTruthy();
  });

  it("does not call the piles identical while the labels show a difference", () => {
    render(<BuridansAss />);
    setSlider(/距离差异/, 2);
    setSlider(/质量差异/, 2);
    decide();

    expect(screen.getByText("52%距离")).toBeTruthy();
    expect(screen.getByText("驴无法做出决定，最终饿死了。")).toBeTruthy();
    expect(screen.queryByText(/完全相同时/)).toBeNull();
    expect(screen.getByText(/净差异只有 4/)).toBeTruthy();
  });

  it("still calls untouched piles identical", () => {
    render(<BuridansAss />);
    decide();
    expect(screen.getByText(/两个选项完全相同时/)).toBeTruthy();
  });
});

describe("BuridansAss parameters", () => {
  it("clears a result as soon as a parameter changes", () => {
    render(<BuridansAss />);
    setSlider(/距离差异/, 30);
    decide();
    expect(screen.getByText("驴走向了右边的干草。")).toBeTruthy();

    setSlider(/距离差异/, -30);
    expect(screen.queryByText(/驴走向了/)).toBeNull();
    expect(screen.getByRole("button", { name: "让驴做决定" })).toBeTruthy();
  });

  it("locks the sliders while the donkey is deciding", () => {
    render(<BuridansAss />);
    setSlider(/距离差异/, 30);
    fireEvent.click(screen.getByRole("button", { name: "让驴做决定" }));

    const distance = screen.getByRole<HTMLInputElement>("slider", { name: /距离差异/ });
    expect(distance.disabled).toBe(true);
    // A change event that slips past the disabled state must not move the value.
    setSlider(/距离差异/, -30);
    expect(screen.getByText("80%距离")).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(screen.getByText("驴走向了右边的干草。")).toBeTruthy();
    expect(distance.disabled).toBe(false);
  });

  it("offers no slider that the decision ignores", () => {
    render(<BuridansAss />);
    expect(screen.queryByRole("slider", { name: /饥饿程度/ })).toBeNull();
    expect(screen.getAllByRole("slider")).toHaveLength(2);
  });
});
