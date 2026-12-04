// @vitest-environment happy-dom

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { FoodWeb } from "@/subjects/life-science/components/visualizations/FoodWeb";
import {
  evaluateFoodNetwork,
  FOOD_NETWORKS,
  foodLinks,
  getFoodNetwork,
  type FoodNetwork,
} from "@/subjects/life-science/lib/food-web";

beforeEach(() => window.history.replaceState(null, "", "/life-science/food-web"));
afterEach(cleanup);

describe("food webs", () => {
  it("gives every organism a valid food path before any scenario change", () => {
    for (const network of FOOD_NETWORKS) {
      const ids = new Set(network.nodes.map(({ id }) => id));
      expect(ids.size).toBe(network.nodes.length);
      const links = foodLinks(network);
      expect(new Set(links.map(({ resource, consumer }) => resource + ":" + consumer)).size).toBe(
        links.length
      );
      for (const { resource, consumer } of links) {
        expect(ids.has(resource)).toBe(true);
        expect(ids.has(consumer)).toBe(true);
        expect(resource).not.toBe(consumer);
      }
      expect(evaluateFoodNetwork(network, new Set()).reached).toEqual(ids);
    }
  });

  it("follows food to consumers and stops cascading wherever an alternate food survives", () => {
    const forest = getFoodNetwork("forest")!;
    const withoutWolf = evaluateFoodNetwork(forest, new Set(["wolf"]));
    expect(withoutWolf.unsupported.size).toBe(0);
    expect(withoutWolf.reached.has("deer")).toBe(true);

    const withoutPlants = evaluateFoodNetwork(forest, new Set(["oak", "willow"]));
    expect(withoutPlants.waves.map((wave) => wave.map(({ id }) => id))).toEqual([
      ["mouse", "deer", "beaver"],
      ["fox", "wolf"],
    ]);
    expect(withoutPlants.reached.has("fungi")).toBe(true);

    const ocean = evaluateFoodNetwork(getFoodNetwork("ocean")!, new Set(["krill"]));
    expect(ocean.unsupported).toEqual(new Set(["blue-whale", "crabeater-seal"]));
    expect(ocean.reached.has("adelie")).toBe(true);
    const prairie = evaluateFoodNetwork(getFoodNetwork("grassland")!, new Set(["prairie-dog"]));
    expect(prairie.unsupported).toEqual(new Set(["ferret"]));
    expect(prairie.reached.has("eagle")).toBe(true);
  });

  it("detects a feeding loop if it loses its only source of outside energy", () => {
    const network: FoodNetwork = {
      id: "loop",
      name: "Example",
      description: "",
      nodes: [
        { id: "algae", name: "Algae", summary: "", role: "producer" },
        { id: "a", name: "A", summary: "", role: "grazer", food: ["algae", "b"] },
        { id: "b", name: "B", summary: "", role: "predator", food: ["a"] },
      ],
      example: { label: "Remove algae", removed: ["algae"] },
      sources: [],
    };
    expect(evaluateFoodNetwork(network, new Set()).unsupported.size).toBe(0);
    const result = evaluateFoodNetwork(network, new Set(["algae"]));
    expect(result.detached.map(({ id }) => id)).toEqual(["a", "b"]);
    expect(result.waves).toEqual([]);
  });

  it("restores a shared ecosystem and lets the reader undo a removal or switch models", () => {
    window.history.replaceState(
      null,
      "",
      "?from=chapter&ecosystem=ocean&organism=krill&remove=krill&remove=oak#food-web-simulation"
    );
    render(<FoodWeb />);
    const selector = screen.getByRole<HTMLSelectElement>("combobox", { name: "定位食物网节点" });
    expect(selector.value).toBe("krill");
    const graph = within(screen.getByRole("region", { name: "南大洋食物网" }));
    expect(graph.getByRole("button", { name: "蓝鲸，失去食物" })).toBeTruthy();
    expect(graph.getByRole("button", { name: "阿德利企鹅，动物消费者" })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toContain("手动移除 1 个 · 失去食物 2 个");
    fireEvent.click(screen.getByRole("button", { name: "恢复 南极磷虾" }));
    expect(graph.getByRole("button", { name: "蓝鲸，动物消费者" })).toBeTruthy();
    const cleared = new URL(window.location.href);
    expect(cleared.searchParams.getAll("remove")).toEqual([]);
    expect(cleared.searchParams.get("from")).toBe("chapter");
    expect(cleared.hash).toBe("#food-web-simulation");

    fireEvent.click(screen.getByRole("button", { name: "北美大平原" }));
    fireEvent.change(selector, { target: { value: "grasses" } });
    fireEvent.click(screen.getByRole("button", { name: "移除 禾草" }));
    expect(new URL(window.location.href).searchParams.getAll("remove")).toEqual(["grasses"]);
    fireEvent.click(screen.getByRole("button", { name: "载入示例（仅移除草原犬鼠）" }));
    expect(new URL(window.location.href).searchParams.getAll("remove")).toEqual(["prairie-dog"]);
    expect(screen.getByRole("status").textContent).toContain("手动移除 1 个 · 失去食物 1 个");
    fireEvent.click(screen.getByRole("button", { name: "重置移除" }));
    expect(document.activeElement).toBe(selector);
    expect(screen.getByRole("status").textContent).toContain("手动移除 0 个 · 失去食物 0 个");
  });
});
