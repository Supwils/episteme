const HISTORY_KEY = "uk-search-history";
const MAX_HISTORY = 10;

function readSearchHistory(): string[] | null {
  if (typeof window === "undefined") return null;
  let raw: string | null;
  try {
    raw = localStorage.getItem(HISTORY_KEY);
  } catch {
    return null;
  }
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const history = new Set<string>();
    for (const item of parsed) {
      if (typeof item !== "string") continue;
      const term = item.trim();
      if (term) history.add(term);
      if (history.size === MAX_HISTORY) break;
    }
    return [...history];
  } catch {
    return [];
  }
}

export function getSearchHistory(): string[] {
  return readSearchHistory() ?? [];
}

export function addToSearchHistory(query: string): void {
  const trimmed = query.trim();
  if (!trimmed) return;

  const current = readSearchHistory();
  if (!current) return;
  const history = current.filter((h) => h !== trimmed);
  history.unshift(trimmed);
  if (history.length > MAX_HISTORY) history.length = MAX_HISTORY;

  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // storage quota exceeded — ignore
  }
}

export function removeFromSearchHistory(query: string): void {
  const current = readSearchHistory();
  if (!current) return;
  const history = current.filter((h) => h !== query);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // ignore
  }
}

export function clearSearchHistory(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // ignore
  }
}
