export const RAMP_LENGTH = 4;
export const GRAVITY = 9.81;
export const MIN_RAMP_ANGLE = 5;
export const MAX_RAMP_ANGLE = 30;

export type RampMeasurement = { angle: number; time: number; distance: number };

export function rampTimeText(time: number): string {
  return time.toFixed(3);
}

export function rampAcceleration(angle: number): number {
  return (5 / 7) * GRAVITY * Math.sin((angle * Math.PI) / 180);
}

export function rampDuration(angle: number): number {
  return Math.sqrt((2 * RAMP_LENGTH) / rampAcceleration(angle));
}

export function rampSample(angle: number, time: number): RampMeasurement {
  const stoppedTime = Math.min(Math.max(time, 0), rampDuration(angle));
  return { angle, time: stoppedTime, distance: 0.5 * rampAcceleration(angle) * stoppedTime ** 2 };
}

export function rampFitsByAngle(measurements: readonly RampMeasurement[]) {
  const byAngle = new Map<number, Map<string, RampMeasurement>>();
  for (const sample of measurements) {
    const time = rampTimeText(sample.time);
    if (sample.time <= 0 || time === "0.000") continue;
    const samples = byAngle.get(sample.angle) ?? new Map<string, RampMeasurement>();
    samples.set(time, sample);
    byAngle.set(sample.angle, samples);
  }

  return Array.from(byAngle, ([angle, samples]) => {
    let crossProduct = 0;
    let sumOfSquares = 0;
    for (const { time, distance } of samples.values()) {
      const timeSquared = time ** 2;
      crossProduct += timeSquared * distance;
      sumOfSquares += timeSquared ** 2;
    }
    return {
      angle,
      count: samples.size,
      // Fit s = slope × t² through the known initial condition s(0) = 0.
      slope: samples.size >= 2 ? crossProduct / sumOfSquares : null,
    };
  }).sort((a, b) => a.angle - b.angle);
}
