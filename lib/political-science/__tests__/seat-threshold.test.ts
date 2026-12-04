import { describe, expect, it } from "vitest";
import { politicalScienceLabInvite } from "../article-lab-invites";
import { compareBallot, seatThreshold, vetoGate } from "../seat-threshold";

describe("seat and veto counts", () => {
  it("puts the simple line at 51 and the two-thirds line at 67 when N is 100", () => {
    const row = seatThreshold(100, 0);
    expect(row.simpleLine).toBe(51);
    expect(row.twoThirdsLine).toBe(67);
    expect(row.simplePasses).toBe(false);
    expect(row.twoThirdsPasses).toBe(false);
  });

  it("lets 66 clear a simple majority and miss two thirds", () => {
    const row = seatThreshold(100, 66);
    expect(row.yes).toBe(66);
    expect(row.simplePasses).toBe(true);
    expect(row.twoThirdsPasses).toBe(false);
  });

  it("lets 67 clear both lines", () => {
    const row = seatThreshold(100, 67);
    expect(row.simplePasses).toBe(true);
    expect(row.twoThirdsPasses).toBe(true);
  });

  it("blocks a bill unless every veto player agrees", () => {
    expect(vetoGate(3, 2)).toEqual({ players: 3, agreed: 2, passes: false });
    expect(vetoGate(3, 3)).toEqual({ players: 3, agreed: 3, passes: true });
  });

  it("counts the same yes votes against three distinct denominators", () => {
    const result = compareBallot({ seats: 100, present: 75, abstained: 15, yes: 40 });
    expect(result.hasQuorum).toBe(true);
    expect(result.no).toBe(20);
    expect(result.absent).toBe(25);
    expect(
      result.bases.map(({ count, lines }) => [
        count,
        lines?.simpleLine,
        lines?.twoThirdsLine,
        lines?.simplePasses,
        lines?.twoThirdsPasses,
      ])
    ).toEqual([
      [100, 51, 67, false, false],
      [75, 38, 50, true, false],
      [60, 31, 40, true, true],
    ]);
  });

  it("handles lack of quorum, abstentions without votes, and no attendance", () => {
    const noQuorum = compareBallot({ seats: 100, present: 45, abstained: 5, yes: 37 });
    expect(noQuorum.hasQuorum).toBe(false);
    expect(noQuorum.quorum).toBe(51);
    expect(noQuorum.bases[2]?.lines?.twoThirdsPasses).toBe(true);
    const abstain = compareBallot({ seats: 100, present: 75, abstained: 75, yes: 40 });
    expect(abstain.yes).toBe(0);
    expect(abstain.bases[2]?.lines).toBeNull();
    const absent = compareBallot({ seats: 100, present: 0, abstained: 75, yes: 40 });
    expect(absent).toMatchObject({ present: 0, abstained: 0, yes: 0, absent: 100 });
    expect(absent.bases[1]?.lines).toBeNull();
  });
});

describe("political science lab invite", () => {
  it("points the two articles at the lab and ignores an unrelated slug", () => {
    const invite = {
      href: "/political-science/seat-threshold-lab",
      label: "席位与否决示意",
      tease: "用同一组票比较席位、出席和实投三种分母，再试验全体同意的否决规则。",
    };
    expect(politicalScienceLabInvite("concepts", "checks-and-balances")).toEqual(invite);
    expect(politicalScienceLabInvite("concepts", "accountability")).toEqual(invite);
    expect(politicalScienceLabInvite("institutions", "electoral-systems")).toBeNull();
  });
});
