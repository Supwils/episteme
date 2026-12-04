import { describe, expect, it } from "vitest";
import { chemistryLabInvite } from "../article-lab-invites";
import { clampQuotient, direction, drivingForce, reversibleReaction } from "../equilibrium";

describe("reaction quotient against the equilibrium constant", () => {
  it("treats Q = K as equilibrium", () => {
    expect(direction(1, 1)).toBe("equilibrium");
    expect(drivingForce(1, 1)).toBe(0);
  });

  it("points a quotient above K back toward reactants", () => {
    expect(direction(2, 1)).toBe("reactants");
    expect(drivingForce(2, 1)).toBeLessThan(0);
    expect(drivingForce(2, 1)).toBeCloseTo(Math.log(0.5), 12);
  });

  it("points a quotient below K toward products", () => {
    expect(direction(0.5, 1)).toBe("products");
    expect(drivingForce(0.5, 1)).toBeGreaterThan(0);
    expect(drivingForce(0.5, 1)).toBeCloseTo(Math.log(2), 12);
  });

  it("clamps non-finite and out-of-range dials before the logarithm", () => {
    expect(clampQuotient(Number.NaN)).toBe(0.1);
    expect(clampQuotient(Number.POSITIVE_INFINITY)).toBe(10);
    expect(clampQuotient(Number.NEGATIVE_INFINITY)).toBe(0.1);
    expect(clampQuotient(0)).toBe(0.1);
    expect(clampQuotient(40)).toBe(10);
    expect(direction(Number.POSITIVE_INFINITY, 1)).toBe("reactants");
    expect(drivingForce(Number.POSITIVE_INFINITY, 1)).toBeLessThan(0);
    expect(direction(Number.NEGATIVE_INFINITY, 1)).toBe("products");
    expect(drivingForce(Number.NaN, Number.NaN)).toBe(0);
    expect(Number.isFinite(drivingForce(0, Number.NEGATIVE_INFINITY))).toBe(true);
  });

  it("treats a negligible log ratio as equilibrium even when Q is slightly larger", () => {
    const q = Math.exp(1e-12);
    expect(q).toBeGreaterThan(1);
    expect(Math.abs(Math.log(q / 1))).toBeLessThan(1e-9);
    expect(direction(q, 1)).toBe("equilibrium");
  });
});

describe("chemistry lab invite", () => {
  it("points the equilibrium and thermodynamics articles at the schematic", () => {
    expect(chemistryLabInvite("concepts", "chemical-equilibrium")).toEqual({
      href: "/chemistry/equilibrium-lab",
      label: "化学平衡与速率",
      tease: "比较净反应方向，再看正逆反应共同加快时，组成怎样趋近同一个平衡。",
    });
    expect(chemistryLabInvite("concepts", "chemical-thermodynamics")?.href).toBe(
      "/chemistry/equilibrium-lab"
    );
    expect(chemistryLabInvite("concepts", "acids-and-bases")).toBeNull();
  });
});

describe("closed reversible reaction", () => {
  it("preserves total quantity and approaches the same equilibrium from either side", () => {
    for (const q of [0.1, 10]) {
      const baseline = reversibleReaction(q, 2, 1);
      const faster = reversibleReaction(q, 2, 4);
      expect(baseline.equilibriumProduct).toBeCloseTo(2 / 3, 14);
      expect(faster.equilibriumProduct).toBe(baseline.equilibriumProduct);
      expect(faster.forwardConstant / faster.reverseConstant).toBeCloseTo(2, 13);
      expect(faster.timeToFivePercent).toBeCloseTo(baseline.timeToFivePercent / 4, 14);
      for (const time of [0, 0.1, 0.5, 1, 10, 60]) {
        const slow = baseline.at(time);
        const fast = faster.at(time);
        expect(fast.reactant + fast.product).toBe(1);
        expect(Math.abs(fast.product - baseline.equilibriumProduct)).toBeLessThanOrEqual(
          Math.abs(slow.product - baseline.equilibriumProduct)
        );
        expect(Math.sign(fast.forward - fast.reverse)).not.toBe(Math.sign(q - 2));
      }
    }
  });

  it("keeps both rates nonzero and equal in dynamic equilibrium", () => {
    const reaction = reversibleReaction(2, 2, 3);
    expect(reaction.timeToFivePercent).toBe(0);
    expect(reaction.at(6).product).toBe(reaction.at(0).product);
    expect(reaction.at(6).forward).toBeGreaterThan(0);
    expect(reaction.at(6).forward).toBeCloseTo(reaction.at(6).reverse, 14);
  });
});
