"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

const FPS_SAMPLE_WINDOW_MS = 1500;

export type RendererSample = {
  fps?: number;
  pixelRatio: number;
  geometries: number;
  textures: number;
};

export function RendererSampler({ onSample }: { onSample: (sample: RendererSample) => void }) {
  const frameCount = useRef(0);
  const startedAt = useRef<number | null>(null);
  const sampled = useRef(false);
  const resourcesReported = useRef(false);

  useFrame(({ gl }) => {
    if (sampled.current) return;
    const now = performance.now();
    startedAt.current ??= now;
    frameCount.current += 1;
    // useFrame runs before drawing. The second callback can observe resources
    // from a completed frame; readiness must not depend on a minimum FPS.
    if (frameCount.current < 2) return;

    const elapsed = now - startedAt.current;
    sampled.current = elapsed >= FPS_SAMPLE_WINDOW_MS;
    if (resourcesReported.current && !sampled.current) return;
    resourcesReported.current = true;
    onSample({
      ...(sampled.current
        ? { fps: Math.round(((frameCount.current - 1) / (elapsed / 1000)) * 10) / 10 }
        : {}),
      pixelRatio: gl.getPixelRatio(),
      geometries: gl.info.memory.geometries,
      textures: gl.info.memory.textures,
    });
  });

  return null;
}
