// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { existsSync } from "node:fs";
import { PhilosophyTree, PhilosophyTreeReading } from "../PhilosophyTree";

const push = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  push.mockClear();
});

function openTree() {
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(1040);
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(500);
  render(<PhilosophyTree />);
  return screen.getByText("苏格拉底").closest("[data-node]")!;
}

it("never zooms in on zoom-out after fitting a narrow window", () => {
  const node = openTree();
  const scale = () =>
    Number(/scale\(([^)]+)/.exec(node.parentElement!.getAttribute("transform")!)![1]);
  const initial = scale();
  expect(initial).toBeCloseTo(0.2);
  fireEvent.click(screen.getByRole("button", { name: "缩小" }));
  expect(scale()).toBeLessThanOrEqual(initial);
  fireEvent.wheel(node, { deltaY: 100 });
  expect(scale()).toBeLessThanOrEqual(initial);
});

it("navigates to a philosopher on double-click", () => {
  fireEvent.doubleClick(openTree());
  expect(push).toHaveBeenCalledWith("/philosophy/thinkers/socrates");
});

it("opens a philosopher with the keyboard", () => {
  const node = openTree();
  fireEvent.keyDown(node, { key: " " });
  expect(screen.queryByText("查看详情")).not.toBeNull();
  expect(node.getAttribute("tabindex")).toBe("0");
});

it("clears the selected philosopher when hiding their tradition", () => {
  fireEvent.click(openTree());
  fireEvent.click(screen.getByRole("button", { name: "西方" }));
  expect(screen.queryByText("查看详情")).toBeNull();
});

it("links every displayed thinker to an existing article with and without JavaScript", () => {
  openTree();
  const reading = render(<PhilosophyTreeReading />);
  const links = [...reading.container.querySelectorAll("a")];
  const nodes = [...document.querySelectorAll("[data-node]")];
  expect(links).toHaveLength(nodes.length);
  for (const [index, node] of nodes.entries()) {
    const href = links[index]!.getAttribute("href")!;
    expect(existsSync(`content${href}.mdx`), href).toBe(true);
    fireEvent.doubleClick(node);
    expect(push).toHaveBeenLastCalledWith(href);
  }
});

it("brings off-screen keyboard focus back into view", () => {
  openTree();
  fireEvent.click(screen.getByRole("button", { name: "放大" }));
  const node = screen.getByText("法农").closest("[data-node]")!;
  const group = node.parentElement!;
  const before = group.getAttribute("transform");
  fireEvent.focus(node);
  expect(group.getAttribute("transform")).not.toBe(before);
});
