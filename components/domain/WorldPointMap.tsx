"use client";

export type WorldPoint = { id: string; label: string; lon: number; lat: number };

// The plate spans 240 × 110 units: 0.6 per degree, with 0°, 0° at (120, 61).
const left = (lon: number) => `${((120 + 0.6 * lon) / 240) * 100}%`;
const top = (lat: number) => `${((61 - 0.6 * lat) / 110) * 100}%`;

type WorldPointMapProps = {
  name: string;
  points: readonly WorldPoint[];
  activeId: string;
  onSelect(id: string): void;
};

/** A real world outline with one button per point. On a phone only the chosen point shows its name. */
export function WorldPointMap({ name, points, activeId, onSelect }: WorldPointMapProps) {
  return (
    <div
      role="group"
      aria-label={name}
      className="bg-bg-elevated relative mb-4 aspect-[240/110] w-full overflow-hidden rounded-lg"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG outline has no raster variants */}
      <img
        src="/arts/exchange-world-land.svg"
        alt=""
        className="absolute inset-0 h-full w-full opacity-45"
      />
      {points.map(({ id, label, lon, lat }) => {
        const active = id === activeId;
        return (
          <button
            key={id}
            type="button"
            aria-label={`${label}示意位置`}
            aria-pressed={active}
            onClick={() => onSelect(id)}
            style={{ left: left(lon), top: top(lat) }}
            className="text-fg-primary absolute flex min-h-11 min-w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
          >
            <span
              aria-hidden="true"
              className={`rounded-full border-2 ${active ? "bg-accent-gold border-bg-panel h-4 w-4" : "bg-bg-panel border-accent-gold h-3 w-3"}`}
            />
            <span
              aria-hidden="true"
              className={`absolute top-[calc(50%+0.5rem)] text-xs whitespace-nowrap ${active ? "font-semibold" : "hidden sm:inline"}`}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
