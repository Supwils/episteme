const NORMAL_SCALE = Math.sqrt(2 * Math.PI);
// Positive nodes and weights from the 10-point rule, NIST DLMF 3.5.T2.
const GAUSS_LEGENDRE = [
  [0.1488743389816312, 0.2955242247147529],
  [0.4333953941292472, 0.2692667193099964],
  [0.6794095682990244, 0.219086362515982],
  [0.8650633666889845, 0.1494513491505806],
  [0.9739065285171717, 0.06667134430868814],
] as const;

export function standardNormalDensity(z: number): number {
  return Math.exp(-0.5 * z * z) / NORMAL_SCALE;
}

function integralOfNormal(lower: number, upper: number): number {
  const halfWidth = (upper - lower) / 2;
  const center = lower + halfWidth;
  let sum = 0;
  for (const [node, weight] of GAUSS_LEGENDRE) {
    const offset = halfWidth * node;
    sum +=
      weight * (standardNormalDensity(center - offset) + standardNormalDensity(center + offset));
  }
  return halfWidth * sum;
}

function positiveUpperTail(z: number): number {
  if (z < 4) return 0.5 - integralOfNormal(0, z / 2) - integralOfNormal(z / 2, z);

  // The continued fraction for erfc in NIST DLMF 7.9.1 avoids subtraction near one.
  let fraction = 0;
  for (let i = 32; i > 0; i--) fraction = i / (z + fraction);
  return standardNormalDensity(z) / (z + fraction);
}

export function standardNormalSurvival(z: number): number {
  return z < 0 ? 1 - positiveUpperTail(-z) : positiveUpperTail(z);
}

export function standardNormalCDF(z: number): number {
  return standardNormalSurvival(-z);
}

export function standardNormalInterval(lower: number, upper: number): number {
  if (lower >= upper) return 0;
  if (upper - lower < 1) {
    const middle = lower + (upper - lower) / 2;
    return integralOfNormal(lower, middle) + integralOfNormal(middle, upper);
  }
  return lower >= 0
    ? standardNormalSurvival(lower) - standardNormalSurvival(upper)
    : standardNormalCDF(upper) - standardNormalCDF(lower);
}
