// @vitest-environment happy-dom

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { PeriodicTable } from "../PeriodicTable";

afterEach(cleanup);

it("announces the selected element's details while keeping focus on its button", () => {
  const { container } = render(<PeriodicTable />);
  const result = container.querySelector<HTMLElement>('[aria-live="polite"]')!;
  expect(result?.getAttribute("aria-atomic")).toBe("true");
  expect(within(result).getByText("碳")).toBeTruthy();

  const oxygen = screen.getByRole("button", { name: "氧 O，原子序数 8" });
  oxygen.focus();
  fireEvent.click(oxygen);

  expect(document.activeElement).toBe(oxygen);
  expect(oxygen.getAttribute("aria-pressed")).toBe("true");
  expect(container.querySelectorAll('[aria-live="polite"]')).toHaveLength(1);
  expect(container.querySelector('[aria-live="polite"]')).toBe(result);
  const announced = within(result);
  expect(announced.getByText("氧")).toBeTruthy();
  expect(announced.getByText("非金属")).toBeTruthy();
  expect(announced.getByText("第 16 族")).toBeTruthy();
  expect(announced.getByText("第 2 周期")).toBeTruthy();
});
