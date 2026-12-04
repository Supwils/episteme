import { describe, expect, it } from "vitest";
import { STARS } from "./hr-data";
import {
  equivalentRadius,
  HR_LIMITS,
  hrPosition,
  RADIUS_GUIDES,
  relativeLuminosity,
  visibleRadiusGuide,
} from "./hr-model";

describe("Hertzsprung–Russell diagram", () => {
  it("uses a reversed logarithmic temperature axis and an upward luminosity axis", () => {
    expect(hrPosition(HR_LIMITS.hotK, HR_LIMITS.brightSolar)).toEqual({ x: 0, y: 0 });
    expect(hrPosition(HR_LIMITS.coolK, HR_LIMITS.dimSolar)).toEqual({ x: 1, y: 1 });
    const midpoint = hrPosition(Math.sqrt(HR_LIMITS.hotK * HR_LIMITS.coolK), 10);
    expect(midpoint.x).toBeCloseTo(0.5, 12);
    expect(midpoint.y).toBeCloseTo(0.5, 12);
  });

  it("keeps the Sun at unit radius and follows the fourth power of temperature", () => {
    expect(equivalentRadius(5772, 1)).toBe(1);
    expect(relativeLuminosity(2 * 5772, 1)).toBe(16);
    expect(equivalentRadius(25369, 0.02448)).toBeCloseTo(0.0081, 5);
    expect(relativeLuminosity(9360, equivalentRadius(9360, 47.2))).toBeCloseTo(47.2, 10);
  });

  it("clips each guide to the physical plot bounds and spans the radius it labels", () => {
    RADIUS_GUIDES.forEach((radius) => {
      const guide = visibleRadiusGuide(radius)!;
      expect(guide.start.x).toBeLessThan(guide.end.x);
      expect(guide.start.y).toBeLessThan(guide.end.y);
      for (const { x, y } of [guide.start, guide.end]) {
        expect(x).toBeGreaterThanOrEqual(-1e-12);
        expect(y).toBeGreaterThanOrEqual(-1e-12);
        expect(x).toBeLessThanOrEqual(1 + 1e-12);
        expect(y).toBeLessThanOrEqual(1 + 1e-12);
        const t = HR_LIMITS.hotK * (HR_LIMITS.coolK / HR_LIMITS.hotK) ** x;
        const l = HR_LIMITS.brightSolar * (HR_LIMITS.dimSolar / HR_LIMITS.brightSolar) ** y;
        expect(equivalentRadius(t, l) / radius).toBeCloseTo(1, 10);
      }
    });
  });

  it("keeps every sourced star inside the displayed axes", () => {
    for (const { temperature, luminosity } of STARS) {
      const { x, y } = hrPosition(temperature, luminosity);
      expect(x).toBeGreaterThan(0);
      expect(x).toBeLessThan(1);
      expect(y).toBeGreaterThan(0);
      expect(y).toBeLessThan(1);
    }
  });
});
