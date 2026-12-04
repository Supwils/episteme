"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export const SAFE = "var(--color-accent-sage)";
// Tailwind only emits theme variables that a class or stylesheet uses, and no
// philosophy route uses this one: without the fallback the fill is invalid and
// the people at risk render black, with no body line.
export const AT_RISK = "var(--color-danger, #d85a5a)";
export const LOST = "var(--color-fg-disabled)";
export const TRACK = "var(--color-fg-disabled)";
export const GROUND_Y = 180;
export const MONO = "var(--font-mono)";

type Route = { x: number[]; y: number[] };

/** Colour of someone the chosen branch kills, the other branch kills, or nothing has reached yet. */
export function fate(nodeId: string, diesAt: string, initial: string): string {
  if (nodeId === "root") return initial;
  return nodeId === diesAt ? LOST : SAFE;
}

export function Person({
  x,
  color,
  groundY = GROUND_Y,
  headRadius = 7,
}: {
  x: number;
  color: string;
  groundY?: number;
  headRadius?: number;
}) {
  return (
    <g>
      <circle cx={x} cy={groundY - 23 - headRadius} r={headRadius} fill={color} />
      <line x1={x} y1={groundY - 23} x2={x} y2={groundY - 5} stroke={color} strokeWidth="2" />
    </g>
  );
}

export function Label({
  x,
  y,
  color,
  children,
}: {
  x: number;
  y: number;
  color: string;
  children: ReactNode;
}) {
  return (
    <text x={x} y={y} textAnchor="middle" fill={color} fontSize="9" fontFamily={MONO}>
      {children}
    </text>
  );
}

export function Five({ firstX, color }: { firstX: number; color: string }) {
  return (
    <g>
      {[0, 20, 40, 60, 80].map((offset) => (
        <Person key={offset} x={firstX + offset} color={color} />
      ))}
      <Label x={firstX + 40} y={GROUND_Y - 40} color={color}>
        5人
      </Label>
    </g>
  );
}

/** The trolley always starts at the left and runs right; `route` is its travel once a choice is made. */
export function Trolley({ startX, route }: { startX: number; route?: Route }) {
  return (
    <motion.g animate={route} transition={{ duration: 1.4, ease: "linear" }}>
      <rect
        x={startX}
        y={GROUND_Y - 25}
        width="50"
        height="25"
        rx="3"
        fill="var(--color-fg-muted)"
        opacity="0.8"
      />
      <text
        x={startX + 25}
        y={GROUND_Y - 8}
        textAnchor="middle"
        fill="var(--color-bg-deep)"
        fontSize="8"
        fontFamily={MONO}
      >
        TROLLEY
      </text>
      <circle cx={startX + 10} cy={GROUND_Y + 3} r="5" fill={TRACK} />
      <circle cx={startX + 40} cy={GROUND_Y + 3} r="5" fill={TRACK} />
    </motion.g>
  );
}

export function MainTrack() {
  return <line x1="40" y1={GROUND_Y} x2="460" y2={GROUND_Y} stroke={TRACK} strokeWidth="3" />;
}

export function Caption({ muted, children }: { muted: boolean; children: ReactNode }) {
  return (
    <text
      x="250"
      y="240"
      textAnchor="middle"
      fill={muted ? "var(--color-fg-muted)" : AT_RISK}
      fontSize="10"
      fontFamily="var(--font-display)"
      fontStyle="italic"
    >
      {children}
    </text>
  );
}
