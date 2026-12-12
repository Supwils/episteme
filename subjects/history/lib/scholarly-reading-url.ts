export function scholarlyReadingUrl(title: string): string {
  return `/human-history/reading/scholarly/${encodeURIComponent(title)}`;
}
