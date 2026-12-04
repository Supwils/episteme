// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { WaterBalanceLab } from "../WaterBalanceLab";

afterEach(cleanup);

it("keeps separate ledger settings and compares the same month in two rainfall patterns", () => {
  render(<WaterBalanceLab />);
  const rain = screen.getByRole<HTMLInputElement>("slider", { name: "降水 P" });
  fireEvent.change(rain, { target: { value: "34" } });
  fireEvent.click(screen.getByRole("button", { name: "全年土壤储水" }));
  fireEvent.change(screen.getByRole("slider", { name: "查看月份" }), { target: { value: "7" } });
  expect(screen.getByRole("status").textContent).toContain("溢流 0 + 月末储水 15");
  fireEvent.click(screen.getByRole("button", { name: "雨季集中" }));
  expect(screen.getByRole("status").textContent).toContain("溢流 20 + 月末储水 90");
  expect(screen.getByRole("img", { name: /当前查看 7 月/ })).toBeDefined();

  fireEvent.click(screen.getByRole("button", { name: "单期水量账" }));
  expect(screen.getByRole<HTMLInputElement>("slider", { name: "降水 P" }).value).toBe("34");
});
