import {
  standardNormalCDF,
  standardNormalDensity,
  standardNormalInterval,
} from "@/lib/normal-distribution";

export type DistributionType = "normal" | "uniform" | "exponential" | "binomial";
export type DistributionMeasure = "density" | "cumulative";
export type Range = { min: number; max: number };
type Point = { x: number; y: number };

export function normalPDF(x: number, mu: number, sigma: number): number {
  return standardNormalDensity((x - mu) / sigma) / sigma;
}

export function uniformPDF(x: number, a: number, b: number): number {
  return x < a || x > b ? 0 : 1 / (b - a);
}

export function exponentialPDF(x: number, lambda: number): number {
  return x < 0 ? 0 : lambda * Math.exp(-lambda * x);
}

export function binomialPMF(k: number, n: number, p: number): number {
  if (!Number.isInteger(k) || k < 0 || k > n) return 0;
  if (p === 0) return k === 0 ? 1 : 0;
  if (p === 1) return k === n ? 1 : 0;

  const terms = Math.min(k, n - k);
  let combinations = 1;
  for (let i = 1; i <= terms; i++) combinations = (combinations * (n - i + 1)) / i;
  return combinations * p ** k * (1 - p) ** (n - k);
}

export function normalCDF(x: number, mu: number, sigma: number): number {
  return standardNormalCDF((x - mu) / sigma);
}

export type DistributionParams = {
  mu: number;
  sigma: number;
  a: number;
  b: number;
  lambda: number;
  n: number;
  p: number;
};

export const INITIAL_PARAMS: DistributionParams = {
  mu: 0,
  sigma: 1,
  a: 0,
  b: 1,
  lambda: 1,
  n: 20,
  p: 0.5,
};

export const roundTenth = (value: number) => Math.round(value * 10) / 10;

export function updateDistributionParameter<K extends keyof DistributionParams>(
  previous: DistributionParams,
  key: K,
  value: DistributionParams[K]
): DistributionParams {
  const next = { ...previous, [key]: value };
  if (key === "a" && next.b < roundTenth(next.a + 0.1)) next.b = roundTenth(next.a + 0.1);
  if (key === "b" && next.a > roundTenth(next.b - 0.1)) next.a = roundTenth(next.b - 0.1);
  return next;
}

function clampProbability(probability: number): number {
  return Math.min(1, Math.max(0, probability));
}

export function distributionValue(
  type: DistributionType,
  params: DistributionParams,
  x: number,
  measure: DistributionMeasure
): number {
  const { mu, sigma, a, b, lambda, n, p } = params;
  if (measure === "density") {
    switch (type) {
      case "normal":
        return normalPDF(x, mu, sigma);
      case "uniform":
        return uniformPDF(x, a, b);
      case "exponential":
        return exponentialPDF(x, lambda);
      case "binomial":
        return binomialPMF(x, n, p);
    }
  }
  switch (type) {
    case "normal":
      return normalCDF(x, mu, sigma);
    case "uniform":
      return clampProbability((x - a) / (b - a));
    case "exponential":
      return x > 0 ? -Math.expm1(-lambda * x) : 0;
    case "binomial": {
      if (x >= n) return 1;
      let total = 0;
      for (let k = 0; k <= Math.floor(x); k++) total += binomialPMF(k, n, p);
      return clampProbability(total);
    }
  }
}

export function intervalProbability(
  type: DistributionType,
  params: DistributionParams,
  range: Range
): number {
  const { min, max } = range;
  const { mu, sigma, a, b, lambda, n, p } = params;
  if (min > max) return 0;

  switch (type) {
    case "normal":
      return standardNormalInterval((min - mu) / sigma, (max - mu) / sigma);
    case "uniform":
      return Math.max(0, Math.min(max, b) - Math.max(min, a)) / (b - a);
    case "exponential": {
      const lower = Math.max(0, min);
      return max <= lower ? 0 : Math.exp(-lambda * lower) * -Math.expm1(-lambda * (max - lower));
    }
    case "binomial": {
      if (min <= 0 && max >= n) return 1;
      let total = 0;
      for (let k = Math.max(0, Math.ceil(min)); k <= Math.min(n, Math.floor(max)); k++) {
        total += binomialPMF(k, n, p);
      }
      return clampProbability(total);
    }
  }
}

export function getDistributionRange(type: DistributionType, params: DistributionParams): Range {
  switch (type) {
    case "normal":
      return { min: params.mu - 4 * params.sigma, max: params.mu + 4 * params.sigma };
    case "uniform":
      return { min: params.a - 0.5, max: params.b + 0.5 };
    case "exponential":
      return { min: 0, max: 5 / params.lambda };
    case "binomial":
      return { min: -1, max: params.n + 1 };
  }
}

