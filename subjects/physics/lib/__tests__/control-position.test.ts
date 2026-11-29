import { describe, expect, it } from "vitest";
import { fitViewControl, parseControlPosition } from "../control-position";

const fallback = { x: 12, y: 34 };

describe("parseControlPosition", () => {
  it("keeps a finite stored point", () => {
    expect(parseControlPosition(JSON.stringify({ x: 40, y: 80 }), fallback)).toEqual({
      x: 40,
      y: 80,
    });
  });

  it("rejects non-finite coordinates and corrupt JSON", () => {
    expect(parseControlPosition(JSON.stringify({ x: 1e309, y: 10 }), fallback)).toEqual(fallback);
    expect(parseControlPosition('{"x":null,"y":10}', fallback)).toEqual(fallback);
    expect(parseControlPosition("not-json", fallback)).toEqual(fallback);
    expect(parseControlPosition(null, fallback)).toEqual(fallback);
  });
});

describe("view controls in the current viewport", () => {
  it("fits the panel next to the default trigger at phone and desktop widths", () => {
    for (const width of [320, 375, 1280]) {
      const { position, panelStyle } = fitViewControl({ x: width - 88, y: 88 }, width, 700);
      expect(position).toEqual({ x: width - 88, y: 88 });
      expect(position.x + panelStyle.left).toBeGreaterThanOrEqual(8);
      expect(position.x + panelStyle.left + panelStyle.width).toBe(width - 8);
      expect(panelStyle).toMatchObject({ top: 48 });
      expect(position.y + 48 + panelStyle.maxHeight).toBe(692);
    }
  });

  it("recovers a saved desktop position on a smaller viewport and opens above it", () => {
    const { position, panelStyle } = fitViewControl({ x: 1200, y: 750 }, 375, 480);
    expect(position).toEqual({ x: 319, y: 424 });
    expect(panelStyle).toMatchObject({ bottom: 48 });
    expect(position.y - panelStyle.maxHeight).toBe(8);
    expect(position.x + panelStyle.left + panelStyle.width).toBe(367);
  });
});
