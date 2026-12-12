// @vitest-environment happy-dom
import React from "react";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";

// The entrance animation is irrelevant to navigation; a plain div keeps the
// ref and event props intact.
vi.mock("framer-motion", () => ({
  useReducedMotion: () => true,
  motion: {
    div: React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function MotionDiv(
      { children, ...props },
      ref
    ) {
      const domProps = { ...props } as Record<string, unknown>;
      delete domProps.initial;
      delete domProps.animate;
      delete domProps.transition;
      return (
        <div ref={ref} {...(domProps as React.HTMLAttributes<HTMLDivElement>)}>
          {children}
        </div>
      );
    }),
  },
}));

import { GraphMinimap } from "../GraphMinimap";

afterEach(cleanup);

const worldBounds = { minX: -500, maxX: 1000, minY: 200, maxY: 1200 };

function renderMinimap(
  onNavigate: (x: number, y: number) => void,
  viewport = { x: 0, y: 0, width: 100, height: 100 }
) {
  render(
    <GraphMinimap
      nodes={[]}
      viewport={viewport}
      worldBounds={worldBounds}
      onNavigate={onNavigate}
    />
  );
  return screen.getByRole("button", { name: /图谱导航小地图/ });
}

describe("GraphMinimap keyboard activation", () => {
  it.each(["Enter", " "])("recentres on the world centre with %j, never NaN", (key) => {
    const onNavigate = vi.fn();
    const minimap = renderMinimap(onNavigate);

    fireEvent.keyDown(minimap, { key });

    expect(onNavigate).toHaveBeenCalledTimes(1);
    const [x, y] = onNavigate.mock.calls[0] as [number, number];
    expect(Number.isFinite(x) && Number.isFinite(y)).toBe(true);
    expect(x).toBeCloseTo(250);
    expect(y).toBeCloseTo(700);
  });

  it("ignores other keys", () => {
    const onNavigate = vi.fn();
    fireEvent.keyDown(renderMinimap(onNavigate), { key: "a" });
    expect(onNavigate).not.toHaveBeenCalled();
  });

  it("draws only the part of the viewport inside world bounds", () => {
    const minimap = renderMinimap(vi.fn(), { x: -600, y: 100, width: 150, height: 150 });
    expect((minimap.children[1] as HTMLElement).style.width).toBe("5px");
    expect((minimap.children[1] as HTMLElement).style.height).toBe("5px");
  });

  it("has no viewport rectangle when the view is entirely outside the world", () => {
    const minimap = renderMinimap(vi.fn(), { x: -700, y: 240, width: 100, height: 100 });
    expect(minimap.children).toHaveLength(2);
  });
});
