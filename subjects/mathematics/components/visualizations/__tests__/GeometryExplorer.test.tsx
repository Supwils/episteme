// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import GeometryExplorer from "../GeometryExplorer";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("GeometryExplorer drawing identity", () => {
  it("keeps free-drawing points distinct after selecting the same preset twice", () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = render(<GeometryExplorer />);
    const svg = container.querySelector("svg")!;
    vi.spyOn(svg, "getBoundingClientRect").mockReturnValue({
      left: 0,
      top: 0,
      width: 700,
      height: 560,
      right: 700,
      bottom: 560,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });
    fireEvent.click(screen.getByRole("button", { name: /^点$/ }));
    fireEvent.click(svg, { clientX: 100, clientY: 100 });
    fireEvent.click(screen.getByRole("button", { name: /等边三角形/ }));
    fireEvent.click(screen.getByRole("button", { name: /等边三角形/ }));
    fireEvent.click(screen.getByRole("button", { name: "自由绘制模式" }));
    fireEvent.click(svg, { clientX: 200, clientY: 100 });
    fireEvent.click(screen.getByRole("button", { name: /^线段$/ }));
    fireEvent.click(svg, { clientX: 100, clientY: 100 });
    fireEvent.click(svg, { clientX: 200, clientY: 100 });
    expect(screen.getByText("线段：1 条")).toBeTruthy();
    expect(errors.mock.calls.flat().join(" ")).not.toContain("same key");
  });
});
