// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("framer-motion", () => import("./motion-stub"));

import PlatosCave from "../PlatosCave";

afterEach(cleanup);

function slider(): HTMLInputElement {
  return screen.getByRole("slider", { name: /旋转视角/ });
}

describe("PlatosCave stage control", () => {
  it("advances through all four stages from the labelled slider", () => {
    render(<PlatosCave />);
    expect(screen.getByText(/阶段 1\/4/)).toBeTruthy();
    expect(Number(slider().max)).toBe(270);

    fireEvent.change(slider(), { target: { value: "67.5" } });
    expect(screen.getByText(/阶段 2\/4 · 火光/)).toBeTruthy();

    fireEvent.change(slider(), { target: { value: "135" } });
    expect(screen.getByText(/阶段 3\/4 · 洞外/)).toBeTruthy();

    fireEvent.change(slider(), { target: { value: "270" } });
    expect(screen.getByText(/阶段 4\/4 · 太阳/)).toBeTruthy();
    expect(slider().getAttribute("aria-valuetext")).toContain("阶段 4/4");
  });

  it("keeps the slider in step with a drag on the dial", () => {
    const { container } = render(<PlatosCave />);
    const dial = container.querySelector("svg g[style*='grab']");
    if (!(dial instanceof SVGGElement)) throw new Error("dial missing");
    // happy-dom has no pointer capture; the handler only needs it not to throw.
    (dial as unknown as { setPointerCapture: () => void }).setPointerCapture = () => {};

    fireEvent.pointerDown(dial, { clientX: 100, pointerId: 1 });
    fireEvent.pointerMove(dial, { clientX: 400, pointerId: 1 });
    fireEvent.pointerUp(dial, { pointerId: 1 });

    // 300 px at 0.5 deg/px.
    expect(Number(slider().value)).toBe(150);
    expect(screen.getByText(/阶段 3\/4/)).toBeTruthy();
  });
});

it("releases the dial after a cancelled drag", () => {
  const { container } = render(<PlatosCave />);
  const dial = container.querySelector<SVGGElement>("g[style*='grab']")!;
  dial.setPointerCapture = vi.fn();
  fireEvent.pointerDown(dial, { clientX: 30, pointerId: 1 });
  fireEvent.pointerCancel(dial, { pointerId: 1 });
  fireEvent.pointerMove(dial, { clientX: 150, pointerId: 1 });
  expect(slider().value).toBe("0");
});
