import { normalizeSearchText } from "./tokenize";

/** A single Han character matches too many articles to rank passages usefully. */
export const MIN_HAN_QUERY = 2;
/** A two-letter Latin fragment likewise offers little signal for passages. */
export const MIN_LATIN_QUERY = 3;

export function normalizePhraseQuery(query: string): string | null {
  const normalized = normalizeSearchText(query).replace(/\s+/g, " ").trim();
  if (!normalized) return null;

  const han = normalized.match(/\p{Script=Han}/gu)?.length ?? 0;
  if (han === 0 && [...normalized].length < MIN_LATIN_QUERY) return null;
  if (han > 0 && han < MIN_HAN_QUERY) {
    const lettersAndDigits = normalized.match(/[\p{Letter}\p{Number}]/gu)?.length ?? 0;
    if (lettersAndDigits < MIN_LATIN_QUERY) return null;
  }
  return normalized;
}
