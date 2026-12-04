// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { GDPChart } from "../GDPChart";

afterEach(cleanup);

it("exposes annual values from the indicated World Bank series through keyboard controls", () => {
  render(<GDPChart />);
  const year = screen.getByRole<HTMLInputElement>("slider", { name: "对比年份" });
  expect(year.value).toBe("2025");
  const values = () => within(screen.getByRole("table", { name: /名义 GDP/ }));
  expect(values().getByRole("row", { name: "美国 30.77 万亿美元" })).toBeTruthy();

  fireEvent.change(year, { target: { value: "2022" } });
  expect(values().getByRole("row", { name: "美国 26.05 万亿美元" })).toBeTruthy();
  expect(values().getByRole("row", { name: "中国 18.32 万亿美元" })).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "印度" }));
  expect(values().getByRole("row", { name: "印度 3.25 万亿美元" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "世界银行名义 GDP" })).toBeTruthy();
});

it("keeps 2020 visible as a dated U.S. recession period and exposes the scale state", () => {
  render(<GDPChart />);
  const chart = screen.getByRole("img", { name: "主要经济体 GDP 对比折线图" });
  const period = [...chart.querySelectorAll("rect")].find((rect) =>
    rect.querySelector("title")?.textContent?.includes("2020 年 3 月至 2020 年 4 月")
  );
  expect(Number(period?.getAttribute("width"))).toBeGreaterThan(0);

  const scale = screen.getByRole("button", { name: "对数刻度" });
  expect(scale.getAttribute("aria-pressed")).toBe("false");
  fireEvent.click(scale);
  expect(scale.getAttribute("aria-pressed")).toBe("true");
});
