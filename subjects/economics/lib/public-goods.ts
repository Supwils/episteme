/** Fehr & Gächter's payoffs: 20 tokens a round, and each token given returns 0.4 to all four. */
export const ENDOWMENT = 20;
export const RETURN_PER_TOKEN = 0.4;
/** With the fine, keeping a token costs more than the 0.6 it saves. */
export const FINE_PER_TOKEN = 0.7;

const FIRST_MATCHER_GIFT = 12;

export type PublicGoodsRound = {
  /** Tokens given by you, two players who match the others, and one who only counts his own. */
  gifts: [number, number, number, number];
  payoffs: [number, number, number, number];
};

function average(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

/** The two matchers give what the other three gave on average last round. */
function matcherGift(previous: PublicGoodsRound | undefined, seat: 1 | 2): number {
  if (!previous) return FIRST_MATCHER_GIFT;
  return Math.round(average(previous.gifts.filter((_, index) => index !== seat)));
}

export function playPublicGoods(
  yourGift: number,
  previous: PublicGoodsRound | undefined,
  fined: boolean
): PublicGoodsRound {
  const gifts: PublicGoodsRound["gifts"] = [
    yourGift,
    matcherGift(previous, 1),
    matcherGift(previous, 2),
    // Each token returns him 0.4, so he keeps them all until keeping costs more than giving.
    fined ? ENDOWMENT : 0,
  ];
  const share = gifts.reduce((sum, gift) => sum + gift, 0) * RETURN_PER_TOKEN;
  const payoff = (gift: number) => {
    const kept = ENDOWMENT - gift;
    return kept + share - (fined ? kept * FINE_PER_TOKEN : 0);
  };
  return {
    gifts,
    payoffs: [payoff(gifts[0]), payoff(gifts[1]), payoff(gifts[2]), payoff(gifts[3])],
  };
}
