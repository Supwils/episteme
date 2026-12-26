import { describe, expect, it } from "vitest";
import { beatRate, centsOf, EQUAL_FIFTH, MIDDLE_C, PURE_FIFTH, stackFifths } from "../tuning";

describe("stacked fifths", () => {
  it("leaves twelve pure fifths a Pythagorean comma above the start", () => {
    const last = stackFifths(PURE_FIFTH, 12).at(-1)!;
    expect(last.octavesDown).toBe(7);
    expect(last.name).toBe("B♯");
    expect(last.cents).toBeCloseTo(23.46, 2);
  });

  it("closes the circle with twelve equal fifths", () => {
    const last = stackFifths(EQUAL_FIFTH, 12).at(-1)!;
    expect(last.octavesDown).toBe(7);
    expect(last.cents).toBeCloseTo(0, 6);
  });

  it("measures the fifth and the beating of the leftover comma", () => {
    expect(centsOf(PURE_FIFTH)).toBeCloseTo(701.955, 3);
    const comma = PURE_FIFTH ** 12 / 2 ** 7;
    expect(centsOf(comma)).toBeCloseTo(23.46, 2);
    expect(beatRate(MIDDLE_C, MIDDLE_C * comma)).toBeCloseTo(3.57, 2);
  });
});
