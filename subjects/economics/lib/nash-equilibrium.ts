export const STRATEGY_INDICES = [0, 1] as const;
export type StrategyIndex = (typeof STRATEGY_INDICES)[number];

type Pair<T> = [T, T];
export type PayoffMatrix<T> = Pair<Pair<Pair<T>>>;

export type ProbabilityRange = { min: number; max: number };
type MixedEquilibrium = { up: ProbabilityRange; left: ProbabilityRange };

const ANY_PROBABILITY: ProbabilityRange = { min: 0, max: 1 };

function fixed(probability: number): ProbabilityRange {
  return { min: probability, max: probability };
}

function payoffDifferences(first: Pair<number>, second: Pair<number>): Pair<number> {
  const atFirst = first[0] - second[0];
  const atSecond = first[1] - second[1];
  if (Number.isFinite(atFirst) && Number.isFinite(atSecond)) return [atFirst, atSecond];

  // Halve both differences on overflow. A strict preference must keep its sign
  // even when the smaller difference is already the smallest possible number.
  const halfDifference = (difference: number, index: StrategyIndex) =>
    Number.isFinite(difference)
      ? difference / 2 || Math.sign(difference) * Number.MIN_VALUE
      : first[index] / 2 - second[index] / 2;
  return [halfDifference(atFirst, 0), halfDifference(atSecond, 1)];
}

function indifferenceProbability(atFirst: number, atSecond: number): number {
  const scale = Math.max(Math.abs(atFirst), Math.abs(atSecond));
  const a = Math.abs(atFirst / scale);
  const b = Math.abs(atSecond / scale);
  // Opposite strict preferences imply an interior probability even when the
  // closest floating-point representation is a pure strategy.
  return Math.min(1 - Number.EPSILON / 2, Math.max(Number.MIN_VALUE, b / (a + b)));
}

function indifferentInBetween([atFirst, atSecond]: Pair<number>): ProbabilityRange | null {
  if (atFirst === 0 && atSecond === 0) return ANY_PROBABILITY;
  if (Math.sign(atFirst) * Math.sign(atSecond) !== -1) return null;
  return fixed(indifferenceProbability(atFirst, atSecond));
}

function preferredAgainstMix(
  [atFirst, atSecond]: Pair<number>,
  chosen: StrategyIndex
): ProbabilityRange | null {
  if (chosen === 1) {
    atFirst = -atFirst;
    atSecond = -atSecond;
  }
  if (atFirst >= 0 && atSecond >= 0) return ANY_PROBABILITY;
  if (atFirst <= 0 && atSecond <= 0) return null;
  const boundary = indifferenceProbability(atFirst, atSecond);
  return atFirst > 0 ? { min: boundary, max: 1 } : { min: 0, max: boundary };
}

function contains(outer: ProbabilityRange, inner: ProbabilityRange): boolean {
  return outer.min <= inner.min && outer.max >= inner.max;
}

export function solveNashEquilibria(matrix: PayoffMatrix<number>) {
  const [[upperLeft, upperRight], [lowerLeft, lowerRight]] = matrix;
  const upAdvantage = payoffDifferences(
    [upperLeft[0], upperRight[0]],
    [lowerLeft[0], lowerRight[0]]
  );
  const leftAdvantage = payoffDifferences(
    [upperLeft[1], lowerLeft[1]],
    [upperRight[1], lowerRight[1]]
  );
  const pure: Pair<StrategyIndex>[] = [];
  const mixed: MixedEquilibrium[] = [];

  function addMixed(up: ProbabilityRange, left: ProbabilityRange) {
    if (!mixed.some((existing) => contains(existing.up, up) && contains(existing.left, left))) {
      mixed.push({ up, left });
    }
  }

  const leftIfRowMixes = indifferentInBetween(upAdvantage);
  const upIfColumnMixes = indifferentInBetween(leftAdvantage);
  if (leftIfRowMixes && upIfColumnMixes) addMixed(upIfColumnMixes, leftIfRowMixes);

  for (const row of STRATEGY_INDICES) {
    for (const column of STRATEGY_INDICES) {
      const rowBestReply = row === 0 ? upAdvantage[column] >= 0 : upAdvantage[column] <= 0;
      const columnBestReply = column === 0 ? leftAdvantage[row] >= 0 : leftAdvantage[row] <= 0;
      if (rowBestReply && columnBestReply) pure.push([row, column]);
    }

    if (leftAdvantage[row] === 0) {
      const left = preferredAgainstMix(upAdvantage, row);
      if (left) addMixed(fixed(1 - row), left);
    }
  }

  for (const column of STRATEGY_INDICES) {
    if (upAdvantage[column] === 0) {
      const up = preferredAgainstMix(leftAdvantage, column);
      if (up) addMixed(up, fixed(1 - column));
    }
  }

  return { pure, mixed };
}
