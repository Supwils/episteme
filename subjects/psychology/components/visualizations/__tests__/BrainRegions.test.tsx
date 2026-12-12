// @vitest-environment happy-dom
import type { ReactNode } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import BrainRegions from "../BrainRegions";

vi.mock("framer-motion", async (importOriginal) => ({
  ...(await importOriginal<typeof import("framer-motion")>()),
  AnimatePresence: ({ children }: { children: ReactNode }) => children,
}));

afterEach(cleanup);

const REGION_NAMES = ["前额叶皮层", "杏仁核", "海马体", "前扣带回", "岛叶", "纹状体", "颞叶"];

const diagram = () => screen.getByRole("group", { name: /人类大脑侧面示意图/ });
const select = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const solidLines = () =>
  [...diagram().querySelectorAll("line")].filter(
    (line) => line.getAttribute("stroke-dasharray") === "none"
  );

function listedConnections() {
  const list = screen.getByRole("heading", { name: "连接区域" }).nextElementSibling as HTMLElement;
  return within(list)
    .getAllByText(/./)
    .map((item) => item.textContent);
}

function pathBox(regionName: string) {
  const region = screen.getByRole("button", { name: new RegExp(`^${regionName} —`) });
  const numbers = region
    .querySelector("path")!
    .getAttribute("d")!
    .match(/\d+\.?\d*/g)!
    .map(Number);
  const ys = numbers.filter((_, i) => i % 2 === 1);
  return { top: Math.min(...ys), bottom: Math.max(...ys) };
}

it("draws no solid connection until a region is selected", () => {
  render(<BrainRegions />);
  expect(solidLines()).toHaveLength(0);
});

it("keeps the selection in sync between the keyboard drawing and the legend", () => {
  render(<BrainRegions />);
  const region = within(diagram()).getByRole("button", { name: /^海马体 —/, pressed: false });
  const legend = screen.getByRole("button", { name: "海马体", pressed: false });
  fireEvent.keyDown(region, { key: " " });
  expect(region.getAttribute("aria-pressed")).toBe("true");
  expect(legend.getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(legend);
  expect(region.getAttribute("aria-pressed")).toBe("false");
});

it.each(REGION_NAMES)("draws one solid line per region the %s panel lists", (name) => {
  render(<BrainRegions />);
  select(name);

  const listed = listedConnections();
  expect(listed.length).toBeGreaterThan(0);
  expect(solidLines()).toHaveLength(listed.length);
});

it("lists the hippocampus connections that are actually drawn", () => {
  render(<BrainRegions />);
  select("海马体");
  expect(listedConnections().sort()).toEqual(["前额叶皮层", "杏仁核", "纹状体", "颞叶"].sort());
});

it("keeps the caption and every region label inside the drawing", () => {
  render(<BrainRegions />);
  const [left, top, width, height] = diagram().getAttribute("viewBox")!.split(" ").map(Number);
  const labels = [...diagram().querySelectorAll("text")];

  expect(labels.map((label) => label.textContent)).toContain("SCHEMATIC · 示意图，非解剖比例");
  for (const label of labels) {
    const x = Number(label.getAttribute("x"));
    const y = Number(label.getAttribute("y"));
    expect(x, label.textContent ?? "").toBeGreaterThan(left!);
    expect(x, label.textContent ?? "").toBeLessThan(left! + width!);
    expect(y, label.textContent ?? "").toBeGreaterThan(top!);
    expect(y, label.textContent ?? "").toBeLessThan(top! + height!);
  }
});

it("draws the temporal lobe below the frontal lobe rather than beside the crown", () => {
  render(<BrainRegions />);
  expect(pathBox("颞叶").top).toBeGreaterThan(pathBox("前额叶皮层").bottom);
});

it("leaves the focus ring on for keyboard users", () => {
  render(<BrainRegions />);
  for (const name of REGION_NAMES) {
    const region = screen.getByRole("button", { name: new RegExp(`^${name} —`) });
    expect(region.getAttribute("style") ?? "").not.toContain("outline");
    expect(region.getAttribute("class")).toMatch(/focus-visible>path\]:\[stroke:/);
  }
});
