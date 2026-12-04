export const INTERFERENCE_WAVE_SPEED = 40;
const SOURCE_RADIUS = 8;

export interface InterferenceParameters {
  wavelength: number;
  separation: number;
  phaseOffset: number;
}

export function waveComponentsAt(x: number, y: number, parameters: InterferenceParameters) {
  const { wavelength, separation, phaseOffset } = parameters;
  const k = (2 * Math.PI) / wavelength;
  const distance1 = Math.hypot(x + separation / 2, y);
  const distance2 = Math.hypot(x - separation / 2, y);
  const amplitude1 = 1 / Math.sqrt(Math.max(1, distance1 / SOURCE_RADIUS));
  const amplitude2 = 1 / Math.sqrt(Math.max(1, distance2 / SOURCE_RADIUS));
  const phase1 = k * distance1;
  const phase2 = k * distance2 + phaseOffset;
  return {
    real: amplitude1 * Math.cos(phase1) + amplitude2 * Math.cos(phase2),
    imaginary: amplitude1 * Math.sin(phase1) + amplitude2 * Math.sin(phase2),
  };
}

export function relativeInterferenceIntensity(real: number, imaginary: number) {
  // A pair of unit-amplitude waves in phase has a squared resultant amplitude of 4.
  return Math.min(1, (real * real + imaginary * imaginary) / 4);
}

export function buildInterferenceField(
  width: number,
  height: number,
  parameters: InterferenceParameters
) {
  const real = new Float32Array(width * height);
  const imaginary = new Float32Array(real.length);
  for (let row = 0; row < height; row++) {
    for (let column = 0; column < width; column++) {
      const sample = waveComponentsAt(column + 0.5 - width / 2, row + 0.5 - height / 2, parameters);
      const index = row * width + column;
      real[index] = sample.real;
      imaginary[index] = sample.imaginary;
    }
  }
  return { real, imaginary, height, parameters };
}
