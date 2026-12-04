import { describe, expect, it } from "vitest";
import {
  AMPLITUDE_RADIANS,
  buildPendulumArray,
  CHANGED_PENDULUM,
  pendulumSample,
  REPEAT_SECONDS,
} from "./pendulum-wave-model";

describe("pendulum wave recurrence", () => {
  it("has 15 exact integer-cycle repeats at 30 and 60 seconds", () => {
    const pendulums = buildPendulumArray(0);
    expect(pendulums).toHaveLength(15);
    pendulums.forEach((pendulum, index) => {
      expect(pendulumSample(pendulum, REPEAT_SECONDS).cycles).toBeCloseTo(30 - index, 12);
      expect(pendulumSample(pendulum, REPEAT_SECONDS).phaseErrorDegrees).toBeCloseTo(0, 10);
      expect(pendulumSample(pendulum, 2 * REPEAT_SECONDS).angle).toBeCloseTo(AMPLITUDE_RADIANS, 12);
    });
  });

  it("has alternating extremes half a cycle before the recurrence", () => {
    buildPendulumArray(0).forEach((pendulum, index) => {
      expect(pendulumSample(pendulum, REPEAT_SECONDS / 2).angle).toBeCloseTo(
        index % 2 ? -AMPLITUDE_RADIANS : AMPLITUDE_RADIANS,
        12
      );
    });
  });

  it("increases only the eighth period by the square root of its length factor", () => {
    const original = buildPendulumArray(0);
    const changed = buildPendulumArray(10);
    const originalMiddle = original[CHANGED_PENDULUM]!;
    const middle = changed[CHANGED_PENDULUM]!;
    expect(middle.length / originalMiddle.length).toBeCloseTo(1.1, 12);
    expect(middle.period / originalMiddle.period).toBeCloseTo(Math.sqrt(1.1), 12);
    expect(
      changed.filter((pendulum, index) => pendulum.period !== original[index]?.period)
    ).toEqual([middle]);
    const sample = pendulumSample(middle, REPEAT_SECONDS);
    expect(sample.cycles).toBeCloseTo(23 / Math.sqrt(1.1), 12);
    expect(sample.phaseErrorDegrees).toBeGreaterThan(20);
    expect(
      changed.filter((pendulum) => pendulumSample(pendulum, 30).phaseErrorDegrees < 0.5)
    ).toHaveLength(14);
  });
});
