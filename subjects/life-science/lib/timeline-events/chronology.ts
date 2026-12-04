const MILLIONS_PER_UNIT = { 亿: 100, 万: 0.01, "": 0.000001 } as const;

export function timelineAgeMa(label: string): number | null {
  const match =
    /^(?:(?:约|至少)\s*)?(\d+(?:\.\d+)?)(?:\s*[-–—]\s*(\d+(?:\.\d+)?))?\s*(亿|万)?\s*年前$/.exec(
      label.normalize("NFKC").trim()
    );
  if (!match) return null;
  const [, ageOrStart, end = ageOrStart, unit = ""] = match;
  // Ranges occupy their midpoint, while lower-bound labels occupy the known bound.
  const age =
    ((Number(ageOrStart) + Number(end)) / 2) *
    MILLIONS_PER_UNIT[unit as keyof typeof MILLIONS_PER_UNIT];
  return Number.isFinite(age) ? age : null;
}

const THOUSAND_YEARS_MA = 0.001;

export function timelinePosition(ageMa: number, oldestMa: number): number {
  const boundedAge = Math.min(oldestMa, Math.max(0, ageMa));
  return 1 - Math.log1p(boundedAge / THOUSAND_YEARS_MA) / Math.log1p(oldestMa / THOUSAND_YEARS_MA);
}

export function assignTimelineLanes<T extends { x: number }>(
  markers: readonly T[],
  markerSpacing: number
): (T & { lane: number })[] {
  const laneEnds: number[] = [];
  return markers.map((marker) => {
    const available = laneEnds.findIndex((previous) => marker.x - previous >= markerSpacing);
    const lane = available < 0 ? laneEnds.length : available;
    laneEnds[lane] = marker.x;
    return { ...marker, lane };
  });
}
