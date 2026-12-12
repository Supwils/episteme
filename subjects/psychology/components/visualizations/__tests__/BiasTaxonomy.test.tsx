// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import BiasTaxonomy, { BIAS_TAXONOMY } from "../BiasTaxonomy";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

afterEach(cleanup);

const MIN_LEGIBLE_PX = 11;
// The page column is about 900px wide on a small laptop; a wider tree always scrolls.
const WIDEST_UNSCROLLED_TREE = 900;

function renderTree() {
  render(<BiasTaxonomy />);
  const svg = screen.getByRole("group", { name: "认知偏误分类树" });
  const viewBoxWidth = Number(svg.getAttribute("viewBox")!.split(" ")[2]);
  const nodes = [...svg.querySelectorAll<SVGGElement>("g[aria-label]")];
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

  for (const node of nodes.filter((item) => item.getAttribute("role") === "button")) {
    expect(node.getAttribute("style") ?? "").not.toContain("outline");
    expect(node.getAttribute("class")).toMatch(/focus-visible>rect\]:\[stroke:/);
  }
});

it("exposes only actionable nodes and reports keyboard selections and expansion", () => {
  const { svg } = renderTree();
  const diagram = within(svg);
  expect(diagram.queryByRole("button", { name: "认知偏误" })).toBeNull();
  expect(svg.querySelector('[aria-label="认知偏误"]')?.hasAttribute("tabindex")).toBe(false);
  const category = diagram.getByRole("button", { name: "注意偏误", expanded: true });
  const leaf = diagram.getByRole("button", { name: "确认偏误", pressed: false });
  fireEvent.focus(leaf);
  expect(svg.querySelector("foreignObject")?.textContent).toContain("支持自己已有信念");
  const nextLeaf = diagram.getByRole("button", { name: "可得性启发" });
  fireEvent.mouseEnter(nextLeaf);
  const previews = [...svg.querySelectorAll("foreignObject")].map((node) => node.textContent);
  expect(previews).toContainEqual(expect.stringContaining("容易程度"));
  fireEvent.mouseLeave(nextLeaf);
  fireEvent.keyDown(leaf, { key: "Enter" });
  expect(leaf.getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByRole("heading", { name: /确认偏误/ })).toBeTruthy();
  fireEvent.keyDown(category, { key: " " });
  expect(category.getAttribute("aria-expanded")).toBe("false");
});

it("finds a pasted bias with surrounding spaces and reports a search with no matches", () => {
  const { svg } = renderTree();
  const input = screen.getByRole("textbox");
  fireEvent.change(input, { target: { value: "  Confirmation Bias  " } });
  expect(within(svg).getByRole("button", { name: "确认偏误" })).toBeTruthy();
  fireEvent.change(input, { target: { value: "no-such-bias" } });
  expect(screen.getByRole("status").textContent).toContain("没有匹配");
});
