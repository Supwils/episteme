const LIGHT_SPEED = 299_792_458;
const PLANCK = 6.626_070_15e-34;
const AVOGADRO = 6.022_140_76e23;
const ELEMENTARY_CHARGE = 1.602_176_634e-19;

// Hydrogen reduced-mass Rydberg approximation. Fine structure is not included.
const HYDROGEN_RYDBERG = 10_967_758.34;

export const BALMER_LINES = [
  { upper: 3, symbol: "Hα", color: "#e36768" },
  { upper: 4, symbol: "Hβ", color: "#42c1d2" },
  { upper: 5, symbol: "Hγ", color: "#7993f8" },
  { upper: 6, symbol: "Hδ", color: "#b582f2" },
].map((line) => ({
  ...line,
  wavelengthNm: 1e9 / (HYDROGEN_RYDBERG * (0.25 - 1 / line.upper ** 2)),
}));

export function spectrumReading(wavelengthNm: number) {
  const wavelengthM = wavelengthNm * 1e-9;
  const frequency = LIGHT_SPEED / wavelengthM;
  const energyJ = PLANCK * frequency;
  return {
    frequencyThz: frequency / 1e12,
    wavenumberCm: 0.01 / wavelengthM,
    electronVolts: energyJ / ELEMENTARY_CHARGE,
    molarKilojoules: (energyJ * AVOGADRO) / 1000,
  };
}
