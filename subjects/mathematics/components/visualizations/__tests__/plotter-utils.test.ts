import { describe, expect, it } from "vitest";
import {
  buildIntegralPath,
  buildPath,
  describeTrace,
  PRESETS,
  stepTrace,
  traceDigits,
} from "../plotter-utils";

describe("function plotter derivatives", () => {
  it.each([-6, -5.99])(
    "keeps reciprocal lines and fills on their own side of zero from %s",
    (left) => {
      const reciprocal = PRESETS.find((preset) => preset.id === "inv")!;
      const right = left + 12;
      const axes = [left, right, left, right, -2, 2] as const;
      const curve = buildPath(reciprocal.fn, ...axes, 400, reciprocal.discontinuity);
      const derivative = buildPath(reciprocal.derivative, ...axes, 400, reciprocal.discontinuity);
      const fill = buildIntegralPath(reciprocal.fn, ...axes, reciprocal.discontinuity);
      const poleX = 40 + (-left / 12) * 720;
      for (const path of [curve, derivative, fill]) {
        const segments = path.split("M").slice(1);
        expect(segments).toHaveLength(2);
        const xs = segments.map((segment) =>
          [...segment.matchAll(/(?:^|L)(-?[\d.]+),/g)].map((match) => Number(match[1]))
        );
        expect(Math.max(...xs[0]!)).toBeLessThan(poleX);
        expect(Math.min(...xs[1]!)).toBeGreaterThan(poleX);
      }
      expect(fill.match(/Z/g)).toHaveLength(2);
    }
  );

  it("only plots the derivative of the real logarithm on the positive half-line", () => {
    const logarithm = PRESETS.find((preset) => preset.id === "ln")!;
    expect(logarithm.derivative(2)).toBe(0.5);
    expect(logarithm.derivative(-1)).toBeNaN();
    expect(logarithm.derivative(0)).toBeNaN();
    expect(buildPath(logarithm.derivative, -3, -1, -3, -1, -2, 2)).toBe("");
  });

  it("leaves the absolute-value derivative undefined at the corner", () => {
    const absolute = PRESETS.find((preset) => preset.id === "abs")!;
    expect(absolute.derivative(-1)).toBe(-1);
    expect(absolute.derivative(1)).toBe(1);
    expect(absolute.derivative(0)).toBeNaN();
    // Panning places the corner between samples.
    const path = buildPath(
      absolute.derivative,
      -5.99,
      6.01,
      -5.99,
      6.01,
      -2,
      2,
      400,
      absolute.derivativeBreak
    );
    expect(path.match(/M/g)).toHaveLength(2);
  });
});

describe("keyboard trace readout", () => {
  const sine = PRESETS.find((preset) => preset.id === "sin")!;
  const absolute = PRESETS.find((preset) => preset.id === "abs")!;

  it("snaps to tenths of the grid step and stays inside the view", () => {
    expect(stepTrace(0.37, 1, 2, -6, 6)).toBeCloseTo(0.6);
    expect(stepTrace(0.37, -1, 2, -6, 6)).toBeCloseTo(0.2);
    expect(stepTrace(5.9, 1, 2, -6, 6)).toBe(6);
    expect(stepTrace(-9, -1, 2, -6, 6)).toBe(-6);
  });

  it("keeps enough decimals to tell neighbouring steps apart when zoomed in", () => {
    expect(traceDigits(2)).toBe(2);
    expect(traceDigits(0.05)).toBe(3);
  });

  it("does not print a negative zero or a derivative that does not exist", () => {
    expect(describeTrace(sine, -0.001, 2, false)).toBe("x = 0.00，f(x) = 0.00");
    expect(describeTrace(absolute, 0, 2, true)).toBe(
      "x = 0.00，f(x) = 0.00，f′(x) 在这一点没有定义"
    );
  });
});
