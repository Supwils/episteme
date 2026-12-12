// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { InflationCalculator } from "../InflationCalculator";

afterEach(cleanup);

function selectYears(from: number, to: number) {
  fireEvent.change(screen.getByRole("slider", { name: "起始年份" }), {
    target: { value: String(from) },
  });
  fireEvent.change(screen.getByRole("slider", { name: "目标年份" }), {
    target: { value: String(to) },
  });
}

function highlightedInflationBars() {
  return screen
    .getByRole("img", { name: "美国历史年通胀率图表" })
    .querySelectorAll('rect[opacity="0.7"]');
}

describe("InflationCalculator", () => {
  it("compounds toward the target year in both directions and highlights the same interval", () => {
    render(<InflationCalculator />);
    selectYears(1920, 1922);
    expect(screen.getByText("-8.35%")).toBeTruthy();
    expect(highlightedInflationBars()).toHaveLength(2);

    selectYears(1922, 1920);
    expect(screen.getByText("+19.0%")).toBeTruthy();
    expect(screen.getByText("9.11%")).toBeTruthy();
    expect(screen.getAllByText("$119.05")).toHaveLength(2);
    expect(highlightedInflationBars()).toHaveLength(2);
  });

  it("handles an empty interval without reporting an annualized rate or highlighting a year", () => {
    render(<InflationCalculator />);
    selectYears(1921, 1921);
    expect(screen.getByText("无跨年区间")).toBeTruthy();
    expect(screen.getAllByText("$100.00")).toHaveLength(2);
    expect(highlightedInflationBars()).toHaveLength(0);
  });

  it("allows both ends of the CPI series in either field", () => {
    render(<InflationCalculator />);
    selectYears(2025, 1913);
    expect(screen.getAllByText("$3.08")).toHaveLength(2);
    expect(highlightedInflationBars()).toHaveLength(112);
  });

  it("allows clearing the input and keeps cents in the original amount", () => {
    render(<InflationCalculator />);
    const amount = screen.getByRole<HTMLInputElement>("spinbutton");
    fireEvent.change(amount, { target: { value: "" } });
    expect(amount.value).toBe("");
    expect(screen.getByText("输入金额后即可查看等值购买力。")).toBeTruthy();

    fireEvent.change(amount, { target: { value: "0.49" } });
    expect(screen.getByText("原始金额").parentElement?.textContent).toContain("$0.49");
    expect(screen.getAllByText("$4.07")).toHaveLength(2);

    fireEvent.click(screen.getByRole("button", { name: "$1,000" }));
    expect(amount.value).toBe("1000");
  });

  it("distinguishes an invalid amount from zero", () => {
    render(<InflationCalculator />);
    const amount = screen.getByRole<HTMLInputElement>("spinbutton");
    fireEvent.change(amount, { target: { value: "-1" } });
    expect(amount.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText("请输入有效的非负金额。")).toBeTruthy();

    fireEvent.change(amount, { target: { value: "0" } });
    expect(amount.getAttribute("aria-invalid")).toBeNull();
    expect(screen.getAllByText("$0.00")).toHaveLength(2);
  });

  it("shows the amount for the current inputs immediately", () => {
    render(<InflationCalculator />);
    expect(screen.getAllByText("$829.75")).toHaveLength(2);
    selectYears(2025, 1913);
    fireEvent.change(screen.getByRole("spinbutton"), { target: { value: "0.49" } });
    expect(screen.getAllByText("$0.02")).toHaveLength(2);
    expect(screen.queryByText("$829.75")).toBeNull();
  });

  it("uses published BLS annual CPI values for the last complete comparison", () => {
    render(<InflationCalculator />);
    selectYears(2024, 2025);
    expect(screen.getAllByText("$102.63")).toHaveLength(2);
    expect(screen.getByText(/10 月缺测/)).toBeTruthy();
  });
});

it("keeps fractional cents distinct from a zero principal", () => {
  render(<InflationCalculator />);
  fireEvent.change(screen.getByRole("spinbutton"), { target: { value: "0.004" } });
  expect(document.body.textContent).toContain("$0.004");
  selectYears(2025, 1913);
  expect(document.body.textContent).not.toContain("$0.00 于");
});
