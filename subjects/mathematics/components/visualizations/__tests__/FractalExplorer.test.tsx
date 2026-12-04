// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { FractalExplorer } from "../FractalExplorer";

afterEach(cleanup);

const highlighted = (container: HTMLElement) =>
  container.querySelectorAll('polygon[stroke="var(--color-fg-primary)"]');
const amber = (container: HTMLElement) => [
  ...container.querySelectorAll<SVGPolygonElement>('polygon[fill="#f59e0b"]'),
];
const ys = (polygon: Element) =>
  polygon
    .getAttribute("points")!
    .split(" ")
    .map((pair) => Number(pair.split(",")[1]));

describe("FractalExplorer", () => {
  it("highlights the triangles of every offered depth layer", () => {
    const { container } = render(<FractalExplorer />);
    for (let layer = 0; layer <= 4; layer++) {
      fireEvent.click(screen.getByRole("button", { name: `高亮第 ${layer} 层` }));
      expect(highlighted(container)).toHaveLength(3 ** layer);
    }
  });

  it("marks exactly the top copy as self-similar at depth 6", () => {
    const { container } = render(<FractalExplorer />);
    fireEvent.change(screen.getByRole("slider", { name: "迭代深度滑块" }), {
      target: { value: "6" },
    });
    fireEvent.click(screen.getByRole("button", { name: "显示自相似性" }));
    const copy = amber(container);
    expect(copy).toHaveLength(3 ** 5);
    // The top sub-triangle spans the upper half of the 500-unit canvas.
    expect(Math.max(...copy.flatMap(ys))).toBeLessThanOrEqual(250);
    expect(screen.getByText(/顶部的子三角形/)).toBeTruthy();
    expect(screen.queryByText(/左上角/)).toBeNull();
  });

  it("does not claim a highlighted copy when depth 0 has none", () => {
    const { container } = render(<FractalExplorer />);
    fireEvent.change(screen.getByRole("slider", { name: "迭代深度滑块" }), {
      target: { value: "0" },
    });
    fireEvent.click(screen.getByRole("button", { name: "显示自相似性" }));
    expect(amber(container)).toHaveLength(0);
    expect(screen.queryByText(/高亮部分/)).toBeNull();
  });
});
