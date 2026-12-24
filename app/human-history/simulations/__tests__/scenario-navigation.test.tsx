// @vitest-environment happy-dom
import { act, cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  getHistorySimulationHref,
  HISTORY_SCENARIOS,
} from "@/subjects/history/components/simulations/catalog";
import SimulationsClient from "../SimulationsClient";

vi.mock("next/navigation", async () => {
  const { useSyncExternalStore } = await import("react");
  function subscribe(callback: () => void) {
    window.addEventListener("popstate", callback);
    return () => window.removeEventListener("popstate", callback);
  }
  return {
    useSearchParams: () =>
      new URLSearchParams(useSyncExternalStore(subscribe, () => window.location.search)),
  };
});

function navigate(href: string) {
  act(() => {
    window.history.replaceState(null, "", href);
    window.dispatchEvent(new PopStateEvent("popstate"));
  });
}

beforeEach(() => navigate(getHistorySimulationHref()));
afterEach(cleanup);

it.each(HISTORY_SCENARIOS)(
  "loads sourced facts and three branches for $id",
  async ({ id, title }) => {
    navigate(getHistorySimulationHref(id));
    render(<SimulationsClient catalogHeader={<h1>历史模拟</h1>} />);
    expect(await screen.findByRole("heading", { level: 1, name: title })).toBeTruthy();
    const facts = screen.getByRole("region", { name: "史实与来源" });
    const sources = within(facts).getAllByRole("link");
    expect(sources).toHaveLength(3);
    expect(sources.every((source) => source.getAttribute("href")?.startsWith("https://"))).toBe(
      true
    );
    const branches = screen.getByRole("navigation", { name: "推演分支" });
    expect(within(branches).getAllByRole("link")).toHaveLength(3);
  }
);

it("keeps the address, active branch and keyboard focus synchronized", async () => {
  const gallery = "/human-history/simulations?from=search";
  const title = "如果欧洲的机械印刷晚一步普及";
  navigate(gallery);
  render(<SimulationsClient catalogHeader={<h1>历史模拟</h1>} />);
  const printing = screen.getByRole("link", { name: title });
  const scenarioAddress = printing.getAttribute("href")!;
  navigate(scenarioAddress);
  const heading = await screen.findByRole("heading", { level: 1, name: title });
  expect(document.activeElement).toBe(heading);

  const branch = await screen.findByRole("link", { name: "雕版与活字并行发展" });
  const branchAddress = branch.getAttribute("href")!;
  expect(branchAddress).toBe(
    "/human-history/simulations?from=search&sim=printing-never&branch=woodblock"
  );
  navigate(branchAddress);
  const result = screen.getByRole("heading", { name: "假设推演 · 雕版与活字并行发展" });
  expect(document.activeElement).toBe(result);
  expect(branch.getAttribute("aria-current")).toBe("true");
  expect(screen.getByText("868 年")).toBeTruthy();

  navigate(scenarioAddress);
  expect(document.activeElement).toBe(branch);
  expect(screen.queryByRole("heading", { name: "假设推演 · 雕版与活字并行发展" })).toBeNull();
  navigate(gallery);
  expect(document.activeElement).toBe(screen.getByRole("link", { name: title }));
});

it("opens a saved branch from a fresh visit and handles unknown addresses", async () => {
  navigate(getHistorySimulationHref("no-columbus", "delay"));
  render(<SimulationsClient catalogHeader={<h1>历史模拟</h1>} />);
  expect(await screen.findByText("假设推演 · 同一计划推迟")).toBeTruthy();
  expect(screen.getByText(/1021 年/)).toBeTruthy();
  navigate("/human-history/simulations?sim=unknown&branch=delay");
  expect(screen.getByRole("heading", { level: 1, name: "历史模拟" })).toBeTruthy();
  expect(screen.queryByText(/假设推演 ·/)).toBeNull();
});
