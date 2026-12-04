import { describe, expect, it } from "vitest";
import { TORSION, torsionResponse } from "./classic-experiment-models";

describe("torsion balance readings", () => {
  it.each([0.05, 0.08, 0.11])(
    "matches a Cartesian sum of all four forces at %s m",
    (separation) => {
      const { gravitationalConstant, largeMassKg, smallMassKg, armM } = TORSION;
      let torque = 0;
      for (const armX of [-armM, armM]) {
        for (const sourceX of [-armM, armM]) {
          const sourceY = Math.sign(sourceX) * separation;
          const distance = Math.sqrt((sourceX - armX) ** 2 + sourceY ** 2);
          const forceY =
            (((gravitationalConstant * largeMassKg * smallMassKg) / distance ** 2) * sourceY) /
            distance;
          torque += armX * forceY;
        }
      }

      const predicted = torsionResponse(0, { largeMassKg, separationM: separation });
      expect(predicted.torque).toBeCloseTo(torque, 22);
      expect(predicted.equilibrium).toBeCloseTo(torque / TORSION.stiffness, 15);
    }
  );

  it("quarters the near force and increases the opposing fraction when the separation doubles", () => {
    const near = torsionResponse(0);
    const far = torsionResponse(0, { largeMassKg: TORSION.largeMassKg, separationM: 0.1 });

    expect(near.nearForce / far.nearForce).toBeCloseTo(4, 12);
    expect(far.opposingFraction).toBeGreaterThan(near.opposingFraction);
    expect(near.equilibrium / far.equilibrium).toBeGreaterThan(4);
  });

  it("scales force with mass and approaches equilibrium without overshooting", () => {
    const still = torsionResponse(TORSION.approachSeconds);
    const moving = torsionResponse(6);
    const end = torsionResponse(TORSION.endSeconds);
    const doubled = torsionResponse(6, { largeMassKg: 3, separationM: TORSION.separationM });

    expect(still.angle).toBe(0);
    expect(moving.angle).toBeGreaterThan(0);
    expect(end.angle).toBeGreaterThan(moving.angle);
    expect(end.angle / end.equilibrium).toBeGreaterThan(0.99999);
    expect(end.angle).toBeLessThanOrEqual(end.equilibrium);
    expect(doubled.angle / moving.angle).toBeCloseTo(2, 12);
  });
});
