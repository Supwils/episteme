// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import DistributionExplorer from "../DistributionExplorer";

afterEach(cleanup);

describe("DistributionExplorer parameter constraints", () => {
  it("moves the upper bound with a lower bound that passes it", () => {
    render(<DistributionExplorer />);
    fireEvent.click(screen.getByRole("button", { name: "均匀分布" }));
    fireEvent.change(screen.getByRole("slider", { name: "a" }), { target: { value: "3" } });
    const upper = screen.getByRole("slider", { name: "b" }) as HTMLInputElement;
    expect(Number(upper.value)).toBeGreaterThan(3);
    expect(upper.parentElement?.textContent).toContain("3.1");
    expect(screen.getByText("3.050")).toBeTruthy();
  });

  it("calculates a closed interval and preserves parameters when comparing distributions", () => {
    render(<DistributionExplorer />);
    fireEvent.click(screen.getByRole("button", { name: "±2σ" }));
    const result = within(screen.getByRole("status", { name: "区间概率结果" }));
    expect(result.getByText("95.45%")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "二项分布" }));
    fireEvent.change(screen.getByRole("slider", { name: "n" }), { target: { value: "2" } });
    fireEvent.change(screen.getByRole("textbox", { name: "区间下限" }), { target: { value: "1" } });
    fireEvent.change(screen.getByRole("textbox", { name: "区间上限" }), { target: { value: "1" } });
    expect(result.getByText("50.00%")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "比较累计概率" }));
    const overlay = screen.getByRole("img", { name: "四种分布在同一坐标上的累计概率" });
    expect(overlay.querySelectorAll("[data-distribution]")).toHaveLength(4);
    expect(within(overlay).getByText("100%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "正态分布" }));
    expect(result.getByText("95.45%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "二项分布" }));
    expect(result.getByText("50.00%")).toBeTruthy();
    expect(screen.getByRole<HTMLInputElement>("slider", { name: "n" }).value).toBe("2");
  });

  it("does not shade or report a reversed or unfinished interval", () => {
    render(<DistributionExplorer />);
    const lower = screen.getByRole("textbox", { name: "区间下限" });
    const result = within(screen.getByRole("status", { name: "区间概率结果" }));
    fireEvent.change(lower, { target: { value: "5" } });
    expect(result.getByText("下限须小于或等于上限。")).toBeTruthy();
    const chart = screen.getByRole("img", { name: /正态分布的概率密度/ });
    expect(chart.querySelector("[fill-opacity]")).toBeNull();
    fireEvent.change(lower, { target: { value: "-" } });
    expect(result.getByText("请输入两个有限的区间端点。")).toBeTruthy();
  });
});
