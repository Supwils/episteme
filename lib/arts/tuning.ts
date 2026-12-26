export const PURE_FIFTH = 3 / 2;
export const EQUAL_FIFTH = 2 ** (7 / 12);
/** Middle C at A4 = 440 Hz in equal temperament. */
export const MIDDLE_C = 440 * 2 ** (-9 / 12);

const FIFTH_NAMES = ["C", "G", "D", "A", "E", "B", "F♯", "C♯", "G♯", "D♯", "A♯", "E♯", "B♯"];

export type Step = {
  name: string;
  /** Octaves dropped to bring the note back within one octave of the start. */
  octavesDown: number;
  /** Frequency relative to the start, folded into [1, 2). */
  ratio: number;
  /** Height above the start in cents; an octave is 1200. */
  cents: number;
};

export function centsOf(ratio: number): number {
  return 1200 * Math.log2(ratio);
}

/** The start and each note reached by going up `count` fifths, folded into one octave. */
export function stackFifths(fifth: number, count: number): Step[] {
  return Array.from({ length: count + 1 }, (_, index) => {
    const raw = fifth ** index;
    // Twelve equal fifths are exactly seven octaves; do not let rounding leave them one short.
    const octavesDown = Math.floor(Math.log2(raw) + 1e-9);
    const ratio = raw / 2 ** octavesDown;
    return { name: FIFTH_NAMES[index]!, octavesDown, ratio, cents: Math.abs(centsOf(ratio)) };
  });
}

/** Two close tones swell and fade this many times a second. */
export function beatRate(first: number, second: number): number {
  return Math.abs(first - second);
}
