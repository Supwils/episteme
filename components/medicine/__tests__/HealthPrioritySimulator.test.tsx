// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { HealthPrioritySimulator } from "../HealthPrioritySimulator";

afterEach(cleanup);

it("explains an infeasible budget and recovers when the budget increases", () => {
  render(<HealthPrioritySimulator />);
  const budget = screen.getByLabelText("年度可用预算");
  fireEvent.change(budget, { target: { value: "9" } });
  fireEvent.click(screen.getByRole("button", { name: /保障至少一项/ }));
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "tuberculosis-care" } });
  fireEvent.change(screen.getByLabelText("成本假设"), { target: { value: "1.25" } });
  expect(screen.getByText(/当前预算无法保障/)).toBeTruthy();
  const matrix = screen.getByRole("table", { name: /双向敏感性矩阵/ });
  expect(within(matrix).getAllByText("无可行组合")).toHaveLength(3);
  expect(screen.queryByText("原始健康收益")).toBeNull();
  fireEvent.change(budget, { target: { value: "11" } });
  expect(screen.queryByText(/当前预算无法保障/)).toBeNull();
  expect(within(matrix).queryByText("无可行组合")).toBeNull();
  expect(screen.getByText("原始健康收益")).toBeTruthy();
});
