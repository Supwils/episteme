// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ProteinFolding } from "../ProteinFolding";

afterEach(cleanup);

const VIEWBOX_WIDTH = 800;

function tooltipBox(position: number) {
  fireEvent.click(screen.getByRole("button", { name: new RegExp(`位置 ${position}$`) }));
  const label = screen.getByText(new RegExp(`— 位置 ${position}$`));
  const rect = label.parentElement!.querySelector("rect")!;
  const x = Number(rect.getAttribute("x"));
  return { left: x, right: x + Number(rect.getAttribute("width")) };
}

it.each([1, 2, 20, 38, 39])("keeps the tooltip of residue %i inside the viewBox", (position) => {
  render(<ProteinFolding />);

  const { left, right } = tooltipBox(position);
  expect(left).toBeGreaterThanOrEqual(0);
  expect(right).toBeLessThanOrEqual(VIEWBOX_WIDTH);
});

it("starts a new transition from the structure currently on screen", () => {
  const frames: FrameRequestCallback[] = [];
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => frames.push(cb));
  try {
    const { container } = render(<ProteinFolding />);
    const backbone = () =>
      container.querySelector("path[stroke='url(#backbone-grad)']")!.getAttribute("d");
    const primary = backbone();
    fireEvent.click(screen.getByRole("button", { name: "二级结构" }));
    act(() => {
      while (frames.length) frames.shift()!(performance.now());
    });
    const secondary = backbone();
    expect(secondary).not.toBe(primary);
    fireEvent.click(screen.getByRole("button", { name: "三级结构" }));
    expect(backbone()).toBe(secondary);
  } finally {
    vi.unstubAllGlobals();
  }
});
