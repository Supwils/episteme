import { describe, expect, it } from "vitest";
import { GRID_BASE_MVA, lineStroke, solveDcPowerFlow, TEACHING_LINES } from "../dc-power-flow";
import { solveLinear } from "../linear-solve";

describe("solveLinear", () => {
  it("solves a small identity system", () => {
    expect(
      solveLinear(
        [
          [2, 0],
          [0, 4],
        ],
        [2, 8]
      )
    ).toEqual([1, 2]);
  });
});

describe("solveDcPowerFlow", () => {
  it("keeps generation equal to load via the slack bus", () => {
    const result = solveDcPowerFlow({
      thermalMw: 70,
      windMw: 25,
      cityMw: 55,
      industryMw: 40,
    });
    const specified = 70 + 25 - 55 - 40;
    expect(result.slackMw + specified).toBeCloseTo(0, 8);
    expect(result.lineFlows).toHaveLength(6);
  });

  it("overloads a corridor when remote wind and industry rise together", () => {
    const calm = solveDcPowerFlow({
      thermalMw: 80,
      windMw: 10,
      cityMw: 50,
      industryMw: 30,
    });
    const stressed = solveDcPowerFlow({
      thermalMw: 20,
      windMw: 90,
      cityMw: 40,
      industryMw: 80,
    });
    expect(calm.overloadCount).toBe(0);
    expect(stressed.overloadCount).toBeGreaterThan(0);
  });

  it("computes per-unit angle differences even though branch flows are shown in MW", () => {
    const result = solveDcPowerFlow({ thermalMw: 70, windMw: 25, cityMw: 55, industryMw: 40 });
    expect(Math.max(...result.anglesRad.map(Math.abs))).toBeLessThan(0.2);
    for (const branch of result.lineFlows) {
      const line = TEACHING_LINES.find(({ id }) => id === branch.id)!;
      const difference = result.anglesRad[branch.from]! - result.anglesRad[branch.to]!;
      expect(difference).toBeCloseTo((branch.mw / GRID_BASE_MVA) * line.reactance, 12);
    }
    expect(lineStroke(1)).not.toBe(lineStroke(1.001));
  });

  it("balances each bus with all valid single-line teaching scenarios", () => {
    const input = { thermalMw: 70, windMw: 25, cityMw: 55, industryMw: 40 };
    const baseline = solveDcPowerFlow(input);
    for (const line of TEACHING_LINES) {
      const updated = solveDcPowerFlow(input, line.id);
      expect(updated.lineFlows).toHaveLength(5);
      expect(updated.lineFlows.some(({ id }) => id === line.id)).toBe(false);
      expect(updated.slackMw).toBe(baseline.slackMw);
      expect(
        updated.lineFlows.some(
          ({ id, mw }) => Math.abs(baseline.lineFlows.find((row) => row.id === id)!.mw - mw) > 0.1
        )
      ).toBe(true);
      const net = [0, 0, 0, 0, 0];
      for (const { from, to, mw } of updated.lineFlows) {
        net[from]! += mw;
        net[to]! -= mw;
      }
      [updated.slackMw, 70, -55, -40, 25].forEach((mw, bus) =>
        expect(net[bus]).toBeCloseTo(mw, 10)
      );
    }
  });
});
