import { useId } from "react";
import type { Star } from "./hr-data";
import { HR_LIMITS, RADIUS_GUIDES, hrPosition, visibleRadiusGuide } from "./hr-model";

const INK = "var(--color-fg-secondary)";
const GRID = "var(--color-border-subtle)";
const RADIUS = "var(--color-accent-cyan, #5b9da0)";
const VIEW = { width: 420, height: 352, left: 47, right: 393, top: 28, bottom: 307 };
// Offsets along each guide reserve clear space around every sourced star and region label.
const RADIUS_LABEL_POSITION = {
  0.01: 0.55,
  0.1: 0.63,
  1: 0.38,
  10: 0.63,
  100: 0.43,
  1000: 0.79,
} as const;

const TEMPERATURE_TICKS = [40000, 20000, 10000, 6000, 4000, 3000, 2000];
const LUMINOSITY_TICKS = [
  [1e6, "10⁶"],
  [1e4, "10⁴"],
  [1e2, "10²"],
  [1, "1"],
  [1e-2, "10⁻²"],
  [1e-4, "10⁻⁴"],
] as const;

// Illustrative control points for the broad main-sequence band.
const MAIN_SEQUENCE = [
  [40000, 300000],
  [30000, 20000],
  [20000, 3000],
  [10000, 25],
  [7000, 4],
  [5772, 1],
  [4000, 0.08],
  [3000, 0.003],
  [2500, 0.0005],
] as const;

const GIANT_REGION = [
  [5000, 100],
  [4500, 500],
  [4000, 2000],
  [3500, 10000],
  [3000, 50000],
  [3000, 500],
  [3500, 200],
  [4000, 100],
  [5000, 50],
] as const;

function pixel({ x, y }: { x: number; y: number }) {
  return {
    x: Number((VIEW.left + x * (VIEW.right - VIEW.left)).toFixed(3)),
    y: Number((VIEW.top + y * (VIEW.bottom - VIEW.top)).toFixed(3)),
  };
}

function point(temperature: number, luminosity: number) {
  return pixel(hrPosition(temperature, luminosity));
}

function polygon(positions: readonly { x: number; y: number }[]) {
  return positions.map(({ x, y }) => `${x},${y}`).join(" ");
}

const BAND_WIDTH = 10 ** 0.6;
const MAIN_POLYGON = polygon([
  ...MAIN_SEQUENCE.map(([t, l]) => point(t, l * BAND_WIDTH)),
  ...MAIN_SEQUENCE.map(([t, l]) => point(t, l / BAND_WIDTH)).reverse(),
]);
const GIANT_POLYGON = polygon(GIANT_REGION.map(([t, l]) => point(t, l)));

export function tempToColor(temperature: number): string {
  if (temperature >= 30000) return "#9bb0ff";
  if (temperature >= 10000) return "#aabfff";
  if (temperature >= 7500) return "#cad7ff";
  if (temperature >= 6000) return "#fff4e8";
  if (temperature >= 5200) return "#ffd2a1";
  if (temperature >= 3700) return "#ffbd6f";
  return "#ff7b40";
}

type PlotProps = {
  stars: readonly Star[];
  selected: Star;
  comparison: Star | null;
  radiusGuides: boolean;
  onSelect: (star: Star) => void;
};

