// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { SeatThresholdLab } from "../SeatThresholdLab";

afterEach(cleanup);

it("distinguishes failing quorum from meeting a threshold and clears a zero denominator", () => {
  render(<SeatThresholdLab />);
  const table = within(screen.getByRole("table"));
  expect(table.getByRole("row", { name: /实投票数/ }).textContent).toContain("40 票达到");
  fireEvent.click(screen.getByRole("button", { name: "出席不足" }));
  expect(screen.getByRole("status").textContent).toContain("未达到开会人数要求");
  expect(table.getByRole("row", { name: /实投票数/ }).textContent).toContain("27 票达到");

  fireEvent.change(screen.getByRole("slider", { name: "出席人数" }), { target: { value: "0" } });
  expect(table.getAllByText("分母为零")).toHaveLength(2);
  expect(screen.getByRole<HTMLInputElement>("slider", { name: "赞成票" }).disabled).toBe(true);
});
