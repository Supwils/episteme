import { describe, expect, it } from "vitest";
import {
  INITIAL_PARAMS,
  normalCDF,
  uniformPDF,
  binomialPMF,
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
});
