import { describe, expect, it } from "vitest";
import {
  coulombLengthFm,
  coulombState,
  rutherfordPath,
  scatteringAngle,
  scatteringClass,
} from "./classic-experiment-models";

describe("Rutherford scattering with different incident energies", () => {
  it("halves the Coulomb length and reduces the deflection when energy doubles", () => {
    expect(coulombLengthFm(5) / coulombLengthFm(10)).toBeCloseTo(2, 12);
    expect(scatteringClass(20, 5)).toBe("reflected");
    expect(scatteringClass(20, 10)).toBe("scattered");
    expect((scatteringAngle(20, 5) * 180) / Math.PI).toBeCloseTo(97.36484, 4);
    expect((scatteringAngle(20, 10) * 180) / Math.PI).toBeCloseTo(59.26123, 4);
  });

  it.each([
    [0, 2.5],
    [-20, 5],
    [150, 10],
  ])("conserves energy and angular momentum for b = %d fm and E = %d MeV", (impact, energy) => {
    for (const anomaly of [-4, -1, 0, 1, 4]) {
      const { x, y, vx, vy } = coulombState(impact, anomaly, energy);
      expect(vx ** 2 + vy ** 2 + (2 * coulombLengthFm(energy)) / Math.hypot(x, y)).toBeCloseTo(
        1,
        12
      );
      expect(x * vy - y * vx).toBeCloseTo(-impact, 10);
    }
  });

  it("makes the plotted outgoing direction agree with the reported angle", () => {
    const { vx, vy } = coulombState(20, -12, 10);
    expect(Math.atan2(vy, vx)).toBeCloseTo(scatteringAngle(20, 10), 8);
    const path = rutherfordPath(20, 16 / 9, 10, 900);
    expect(path.points.length).toBeGreaterThan(50);
    expect(path.points[0]!.time).toBe(0);
    expect(
      path.points.every((point, index) => index === 0 || point.time > path.points[index - 1]!.time)
    ).toBe(true);
  });
});
