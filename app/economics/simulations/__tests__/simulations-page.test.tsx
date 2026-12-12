// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { EconomicsSimulationLinks } from "../../EconomicsSimulationLinks";
import SimulationsPage from "../SimulationsClient";

vi.mock("next/dynamic", () => ({
  default: () => () => <button type="button">模拟操作</button>,
}));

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

beforeEach(() => {
  window.history.replaceState(null, "", "/economics/simulations");
  const originalReplaceState = window.history.replaceState.bind(window.history);
  vi.spyOn(window.history, "replaceState").mockImplementation((state, title, url) => {
    originalReplaceState(state, title, url);
    window.dispatchEvent(new PopStateEvent("popstate"));
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("selects the requested simulation and connects its tab to the visible panel", () => {
  render(<SimulationsPage />);
  const list = screen.getByRole("tablist", { name: "经济学模拟" });
  const initial = within(list).getByRole("tab", { name: "供需模拟", selected: true });
  const inflation = within(list).getByRole("tab", { name: "通胀计算器", selected: false });
  expect(document.getElementById(inflation.getAttribute("aria-controls")!)?.hidden).toBe(true);
  fireEvent.click(inflation);

  const panel = screen.getByRole("tabpanel", { name: "通胀计算器" });
  expect(inflation.getAttribute("aria-controls")).toBe(panel.id);
  expect(panel.getAttribute("aria-labelledby")).toBe(inflation.id);
  expect(initial.getAttribute("aria-selected")).toBe("false");
  expect(screen.getAllByRole("button", { name: "模拟操作" })).toHaveLength(1);
});

it("moves focus without loading the simulation until its tab is selected", () => {
  render(<SimulationsPage />);
  const first = screen.getByRole("tab", { name: "供需模拟" });
  const last = screen.getByRole("tab", { name: "菲利普斯曲线" });
  act(() => first.focus());
  expect(fireEvent.keyDown(first, { key: "ArrowLeft", altKey: true })).toBe(true);
  fireEvent.keyDown(first, { key: "ArrowLeft" });
  expect(document.activeElement).toBe(last);
  expect(last.tabIndex).toBe(0);
  expect(first.getAttribute("aria-selected")).toBe("true");
  fireEvent.keyDown(last, { key: "Home" });
  expect(document.activeElement).toBe(first);
  fireEvent.keyDown(first, { key: "End" });
  expect(document.activeElement).toBe(last);

  // Enter and Space activate the native button click.
  fireEvent.click(last, { detail: 0 });
  expect(screen.getByRole("tabpanel", { name: "菲利普斯曲线" })).toBeTruthy();
});

it("restores a linked simulation and preserves other URL parameters when switching", () => {
  window.history.replaceState(
    null,
    "",
    "/economics/simulations?sim=inflation-calculator&from=article"
  );
  render(<SimulationsPage />);
  expect(screen.getByRole("tabpanel", { name: "通胀计算器" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "延伸阅读 · 通货膨胀" }).getAttribute("href")).toBe(
    "/economics/concepts/inflation"
  );

  fireEvent.click(screen.getByRole("tab", { name: "供需模拟" }));
  expect(window.location.search).toBe("?from=article");
  act(() => window.history.replaceState(null, "", "/economics/simulations?sim=unknown"));
  expect(screen.getByRole("tab", { name: "供需模拟", selected: true })).toBeTruthy();
  act(() => window.history.replaceState(null, "", "/economics/simulations?sim=yield-curve"));
  expect(screen.getByRole("tabpanel", { name: "收益率曲线" })).toBeTruthy();
});

it("uses the same simulation address in the matching article", () => {
  render(<EconomicsSimulationLinks articlePath="/economics/concepts/inflation" />);
  expect(screen.getByRole("link", { name: "打开通胀计算器" }).getAttribute("href")).toBe(
    "/economics/simulations?sim=inflation-calculator"
  );
});
