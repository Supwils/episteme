// The one year formatter for the history section: timeline, lessons, scholarly
// pages and event/figure/era pages must print the same date for the same event.

// Negative years are BCE, so years ago = |year| + 2000. The stored deep-prehistory
// figures are coarse: round to 1,000 below 20,000 years and to 5,000 from there up.
function formatYearsAgo(year: number): string {
  const yearsAgo = Math.abs(year) + 2000;
  const step = yearsAgo < 20000 ? 1000 : 5000;
  return `约${(Math.round(yearsAgo / step) * step).toLocaleString("en-US")}年前`;
}

export function formatYear(year: number): string {
  if (year <= -10000) return formatYearsAgo(year);
  if (year < 0) return `公元前${Math.abs(year)}年`;
  if (year === 0) return "公元元年";
  return `公元${year}年`;
}
