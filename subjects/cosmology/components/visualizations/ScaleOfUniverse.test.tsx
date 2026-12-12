// @vitest-environment happy-dom
import React from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ScaleOfUniverse } from "./ScaleOfUniverse";

afterEach(cleanup);

function comparisonExponent(smaller: string) {
  const panel = screen.getByText("数量级对比").parentElement!;
  const row = within(panel).getByText(smaller).parentElement!;
  return row.querySelector("sup")?.textContent;
}

function select(name: string) {
  const legend = screen.getAllByRole("button", { name: new RegExp(name) });
  fireEvent.click(legend[legend.length - 1]!);
}

describe("scale of the universe comparison", () => {
  it("agrees with the sizes each object states, to one decimal", () => {
    render(<ScaleOfUniverse />);

    // 93 billion against 100,000 light-years: log10(9.3e5) = 5.97.
    select("可观测宇宙");
    expect(screen.getByRole("heading", { name: "可观测宇宙" })).toBeTruthy();
    expect(comparisonExponent("银河系")).toBe("6.0");

    // 12742 km against 10 km: log10(1274.2) = 3.11.
    select("地球");
    expect(comparisonExponent("山脉")).toBe("3.1");

    // 1.7 m against 1 mm: log10(1700) = 3.23.
    select("人体");
    expect(comparisonExponent("沙粒")).toBe("3.2");
  });

  it("keeps both ends of the slider reachable", () => {
    render(<ScaleOfUniverse />);
    const slider = screen.getByRole<HTMLInputElement>("slider", { name: "宇宙尺度滑块" });

    expect(fireEvent.keyDown(slider, { key: "ArrowLeft", altKey: true })).toBe(true);
    expect(Number(slider.min)).toBeLessThanOrEqual(Math.log10(1.6e-35));
    expect(Number(slider.max)).toBeGreaterThanOrEqual(Math.log10(8.8e26));
    select("可观测宇宙");
    expect(Number(slider.value)).toBeCloseTo(Math.log10(8.8e26), 1);
  });
});
