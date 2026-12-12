import { standardNormalCDF, standardNormalSurvival } from "@/lib/normal-distribution";

/** Equal-variance yes/no illustration. */

const NORMAL_TAIL = [
  -7.784894002430293e-3, -0.3223964580411365, -2.400758277161838, -2.549732539343734,
  4.374664141464968, 2.938163982698783,
] as const;

const NORMAL_TAIL_DENOM = [
  7.784695709041462e-3, 0.3224671290700398, 2.445134137142996, 3.754408661907416,
] as const;

const NORMAL_CENTER = [
  -39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716,
  2.506628277459239,
] as const;

const NORMAL_CENTER_DENOM = [
  -54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572,
] as const;

export type DetectionRates = {
  hit: number;
  falseAlarm: number;
  miss: number;
  correctRejection: number;
  separation: number;
  criterion: number;
};

function horner(coefficients: readonly number[], value: number): number {
  return coefficients.reduce((total, coefficient) => total * value + coefficient, 0);
}

export const normalCdf = standardNormalCDF;

/** Acklam's inverse of the standard normal cdf. */
export function inverseNormal(probability: number): number {
  const p = Math.min(1 - 1e-12, Math.max(1e-12, probability));
  const plow = 0.02425;
  if (p < plow) {
    const q = Math.sqrt(-2 * Math.log(p));
    return horner(NORMAL_TAIL, q) / (horner(NORMAL_TAIL_DENOM, q) * q + 1);
  }
  if (p > 1 - plow) {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    return -horner(NORMAL_TAIL, q) / (horner(NORMAL_TAIL_DENOM, q) * q + 1);
  }
  const q = p - 0.5;
  const r = q * q;
  return (horner(NORMAL_CENTER, r) * q) / (horner(NORMAL_CENTER_DENOM, r) * r + 1);
}

export function clampSeparation(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(3, Math.max(0, Math.round(value * 10) / 10));
}

export function clampCriterion(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1.5, Math.max(-1.5, Math.round(value * 10) / 10));
}

/**
 * Noise is N(0, 1), signal is N(d', 1). Yes if evidence exceeds c + d'/2,
 * so c is the criterion relative to the midpoint. d' = z(hit) − z(false alarm).
 */
function ratesAtThreshold(separation: number, threshold: number) {
  return {
    hit: standardNormalSurvival(threshold - separation),
    falseAlarm: standardNormalSurvival(threshold),
  };
}

export function detectionRates(separation: number, criterion: number): DetectionRates {
  const d = clampSeparation(separation);
  const c = clampCriterion(criterion);
  const { hit, falseAlarm } = ratesAtThreshold(d, c + d / 2);
  return {
    hit,
    falseAlarm,
    miss: 1 - hit,
    correctRejection: 1 - falseAlarm,
    separation: d,
    criterion: c,
  };
}

export function recoveredSeparation(hit: number, falseAlarm: number): number {
  return inverseNormal(hit) - inverseNormal(falseAlarm);
}

export function recoveredCriterion(hit: number, falseAlarm: number): number {
  return -0.5 * (inverseNormal(hit) + inverseNormal(falseAlarm));
}

/** Equal base rates. Accuracy mixes ability and criterion; d' does not. */
export function balancedAccuracy(hit: number, falseAlarm: number): number {
  return 0.5 * hit + 0.5 * (1 - falseAlarm);
}

export function detectionRoc(separation: number) {
  const d = clampSeparation(separation);
  const points = Array.from({ length: 91 }, (_, index) =>
    ratesAtThreshold(d, d + 5 - (index / 90) * (d + 10))
  );
  return [{ hit: 0, falseAlarm: 0 }, ...points, { hit: 1, falseAlarm: 1 }];
}

export function areaUnderRoc(separation: number): number {
  return standardNormalCDF(clampSeparation(separation) / Math.SQRT2);
}

export function expectedOutcomes(rates: DetectionRates, signalShare: number) {
  const hit = signalShare * rates.hit;
  const miss = signalShare * rates.miss;
  const falseAlarm = (1 - signalShare) * rates.falseAlarm;
  const correctRejection = (1 - signalShare) * rates.correctRejection;
  const saidYes = hit + falseAlarm;
  return {
    hit,
    miss,
    falseAlarm,
    correctRejection,
    accuracy: hit + correctRejection,
    signalGivenYes: saidYes > 0 ? hit / saidYes : null,
  };
}

export function formatPercent(rate: number): string {
  const percent = Math.round(rate * 1000) / 10;
  if (rate > 0 && percent === 0) return "<0.1%";
  if (rate < 1 && percent === 100) return ">99.9%";
  return Number.isInteger(percent) ? `${percent}%` : `${percent.toFixed(1)}%`;
}

export function formatSigned(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(2);
}
