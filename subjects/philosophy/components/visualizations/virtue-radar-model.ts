export type VirtuePair = {
  name: string;
  nameEn: string;
  excess: string;
  deficiency: string;
  /** Where the virtue sits between deficiency (0) and excess (1). */
  mean: number;
};

export const VIRTUE_PAIRS: VirtuePair[] = [
  { name: "勇气", nameEn: "Courage", excess: "鲁莽", deficiency: "怯懦", mean: 0.65 },
  { name: "节制", nameEn: "Temperance", excess: "放纵", deficiency: "麻木", mean: 0.55 },
  { name: "正义", nameEn: "Justice", excess: "苛刻", deficiency: "纵容", mean: 0.6 },
  { name: "慷慨", nameEn: "Generosity", excess: "挥霍", deficiency: "吝啬", mean: 0.55 },
  { name: "诚实", nameEn: "Truthfulness", excess: "自夸", deficiency: "自贬", mean: 0.5 },
  { name: "机智", nameEn: "Wit", excess: "粗俗", deficiency: "呆板", mean: 0.5 },
  { name: "友善", nameEn: "Friendliness", excess: "谄媚", deficiency: "乖戾", mean: 0.55 },
  { name: "羞耻", nameEn: "Shame", excess: "羞怯", deficiency: "无耻", mean: 0.5 },
  { name: "温和", nameEn: "Gentleness", excess: "暴躁", deficiency: "萎靡", mean: 0.55 },
  { name: "大度", nameEn: "Magnanimity", excess: "虚荣", deficiency: "小气", mean: 0.6 },
];

export const SVG_W = 400;
// Taller than the radar so the caption clears the label under the bottom axis.
export const SVG_H = 424;
export const CX = 200;
export const CY = 200;
export const RADIUS = 150;

// Both extremes of a virtue sit on its own spoke: deficiency by the centre,
// excess by the rim, with the mean (0.5–0.65 of the radius) between them.
// 32 is the smallest radius at which ten two-character labels stay apart.
export const DEFICIENCY_LABEL_RADIUS = 32;
export const EXCESS_LABEL_RADIUS = RADIUS - 15;

export function polarToCart(angle: number, r: number): [number, number] {
  const rad = ((angle - 90) * Math.PI) / 180;
  return [CX + r * Math.cos(rad), CY + r * Math.sin(rad)];
}

export function getPolygonPoints(values: number[]): string {
  const angleStep = 360 / values.length;
  return values
    .map((v, i) => {
      const [x, y] = polarToCart(i * angleStep, v * RADIUS);
      return `${x},${y}`;
    })
    .join(" ");
}

/**
 * 1 at the mean, 0 at either extreme. Each side is scaled by its own length,
 * because a mean off the midpoint leaves less room on one side than the other.
 */
export function meanCloseness(value: number, mean: number): number {
  const room = value < mean ? mean : 1 - mean;
  if (room <= 0) return 1;
  return Math.max(0, 1 - Math.abs(value - mean) / room);
}

export type Leaning = "deficient" | "mean" | "excess";

/** Within a fifth of the way from the mean to an extreme still counts as the mean. */
const NEAR_MEAN_CLOSENESS = 0.8;

export function leaningOf(value: number, mean: number): Leaning {
  if (meanCloseness(value, mean) >= NEAR_MEAN_CLOSENESS) return "mean";
  return value > mean ? "excess" : "deficient";
}

export const LEANING_LABEL: Record<Leaning, string> = {
  deficient: "偏不足",
  mean: "中道",
  excess: "偏过度",
};

export type VirtueSummary = {
  /** Average closeness to the mean across all virtues, 0–1. */
  closeness: number;
  atMean: number;
  excess: number;
  deficient: number;
  verdict: string;
};

export function summarizeVirtues(values: readonly number[]): VirtueSummary {
  const tally: Record<Leaning, number> = { deficient: 0, mean: 0, excess: 0 };
  let closenessSum = 0;
  VIRTUE_PAIRS.forEach((virtue, i) => {
    const value = values[i] ?? virtue.mean;
    closenessSum += meanCloseness(value, virtue.mean);
    tally[leaningOf(value, virtue.mean)] += 1;
  });
  const deviations = [
    tally.excess > 0 ? `${tally.excess} 项偏过度` : null,
    tally.deficient > 0 ? `${tally.deficient} 项偏不足` : null,
  ].filter((part): part is string => part !== null);

  return {
    closeness: closenessSum / VIRTUE_PAIRS.length,
    atMean: tally.mean,
    excess: tally.excess,
    deficient: tally.deficient,
    verdict: deviations.length === 0 ? "接近中道" : deviations.join(" · "),
  };
}
