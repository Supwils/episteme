import { CORE_RADIUS, levelBand, levelHeight } from "@/lib/knowledge-geometry";
import { KNOWLEDGE_LEVELS } from "@/lib/knowledge-levels";

const SEGMENTS = 128;
const PLATEAU_HEIGHT = 1.02;

/** 山的侧影：从圆心走到山脚，每个台阶先平后直降。 */
function summitProfile(): [radius: number, height: number][] {
  const profile: [number, number][] = [
    [0, PLATEAU_HEIGHT],
    [CORE_RADIUS, PLATEAU_HEIGHT],
  ];
  for (const { id } of [...KNOWLEDGE_LEVELS].sort((a, b) => b.id - a.id)) {
    const band = levelBand(id);
    profile.push(
      [id === 5 ? CORE_RADIUS : band.inner, levelHeight(id)],
      [band.outer, levelHeight(id)]
    );
  }
  return profile;
}

/** 高度只随半径变化，所以把侧影绕中轴转一圈就是山体。渲染侧用双面，不依赖绕序。 */
export function summitTerrainMesh(): { positions: Float32Array; indices: Uint32Array } {
  const profile = summitProfile();
  const positions = new Float32Array(profile.length * SEGMENTS * 3);
  const indices: number[] = [];
  profile.forEach(([radius, height], ring) => {
    for (let step = 0; step < SEGMENTS; step++) {
      const angle = (step / SEGMENTS) * Math.PI * 2;
      const offset = (ring * SEGMENTS + step) * 3;
      positions[offset] = Math.sin(angle) * radius;
      positions[offset + 1] = height;
      positions[offset + 2] = -Math.cos(angle) * radius;
      if (ring === 0) continue;
      const next = (step + 1) % SEGMENTS;
      const inner = (ring - 1) * SEGMENTS;
      const outer = ring * SEGMENTS;
      indices.push(inner + step, outer + step, inner + next);
      indices.push(inner + next, outer + step, outer + next);
    }
  });
  return { positions, indices: Uint32Array.from(indices) };
}
