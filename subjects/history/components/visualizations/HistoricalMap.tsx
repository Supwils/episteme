"use client";

import { useEffect, useRef, useState } from "react";
import { formatYear } from "@/subjects/history/lib/format-year";
import {
  BATTLES,
  CITIES,
  CIVILIZATIONS,
  MAP_PLATE,
  MIGRATIONS,
  projectPoint,
  TRADE_ROUTES,
  type LonLat,
  type MapCity,
  type MapLine,
} from "@/subjects/history/lib/historical-map-data";
import { useMapViewport } from "./use-map-viewport";
import "./historical-map.css";

const COLOR = {
  civilizations: "#d6ba6a",
  tradeRoutes: "#f1c40f",
  battles: "#ff7a68",
  migrations: "#64c8ff",
};

type LayerKey = keyof typeof COLOR;

const LAYERS: { key: LayerKey; label: string }[] = [
  { key: "civilizations", label: "文明与城市" },
  { key: "tradeRoutes", label: "贸易路线" },
  { key: "battles", label: "战役" },
  { key: "migrations", label: "迁徙" },
];

function toPath(points: readonly LonLat[], closed = false): string {
  const steps = points.map((point, index) => {
    const { x, y } = projectPoint(point);
    return `${index ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  return steps.join(" ") + (closed ? " Z" : "");
}

type MapLabelProps = {
  at: LonLat;
  text: string;
  /** One screen pixel in map units, so labels keep their size at every zoom. */
  unit: number;
  size?: number;
  rise?: number;
  color?: string;
};

function MapLabel({ at, text, unit, size = 12, rise = 9, color }: MapLabelProps) {
  const { x, y } = projectPoint(at);
  return (
    <text
      x={x}
      y={y - rise * unit}
      textAnchor="middle"
      fontSize={size * unit}
      strokeWidth={3 * unit}
      style={color ? { fill: color } : undefined}
    >
      {text}
    </text>
  );
}

function MapLines({ lines, color, unit }: { lines: MapLine[]; color: string; unit: number }) {
  return lines.map((line) => {
    const longest = line.lines.reduce((a, b) => (b.length > a.length ? b : a));
    return (
      <g key={line.id}>
        <path
          d={line.lines.map((points) => toPath(points)).join(" ")}
          className="historical-map__line"
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeDasharray="6 4"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <MapLabel
          at={longest[Math.floor(longest.length / 2)]!}
          text={line.name}
          unit={unit}
          rise={6}
          color={color}
        />
      </g>
    );
  });
}

type CityMarkerProps = { city: MapCity; unit: number; selected: boolean; onToggle(): void };

function CityMarker({ city, unit, selected, onToggle }: CityMarkerProps) {
  const { x, y } = projectPoint(city.at);
  return (
    <g
      className="historical-map__city"
      role="button"
      tabIndex={0}
      aria-label={city.name}
      aria-pressed={selected}
      onClick={onToggle}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onToggle();
      }}
    >
      <circle cx={x} cy={y} r={16 * unit} fill="transparent" />
      <circle
        cx={x}
        cy={y}
        r={(selected ? 6.5 : 4.5) * unit}
        fill="#f1ebdd"
        stroke="#0b111c"
        strokeWidth={1.5 * unit}
      />
      <MapLabel at={city.at} text={city.name} unit={unit} />
    </g>
  );
}

export default function HistoricalMap() {
  const [yearStep, setYearStep] = useState(0);
  // There is no year 0: the slider's central tick stands for the first CE year.
  const year = yearStep || 1;
  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({
    civilizations: true,
    tradeRoutes: true,
    battles: true,
    migrations: true,
  });
  const [chosenCity, setChosenCity] = useState<MapCity | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const { viewBox, unit, isPanning, zoom, reset, panHandlers } = useMapViewport(svgRef);

  const alive = <T extends { startYear: number; endYear: number }>(records: T[]) =>
    records.filter((record) => year >= record.startYear && year <= record.endYear);
  const cities = layers.civilizations ? alive(CITIES) : [];
  const civilizations = layers.civilizations ? alive(CIVILIZATIONS) : [];
  const battles = layers.battles ? BATTLES.filter((b) => Math.abs(b.year - year) <= 50) : [];
  const selected = chosenCity && cities.includes(chosenCity) ? chosenCity : null;

  useEffect(() => {
    if (!selected) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setChosenCity(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [selected]);

  return (
    <div className="historical-map">
      <div className="historical-map__bar">
        <p className="historical-map__year">{formatYear(year)}</p>
        <div className="historical-map__layers" role="group" aria-label="图层">
          {LAYERS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={layers[key]}
              onClick={() => setLayers((current) => ({ ...current, [key]: !current[key] }))}
            >
              <span data-kind={key} style={{ background: COLOR[key] }} />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="historical-map__canvas">
        <svg
          ref={svgRef}
          className={isPanning ? "panning" : undefined}
          viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
          role="group"
          aria-label={`${formatYear(year)}的世界地图`}
          {...panHandlers}
        >
          <image
            href="/arts/exchange-world-land.svg"
            className="historical-map__land"
            width={MAP_PLATE.width}
            height={MAP_PLATE.height}
          />
          {civilizations.map((civ) => (
            <path
              key={civ.id}
              d={civ.outline.map((ring) => toPath(ring, true)).join(" ")}
              fill={civ.color}
              fillOpacity={0.3}
              stroke={civ.color}
              strokeWidth={1.5}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {layers.migrations && (
            <MapLines lines={alive(MIGRATIONS)} color={COLOR.migrations} unit={unit} />
          )}
          {layers.tradeRoutes && (
            <MapLines lines={alive(TRADE_ROUTES)} color={COLOR.tradeRoutes} unit={unit} />
          )}
          {civilizations.map(({ id, labelAt, name, color }) => (
            <MapLabel
              key={id}
              at={labelAt}
              text={name}
              unit={unit}
              size={14}
              rise={0}
              color={color}
            />
          ))}
          {battles.map((battle) => {
            const { x, y } = projectPoint(battle.at);
            return (
              <g key={battle.id}>
                <circle cx={x} cy={y} r={4.5 * unit} fill={COLOR.battles} />
                <MapLabel at={battle.at} text={battle.name} unit={unit} rise={-17} />
              </g>
            );
          })}
          {cities.map((city) => (
            <CityMarker
              key={city.id}
              city={city}
              unit={unit}
              selected={selected === city}
              onToggle={() => setChosenCity(selected === city ? null : city)}
            />
          ))}
        </svg>

        <div className="historical-map__zoom">
          <button type="button" aria-label="放大" onClick={() => zoom(0.7)}>
            +
          </button>
          <button type="button" aria-label="缩小" onClick={() => zoom(1.4)}>
            −
          </button>
          <button type="button" aria-label="回到初始视图" onClick={reset}>
            ⟲
          </button>
        </div>

        {selected && (
          <div className="historical-map__card" aria-live="polite">
            <h2>{selected.name}</h2>
            <p>{selected.note}</p>
            <button type="button" onClick={() => setChosenCity(null)}>
              关闭
            </button>
          </div>
        )}
      </div>

      <div className="historical-map__slider">
        <span aria-hidden="true">公元前3000年</span>
        <input
          type="range"
          min={-3000}
          max={2000}
          step={50}
          value={yearStep}
          aria-label="年代"
          aria-valuetext={formatYear(year)}
          onChange={(event) => setYearStep(Number(event.target.value))}
        />
        <span aria-hidden="true">公元2000年</span>
      </div>
      <p className="historical-map__note">
        色块是各文明鼎盛时期的大致范围，不随年份伸缩；战役显示前后 50 年内的。
      </p>
    </div>
  );
}
