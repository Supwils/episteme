export type BeamPoint = { x: number; shear: number; moment: number };
export type BeamLoads = {
  point?: { forceKn: number; positionM: number };
  uniform?: { intensityKnPerM: number; startM: number; endM: number };
};

export function solveBeam(spanM: number, loads: BeamLoads) {
  const span = Math.max(spanM, 0.1);
  const alongBeam = (position: number) => Math.min(Math.max(position, 0), span);
  const point = loads.point;
  const position = alongBeam(point?.positionM ?? 0);
  const force = point?.forceKn ?? 0;
  const uniform = loads.uniform;
  const start = alongBeam(uniform?.startM ?? 0);
  const end = Math.max(start, alongBeam(uniform?.endM ?? 0));
  const intensity = uniform?.intensityKnPerM ?? 0;
  const patchLength = end - start;
  const patchForce = patchLength * intensity;
  const rightKn = (force * position + patchForce * (start + patchLength / 2)) / span;
  const leftKn = force + patchForce - rightKn;

  function at(xM: number) {
    const x = alongBeam(xM);
    const loadedLength = Math.max(0, Math.min(x - start, patchLength));
    const accumulated = intensity * loadedLength;
    const shearBefore = leftKn - accumulated - (x > position ? force : 0);
    return {
      x,
      moment:
        x === 0 || x === span
          ? 0
          : leftKn * x -
            force * Math.max(0, x - position) -
            accumulated * (x - start - loadedLength / 2),
      shearLeft: x === 0 ? 0 : shearBefore,
      shearRight: x === span ? 0 : shearBefore - (x === position ? force : 0),
    };
  }

  const breakpoints = [
    ...new Set([0, span, ...(force ? [position] : []), ...(patchForce ? [start, end] : [])]),
  ].sort((a, b) => a - b);
  const cuts = breakpoints.map(at);
  let peak = cuts[0]!;
  // Between load boundaries the shear is linear. Its zero is the exact
  // stationary point for the quadratic moment on that interval.
  cuts.forEach((right, index) => {
    if (right.moment > peak.moment) peak = right;
    const left = cuts[index - 1];
    if (!left || left.shearRight <= 0 || right.shearLeft >= 0) return;
    const fraction = left.shearRight / (left.shearRight - right.shearLeft);
    const zeroShear = at(left.x + fraction * (right.x - left.x));
    if (zeroShear.moment >= peak.moment) peak = zeroShear;
  });

  return {
    at,
    cuts,
    span,
    leftKn,
    rightKn,
    patchForce,
    maxMomentKnm: peak.moment,
    maxMomentXm: peak.x,
  };
}

export function beamReactions(
  loadKn: number,
  spanM: number,
  positionM: number
): { leftKn: number; rightKn: number } {
  const { leftKn, rightKn } = solveBeam(spanM, { point: { forceKn: loadKn, positionM } });
  return { leftKn, rightKn };
}

export function beamDiagram(
  loadKn: number,
  spanM: number,
  positionM: number,
  samples = 41
): {
  points: BeamPoint[];
  maxMomentKnm: number;
  maxMomentXm: number;
  leftKn: number;
  rightKn: number;
} {
  const beam = solveBeam(spanM, { point: { forceKn: loadKn, positionM } });
  const pos = Math.min(Math.max(positionM, 0), beam.span);
  const count = Number.isFinite(samples) ? Math.max(2, Math.floor(samples)) : 41;
  const xs = Array.from({ length: count }, (_, i) => (beam.span * i) / (count - 1));
  if (!xs.some((x) => Math.abs(x - pos) < 1e-9)) xs.push(pos);
  xs.sort((a, b) => a - b);
  const points = xs.map((x) => ({
    x,
    // Legacy point-load chart uses 0 at the load itself to encode a jump.
    shear: x < pos - 1e-9 ? beam.leftKn : x > pos + 1e-9 ? -beam.rightKn : 0,
    moment: beam.at(x).moment,
  }));
  const { maxMomentKnm, maxMomentXm, leftKn, rightKn } = beam;
  return { points, maxMomentKnm, maxMomentXm, leftKn, rightKn };
}

export const TEACHING_ALLOWABLE_MOMENT_KNM = 180;
