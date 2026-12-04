export const RETENTION_DELAYS = [7, 35, 70, 350] as const;
export type RetentionDelay = (typeof RETENTION_DELAYS)[number];

export type SpacingCondition = readonly [gapDays: number, participants: number];

type RetentionStudy = {
  conditions: readonly [SpacingCondition, ...SpacingCondition[]];
  bestRecallGap: number;
  relativeRecallGain: number;
};

// Cepeda et al. (2008), Table 1 for sample counts and Results for the recall comparisons.
export const SPACING_STUDY: Readonly<Record<RetentionDelay, RetentionStudy>> = {
  7: {
    conditions: [
      [0, 60],
      [1, 66],
      [2, 79],
      [7, 77],
      [21, 70],
      [105, 45],
    ],
    bestRecallGap: 1,
    relativeRecallGain: 10,
  },
  35: {
    conditions: [
      [0, 72],
      [1, 69],
      [4, 75],
      [7, 66],
      [11, 41],
      [21, 61],
      [105, 23],
    ],
    bestRecallGap: 11,
    relativeRecallGain: 59,
  },
  70: {
    conditions: [
      [0, 55],
      [1, 67],
      [7, 59],
      [14, 51],
      [21, 49],
      [105, 27],
    ],
    bestRecallGap: 21,
    relativeRecallGain: 111,
  },
  350: {
    conditions: [
      [0, 45],
      [1, 34],
      [7, 43],
      [21, 25],
      [35, 41],
      [70, 26],
      [105, 28],
    ],
    bestRecallGap: 21,
    relativeRecallGain: 77,
  },
};

export const SPACING_STUDY_URL = "https://doi.org/10.1111/j.1467-9280.2008.02209.x";
export const MAX_STUDY_GAP = 105;

/** The authors’ Figure 4 fitted recall surface, using the printed rounded parameters:
 *  recall = A(bt + 1)^-R, A = p + (1 - p)e^(-ag), R = 1 + c[ln(g + 1) - d]^2. It is their
 *  approximation of all conditions, so its peaks differ from the measured best groups above. */
export function fittedRecall(gapDays: number, delayDays: RetentionDelay): number {
  const immediate = 0.76 + 0.24 * Math.exp(-0.017 * gapDays);
  const forgetting = 1 + 0.092 * (Math.log1p(gapDays) - 3.453) ** 2;
  return immediate * Math.exp(-forgetting * Math.log1p(0.011 * delayDays));
}
