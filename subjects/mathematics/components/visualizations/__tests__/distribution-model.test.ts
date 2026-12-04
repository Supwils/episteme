import { describe, expect, it } from "vitest";
import {
  INITIAL_PARAMS,
  normalCDF,
  uniformPDF,
  binomialPMF,
  distributionValue,
  formatIntervalProbability,
  getDistributionPoints,
  intervalProbability,
  updateDistributionParameter,
} from "../distribution-model";

describe("distribution models", () => {
  it("keeps the uniform support nonempty in either update direction", () => {
    const raised = updateDistributionParameter(INITIAL_PARAMS, "a", 3);
    expect([raised.a, raised.b]).toEqual([3, 3.1]);
    const lowered = updateDistributionParameter(raised, "b", 2);
    expect([lowered.a, lowered.b]).toEqual([1.9, 2]);
    expect(uniformPDF(1.95, lowered.a, lowered.b) * (lowered.b - lowered.a)).toBeCloseTo(1);
  });

  it("retains independent parameters and verifies reference probabilities", () => {
    expect(updateDistributionParameter(INITIAL_PARAMS, "sigma", 2)).toEqual({
      ...INITIAL_PARAMS,
      sigma: 2,
    });
    expect(normalCDF(1, 0, 1) - normalCDF(-1, 0, 1)).toBeCloseTo(0.682689, 5);
    expect(
      Array.from({ length: 21 }, (_, k) => binomialPMF(k, 20, 0.3)).reduce((a, b) => a + b, 0)
    ).toBeCloseTo(1);
  });

  it("uses inclusive integers in discrete intervals and has exact binomial endpoints", () => {
    const params = { ...INITIAL_PARAMS, n: 2, p: 0.5 };
    expect(intervalProbability("binomial", params, { min: 1, max: 1 })).toBe(0.5);
    expect(intervalProbability("binomial", params, { min: 0.1, max: 1.9 })).toBe(0.5);
    expect(intervalProbability("binomial", params, { min: -10, max: 20 })).toBe(1);
    expect(binomialPMF(1.5, 2, 0.5)).toBe(0);
    expect(binomialPMF(0, 2, 0)).toBe(1);
    expect(binomialPMF(2, 2, 1)).toBe(1);
  });

  it("retains small tail probabilities and respects continuous support limits", () => {
    expect(
      intervalProbability("normal", INITIAL_PARAMS, { min: 8, max: 9 }) / 6.21983198586583e-16
    ).toBeCloseTo(1, 10);
    expect(intervalProbability("normal", INITIAL_PARAMS, { min: 1, max: 1 })).toBe(0);
    expect(intervalProbability("exponential", INITIAL_PARAMS, { min: 10, max: 11 })).toBeCloseTo(
      Math.exp(-10) - Math.exp(-11),
      14
    );
    expect(intervalProbability("uniform", INITIAL_PARAMS, { min: -2, max: 0.25 })).toBe(0.25);
  });

  it("reserves 100 percent and zero for intervals that actually cover or miss the support", () => {
    expect(formatIntervalProbability("normal", INITIAL_PARAMS, { min: -9, max: 9 })).toBe(
      ">99.99%"
    );
    expect(formatIntervalProbability("normal", INITIAL_PARAMS, { min: 40, max: 41 })).toBe(
      "<0.005%"
    );
    expect(
      formatIntervalProbability(
        "exponential",
        { ...INITIAL_PARAMS, lambda: 5 },
        { min: 0, max: 10 }
      )
    ).toBe(">99.99%");
    expect(formatIntervalProbability("uniform", INITIAL_PARAMS, { min: 0, max: 1 })).toBe(
      "100.00%"
    );
    expect(
      formatIntervalProbability("binomial", { ...INITIAL_PARAMS, p: 0 }, { min: 0, max: 0 })
    ).toBe("100.00%");
    expect(formatIntervalProbability("uniform", INITIAL_PARAMS, { min: 3, max: 4 })).toBe("0.00%");
  });

  it("draws true support jumps and shared-x cumulative values", () => {
    const uniform = getDistributionPoints("uniform", INITIAL_PARAMS, { min: -1, max: 2 }, 160);
    expect(uniform.filter(({ x }) => x === 0)).toEqual([
      { x: 0, y: 0 },
      { x: 0, y: 1 },
    ]);
    const discrete = getDistributionPoints(
      "binomial",
      { ...INITIAL_PARAMS, n: 2 },
      { min: -1, max: 3 },
      160,
      "cumulative"
    );
    expect(discrete.filter(({ x }) => x === 1)).toEqual([
      { x: 1, y: 0.25 },
      { x: 1, y: 0.75 },
    ]);
    expect(distributionValue("normal", INITIAL_PARAMS, 0, "cumulative")).toBe(0.5);
    expect(distributionValue("exponential", INITIAL_PARAMS, 0, "cumulative")).toBe(0);
  });
});
