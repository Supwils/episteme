/**
 * Handwritten universe theme tokens. The actual color values live in
 * src/app/globals.css as CSS variables under :root and [data-hw-theme="day"].
 * This module is the typed interface for code that needs to reason about
 * themes (e.g. useHandwrittenStore).
 */

export type HandwrittenTheme = "night" | "day";

export function isValidHwTheme(value: unknown): value is HandwrittenTheme {
  return value === "night" || value === "day";
}
