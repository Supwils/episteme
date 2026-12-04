import { describe, expect, it } from "vitest";
import { beamDiagram, beamReactions, solveBeam } from "../simple-beam";
import { engineeringLabInvite } from "../article-lab-invites";

describe("simple beam", () => {
  it("splits a midspan load equally", () => {
    const { leftKn, rightKn } = beamReactions(80, 10, 5);
    expect(leftKn).toBeCloseTo(40);
    expect(rightKn).toBeCloseTo(40);
  });

  it("puts peak moment under the point load", () => {
    const result = beamDiagram(90, 10, 3);
    expect(result.leftKn + result.rightKn).toBeCloseTo(90);
    expect(result.maxMomentXm).toBeCloseTo(3, 5);
    expect(result.maxMomentKnm).toBeCloseTo(result.leftKn * 3);
  });

  it("includes an off-grid load point in the curve and exact peak moment", () => {
    const result = beamDiagram(75, 10, 4.1);
    expect(result.maxMomentKnm).toBeCloseTo(181.425, 6);
    expect(result.maxMomentXm).toBe(4.1);
    const loadPoint = result.points.find((point) => point.x === 4.1);
    expect(loadPoint?.moment).toBeCloseTo(181.425, 6);
    expect(loadPoint?.shear).toBe(0);
  });

  it("finds the peak of a partial uniform load between plotted load boundaries", () => {
    const result = solveBeam(10, { uniform: { intensityKnPerM: 10, startM: 2, endM: 6 } });
    expect(result.leftKn).toBe(24);
    expect(result.rightKn).toBe(16);
    expect(result.maxMomentXm).toBeCloseTo(4.4);
    expect(result.maxMomentKnm).toBeCloseTo(76.8);
    expect(result.at(result.maxMomentXm).shearRight).toBeCloseTo(0);
  });

  it("preserves a continuous moment and both sides of the shear jump under mixed loads", () => {
    const result = solveBeam(10, {
      point: { forceKn: 80, positionM: 4 },
      uniform: { intensityKnPerM: 8, startM: 0, endM: 10 },
    });
    expect(result.leftKn + result.rightKn).toBe(160);
    expect(result.at(4)).toEqual({ x: 4, moment: 288, shearLeft: 56, shearRight: -24 });
    expect(result.at(0)).toEqual({ x: 0, moment: 0, shearLeft: 0, shearRight: 88 });
    expect(result.at(10)).toEqual({ x: 10, moment: 0, shearLeft: -72, shearRight: 0 });
    expect(result.maxMomentXm).toBe(4);
  });

  it("compares two equal-resultant symmetric loads", () => {
    const point = solveBeam(10, { point: { forceKn: 80, positionM: 5 } });
    const patch = solveBeam(10, { uniform: { intensityKnPerM: 8, startM: 0, endM: 10 } });
    expect([point.leftKn, point.rightKn, patch.leftKn, patch.rightKn]).toEqual([40, 40, 40, 40]);
    expect([point.maxMomentKnm, patch.maxMomentKnm]).toEqual([200, 100]);
  });
});

describe("article lab invites", () => {
  it("sends grid articles to the flow lab and chips to the process lab", () => {
    expect(engineeringLabInvite("energy", "power-grid").href).toBe("/engineering/grid-flow");
    expect(engineeringLabInvite("materials", "semiconductor-manufacturing").href).toBe(
      "/engineering/chip-process"
    );
    expect(engineeringLabInvite("frontier", "low-carbon-cement-circularity").href).toBe(
      "/engineering/materials-profile"
    );
    expect(engineeringLabInvite("frontier", "solid-state-battery-manufacturing").href).toBe(
      "/engineering/grid-flow"
    );
    expect(engineeringLabInvite("frontier", "embodied-ai-robot-reliability").href).toBe(
      "/engineering/chip-process"
    );
  });
});
