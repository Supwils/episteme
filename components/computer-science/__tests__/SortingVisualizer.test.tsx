// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { INITIAL_HEIGHTS, SortingVisualizer, shuffledHeights } from "../SortingVisualizer";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("SortingVisualizer initial render", () => {
  it("renders the same bars every time so hydration matches the server", () => {
    const random = vi.spyOn(Math, "random");

    const first = renderToString(<SortingVisualizer />);
    const second = renderToString(<SortingVisualizer />);

    expect(second).toBe(first);
    expect(random).not.toHaveBeenCalled();
  });

  it("starts from a shuffled permutation of the fixed height ladder", () => {
    const ladder = shuffledHeights(() => 0.999999)
      .slice()
      .sort((a, b) => a - b);
    expect([...INITIAL_HEIGHTS].sort((a, b) => a - b)).toEqual(ladder);
    expect(INITIAL_HEIGHTS).not.toEqual(ladder);
  });
});

it("keeps focus and updates the chart when switching native algorithm buttons", () => {
  render(<SortingVisualizer />);
  const choices = within(screen.getByRole("group", { name: "排序算法" }));
  const quick = choices.getByRole("button", { name: "快速排序", pressed: true });
  const merge = choices.getByRole("button", { name: "归并排序", pressed: false });
  const bubble = choices.getByRole("button", { name: "冒泡排序", pressed: false });
  const chart = screen.getByRole("img", { name: /^快速排序过程/ });

  merge.focus();
  expect(fireEvent.keyDown(merge, { key: "Enter" })).toBe(true);
  // happy-dom dispatches key events without the browser's default click.
  fireEvent.click(merge, { detail: 0 });
  expect(document.activeElement).toBe(merge);
  expect(choices.getAllByRole("button", { pressed: true })).toEqual([merge]);
  expect(screen.getByRole("img", { name: /^归并排序过程/ })).toBe(chart);
  expect(screen.getByText("O(n)")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "单步" }));
  expect(screen.getByRole("img", { name: /归并排序过程.*已完成 1 次写回/ })).toBe(chart);
  expect(screen.getByText("写回").textContent).toBe("写回 1");

  bubble.focus();
  expect(fireEvent.keyDown(bubble, { key: " " })).toBe(true);
  expect(fireEvent.keyUp(bubble, { key: " " })).toBe(true);
  fireEvent.click(bubble, { detail: 0 });
  expect(document.activeElement).toBe(bubble);
  expect(choices.getAllByRole("button", { pressed: true })).toEqual([bubble]);
  expect(screen.getByRole("img", { name: /冒泡排序过程.*已完成 0 次交换/ })).toBe(chart);
  expect(chart.children).toHaveLength(INITIAL_HEIGHTS.length);

  fireEvent.click(quick, { detail: 1 });
  expect(choices.getAllByRole("button", { pressed: true })).toEqual([quick]);
  expect(screen.getByRole("img", { name: /^快速排序过程/ })).toBe(chart);
});

it("uses the same explicit input for every algorithm and excludes Lomuto self-swaps", () => {
  render(<SortingVisualizer />);
  const pattern = screen.getByRole("combobox", { name: "数据排列" });
  const table = screen.getByRole("table", { name: "同一输入的最终操作数" });
  fireEvent.change(pattern, { target: { value: "ascending" } });
  const quick = within(table).getByRole("row", { name: /快速排序/ });
  const bubble = within(table).getByRole("row", { name: /冒泡排序/ });
  const merge = within(table).getByRole("row", { name: /归并排序/ });
  expect(
    within(quick)
      .getAllByRole("cell")
      .map((cell) => cell.textContent)
  ).toEqual(["231", "0", "—"]);
  expect(
    within(bubble)
      .getAllByRole("cell")
      .map((cell) => cell.textContent)
  ).toEqual(["21", "0", "—"]);
  expect(
    within(merge)
      .getAllByRole("cell")
      .map((cell) => cell.textContent)
  ).toEqual(["55", "—", "100"]);

  fireEvent.change(pattern, { target: { value: "descending" } });
  expect(
    within(bubble)
      .getAllByRole("cell")
      .map((cell) => cell.textContent)
  ).toEqual(["231", "231", "—"]);
  fireEvent.change(pattern, { target: { value: "duplicates" } });
  const chart = screen.getByRole("img", { name: /^快速排序过程/ });
  const heights = Array.from(chart.children).map(
    (element) => (element as HTMLElement).style.height
  );
  expect(new Set(heights).size).toBe(5);
});
