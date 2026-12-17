import type { CSSProperties } from "react";
import type { Volume } from "./volumes";

export function bindingStyle(volume: Volume) {
  return { "--leather": volume.leather } as CSSProperties;
}

export function Engraving({ plate }: { plate: number }) {
  const row = Math.floor((plate % 12) / 4);
  return (
    <span
      aria-hidden="true"
      className="lib-engraving"
      style={{
        backgroundImage: `url(/library/engraving-${plate < 12 ? "a" : "b"}.webp)`,
        backgroundPosition: `${((plate % 4) * 100) / 3}% ${[0, 48, 97][row]}%`,
      }}
    />
  );
}

function Tooling() {
  return (
    <svg
      className="lib-tooling"
      viewBox="0 0 200 300"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth=".8"
    >
      <path d="M3 3H197V297H3Z M6 6H194V294H6Z" />
      <path
        d="M23 10H177Q177 23 190 23V277Q177 277 177 290H23Q23 277 10 277V23Q23 23 23 10Z"
        strokeWidth=".55"
      />
      {[
        "",
        "translate(200 0) scale(-1 1)",
        "translate(0 300) scale(1 -1)",
        "translate(200 300) scale(-1 -1)",
      ].map((transform) => (
        <g key={transform} transform={transform}>
          <path d="M9 9v10q10 0 10-10ZM12 12l11 11m-7 13q0-20 20-20M5 53l5-8 5 8-5 9Z" />
          <path
            fill="currentColor"
            stroke="none"
            d="M15 15Q14 5 5 5Q5 14 15 15M22 22Q33 23 34 34Q23 33 22 22M21 23Q13 30 21 43Q24 35 21 23M23 21Q30 13 43 21Q35 24 23 21M9 53l1-4 1 4-1 4Z"
          />
          <circle cx="36" cy="16" r="1.7" />
          <circle cx="16" cy="36" r="1.7" />
        </g>
      ))}
      <path d="M60 33H87L92 29L100 33L108 29L113 33H140M60 260H89L100 264L111 260H140" />
      <path
        fill="currentColor"
        d="M100 21Q101 31 111 33Q101 34 100 45Q99 34 89 33Q99 31 100 21M97 260L100 256L103 260L100 264Z"
      />
      <circle cx="100" cy="33" r="7" />
    </svg>
  );
}

export function Cover({ volume }: { volume: Volume }) {
  return (
    <span className="lib-cover" aria-hidden="true" style={bindingStyle(volume)}>
      <span className="lib-stamp">
        <Tooling />
        <span className="lib-name" data-length={volume.label.length}>
          {volume.label}
        </span>
        <Engraving plate={volume.plate} />
        <span className="lib-imprint">格 致</span>
      </span>
    </span>
  );
}

export function Binding({ volume }: { volume: Volume }) {
  return (
    <span className="lib-binding" aria-hidden="true">
      <span className="lib-board" />
      <span className="lib-spine">
        <span>{volume.label}</span>
      </span>
      <span className="lib-edges" />
      <Cover volume={volume} />
    </span>
  );
}
