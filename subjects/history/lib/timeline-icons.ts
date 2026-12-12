export function timelineIcon(name: string, size = 18): string {
  if (!/^mdi:[a-z0-9-]+$/.test(name)) return "";
  return `<svg class="hh-icon" viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true" focusable="false" style="display:inline-block;vertical-align:middle"><use href="/icons/history-timeline.svg#${name}"/></svg>`;
}