export function HRPlot({ stars, selected, comparison, radiusGuides, onSelect }: PlotProps) {
  const id = useId();
  const plottedStars =
    comparison && !stars.some((star) => star.id === comparison.id) ? [...stars, comparison] : stars;

  return (
    <svg
      viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
      className="block h-auto w-full"
      role="group"
      aria-label="赫罗图，温度向右降低，光度向上增大，两个坐标都采用对数刻度"
    >
      <defs>
        <clipPath id={id}>
          <rect
            x={VIEW.left}
            y={VIEW.top}
            width={VIEW.right - VIEW.left}
            height={VIEW.bottom - VIEW.top}
          />
        </clipPath>
      </defs>
      <g fill={INK} fontSize="11" fontFamily="var(--font-mono)">
        {TEMPERATURE_TICKS.map((t) => {
          const { x } = point(t, 1);
          return (
            <g key={t}>
              <line x1={x} y1={VIEW.top} x2={x} y2={VIEW.bottom} stroke={GRID} />
              <text x={x} y={VIEW.bottom + 16} textAnchor="middle">
                {t}
              </text>
            </g>
          );
        })}
        {LUMINOSITY_TICKS.map(([l, label]) => {
          const { y } = point(HR_LIMITS.hotK, l);
          return (
            <g key={l}>
              <line x1={VIEW.left} y1={y} x2={VIEW.right} y2={y} stroke={GRID} />
              <text x={VIEW.left - 7} y={y + 4} textAnchor="end">
                {label}
              </text>
            </g>
          );
        })}
      </g>
      <g clipPath={`url(#${id})`}>
        <polygon
          points={MAIN_POLYGON}
          fill="#ddae51"
          fillOpacity="0.12"
          stroke="#ddae51"
          strokeOpacity="0.4"
        />
        <polygon
          points={GIANT_POLYGON}
          fill="#de8167"
          fillOpacity="0.1"
          stroke="#de8167"
          strokeOpacity="0.4"
        />
        {radiusGuides &&
          RADIUS_GUIDES.map((radius) => {
            const guide = visibleRadiusGuide(radius);
            if (!guide) return null;
            const start = pixel(guide.start);
            const end = pixel(guide.end);
            const along = RADIUS_LABEL_POSITION[radius];
            const tx = start.x + along * (end.x - start.x);
            const ty = start.y + along * (end.y - start.y);
            return (
              <g key={radius}>
                <line
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  stroke={RADIUS}
                  strokeDasharray="4 4"
                  strokeOpacity="0.64"
                />
                <text
                  x={tx}
                  y={ty - 5}
                  textAnchor="middle"
                  fill={RADIUS}
                  fontSize="10"
                  stroke="var(--color-bg-elevated)"
                  strokeWidth="2.5"
                  paintOrder="stroke"
                >
                  {radius} R☉
                </text>
              </g>
            );
          })}
      </g>
      <g
        fill={INK}
        fontSize="10.5"
        paintOrder="stroke"
        stroke="var(--color-bg-elevated)"
        strokeWidth="2.5"
      >
        <text x="80" y="60">
          超巨星
        </text>
        <text x="278" y="93">
          红巨星
        </text>
        <text x="74" y="243">
          白矮星
        </text>
        <text x="184" y="181">
          主序带
        </text>
      </g>
      {plottedStars.map((star) => {
        const { x, y } = point(star.temperature, star.luminosity);
        const active = star.id === selected.id;
        const compare = star.id === comparison?.id;
        const selectable = !compare || stars.some((entry) => entry.id === star.id);
        const color = tempToColor(star.temperature);
        return (
          <g
            key={star.id}
            role={selectable ? "button" : "img"}
            tabIndex={selectable ? 0 : undefined}
            aria-label={selectable ? `图中恒星 ${star.nameCn}` : `对照恒星 ${star.nameCn}`}
            aria-pressed={selectable ? active : undefined}
            className={selectable ? "cursor-pointer" : undefined}
            onClick={selectable ? () => onSelect(star) : undefined}
            onKeyDown={
              selectable
                ? (event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelect(star);
                    }
                  }
                : undefined
            }
          >
            <circle cx={x} cy={y} r="8" fill="transparent" />
            {(active || compare) && (
              <circle
                cx={x}
                cy={y}
                r="8"
                fill="none"
                stroke={active ? "var(--color-fg-primary)" : RADIUS}
                strokeWidth="1.3"
                strokeDasharray={compare && !active ? "3 2" : undefined}
              />
            )}
            <circle
              cx={x}
              cy={y}
              r={active || compare ? 4.5 : 3.3}
              fill={color}
              stroke="var(--color-bg-elevated)"
              strokeWidth="0.8"
            />
          </g>
        );
      })}
      <text x={(VIEW.left + VIEW.right) / 2} y="343" textAnchor="middle" fill={INK} fontSize="12">
        有效温度 / K（向右降低）
      </text>
      <text
        x="13"
        y={VIEW.top + (VIEW.bottom - VIEW.top) / 2}
        textAnchor="middle"
        fill={INK}
        fontSize="12"
        transform={`rotate(-90 13 ${VIEW.top + (VIEW.bottom - VIEW.top) / 2})`}
      >
        光度 / L☉
      </text>
    </svg>
  );
}
