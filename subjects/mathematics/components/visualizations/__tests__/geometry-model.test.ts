import { describe, expect, it } from "vitest";
import { buildGeometryPreset, PRESETS, type Preset } from "../geometry-model";

describe("geometry preset models", () => {
  it.each(Object.keys(PRESETS) as Preset[])(
    "%s is deterministic and only references points in its frame",
    (preset) => {
      const steps = buildGeometryPreset(preset);
      expect(buildGeometryPreset(preset)).toEqual(steps);
      for (const step of steps) {
        const ids = new Set(step.points.map((point) => point.id));
        expect(ids.size).toBe(step.points.length);
        for (const line of step.lines) {
          expect(ids.has(line.p1)).toBe(true);
          expect(ids.has(line.p2)).toBe(true);
        }
        for (const circle of step.circles) expect(ids.has(circle.center)).toBe(true);
        for (const arc of step.angles) expect(ids.has(arc.vertex)).toBe(true);
      }
    }
  );
});
