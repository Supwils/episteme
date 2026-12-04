import { describe, expect, it } from "vitest";
import { cosmologicalDistances } from "./cosmological-distance";
import { buildRedshiftLabUrl, readRedshiftLabState } from "./redshift-lab-state";

describe("flat ΛCDM distance measures", () => {
  it("vanishes at zero redshift", () => {
    expect(cosmologicalDistances(0)).toEqual({
      comovingMpc: 0,
      angularDiameterMpc: 0,
      luminosityMpc: 0,
      lookbackGyr: 0,
    });
  });

  it.each([
    [0.05, 211.70386158, 222.28905466, 201.62272531, 0.67384144],
    [2, 5179.86207441, 15539.58622323, 1726.62069147, 10.24035689],
    [8, 8943.20518675, 80488.84668073, 993.68946519, 12.83762055],
  ])(
    "agrees with independent Gaussian quadrature at redshift %f",
    (z, comoving, luminosity, angular, lookback) => {
      const result = cosmologicalDistances(z);
      expect(result.comovingMpc).toBeCloseTo(comoving, 3);
      expect(result.luminosityMpc).toBeCloseTo(luminosity, 2);
      expect(result.angularDiameterMpc).toBeCloseTo(angular, 3);
      expect(result.lookbackGyr).toBeCloseTo(lookback, 4);
      expect(result.luminosityMpc / result.angularDiameterMpc).toBeCloseTo((1 + z) ** 2, 10);
    }
  );

  it("shows angular-diameter distance turning over while light-travel time and luminosity distance grow", () => {
    const near = cosmologicalDistances(0.05);
    const aroundPeak = cosmologicalDistances(1.6);
    const far = cosmologicalDistances(6);
    expect(aroundPeak.angularDiameterMpc).toBeGreaterThan(near.angularDiameterMpc);
    expect(far.angularDiameterMpc).toBeLessThan(aroundPeak.angularDiameterMpc);
    expect(far.luminosityMpc).toBeGreaterThan(aroundPeak.luminosityMpc);
    expect(far.lookbackGyr).toBeGreaterThan(aroundPeak.lookbackGyr);
  });
});

describe("shared redshift calculator state", () => {
  it("round-trips the chosen redshift and distance, preserving unrelated parameters", () => {
    const url = buildRedshiftLabUrl("https://example.com/cosmology/distance-ladder?from=lab#old", {
      redshift: 6.07,
      mode: "luminosity",
    });

    expect(url.pathname).toBe("/cosmology/distance-ladder");
    expect(url.hash).toBe("#redshift-distances");
    expect(url.searchParams.get("from")).toBe("lab");
    expect(readRedshiftLabState(url.searchParams)).toEqual({ redshift: 6.07, mode: "luminosity" });
  });

  it.each(["-1", "8.01", "1e0", "0x2", "", "NaN"])("ignores invalid redshift %s", (z) => {
    expect(readRedshiftLabState(new URLSearchParams({ z, distance: "comoving" }))).toEqual({
      redshift: 2,
      mode: "comoving",
    });
  });

  it("accepts both range endpoints and defaults an unknown distance", () => {
    expect(readRedshiftLabState(new URLSearchParams("z=0&distance=invalid"))).toEqual({
      redshift: 0,
      mode: "angular",
    });
    expect(readRedshiftLabState(new URLSearchParams("z=8.00&distance=luminosity"))).toEqual({
      redshift: 8,
      mode: "luminosity",
    });
  });
});
