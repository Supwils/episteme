// @vitest-environment happy-dom

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { SignalDetectionLab } from "../SignalDetectionLab";

afterEach(cleanup);

it("distinguishes overlapping and separated distributions in the accuracy explanation", () => {
  render(<SignalDetectionLab />);
  const separation = screen.getByRole("slider", { name: "分布距离 d′" });
  const criterion = screen.getByRole("slider", { name: "判断标准 c" });
  const explanation = screen.getByText(/由击中率与虚报率算回/);

  expect(explanation.textContent).toContain("正确率是 69.1%");
  expect(explanation.textContent).toContain("正确率可能变化");
  fireEvent.change(criterion, { target: { value: "1.5" } });
  expect(explanation.textContent).toContain("正确率是 56.8%");

  fireEvent.change(separation, { target: { value: "0" } });
  expect(explanation.textContent).toContain("正确率是 50%");
  expect(explanation.textContent).toContain("正确率始终为 50%");
  fireEvent.change(criterion, { target: { value: "-1.5" } });
  expect(explanation.textContent).toContain("正确率是 50%");
  expect(explanation.textContent).toContain("正确率始终为 50%");
});

it("moves the ROC point with criterion and changes report reliability with the signal share", () => {
  render(<SignalDetectionLab />);
  expect(screen.getByRole("img", { name: /证据分布/ })).toBeDefined();
  fireEvent.click(screen.getByRole("button", { name: "ROC 曲线" }));
  const chart = screen.getByRole("img", { name: /ROC 曲线/ });
  expect(chart.getAttribute("aria-label")).toContain("曲线下面积 76%");

  fireEvent.click(screen.getByRole("button", { name: "1%" }));
  expect(screen.getByRole("status").textContent).toContain("2.2%");
  const hitCell = within(screen.getByRole("table")).getByText("击中");
  expect(hitCell.parentElement?.textContent).toContain("69.1%");
  expect(chart.getAttribute("aria-label")).toContain("曲线下面积 76%");
  const previousX = chart.querySelector("circle")?.getAttribute("cx");

  fireEvent.change(screen.getByRole("slider", { name: "判断标准 c" }), { target: { value: "1" } });
  expect(chart.querySelector("circle")?.getAttribute("cx")).not.toBe(previousX);
  expect(chart.getAttribute("aria-label")).toContain("曲线下面积 76%");
  expect(screen.getByRole("status").textContent).not.toContain("2.2%");
});

it("distinguishes very likely positive reports from certain ones", () => {
  render(<SignalDetectionLab />);
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByRole("slider", { name }), { target: { value } });
  change("分布距离 d′", "3");
  change("判断标准 c", "1.5");
  change("信号占比", "90");
  expect(screen.getByRole("status").querySelector("strong")?.textContent).toBe(">99.9%");
  change("信号占比", "100");
  expect(screen.getByRole("status").querySelector("strong")?.textContent).toBe("100%");
});
