"use client";

import { useState } from "react";
import styles from "./visual-figure.module.css";

export default function GaloisControls() {
  const [flipTwo, setFlipTwo] = useState(false);
  const [flipThree, setFlipThree] = useState(false);
  const flipProduct = flipTwo !== flipThree;
  const terms = [
    { value: "1", flipped: false },
    { value: "√2", flipped: flipTwo },
    { value: "√3", flipped: flipThree },
    { value: "√6", flipped: flipProduct },
  ];
  const fixedTerms = terms.filter(({ flipped }) => !flipped).map(({ value }) => value);

  return (
    <>
      <div className={styles.controls}>
        <button type="button" aria-pressed={flipTwo} onClick={() => setFlipTwo(!flipTwo)}>
          翻转 √2
        </button>
        <button type="button" aria-pressed={flipThree} onClick={() => setFlipThree(!flipThree)}>
          翻转 √3
        </button>
      </div>
      <div className={styles.terms} aria-label="变换后的四个基底">
        {terms.map(({ value, flipped }) => (
          <span key={value} data-fixed={!flipped || undefined}>
            {flipped ? "−" : ""}
            {value}
          </span>
        ))}
      </div>
      <p aria-live="polite" aria-atomic="true">
        这次变换固定的基底元素是 {fixedTerms.join("、")}。
      </p>
    </>
  );
}
