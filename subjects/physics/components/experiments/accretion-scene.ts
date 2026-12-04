import { seededRandom } from "@/lib/plates/random";

export const CENTRAL_MASK_RADIUS = 0.06;
const DISK_OUTER_RADIUS = 0.43;
const JET_START_DISTANCE = 0.085;
const JET_END_DISTANCE = 0.38;
const TWO_PI = 2 * Math.PI;

const random = seededRandom("black-hole-accretion");

export const backgroundStars = Array.from({ length: 80 }, () => ({
  x: random(),
  y: random(),
  opacity: 0.16 + random() * 0.4,
  size: 0.002 + random() * 0.003,
}));

export const diskParticles = Array.from({ length: 300 }, () => ({
  startAngle: random() * TWO_PI,
  initialProgress: random(),
  inwardTime: 8 + random() * 10,
  rotation: 0.11 + random() * 0.06,
  size: 0.004 + random() * 0.008,
  opacity: 0.35 + random() * 0.6,
  hue: 18 + random() * 26,
}));

export const jetParticles = Array.from({ length: 40 }, () => ({
  lateral: (random() - 0.5) * 0.13,
  initialProgress: random(),
  lifetime: 0.65 + random() * 0.65,
  size: 0.004 + random() * 0.006,
}));

/** Positions are relative to the shorter canvas dimension, regardless of its pixel size. */
export function diskParticleAt(particle: (typeof diskParticles)[number], seconds: number) {
  const progress = (particle.initialProgress + seconds / particle.inwardTime) % 1;
  const span = DISK_OUTER_RADIUS - CENTRAL_MASK_RADIUS;
  const radius = DISK_OUTER_RADIUS - span * progress;
  // Integrate an angular sketch speed proportional to 1/r along a linear inward path.
  const angle =
    particle.startAngle -
    (particle.rotation * particle.inwardTime * Math.log(radius / DISK_OUTER_RADIUS)) / span;
  const opacity = particle.opacity * Math.min(1, progress * 16, (1 - progress) * 14);

  return {
    x: radius * Math.cos(angle),
    y: radius * Math.sin(angle) * 0.4,
    proximity: progress,
    opacity,
  };
}

export function jetParticleAt(particle: (typeof jetParticles)[number], seconds: number) {
  const progress = (particle.initialProgress + seconds / particle.lifetime) % 1;
  return {
    x: particle.lateral * (0.1 + progress),
    distance: JET_START_DISTANCE + (JET_END_DISTANCE - JET_START_DISTANCE) * progress,
    size: particle.size * (1 - progress * 0.5),
    opacity: 0.6 * Math.min(1, progress * 12, (1 - progress) * 3),
  };
}
