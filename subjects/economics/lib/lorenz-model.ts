const CURVE_SAMPLES = 100;

export function getLorenzIncomeShare(populationShare: number, gini: number): number {
  if (populationShare === 1) return 1;
  return populationShare ** ((1 + gini) / (1 - gini));
}

export function createLorenzCurvePoints(gini: number) {
  if (gini === 1)
    return [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
    ];
  return Array.from({ length: CURVE_SAMPLES + 1 }, (_, index) => {
    // Highly unequal curves rise near the right edge, where denser sampling preserves the area.
    const x = 1 - (1 - index / CURVE_SAMPLES) ** 2;
    return { x, y: getLorenzIncomeShare(x, gini) };
  });
}
