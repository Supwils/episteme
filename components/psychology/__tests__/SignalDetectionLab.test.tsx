// @vitest-environment happy-dom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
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
