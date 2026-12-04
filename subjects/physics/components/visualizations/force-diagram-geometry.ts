export type DiagramPoint = { x: number; y: number };
export type ForceVector = { magnitude: number; angle: number };

type MotionLimits = { minX: number; maxX: number; minY: number; maxY: number };

export const DIAGRAM_WIDTH = 800;
export const DIAGRAM_HEIGHT = 500;
export const FORCE_LABEL_LINE_HEIGHT = 14;

const FORCE_SCALE = 0.8;
const LABEL_OFFSET = 18;
const LABEL_HALF_WIDTH = 32;
const LABEL_VERTICAL_PADDING = 10;
const MAX_DRIFT = 120;

export function degToRad(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

export function getArrowGeometry({ magnitude, angle }: ForceVector) {
  const radians = degToRad(angle);
  const dx = Math.cos(radians);
  const dy = Math.sin(radians);
  const length = magnitude * FORCE_SCALE;
  return {
    radians,
    tipX: dx * length,
    tipY: dy * length,
    labelX: dx * (length + LABEL_OFFSET),
    labelY: dy * (length + LABEL_OFFSET),
  };
}

export function getMotionLimits(
  origin: DiagramPoint,
  vectors: readonly ForceVector[],
  minDriftY = -MAX_DRIFT
): MotionLimits {
  const limits = { minX: -MAX_DRIFT, maxX: MAX_DRIFT, minY: minDriftY, maxY: MAX_DRIFT };
  for (const vector of vectors) {
    const { labelX, labelY } = getArrowGeometry(vector);
    const x = origin.x + labelX;
    const y = origin.y + labelY;
    limits.minX = Math.max(limits.minX, LABEL_HALF_WIDTH - x);
    limits.maxX = Math.min(limits.maxX, DIAGRAM_WIDTH - LABEL_HALF_WIDTH - x);
    limits.minY = Math.max(limits.minY, LABEL_VERTICAL_PADDING - y);
    limits.maxY = Math.min(
      limits.maxY,
      DIAGRAM_HEIGHT - LABEL_VERTICAL_PADDING - FORCE_LABEL_LINE_HEIGHT - y
    );
  }
  return limits;
}

export function fitMotionOffset(offset: DiagramPoint, limits: MotionLimits): DiagramPoint {
  const horizontalLimit = offset.x < 0 ? limits.minX : limits.maxX;
  const verticalLimit = offset.y < 0 ? limits.minY : limits.maxY;
  // Clamp the distance along the motion vector so sliding stays on the incline.
  const fit = Math.min(
    1,
    offset.x === 0 ? 1 : horizontalLimit / offset.x,
    offset.y === 0 ? 1 : verticalLimit / offset.y
  );
  return { x: offset.x * fit, y: offset.y * fit };
}
