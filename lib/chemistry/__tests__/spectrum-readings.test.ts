import { describe, expect, it } from "vitest";
import { BALMER_LINES, spectrumReading } from "../spectrum-readings";

describe("vacuum spectral readings", () => {
  it("converts a 10 µm infrared photon into the matching four units", () => {
    const value = spectrumReading(10_000);
    expect(value.frequencyThz).toBeCloseTo(29.9792458, 7);
    expect(value.wavenumberCm).toBeCloseTo(1000, 10);
    expect(value.electronVolts).toBeCloseTo(0.1239841984, 9);
    expect(value.molarKilojoules).toBeCloseTo(11.96265656, 7);
  });

  it("doubles every reading when the same wavelength is halved", () => {
    const original = Object.values(spectrumReading(750));
    const changed = Object.values(spectrumReading(375));
    expect(changed).toEqual(original.map((reading) => reading * 2));
  });

  it("places four Balmer-series transitions in descending vacuum wavelength", () => {
    expect(BALMER_LINES.map(({ wavelengthNm }) => wavelengthNm.toFixed(2))).toEqual([
      "656.47",
      "486.27",
      "434.17",
      "410.29",
    ]);
    expect(BALMER_LINES.map(({ upper }) => upper)).toEqual([3, 4, 5, 6]);
  });
});
