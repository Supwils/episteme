// @vitest-environment happy-dom

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { foodLinks, getFoodNetwork } from "../../../lib/food-web";
import { ENERGY_CHAINS, energyBudget, PRIMARY_PRODUCTION } from "../../../lib/trophic-energy";
import { EcosystemEnergyFlow } from "../EcosystemEnergyFlow";

afterEach(cleanup);

describe("ecosystem energy flow", () => {
  it("accounts for every unit without double-counting intermediate production", () => {
    const result = energyBudget([10, 15], 50);
    expect(result.stages).toEqual([
      { production: 10_000, forwarded: 1_000, detritus: 4_500, heat: 4_500 },
      { production: 1_000, forwarded: 150, detritus: 425, heat: 425 },
    ]);
    expect(result.detritus).toBe(4_925);
    expect(result.heat).toBe(4_925);
    expect(result.finalProduction).toBe(150);
    for (const [first, second, residue] of [
      [0, 35, 100],
      [35, 0, 0],
      [35, 35, 47],
    ] as const) {
      const budget = energyBudget([first, second], residue);
      expect(budget.detritus + budget.heat + budget.finalProduction).toBeCloseTo(
        PRIMARY_PRODUCTION
      );
      expect(Math.min(budget.detritus, budget.heat, budget.finalProduction)).toBeGreaterThanOrEqual(
        0
      );
    }
  });

  it("uses two directed, recorded feeding links for each example", () => {
    for (const chain of ENERGY_CHAINS) {
      const links = foodLinks(getFoodNetwork(chain.id)!);
      expect(chain.nodes).toHaveLength(3);
      for (let i = 0; i < chain.nodes.length - 1; i++) {
        expect(links).toContainEqual({
          resource: chain.nodes[i]!.id,
          consumer: chain.nodes[i + 1]!.id,
        });
      }
    }
  });

  it("shows a complete budget immediately and recalculates when a transfer rate changes", () => {
    render(<EcosystemEnergyFlow />);
    const stages = within(screen.getByRole("list", { name: "各营养级的生产量" }));
    expect(stages.getByText("栎树")).toBeTruthy();
    expect(stages.getByText("1,000")).toBeTruthy();
    expect(stages.getByText("150")).toBeTruthy();

    const rate = screen.getByRole<HTMLInputElement>("slider", { name: "第一段传递效率" });
    fireEvent.change(rate, { target: { value: "20" } });
    expect(stages.getByText("2,000")).toBeTruthy();
    expect(stages.getByText("300")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "恢复示例参数" }));
    expect(rate.value).toBe("10");
    expect(stages.getByText("150")).toBeTruthy();
  });

  it("switches to the ocean chain and links to its distribution in the full food web", () => {
    render(<EcosystemEnergyFlow />);
    fireEvent.click(screen.getByRole("button", { name: "南大洋" }));
    expect(screen.getByRole("button", { name: "南大洋", pressed: true })).toBeTruthy();
    expect(screen.getByText("海冰藻")).toBeTruthy();
    expect(screen.getByText("南极磷虾")).toBeTruthy();
    expect(screen.getByText("蓝鲸")).toBeTruthy();
    expect(screen.getByRole("link", { name: "在食物网中查看南极磷虾" }).getAttribute("href")).toBe(
      "/life-science/food-web?ecosystem=ocean&organism=krill#food-web-simulation"
    );
  });
});
