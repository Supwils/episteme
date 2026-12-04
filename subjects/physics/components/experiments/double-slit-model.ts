/** Equal path weights and pure which-path record states saturate D² + V² ≤ 1. */
export function fringeVisibility(distinguishability: number): number {
  return Math.sqrt(Math.max(0, 1 - distinguishability ** 2));
}

/** Relative Fraunhofer intensity for identical, equally illuminated slits.
 * u is a dimensionless screen coordinate; the center peak is scaled to 1.
 */
export function screenDensity(u: number, visibility: number): number {
  const beta = 0.9 * Math.PI * u;
  const envelope = beta === 0 ? 1 : (Math.sin(beta) / beta) ** 2;
  return (envelope * (1 + visibility * Math.cos(8 * Math.PI * u))) / (1 + visibility);
}

/** Sample the displayed window, conditional on detection there. */
export function sampleScreenPosition(visibility: number, random = Math.random): number {
  for (;;) {
    const u = 2 * random() - 1;
    if (random() < screenDensity(u, visibility)) return u;
  }
}
