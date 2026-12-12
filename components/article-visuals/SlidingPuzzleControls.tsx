"use client";

import { useState } from "react";
import styles from "./sliding-puzzle.module.css";

const side = 4;
const orderedBoard = Array.from({ length: side * side }, (_, i) => (i + 1) % (side * side));

function adjacent(position: number, space: number) {
  const rowDistance = Math.abs(Math.floor(position / side) - Math.floor(space / side));
  const columnDistance = Math.abs((position % side) - (space % side));
  return rowDistance + columnDistance === 1;
}

export default function SlidingPuzzleControls() {
  const [board, setBoard] = useState(orderedBoard);
  const space = board.indexOf(0);
  const blankRow = side - Math.floor(space / side);
  const tiles = board.filter(Boolean);
  let inversions = 0;
  for (const [index, tile] of tiles.entries()) {
    for (const next of tiles.slice(index + 1)) {
      if (tile > next) inversions += 1;
    }
  }
  const parity = (inversions + blankRow) % 2 === 0 ? "偶数" : "奇数";

  function slide(tile: number) {
    setBoard((current) => {
      const from = current.indexOf(tile);
      const to = current.indexOf(0);
      if (!adjacent(from, to)) return current;
      const next = [...current];
      next[from] = 0;
      next[to] = tile;
      return next;
    });
  }

  return (
    <div className={styles.puzzleLab}>
      <div className={styles.puzzle} role="group" aria-label="四乘四滑块棋盘">
        {board.map((tile, position) =>
          tile === 0 ? (
            <span key={tile} aria-hidden="true" className={styles.puzzleSpace} />
          ) : (
            <button
              type="button"
              key={tile}
              disabled={!adjacent(position, space)}
              onClick={() => slide(tile)}
            >
              {tile}
            </button>
          )
        )}
      </div>
      <output>
        逆序 {inversions} 对，空格从下数第 {blankRow} 行，两数之和是{parity}。
      </output>
      <button type="button" className={styles.puzzleReset} onClick={() => setBoard(orderedBoard)}>
        复位棋盘
      </button>
    </div>
  );
}
