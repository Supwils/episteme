// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import DecisionMatrix from "../DecisionMatrix";

afterEach(cleanup);

// Tversky & Kahneman (1981) showed each participant one frame only, so the study
// says how two groups differed and nothing about how many individuals stay consistent.
it("describes a consistent chooser against the between-groups result the study reported", async () => {
  render(<DecisionMatrix />);
  fireEvent.click(screen.getByRole("button", { name: /方案 A/ }));
  fireEvent.click(screen.getByRole("button", { name: "损失框架" }));
  fireEvent.click(await screen.findByRole("button", { name: /方案 C/ }));
  fireEvent.click(screen.getByRole("button", { name: "查看对比分析" }));

  const verdict = await screen.findByText(/你的选择在两种框架下保持一致/);
  expect(verdict.textContent).not.toMatch(/少数人/);
  expect(verdict.textContent).toMatch(/每人只看到一种表述.*两组人/);
});
