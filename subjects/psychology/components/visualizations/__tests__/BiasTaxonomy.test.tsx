// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import BiasTaxonomy, { BIAS_TAXONOMY } from "../BiasTaxonomy";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

afterEach(cleanup);

const MIN_LEGIBLE_PX = 11;
// The page column is about 900px wide on a small laptop; a wider tree always scrolls.
const WIDEST_UNSCROLLED_TREE = 900;

function renderTree() {
  render(<BiasTaxonomy />);
  const svg = screen.getByRole("img", { name: "认知偏误分类树" });
  const viewBoxWidth = Number(svg.getAttribute("viewBox")!.split(" ")[2]);
  const nodes = [...svg.querySelectorAll<SVGGElement>('g[role="button"]')];
  return { svg, viewBoxWidth, nodes };
}

function nodeBox(node: SVGGElement) {
  const rect = node.querySelector("rect")!;
  const [x, y, width, height] = ["x", "y", "width", "height"].map((name) =>
    Number(rect.getAttribute(name))
  );
  return { left: x!, top: y!, right: x! + width!, bottom: y! + height! };
}

it("renders every node label at a legible size at the narrowest width the tree can take", () => {
  const { svg, viewBoxWidth, nodes } = renderTree();
  const smallestScale = parseFloat(svg.style.minWidth) / viewBoxWidth;

  expect(viewBoxWidth).toBeLessThanOrEqual(WIDEST_UNSCROLLED_TREE);
  const leafCount = BIAS_TAXONOMY.reduce((sum, category) => sum + category.biases.length, 0);
  expect(nodes).toHaveLength(1 + BIAS_TAXONOMY.length + leafCount);
  for (const node of nodes) {
    const fontSize = Number(node.querySelector("text")!.getAttribute("font-size"));
    expect(fontSize * smallestScale, node.getAttribute("aria-label")!).toBeGreaterThanOrEqual(
      MIN_LEGIBLE_PX
    );
  }
});

it("keeps every node clear of the others and inside the drawing", () => {
  const { svg, viewBoxWidth, nodes } = renderTree();
  const viewBoxHeight = Number(svg.getAttribute("viewBox")!.split(" ")[3]);
  const boxes = nodes.map(nodeBox);

  boxes.forEach((box, i) => {
    expect(box.left).toBeGreaterThanOrEqual(0);
    expect(box.right).toBeLessThanOrEqual(viewBoxWidth);
    expect(box.bottom).toBeLessThanOrEqual(viewBoxHeight);
    for (const other of boxes.slice(i + 1)) {
      const overlaps =
        box.left < other.right &&
        other.left < box.right &&
        box.top < other.bottom &&
        other.top < box.bottom;
      expect(overlaps, `${nodes[i]!.getAttribute("aria-label")} overlaps another node`).toBe(false);
    }
  });
});

it("tells narrow viewports that the tree scrolls, and only them", () => {
  const { svg, viewBoxWidth } = renderTree();
  const hint = screen.getByText(/左右滑动/);

  expect(svg.parentElement!.className).toContain("overflow-x-auto");
  expect(hint.className).toContain(`@min-[${viewBoxWidth}px]:hidden`);
  expect(hint.closest(".\\@container")).toBeTruthy();
});

it("leaves the focus ring on for keyboard users", () => {
  const { nodes } = renderTree();

  for (const node of nodes) {
    expect(node.getAttribute("style") ?? "").not.toContain("outline");
    expect(node.getAttribute("class")).toMatch(/focus-visible>rect\]:\[stroke:/);
  }
});
