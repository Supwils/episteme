// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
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
