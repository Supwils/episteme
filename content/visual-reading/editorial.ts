import type { ArticlePlate, PlateMedia } from "./types";

export type PlateStep = ArticlePlate["steps"][number];

export function pairs(
  title: string,
  text: string,
  items: readonly (readonly [string, string])[]
): PlateStep {
  return {
    title,
    text,
    media: { type: "pairs", items: items.map(([label, value]) => ({ label, value })) },
  };
}

export function bars(
  title: string,
  text: string,
  max: number,
  unit: string,
  rows: readonly (readonly [string, number])[]
): PlateStep {
  return {
    title,
    text,
    media: { type: "bars", max, unit, rows: rows.map(([label, value]) => ({ label, value })) },
  };
}

export function flow(title: string, text: string, items: readonly string[]): PlateStep {
  return { title, text, media: { type: "flow", items } };
}

export function table(
  title: string,
  text: string,
  caption: string,
  headings: readonly string[],
  rows: readonly (readonly string[])[]
): PlateStep {
  const media: PlateMedia = { type: "table", caption, headings, rows };
  return { title, text, media };
}
