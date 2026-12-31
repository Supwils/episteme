// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { PhilosophyTree, PhilosophyTreeReading } from "../PhilosophyTree";
import { ERA_ROWS, INFLUENCES, PHILOSOPHERS, TREE_SLOTS } from "../philosophy-tree-data";

afterEach(cleanup);

const node = (name: string) =>
  [...document.querySelectorAll<HTMLElement>("[data-node]")].find((item) =>
    within(item).queryByText(name)
  )!;

it("gives every thinker a slot of their own inside their era", () => {
  const slots = PHILOSOPHERS.map(({ id }) => TREE_SLOTS[id]!.join());
  expect(new Set(slots).size).toBe(PHILOSOPHERS.length);
  for (const { id, era } of PHILOSOPHERS) {
    const row = TREE_SLOTS[id]![1];
    expect(row >= ERA_ROWS[era][0] && row <= ERA_ROWS[era][1], id).toBe(true);
  }
});

it("draws every influence downwards, from the earlier thinker to the later", () => {
  for (const { from, to } of INFLUENCES) {
    expect(TREE_SLOTS[to]![1], `${from} → ${to}`).toBeGreaterThan(TREE_SLOTS[from]![1]);
  }
});

it("explains the lines of the selected thinker and lets the reader follow them", () => {
  render(<PhilosophyTree />);
  fireEvent.click(node("柏拉图"));
  const detail = screen.getByRole("complementary");
  expect(node("柏拉图").getAttribute("aria-pressed")).toBe("true");
  expect(within(detail).getAllByText("师生")).toHaveLength(2);
  fireEvent.click(within(detail).getByRole("button", { name: "亚里士多德" }));
  expect(within(detail).getByRole("heading", { name: "亚里士多德" })).toBeTruthy();
});

it("clears the selected philosopher when hiding their tradition", () => {
  render(<PhilosophyTree />);
  fireEvent.click(node("苏格拉底"));
  fireEvent.click(screen.getByRole("button", { name: "西方" }));
  expect(node("苏格拉底")).toBeUndefined();
  expect(screen.queryByRole("link")).toBeNull();
});

it("links every displayed thinker to an existing article with and without JavaScript", () => {
  render(<PhilosophyTree />);
  const reading = render(<PhilosophyTreeReading />);
  const links = [...reading.container.querySelectorAll("a")];
  const nodes = [...document.querySelectorAll("[data-node]")];
  expect(links).toHaveLength(nodes.length);
  for (const [index, item] of nodes.entries()) {
    const href = links[index]!.getAttribute("href")!;
    expect(existsSync(`content${href}.mdx`), href).toBe(true);
    fireEvent.click(item);
    expect(screen.getByRole("complementary").querySelector("a")?.getAttribute("href")).toBe(href);
  }
});
