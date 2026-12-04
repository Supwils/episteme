import { describe, expect, it } from "vitest";
import { artsLabInvite } from "../article-lab-invites";
import { perspectiveBox, towardVanishing, twoPointBox, type Point } from "../perspective";

describe("perspective", () => {
  it("moves a point toward the vanishing point", () => {
    const next = towardVanishing({ x: 0, y: 0 }, { x: 100, y: 0 }, 0.5);
    expect(next.x).toBeCloseTo(50);
    expect(next.y).toBeCloseTo(0);
  });

  it("builds a back face closer to the vanishing point than the front", () => {
    const box = perspectiveBox({ x: 200, y: 40 });
    const frontSpan = box.front[1]!.x - box.front[0]!.x;
    const backSpan = box.back[1]!.x - box.back[0]!.x;
    expect(backSpan).toBeLessThan(frontSpan);
  });

  it.each([20, 48, 70, 110])(
    "keeps both sets of edges on their vanishing rays at horizon %i",
    (horizon) => {
      const left = { x: 24, y: horizon };
      const right = { x: 210, y: horizon };
      const box = twoPointBox(left.x, right.x, horizon, 0.65);
      function expectCollinear(start: Point, end: Point, vanishing: Point) {
        const determinant =
          (end.x - start.x) * (vanishing.y - start.y) - (end.y - start.y) * (vanishing.x - start.x);
        expect(determinant).toBeCloseTo(0, 8);
      }

      for (const level of [0, 1] as const) {
        expectCollinear(box.near[level], box.left[level]!, left);
        expectCollinear(box.near[level], box.right[level]!, right);
        expectCollinear(box.left[level]!, box.far[level]!, right);
        expectCollinear(box.right[level]!, box.far[level]!, left);
      }
      for (const edge of Object.values(box)) {
        expect(edge[0]!.x).toBeCloseTo(edge[1]!.x, 8);
        expect(edge[0]!.y).toBeLessThan(edge[1]!.y);
      }
    }
  );
});

describe("article lab invites", () => {
  it("sends perspective articles to the vanishing-point lab", () => {
    expect(artsLabInvite("foundations", "perspective-and-space").href).toBe(
      "/arts/perspective-lab"
    );
    expect(artsLabInvite("media", "painting-media").href).toBe("/arts/pigment-profile");
    expect(artsLabInvite("architecture", "building-as-structure").href).toBe(
      "/arts/space-explorer"
    );
  });
});
