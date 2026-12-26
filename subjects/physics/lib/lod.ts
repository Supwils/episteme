import type { QualityTier } from "@/subjects/physics/lib/quality";

/**
 * Particle count multiplier based on quality tier.
 * Returns a fraction (0..1) that callers should use to scale down
 * particle arrays on lower-end devices.
 *
 *   high   → 1.0  (full particle count)
 *   medium → 0.5  (50% particles)
 *   low    → 0.15 (15% particles)
 */
export function getParticleScale(tier: QualityTier): number {
  switch (tier) {
    case "high":
      return 1.0;
    case "medium":
      return 0.5;
    case "low":
      return 0.15;
  }
}

/**
 * Subsample a Float32Array of positions (stride 3) by a scale factor.
 * Returns a new typed array containing only `ceil(count * scale)` points.
 * The selection is deterministic (uniform stride sampling).
 */
export function subsamplePositions(positions: Float32Array, scale: number): Float32Array {
  if (scale >= 1) return positions;
  const totalPoints = positions.length / 3;
  const keep = Math.max(1, Math.ceil(totalPoints * scale));
  if (keep >= totalPoints) return positions;
  const out = new Float32Array(keep * 3);
  const stride = totalPoints / keep;
  for (let i = 0; i < keep; i++) {
    const srcIdx = Math.floor(i * stride);
    out[i * 3] = positions[srcIdx * 3]!;
    out[i * 3 + 1] = positions[srcIdx * 3 + 1]!;
    out[i * 3 + 2] = positions[srcIdx * 3 + 2]!;
  }
  return out;
}

/**
 * Subsample a stride-1 Float32Array (e.g. per-point sizes, temps)
 * by a scale factor. Returns a new array of `ceil(length * scale)` elements.
 * The selection is deterministic (uniform stride sampling).
 */
export function subsample1(arr: Float32Array, scale: number): Float32Array {
  if (scale >= 1) return arr;
  const keep = Math.max(1, Math.ceil(arr.length * scale));
  if (keep >= arr.length) return arr;
  const out = new Float32Array(keep);
  const stride = arr.length / keep;
  for (let i = 0; i < keep; i++) {
    out[i] = arr[Math.floor(i * stride)]!;
  }
  return out;
}
