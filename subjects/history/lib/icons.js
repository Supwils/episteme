import { ICON_PATHS } from './icon-paths';

export const ERA_ICONS = {
  prehistoric: 'mdi:tent',
  classical: 'mdi:temple-hindu',
  medieval: 'mdi:castle',
  earlyModern: 'mdi:sail-boat',
  modern: 'mdi:factory',
  contemporary: 'mdi:earth',
  future: 'mdi:rocket-launch',
};

export const NAV_ICONS = {
  home: 'mdi:home',
  timeline: 'mdi:timeline-clock',
  atlas: 'mdi:map-legend',
  graph: 'mdi:graph-outline',
  map: 'mdi:map',
  figures: 'mdi:account-group',
};

export { CAT_ICONS, DETAIL_ICONS } from './icon-names';

// Tailwind preflight makes SVGs block-level unless the icon overrides it.
export function icon(name, size = 18, verticalAlign = 'middle') {
  const d = ICON_PATHS[name];
  if (!d) return '';
  return `<svg class="hh-icon" viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true" focusable="false" style="display:inline-block;vertical-align:${verticalAlign}"><path d="${d}"/></svg>`;
}
