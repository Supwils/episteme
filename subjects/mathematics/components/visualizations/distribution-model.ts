export type DistributionType = "normal" | "uniform" | "exponential" | "binomial";

export function normalPDF(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * z * z);
}

export function uniformPDF(x: number, a: number, b: number): number {
  if (x < a || x > b) return 0;
  return 1 / (b - a);
}

export function exponentialPDF(x: number, lambda: number): number {
  if (x < 0) return 0;
  return lambda * Math.exp(-lambda * x);
}

export function binomialPMF(k: number, n: number, p: number): number {
  if (k < 0 || k > n) return 0;
  const logComb = logFactorial(n) - logFactorial(k) - logFactorial(n - k);
  const result = Math.exp(logComb + k * Math.log(p) + (n - k) * Math.log(1 - p));
  return isFinite(result) ? result : 0;
}

export function logFactorial(n: number): number {
  let result = 0;
  for (let i = 2; i <= n; i++) result += Math.log(i);
  return result;
}

export function normalCDF(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

export function erf(x: number): number {
  const a1 = 0.254829592,
    a2 = -0.284496736,
    a3 = 1.421413741,
    a4 = -1.453152027,
    a5 = 1.061405429;
  const p = 0.3275911;
  const sign = x < 0 ? -1 : 1;
  const t = 1 / (1 + p * Math.abs(x));
  const y = 1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return sign * y;
}

export type Range = { min: number; max: number };

export function getDistributionRange(type: DistributionType, params: DistributionParams): Range {
  switch (type) {
    case "normal":
      return { min: params.mu - 4 * params.sigma, max: params.mu + 4 * params.sigma };
    case "uniform":
      return { min: params.a - 0.5, max: params.b + 0.5 };
    case "exponential":
      return { min: 0, max: 5 / params.lambda };
    case "binomial":
      return { min: 0, max: params.n };
  }
}

export function getDistributionPoints(
  type: DistributionType,
  params: DistributionParams,
  range: Range,
  count: number
): { x: number; y: number }[] {
  const points: { x: number; y: number }[] = [];
  const step = (range.max - range.min) / count;

  if (type === "binomial") {
    for (let k = 0; k <= params.n; k++) {
      points.push({ x: k, y: binomialPMF(k, params.n, params.p) });
    }
    return points;
  }

  for (let i = 0; i <= count; i++) {
    const x = range.min + i * step;
    let y: number;
    switch (type) {
      case "normal":
        y = normalPDF(x, params.mu, params.sigma);
        break;
      case "uniform":
        y = uniformPDF(x, params.a, params.b);
        break;
      case "exponential":
        y = exponentialPDF(x, params.lambda);
        break;
      default:
        y = 0;
    }
    points.push({ x, y });
  }
  return points;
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

export function updateDistributionParameter<K extends keyof DistributionParams>(
  previous: DistributionParams,
  key: K,
  value: DistributionParams[K]
): DistributionParams {
  const next = { ...previous, [key]: value };
  // Both endpoints belong to one interval; changing one cannot leave an empty support.
  if (key === "a" && next.b < next.a + 0.1) next.b = Math.round((next.a + 0.1) * 10) / 10;
  if (key === "b" && next.a > next.b - 0.1) next.a = Math.round((next.b - 0.1) * 10) / 10;
  return next;
}

export function getDistributionSummary(activeType: DistributionType, params: DistributionParams) {
  switch (activeType) {
    case "normal": {
      const { mu, sigma } = params;
      const p1 = normalCDF(mu + sigma, mu, sigma) - normalCDF(mu - sigma, mu, sigma);
      const p2 = normalCDF(mu + 2 * sigma, mu, sigma) - normalCDF(mu - 2 * sigma, mu, sigma);
      const p3 = normalCDF(mu + 3 * sigma, mu, sigma) - normalCDF(mu - 3 * sigma, mu, sigma);
      return [
        {
          label: `P(${(mu - sigma).toFixed(1)} < X < ${(mu + sigma).toFixed(1)})`,
          value: (p1 * 100).toFixed(2) + "%",
        },
        {
          label: `P(${(mu - 2 * sigma).toFixed(1)} < X < ${(mu + 2 * sigma).toFixed(1)})`,
          value: (p2 * 100).toFixed(2) + "%",
        },
        {
          label: `P(${(mu - 3 * sigma).toFixed(1)} < X < ${(mu + 3 * sigma).toFixed(1)})`,
          value: (p3 * 100).toFixed(2) + "%",
        },
      ];
    }
    case "uniform": {
      const { a, b } = params;
      const mean = (a + b) / 2;
      const variance = (b - a) ** 2 / 12;
      return [
        { label: "均值 E[X]", value: mean.toFixed(3) },
        { label: "方差 Var(X)", value: variance.toFixed(3) },
        { label: "P(a < X < (a+b)/2)", value: "50.00%" },
      ];
    }
    case "exponential": {
      const { lambda } = params;
      return [
        { label: "均值 E[X]", value: (1 / lambda).toFixed(3) },
        { label: "方差 Var(X)", value: (1 / (lambda * lambda)).toFixed(3) },
        {
          label: `P(X > ${(2 / lambda).toFixed(1)})`,
          value: (Math.exp(-2) * 100).toFixed(2) + "%",
        },
      ];
    }
    case "binomial": {
      const { n, p } = params;
      return [
        { label: "均值 E[X]", value: (n * p).toFixed(2) },
        { label: "方差 Var(X)", value: (n * p * (1 - p)).toFixed(2) },
        { label: "标准差 σ", value: Math.sqrt(n * p * (1 - p)).toFixed(3) },
      ];
    }
  }
}
