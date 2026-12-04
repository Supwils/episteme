// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { SupplyDemandChart } from "../SupplyDemandChart";

afterEach(cleanup);

function expectSurplusBoundariesMatchTheEquilibrium() {
  const chart = screen.getByRole("img", { name: "供需曲线交互图" });
  const price = Number(chart.querySelector('circle[fill="#e8b84a"]')?.getAttribute("cy"));
  const fills = [...chart.querySelectorAll('path[fill^="rgba"]')];
  expect(fills).toHaveLength(2);
  for (const fill of fills) {
    const coordinates = fill
      .getAttribute("d")!
      .match(/-?\d+(?:\.\d+)?/g)!
      .map(Number);
    expect(coordinates.at(-1)).toBeCloseTo(price, 1);
    expect(coordinates.at(-3)).toBeCloseTo(price, 1);
  }
}

it("shades each surplus triangle from the same equilibrium price", () => {
  render(<SupplyDemandChart />);
  expectSurplusBoundariesMatchTheEquilibrium();
  expect(screen.getByText("消费者剩余 1,142.9")).toBeTruthy();
  expect(screen.getByText("生产者剩余 1,142.9")).toBeTruthy();

  fireEvent.change(screen.getByRole("slider", { name: "需求冲击滑块" }), {
    target: { value: "30" },
  });
  fireEvent.change(screen.getByRole("slider", { name: "供给冲击滑块" }), {
    target: { value: "-30" },
  });
  expectSurplusBoundariesMatchTheEquilibrium();
  expect(screen.getByText("消费者剩余 3,500.0")).toBeTruthy();
  expect(screen.getByText("生产者剩余 3,500.0")).toBeTruthy();
});
