import type { PayoffMatrix } from "./nash-equilibrium";

export const PRISONERS_DILEMMA_PAYOFFS: PayoffMatrix<number> = [
  [
    [3, 3],
    [0, 5],
  ],
  [
    [5, 0],
    [1, 1],
  ],
];
