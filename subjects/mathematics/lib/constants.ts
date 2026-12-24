import { getSubjectNav } from "@/lib/subject-nav";

/** The header's own accent. Server-only: subject-nav loads every domain's configuration. */
export const MATHEMATICS_ACCENT = getSubjectNav("mathematics")!.accent;

/** Years before the common era are stored as negative numbers. */
export function formatYear(year: number): string {
  return year < 0 ? `前 ${-year}` : `${year}`;
}

export function formatLifespan(birthYear: number, deathYear: number | null): string {
  return `${formatYear(birthYear)}–${deathYear === null ? "至今" : formatYear(deathYear)}`;
}
