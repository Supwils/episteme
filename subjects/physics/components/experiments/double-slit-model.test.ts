import { describe, expect, it } from "vitest";
import { fringeVisibility, sampleScreenPosition, screenDensity } from "./double-slit-model";

function seededRandom() {
  let seed = 1947;
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

function sampleWindows(visibility: number) {
  const random = seededRandom();
  let minima = 0;
  let maxima = 0;
  for (let i = 0; i < 20000; i++) {
    const position = sampleScreenPosition(visibility, random);
    expect(position).toBeGreaterThanOrEqual(-1);
    expect(position).toBeLessThanOrEqual(1);
    if (Math.abs(Math.abs(position) - 0.125) < 0.02) minima++;
    if (Math.abs(Math.abs(position) - 0.25) < 0.02) maxima++;
  }
  return minima / maxima;
}

describe("double-slit screen statistics", () => {
  it("keeps the diffraction envelope when path records remove the interference term", () => {
    expect(screenDensity(0, 1)).toBe(1);
    expect(screenDensity(0.125, 1)).toBeLessThan(1e-20);
    expect(screenDensity(0.125, 0)).toBeGreaterThan(0.9);
  });

  it("accumulates dark and bright fringes only in the coherent sample", () => {
    expect(sampleWindows(1)).toBeLessThan(0.08);
    expect(sampleWindows(0)).toBeGreaterThan(0.8);
  });

  it("uses intermediate visibility for equal paths coupled to partially distinct pure records", () => {
    const visibility = fringeVisibility(0.6);
    expect(visibility).toBe(0.8);
    expect(fringeVisibility(0)).toBe(1);
    expect(fringeVisibility(1)).toBe(0);
    expect(visibility ** 2 + 0.6 ** 2).toBeCloseTo(1, 12);

    const minimum = screenDensity(0.125, visibility) / screenDensity(0.125, 0);
    expect(minimum).toBeCloseTo(1 / 9, 12);
    const sampledRatio = sampleWindows(visibility);
    expect(sampledRatio).toBeGreaterThan(0.12);
    expect(sampledRatio).toBeLessThan(0.25);
  });
});
