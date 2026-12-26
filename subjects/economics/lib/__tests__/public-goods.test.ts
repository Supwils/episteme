import { describe, expect, it } from "vitest";
import { ENDOWMENT, playPublicGoods, type PublicGoodsRound } from "../public-goods";

function playMany(gift: number, fined: boolean, rounds: number): PublicGoodsRound {
  let last: PublicGoodsRound | undefined;
  for (let index = 0; index < rounds; index += 1) last = playPublicGoods(gift, last, fined);
  return last!;
}

describe("public goods game", () => {
  it("pays the player who gives nothing more than the ones who give", () => {
    const round = playPublicGoods(20, undefined, false);
    expect(round.gifts).toEqual([20, 12, 12, 0]);
    expect(round.payoffs[0]).toBeCloseTo(17.6);
    expect(round.payoffs[3]).toBeCloseTo(37.6);
  });

  it("lets giving fade to nothing once you stop", () => {
    const round = playMany(0, false, 12);
    expect(round.gifts).toEqual([0, 0, 0, 0]);
    expect(round.payoffs).toEqual([ENDOWMENT, ENDOWMENT, ENDOWMENT, ENDOWMENT]);
  });

  it("brings everyone to 32 when the fine makes giving pay", () => {
    const round = playMany(20, true, 12);
    expect(round.gifts).toEqual([20, 20, 20, 20]);
    for (const payoff of round.payoffs) expect(payoff).toBeCloseTo(32);
  });
});
