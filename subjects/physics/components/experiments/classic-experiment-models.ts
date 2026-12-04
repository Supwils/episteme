export const RUTHERFORD = {
  energyMeV: 5,
  nuclearCharge: 79,
  alphaCharge: 2,
  coulombMeVFm: 1.43996455,
  widthFm: 6000,
} as const;

export function coulombLengthFm(energyMeV: number = RUTHERFORD.energyMeV): number {
  return (
    (RUTHERFORD.coulombMeVFm * RUTHERFORD.nuclearCharge * RUTHERFORD.alphaCharge) / (2 * energyMeV)
  );
}

export function scatteringAngle(impactFm: number, energyMeV?: number): number {
  return 2 * Math.atan2(coulombLengthFm(energyMeV), Math.abs(impactFm));
}

export function scatteringClass(
  impactFm: number,
  energyMeV?: number
): "passed" | "scattered" | "reflected" {
  const angle = scatteringAngle(impactFm, energyMeV);
  if (angle > Math.PI / 2) return "reflected";
  return angle >= (5 * Math.PI) / 180 ? "scattered" : "passed";
}

/** Repulsive Coulomb hyperbola; velocities are in units of the incident speed. */
export function coulombState(impactFm: number, anomaly: number, energyMeV?: number) {
  const a = coulombLengthFm(energyMeV);
  const b = Math.abs(impactFm);
  const sign = impactFm < 0 ? -1 : 1;
  const eccentricity = Math.hypot(1, b / a);
  const periapsis = Math.PI / 2 + Math.atan2(a, b);
  const c = Math.cos(periapsis);
  const s = Math.sin(periapsis);
  const along = a * (eccentricity + Math.cosh(anomaly));
  const across = b * Math.sinh(anomaly);
  const clock = a * (eccentricity * Math.cosh(anomaly) + 1);
  return {
    x: along * c - across * s,
    y: sign * (along * s + across * c),
    vx: -(a * Math.sinh(anomaly) * c - b * Math.cosh(anomaly) * s) / clock,
    vy: (-sign * (a * Math.sinh(anomaly) * s + b * Math.cosh(anomaly) * c)) / clock,
    time: a * (eccentricity * Math.sinh(anomaly) + anomaly),
  };
}

export type ScatteringPoint = { x: number; y: number; time: number };
export type ScatteringPath = { points: ScatteringPoint[]; duration: number };

export function rutherfordPath(
  impactFm: number,
  aspect: number,
  energyMeV?: number,
  widthFm: number = RUTHERFORD.widthFm
): ScatteringPath {
  const limit = Math.asinh((2 * widthFm) / Math.hypot(coulombLengthFm(energyMeV), impactFm));
  const points: ScatteringPoint[] = [];
  let initialClock = 0;
  for (let i = 0; i <= 480; i++) {
    const state = coulombState(impactFm, limit * (1 - (2 * i) / 480), energyMeV);
    const x = 0.59 + state.x / widthFm;
    const y = 0.5 + (state.y / widthFm) * aspect;
    const inside = x >= 0.06 && x <= 1.02 && y >= -0.02 && y <= 1.02;
    if (!inside) {
      if (points.length) break;
      continue;
    }
    if (!points.length) initialClock = state.time;
    // The display clock is deliberately rescaled, not a flight-time measurement.
    points.push({ x, y, time: (initialClock - state.time) / (widthFm * 0.4) });
  }
  return { points, duration: points.at(-1)?.time ?? 0 };
}

export const TORSION = {
  gravitationalConstant: 6.6743e-11,
  smallMassKg: 0.02,
  largeMassKg: 1.5,
  armM: 0.1,
  separationM: 0.05,
  stiffness: 1.1e-6,
  visualGain: 1000,
  timeGain: 20,
  approachSeconds: 3,
  endSeconds: 18,
} as const;

export type TorsionGeometry = { largeMassKg: number; separationM: number };

export function torsionResponse(displaySeconds: number, geometry: TorsionGeometry = TORSION) {
  const { largeMassKg, separationM } = geometry;
  const { armM, smallMassKg, gravitationalConstant } = TORSION;
  const inertia = 2 * smallMassKg * armM ** 2;
  const distantSeparation = Math.hypot(2 * armM, separationM);
  const nearForce = (gravitationalConstant * smallMassKg * largeMassKg) / separationM ** 2;
  // The tangential component from the other source mass produces opposing torque.
  const opposingFraction = (separationM / distantSeparation) ** 3;
  const torque = 2 * armM * nearForce * (1 - opposingFraction);
  const equilibrium = torque / TORSION.stiffness;
  const omega = Math.sqrt(TORSION.stiffness / inertia);
  const physicalTime = Math.max(0, displaySeconds - TORSION.approachSeconds) * TORSION.timeGain;
  const scaledTime = omega * physicalTime;
  const angle = equilibrium * (1 - (1 + scaledTime) * Math.exp(-scaledTime));
  return { angle, equilibrium, nearForce, opposingFraction, torque, inertia, omega, physicalTime };
}
