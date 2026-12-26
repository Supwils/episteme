import { ICON_PATHS } from './icon-paths';

// Tailwind preflight makes SVGs block-level unless the icon overrides it.
export function icon(name, size = 18, verticalAlign = 'middle') {
  const d = ICON_PATHS[name];
  if (!d) return '';
  return `<svg class="hh-icon" viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true" focusable="false" style="display:inline-block;vertical-align:${verticalAlign}"><path d="${d}"/></svg>`;
}
