// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import MapPage from "@/app/human-history/map/page";
import { showScenePanel } from "./atlas/atlas-ui";
import AtlasPage from "@/app/human-history/atlas/page";
import GraphPage from "@/app/human-history/graph/page";
import AtlasReadingPage from "@/app/human-history/reading/atlas/page";
import GraphReadingPage from "@/app/human-history/reading/graph/page";
import MapReadingPage from "@/app/human-history/reading/map/page";
import CivilizationCompare from "./visualizations/CivilizationCompare";
import HistoricalMap from "./visualizations/HistoricalMap";
import { ATLAS_ERAS } from "@/content/human-history/data/atlas-content";
import {
  BATTLES,
  CITIES,
  CIVILIZATIONS,
  MIGRATIONS,
  TRADE_ROUTES,
} from "../lib/historical-map-data";
import { buildHistoryEdges, buildHistoryNodes } from "../lib/graph-data";
import { resolveNodeUrl } from "../lib/history-node-url";

afterEach(cleanup);

it.each([
  ["map", MapPage],
  ["atlas", AtlasPage],
  ["graph", GraphPage],
] as const)("exposes the %s reading link in the initial HTML", (view, Page) => {
  expect(renderToStaticMarkup(<Page />)).toContain(`href="/human-history/reading/${view}"`);
});

it("prints every atlas scene inside a native topic disclosure", () => {
  const { container } = render(<AtlasReadingPage />);
  const topics = ATLAS_ERAS.flatMap((era) => era.topics);
  const disclosures = Array.from(container.querySelectorAll("details"));
  expect(disclosures).toHaveLength(topics.length);
  topics.forEach((topic, index) => {
    const disclosure = disclosures[index]!;
    expect(disclosure.querySelector("summary")?.textContent).toBe(topic.name);
    expect(Array.from(disclosure.querySelectorAll("p"), (p) => p.textContent)).toEqual(
      topic.scenes.map((s) => s.body)
    );
  });
});

it("lists every dated map record and every graph edge with both detail URLs", () => {
  const map = render(<MapReadingPage />);
  const records = [...CITIES, ...BATTLES, ...CIVILIZATIONS, ...MIGRATIONS, ...TRADE_ROUTES];
  expect(
    Array.from(map.container.querySelectorAll("li strong"), (e) => e.textContent).sort()
  ).toEqual(records.map((r) => r.name).sort());
  const graph = render(<GraphReadingPage />);
  const nodes = new Map(buildHistoryNodes().map((n) => [n.id, n]));
  const links = Array.from(graph.container.querySelectorAll("li"), (li) =>
    Array.from(li.querySelectorAll("a"), (a) => a.getAttribute("href")).join(" ")
  );
  expect(links.sort()).toEqual(
    buildHistoryEdges()
      .map((e) => [e.source, e.target].map((id) => resolveNodeUrl(nodes.get(id)!)).join(" "))
      .sort()
  );
});

it("shows the first CE year at the central tick and hides a city outside its date range", () => {
  render(<HistoricalMap />);
  const slider = screen.getByRole("slider");
  expect(slider.getAttribute("aria-valuetext")).toBe("公元1年");
  const athens = CITIES.find((c) => c.id === "athens")!;
  fireEvent.click(screen.getByRole("button", { name: athens.name }));
  expect(screen.getByRole("heading", { name: athens.name })).toBeTruthy();
  fireEvent.change(slider, { target: { value: "2000" } });
  expect(screen.queryByRole("heading", { name: athens.name })).toBeNull();
});

it("keeps the active map layers and dragged canvas styled", () => {
  const { container } = render(<HistoricalMap />);
  const layer = screen.getByRole("button", { name: "文明与城市" });
  expect(layer.getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(layer);
  expect(layer.getAttribute("aria-pressed")).toBe("false");
  const svg = container.querySelector("svg")!;
  fireEvent.pointerDown(svg, { button: 0, pointerId: 1 });
  expect(svg.classList.contains("panning")).toBe(true);
});
it("pans and zooms a letterboxed map in its displayed coordinate system", () => {
  const { container } = render(<HistoricalMap />);
  const svg = container.querySelector("svg")!;
  svg.getBoundingClientRect = () => new DOMRect(0, 0, 960, 300);
  fireEvent.pointerDown(svg, { button: 0, pointerId: 1, clientX: 240, clientY: 0 });
  fireEvent.pointerMove(svg, { buttons: 1, pointerId: 1, clientX: 250, clientY: 0 });
  fireEvent.pointerUp(svg, { pointerId: 1 });
  // 275 units over 300 px of height is the tighter axis: 10 px is 9.17 units.
  const box = () => svg.getAttribute("viewBox")!.split(" ").map(Number);
  expect(box()[0]).toBeCloseTo(410 - (10 * 275) / 300);
  expect(box().slice(1)).toEqual([60, 440, 275]);
  const pointerX = () => box()[0]! + box()[2]! / 2 - (240 * box()[3]!) / 300;
  const before = pointerX();
  const wheel = new WheelEvent("wheel", { bubbles: true, deltaY: -100 });
  Object.defineProperties(wheel, { clientX: { value: 240 }, clientY: { value: 0 } });
  fireEvent(svg, wheel);
  expect(box()[2]).toBeCloseTo(396);
  expect(pointerX()).toBeCloseTo(before);
});

it("includes the era itself when filtering nodes by its era", () => {
  for (const node of buildHistoryNodes().filter((node) => node.type === "era")) {
    expect(node.era).toBe(node.slug);
  }
});

it("tracks reading progress on the scrolling scene panel when switching topics", () => {
  const panel = document.createElement("div");
  Object.defineProperties(panel, { scrollHeight: { value: 900 }, clientHeight: { value: 300 } });
  const era = ATLAS_ERAS[0]!;
  const deps = {
    updateBreadcrumb: vi.fn(),
    closeScenePanel: vi.fn(),
    openScenePanel: vi.fn(),
    returnToEra: vi.fn(),
    returnToRoot: vi.fn(),
  };
  for (const topic of era.topics.slice(0, 2)) {
    showScenePanel({ current: panel }, topic, { activeEra: era }, deps);
    expect(panel.scrollTop).toBe(0);
    panel.scrollTop = 300;
    fireEvent.scroll(panel);
    expect(panel.querySelector<HTMLElement>(".scene-progress-fill")!.style.width).toBe("50%");
  }
});

it("shows selected and unavailable civilizations when the comparison fills", () => {
  render(<CivilizationCompare />);
  const choices = screen.getAllByRole<HTMLInputElement>("checkbox");
  const selected = choices.find((choice) => choice.checked)!;
  expect(selected.closest("label")?.classList.contains("civ-option--selected")).toBe(true);
  fireEvent.click(choices.find((choice) => !choice.checked)!);
  const disabled = choices.find((choice) => choice.disabled)!;
  expect(disabled.closest("label")?.classList.contains("civ-option")).toBe(true);
  expect(disabled.closest("label")?.classList.contains("civ-option--disabled")).toBe(true);
});

it("exposes each advanced graph filter under its visible label", async () => {
  const { FilterSelect } = await import("./history-graph/HistoryGraphUI");
  const labels = ["时代", "地区", "类别"];
  render(
    <>
      {labels.map((label) => (
        <FilterSelect key={label} label={label} options={[]} value="all" onChange={() => {}} />
      ))}
    </>
  );
  for (const name of labels) expect(screen.getByRole("combobox", { name })).toBeTruthy();
});
