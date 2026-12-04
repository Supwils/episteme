export const REPEAT_SECONDS = 30;
export const END_SECONDS = REPEAT_SECONDS * 2;
export const PENDULUM_COUNT = 15;
export const CHANGED_PENDULUM = 7;
export const AMPLITUDE_RADIANS = 0.16;
const GRAVITY = 9.81;
const FASTEST_CYCLES = 30;
const FULL_TURN = 2 * Math.PI;

export type Pendulum = { period: number; length: number };

export function buildPendulumArray(lengthChangePercent: number): Pendulum[] {
  return Array.from({ length: PENDULUM_COUNT }, (_, index) => {
    const referencePeriod = REPEAT_SECONDS / (FASTEST_CYCLES - index);
    const scale = index === CHANGED_PENDULUM ? 1 + lengthChangePercent / 100 : 1;
    return {
      period: referencePeriod * Math.sqrt(scale),
      length: GRAVITY * (referencePeriod / FULL_TURN) ** 2 * scale,
    };
  });
}

export function pendulumSample(pendulum: Pendulum, seconds: number) {
  const cycles = seconds / pendulum.period;
  const phaseTurns = cycles - Math.round(cycles);
  return {
    cycles,
    phaseErrorDegrees: Math.abs(phaseTurns) * 360,
    angle: AMPLITUDE_RADIANS * Math.cos(FULL_TURN * phaseTurns),
  };
}
