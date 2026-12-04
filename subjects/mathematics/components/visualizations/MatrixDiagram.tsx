"use client";

import { useId } from "react";
import { formatMatrixNumber, type NumericMatrix } from "./matrix-transform";

export const MATRIX_COLORS = {
  result: "var(--color-accent-indigo-bright)",
  intermediate: "var(--color-warning)",
  firstBasis: "var(--color-danger)",
  secondBasis: "var(--color-success)",
} as const;

type Point = readonly [number, number];

const PLOT_SIZE = 360;
const CENTER = PLOT_SIZE / 2;
const EDGE = 14;
const ORIGIN: Point = [0, 0];
const UNIT_X: Point = [1, 0];
const UNIT_Y: Point = [0, 1];
const SQUARE: readonly Point[] = [ORIGIN, UNIT_X, [1, 1], UNIT_Y];
const GRID_LEVELS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
const ORIGINAL = "var(--color-fg-muted)";

function transform([a, b, c, d]: NumericMatrix, [x, y]: Point): Point {
  return [a * x + b * y, c * x + d * y];
}

function visibleRange(corners: readonly Point[]) {
  const extent = Math.max(
    4,
    ...corners.flatMap(([x, y]) => [Math.abs(x) * 1.18, Math.abs(y) * 1.18])
  );
  if (extent === 4) return extent;
  const step = 10 ** Math.floor(Math.log10(extent));
  return Math.ceil(extent / step) * step;
}

function segment(from: Point, to: Point) {
  return { x1: from[0], y1: from[1], x2: to[0], y2: to[1] };
}

export function MatrixDiagram({
  matrix,
  intermediate,
  showOriginal,
  label,
}: {
  matrix: NumericMatrix;
  intermediate?: NumericMatrix;
  showOriginal: boolean;
  label: string;
}) {
  const id = useId();
  const result = SQUARE.map((point) => transform(matrix, point));
  const firstStep = intermediate ? SQUARE.map((point) => transform(intermediate, point)) : [];
  const range = visibleRange([...result, ...firstStep]);
  const scale = (CENTER - EDGE) / range;
  const project = ([x, y]: Point): Point => [CENTER + x * scale, CENTER - y * scale];
  const polygon = (points: readonly Point[]) =>
    points
      .map(project)
      .map((point) => point.join(","))
      .join(" ");
  const origin = project(ORIGIN);
  const vectors = [
    { end: result[1]!, id: `${id}-basis-one`, color: MATRIX_COLORS.firstBasis, name: "e₁" },
    { end: result[3]!, id: `${id}-basis-two`, color: MATRIX_COLORS.secondBasis, name: "e₂" },
  ];

  return (
    <svg
      viewBox={`0 0 ${PLOT_SIZE} ${PLOT_SIZE}`}
      className="bg-bg-elevated block h-auto w-full rounded-xl"
      role="img"
      aria-label={label}
    >
      <defs>
        <clipPath id={`${id}-plot`}>
          <rect x={EDGE} y={EDGE} width={PLOT_SIZE - 2 * EDGE} height={PLOT_SIZE - 2 * EDGE} />
        </clipPath>
        {vectors.map(({ id, color }) => (
          <marker
            key={id}
            id={id}
            markerWidth="6"
            markerHeight="6"
            refX="9"
            refY="5"
            viewBox="0 0 10 10"
            orient="auto"
          >
            <path d="M 0 0 L 10 5 L 0 10 Z" fill={color} />
          </marker>
        ))}
      </defs>
      <g clipPath={`url(#${id}-plot)`}>
        {showOriginal &&
          GRID_LEVELS.map((level) => {
            const coordinate = level;
            return (
              <g key={level} stroke={ORIGINAL} strokeWidth="0.6" opacity="0.4">
                <line {...segment(project([-range, coordinate]), project([range, coordinate]))} />
                <line {...segment(project([coordinate, -range]), project([coordinate, range]))} />
              </g>
            );
          })}
        {GRID_LEVELS.map((level) => (
          <g key={level} stroke={MATRIX_COLORS.result} strokeWidth="0.75" opacity="0.22">
            <line
              {...segment(
                project(transform(matrix, [-4, level])),
                project(transform(matrix, [4, level]))
              )}
            />
            <line
              {...segment(
                project(transform(matrix, [level, -4])),
                project(transform(matrix, [level, 4]))
              )}
            />
          </g>
        ))}
        <g stroke={ORIGINAL} strokeWidth="1.1" opacity="0.75">
          <line {...segment(project([-range, 0]), project([range, 0]))} />
          <line {...segment(project([0, -range]), project([0, range]))} />
        </g>
        {showOriginal && (
          <polygon
            points={polygon(SQUARE)}
            fill="none"
            stroke={ORIGINAL}
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />
        )}
        <polygon
          points={polygon(result)}
          fill={MATRIX_COLORS.result}
          fillOpacity="0.2"
          stroke={MATRIX_COLORS.result}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {intermediate && (
          <polygon
            points={polygon(firstStep)}
            fill="none"
            stroke={MATRIX_COLORS.intermediate}
            strokeWidth="1.6"
            strokeDasharray="6 3"
          />
        )}
        {vectors.map(({ end, id, color, name }, index) => {
          if (end[0] === 0 && end[1] === 0) return null;
          const projected = project(end);
          const short = Math.hypot(projected[0] - CENTER, projected[1] - CENTER) < 5;
          return (
            <g key={id}>
              {short ? (
                <circle cx={projected[0]} cy={projected[1]} r="2.2" fill={color} />
              ) : (
                <line
                  {...segment(origin, projected)}
                  stroke={color}
                  strokeWidth="2.1"
                  markerEnd={`url(#${id})`}
                />
              )}
              <text
                x={projected[0] + (index === 0 ? 7 : -8)}
                y={projected[1] + (index === 0 ? 13 : -7)}
                fill={color}
                stroke="var(--color-bg-elevated)"
                strokeWidth="2.6"
                paintOrder="stroke"
                fontSize="12"
                fontWeight="650"
                textAnchor={index === 0 ? "start" : "end"}
              >
                {name}
              </text>
            </g>
          );
        })}
        <circle cx={CENTER} cy={CENTER} r="2.5" fill="var(--color-fg-primary)" />
      </g>
      <g fill={ORIGINAL} fontSize="10" fontFamily="var(--font-mono)">
        <text x={PLOT_SIZE - 20} y={CENTER - 6} textAnchor="end">
          x
        </text>
        <text x={CENTER + 6} y="25">
          y
        </text>
        <text x="20" y={PLOT_SIZE - 20}>
          视窗 ±{formatMatrixNumber(range)}
        </text>
      </g>
    </svg>
  );
}
