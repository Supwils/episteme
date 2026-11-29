// @vitest-environment happy-dom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ComplexityChart } from "../ComplexityChart";

afterEach(cleanup);

it("explains an empty curve selection and restores the readout at the current scale", () => {
  render(<ComplexityChart />);
  const chart = screen.getByRole("img");
  const slider = screen.getByRole<HTMLInputElement>("slider", { name: "输入规模 n" });
  const active = screen.getAllByRole("button", { pressed: true });
  expect(active).toHaveLength(5);
  active.forEach((button) => fireEvent.click(button));

  expect(chart.querySelectorAll("path")).toHaveLength(0);
  expect(screen.queryByRole("status")?.textContent).toBe("请选择至少一条复杂度曲线。");
  fireEvent.change(slider, { target: { value: "40" } });
  expect(chart.getAttribute("aria-label")).toBe("复杂度增长图，输入规模 n = 40，未选择曲线");
  expect(screen.queryByText(/读数面板对应/)).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: "O(n²)" }));
  expect(slider.value).toBe("40");
  expect(chart.querySelectorAll("path")).toHaveLength(1);
  expect(screen.getByText("1,600")).toBeTruthy();
  expect(screen.getByRole("status").textContent).toBe("");
});
