// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import DecisionMatrix from "../DecisionMatrix";

afterEach(cleanup);

it.each([
  ["获益框架", "方案 A"],
  ["损失框架", "方案 C"],
])("reports the reference percentages for both groups when answering %s", async (frame, option) => {
  render(<DecisionMatrix />);
  fireEvent.click(screen.getByRole("button", { name: frame }));
  fireEvent.click(await screen.findByRole("button", { name: new RegExp(option) }));
  const summary = screen.getByText(/在获益框架下，/);
  expect(summary.textContent).toMatch(/获益框架下，72%.*损失框架下，78%/);
});
