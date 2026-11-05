import { describe, expect, it, vi } from "vitest";
import {
  drawPathAnimation,
  drawSearchGlow,
  drawSelectionPulse,
  type DrawContext,
} from "../draw-layers";
import type { RenderNode } from "../types";

function drawing(reducedMotion: boolean) {
  const ctx = {
    beginPath: vi.fn(),
    arc: vi.fn(),
    stroke: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    setLineDash: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    lineDashOffset: 0,
  };
  const nodes = [
    { id: "a", x: 0, y: 0, radius: 10 },
    { id: "b", x: 10, y: 20, radius: 10 },
  ] as RenderNode[];
  const context = {
    ctx,
    config: { highlightColor: "#fff" },
    transform: { scale: 1 },
    highlight: { pathNodes: ["a", "b"] },
    nodesRef: nodes,
    reducedMotion,
    markDirty: vi.fn(),
  } as unknown as DrawContext;
  return { context, ctx, nodes };
}

describe("graph emphasis motion preference", () => {
  it.each([drawSelectionPulse, drawSearchGlow])(
    "keeps visible emphasis static without requesting another frame",
    (draw) => {
      const { context, ctx, nodes } = drawing(true);
      draw(context, nodes[0]!, 100);
      draw(context, nodes[0]!, 500);
      expect(ctx.arc.mock.calls[0]).toEqual(ctx.arc.mock.calls[1]);
      expect(ctx.stroke).toHaveBeenCalledTimes(2);
      expect(context.markDirty).not.toHaveBeenCalled();
    }
  );

  it("keeps the highlighted route visible without moving its dashes", () => {
    const { context, ctx } = drawing(true);
    drawPathAnimation(context, 100);
    expect(ctx.lineDashOffset).toBe(0);
    drawPathAnimation(context, 500);
    expect(ctx.lineDashOffset).toBe(0);
    expect(ctx.stroke).toHaveBeenCalledTimes(2);
    expect(context.markDirty).not.toHaveBeenCalled();
  });

  it("continues to animate when motion is allowed", () => {
    const { context, nodes } = drawing(false);
    drawSelectionPulse(context, nodes[0]!, 100);
    drawSearchGlow(context, nodes[0]!, 100);
    drawPathAnimation(context, 100);
    expect(context.markDirty).toHaveBeenCalledTimes(3);
  });
});
