export type Point = { x: number; y: number };

export function towardVanishing(point: Point, vanishing: Point, depth: number): Point {
  return {
    x: point.x + (vanishing.x - point.x) * depth,
    y: point.y + (vanishing.y - point.y) * depth,
  };
}

export function perspectiveBox(
  vanishing: Point,
  depth = 0.45
): {
  front: Point[];
  back: Point[];
} {
  const front = [
    { x: 70, y: 70 },
    { x: 190, y: 70 },
    { x: 190, y: 150 },
    { x: 70, y: 150 },
  ];
  return { front, back: front.map((point) => towardVanishing(point, vanishing, depth)) };
}

export function twoPointBox(leftX: number, rightX: number, horizon: number, depth = 0.45) {
  const leftVanishing = { x: leftX, y: horizon };
  const rightVanishing = { x: rightX, y: horizon };
  const near = [
    { x: 130, y: 70 },
    { x: 130, y: 150 },
  ] as const;
  // Projective weights add along the two receding axes. This also constructs the
  // far corner when its upper face lies exactly on the horizon.
  const weight = depth / (1 - depth);
  const far = near.map((point) => ({
    x: (point.x + weight * (leftX + rightX)) / (1 + 2 * weight),
    y: (point.y + 2 * weight * horizon) / (1 + 2 * weight),
  }));
  return {
    near,
    left: near.map((point) => towardVanishing(point, leftVanishing, depth)),
    right: near.map((point) => towardVanishing(point, rightVanishing, depth)),
    far,
  };
}