export function getDefaultInterval(
  type: DistributionType,
  params: DistributionParams,
  sigmaWidth: 1 | 2 | 3
): Range {
  switch (type) {
    case "normal":
      return {
        min: params.mu - sigmaWidth * params.sigma,
        max: params.mu + sigmaWidth * params.sigma,
      };
    case "uniform":
      return { min: params.a, max: (params.a + params.b) / 2 };
    case "exponential":
      return { min: 0, max: 1 / params.lambda };
    case "binomial": {
      const center = params.n * params.p;
      const spread = Math.sqrt(center * (1 - params.p));
      return {
        min: Math.max(0, Math.round(center - spread)),
        max: Math.min(params.n, Math.round(center + spread)),
      };
    }
  }
}

function uniformDensityPoints(params: DistributionParams, { min, max }: Range): Point[] {
  const { a, b } = params;
  const points: Point[] = [{ x: min, y: min > a && min < b ? uniformPDF(min, a, b) : 0 }];
  const height = 1 / (b - a);
  if (a >= min && a <= max) points.push({ x: a, y: 0 }, { x: a, y: height });
  if (b >= min && b <= max) points.push({ x: b, y: height }, { x: b, y: 0 });
  points.push({ x: max, y: max > a && max < b ? height : 0 });
  return points;
}

export function getDistributionPoints(
  type: DistributionType,
  params: DistributionParams,
  range: Range,
  count: number,
  measure: DistributionMeasure = "density"
): Point[] {
  if (type === "binomial") {
    if (measure === "density") {
      return Array.from({ length: params.n + 1 }, (_, x) => ({
        x,
        y: binomialPMF(x, params.n, params.p),
      }));
    }

    const first = Math.max(0, Math.ceil(range.min));
    const last = Math.min(params.n, Math.floor(range.max));
    let cumulative = distributionValue(type, params, first - 1, measure);
    const points: Point[] = [{ x: range.min, y: cumulative }];
    for (let x = first; x <= last; x++) {
      points.push({ x, y: cumulative });
      cumulative =
        x === params.n ? 1 : clampProbability(cumulative + binomialPMF(x, params.n, params.p));
      points.push({ x, y: cumulative });
    }
    points.push({ x: range.max, y: cumulative });
    return points;
  }

  if (type === "uniform") {
    if (measure === "density") return uniformDensityPoints(params, range);
    return [range.min, params.a, params.b, range.max]
      .filter((x) => x >= range.min && x <= range.max)
      .map((x) => ({ x, y: distributionValue(type, params, x, measure) }));
  }

  const local = getDistributionRange(type, params);
  if (measure === "cumulative") {
    if (type === "normal") {
      local.min = params.mu - 8 * params.sigma;
      local.max = params.mu + 8 * params.sigma;
    } else {
      local.max = 20 / params.lambda;
    }
  }
  const step = (local.max - local.min) / count;
  const samples = Array.from({ length: count + 1 }, (_, i) => local.min + i * step);
  const xs = [range.min, ...samples.filter((x) => x > range.min && x < range.max), range.max];
  const points = xs.map((x) => ({ x, y: distributionValue(type, params, x, measure) }));
  if (type === "exponential" && measure === "density" && range.min < 0 && range.max >= 0) {
    points.splice(xs.indexOf(0), 0, { x: 0, y: 0 });
  }
  return points;
}

export function getDistributionMoments(
  type: DistributionType,
  { mu, sigma, a, b, lambda, n, p }: DistributionParams
) {
  switch (type) {
    case "normal":
      return { mean: mu, variance: sigma ** 2 };
    case "uniform":
      return { mean: (a + b) / 2, variance: (b - a) ** 2 / 12 };
    case "exponential":
      return { mean: 1 / lambda, variance: 1 / (lambda * lambda) };
    case "binomial":
      return { mean: n * p, variance: n * p * (1 - p) };
  }
}

export function formatDistributionNumber(value: number): string {
  return String(Number(value.toPrecision(5)));
}

export function formatIntervalProbability(
  type: DistributionType,
  params: DistributionParams,
  { min, max }: Range
): string {
  const support =
    type === "normal"
      ? { min: -Infinity, max: Infinity }
      : type === "exponential"
        ? { min: 0, max: Infinity }
        : type === "uniform"
          ? { min: params.a, max: params.b }
          : { min: params.p === 1 ? params.n : 0, max: params.p === 0 ? 0 : params.n };
  const lower = Math.max(min, support.min);
  const upper = Math.min(max, support.max);
  const canHaveMass = type === "binomial" ? Math.ceil(lower) <= Math.floor(upper) : lower < upper;
  const coversSupport = min <= support.min && max >= support.max;
  const probability = intervalProbability(type, params, { min, max });
  const percent = probability * 100;
  if (percent === 0 && canHaveMass) return "<0.005%";
  if (percent > 0 && percent < 0.005) return `${percent.toExponential(2)}%`;
  if (percent >= 99.995 && !coversSupport) return ">99.99%";
  return `${percent.toFixed(2)}%`;
}
