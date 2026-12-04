// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { YieldCurve } from "../YieldCurve";

afterEach(cleanup);

it("exposes all maturities and explains the change in the 10-year minus 2-year spread", () => {
  render(<YieldCurve />);
  const normal = screen.getByRole("button", { name: "正常曲线" });
  expect(normal.getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByRole("status").textContent).toContain("+0.40 个百分点");

  const inverted = screen.getByRole("button", { name: "倒挂曲线" });
  fireEvent.click(inverted);
  expect(normal.getAttribute("aria-pressed")).toBe("false");
  expect(inverted.getAttribute("aria-pressed")).toBe("true");
  const table = within(screen.getByRole("table", { name: "各期限收益率示意值" }));
  expect(table.getAllByRole("rowheader")).toHaveLength(7);
  expect(table.getByRole("row", { name: "2 年 4.8%" })).toBeTruthy();
  expect(table.getByRole("row", { name: "10 年 3.8%" })).toBeTruthy();
  expect(screen.getByRole("status").textContent).toContain("−1.00 个百分点");

  fireEvent.click(screen.getByRole("button", { name: "平坦曲线" }));
  expect(screen.getByRole("status").textContent).toContain("0.00 个百分点");
});
