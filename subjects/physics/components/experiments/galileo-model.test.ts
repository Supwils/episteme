import { describe, expect, it } from "vitest";
import {
  RAMP_LENGTH,
  rampAcceleration,
  rampDuration,
  rampFitsByAngle,
  rampSample,
} from "./galileo-model";

describe("Galileo ramp measurements", () => {
  it("bounds the sample to the four-meter ramp", () => {
    expect(rampSample(10, -1).distance).toBe(0);
    expect(rampSample(10, 10).time).toBe(rampDuration(10));
    expect(rampSample(10, 10).distance).toBeCloseTo(RAMP_LENGTH, 12);
  });

  it("fits each angle independently on the same t² scale", () => {
    const fits = rampFitsByAngle([
      rampSample(20, 1),
      rampSample(10, 0.5),
      rampSample(20, 0.5),
      rampSample(10, 1),
    ]);

    expect(fits.map(({ angle, count }) => [angle, count])).toEqual([
      [10, 2],
      [20, 2],
    ]);
    expect(fits[0]!.slope).toBeCloseTo(rampAcceleration(10) / 2, 12);
    expect(fits[1]!.slope).toBeCloseTo(rampAcceleration(20) / 2, 12);
  });

  it("requires two positive samples at distinct displayed times", () => {
    expect(
      rampFitsByAngle([rampSample(10, 0.0001), rampSample(10, 0.5), rampSample(10, 0.5001)])
    ).toEqual([{ angle: 10, count: 1, slope: null }]);
  });

  it("uses recorded distances and fits through the origin", () => {
    const [fit] = rampFitsByAngle([
      { angle: 10, time: 1, distance: 1 },
      { angle: 10, time: 2, distance: 3 },
    ]);
    expect(fit!.slope).toBeCloseTo(13 / 17, 12);
  });
});
