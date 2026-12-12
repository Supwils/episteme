"use client";

import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import { useReducedMotion } from "framer-motion";

import {
  BATTLES,
  CITIES,
  CIVILIZATIONS,
  MIGRATIONS,
  TRADE_ROUTES,
  type Battle,
  type MapCity,
  type TradeRoute,
} from "@/subjects/history/lib/historical-map-data";

type LayerKey = "civilizations" | "tradeRoutes" | "battles" | "migrations";

const ERAS = [
  { label: "3000 BCE", value: -3000 },
  { label: "2000 BCE", value: -2000 },
  { label: "1000 BCE", value: -1000 },
  { label: "500 BCE", value: -500 },
  { label: "1 CE", value: 1 },
  { label: "500 CE", value: 500 },
  { label: "1000 CE", value: 1000 },
  { label: "1500 CE", value: 1500 },
  { label: "1800 CE", value: 1800 },
  { label: "2000 CE", value: 2000 },
];

const CONTINENT_PATHS = {
  africa:
    "M 480 280 L 520 260 L 560 250 L 580 270 L 590 310 L 580 360 L 560 400 L 540 430 L 510 440 L 490 420 L 480 380 L 470 340 L 475 300 Z",
  europe:
    "M 480 180 L 520 170 L 560 175 L 580 190 L 570 210 L 550 220 L 530 230 L 510 235 L 490 230 L 480 210 Z",
  asia: "M 580 140 L 650 120 L 720 130 L 780 150 L 800 180 L 790 220 L 760 250 L 720 260 L 680 250 L 640 240 L 600 230 L 580 210 L 570 180 Z",
  northAmerica:
    "M 120 120 L 180 100 L 240 110 L 280 140 L 290 180 L 270 220 L 240 250 L 200 260 L 160 250 L 130 220 L 120 180 Z",
  southAmerica:
    "M 220 300 L 260 290 L 290 310 L 300 350 L 290 400 L 270 440 L 240 460 L 220 440 L 210 400 L 200 360 L 210 330 Z",
  oceania: "M 760 340 L 800 330 L 830 350 L 820 380 L 790 390 L 770 370 Z",
};

function formatYear(year: number): string {
  if (year < 0) return `${Math.abs(year)} BCE`;
  return `${year} CE`;
}

function isYearInRange(year: number, start: number, end: number): boolean {
  return year >= start && year <= end;
}

export default function HistoricalMap() {
  const reduceMotion = useReducedMotion();
  const [yearStep, setYearStep] = useState(0);
  // The central slider tick sits between 50 BCE and 50 CE.
  const currentYear = yearStep || 1;
  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({
    civilizations: true,
    tradeRoutes: true,
    battles: true,
    migrations: true,
  });
  const [hoveredCity, setHoveredCity] = useState<MapCity | null>(null);
  const [hoveredBattle, setHoveredBattle] = useState<Battle | null>(null);
  const [hoveredRoute, setHoveredRoute] = useState<TradeRoute | null>(null);
  const [chosenCity, setChosenCity] = useState<MapCity | null>(null);
  const [viewBox, setViewBox] = useState({ x: 0, y: 0, w: 960, h: 600 });
  const [isPanning, setIsPanning] = useState(false);
  const panStartRef = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const visibleCivilizations = useMemo(
    () => CIVILIZATIONS.filter((c) => isYearInRange(currentYear, c.startYear, c.endYear)),
    [currentYear]
  );

  const visibleTradeRoutes = useMemo(
    () => TRADE_ROUTES.filter((r) => isYearInRange(currentYear, r.startYear, r.endYear)),
    [currentYear]
  );

  const visibleCities = useMemo(
    () => CITIES.filter((c) => isYearInRange(currentYear, c.startYear, c.endYear)),
    [currentYear]
  );

  const selectedCity =
    layers.civilizations && chosenCity && visibleCities.includes(chosenCity) ? chosenCity : null;

  const visibleBattles = useMemo(
    () => BATTLES.filter((b) => Math.abs(b.year - currentYear) <= 50),
    [currentYear]
  );

  const visibleMigrations = useMemo(
    () => MIGRATIONS.filter((m) => isYearInRange(currentYear, m.startYear, m.endYear)),
    [currentYear]
  );

  const toggleLayer = useCallback((layer: LayerKey) => {
    setLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (e.button !== 0) return;
      setIsPanning(true);
      panStartRef.current = { x: e.clientX, y: e.clientY, vx: viewBox.x, vy: viewBox.y };
      (e.target as SVGElement).setPointerCapture?.(e.pointerId);
    },
    [viewBox.x, viewBox.y]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isPanning || !panStartRef.current) return;
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const unitsPerPixel = Math.max(viewBox.w / rect.width, viewBox.h / rect.height);
      const start = panStartRef.current;
      const dx = (e.clientX - start.x) * unitsPerPixel;
      const dy = (e.clientY - start.y) * unitsPerPixel;
      setViewBox((prev) => ({
        ...prev,
        x: start.vx - dx,
        y: start.vy - dy,
      }));
    },
    [isPanning, viewBox.w, viewBox.h]
  );

  const handlePointerUp = useCallback(() => {
    setIsPanning(false);
    panStartRef.current = null;
  }, []);

  const handleZoom = useCallback((factor: number) => {
    setViewBox((prev) => {
      const cx = prev.x + prev.w / 2;
      const cy = prev.y + prev.h / 2;
      const nw = Math.max(200, Math.min(1920, prev.w * factor));
      const nh = (nw / 960) * 600;
      return { x: cx - nw / 2, y: cy - nh / 2, w: nw, h: nh };
    });
  }, []);

  // React attaches wheel listeners as passive, so preventDefault there cannot stop the page scrolling.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1.1 : 0.9;
      const rect = svg.getBoundingClientRect();
      setViewBox((prev) => {
        const unitsPerPixel = Math.max(prev.w / rect.width, prev.h / rect.height);
        const mx = prev.x + prev.w / 2 + (e.clientX - rect.left - rect.width / 2) * unitsPerPixel;
        const my = prev.y + prev.h / 2 + (e.clientY - rect.top - rect.height / 2) * unitsPerPixel;
        const nw = Math.max(200, Math.min(1920, prev.w * factor));
        const nh = (nw / 960) * 600;
        const nx = mx - (nw / prev.w) * (mx - prev.x);
        const ny = my - (nh / prev.h) * (my - prev.y);
        return { x: nx, y: ny, w: nw, h: nh };
      });
    };
    svg.addEventListener("wheel", handleWheel, { passive: false });
    return () => svg.removeEventListener("wheel", handleWheel);
  }, []);

  const resetView = useCallback(() => {
    setViewBox({ x: 0, y: 0, w: 960, h: 600 });
  }, []);

  const eraLabel = useMemo(() => {
    const era = ERAS.find((e) => e.value === currentYear);
    return era?.label ?? formatYear(currentYear);
  }, [currentYear]);

  return (
    <div className="historical-map-container">
      <style>{`
        .historical-map-container {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          background: #0a0f1a;
          color: #e0d8c8;
          font-family: system-ui, sans-serif;
          overflow: hidden;
        }
        .hm-toolbar {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          background: rgba(10, 15, 26, 0.95);
          border-bottom: 1px solid rgba(200, 169, 81, 0.15);
          flex-wrap: wrap;
          z-index: 10;
        }
        .hm-era-label {
          font-size: 1.1rem;
          font-weight: 700;
          color: #c8a951;
          min-width: 100px;
          text-align: center;
        }
        .hm-layers {
          display: flex;
          gap: 6px;
          margin-left: auto;
        }
        .hm-layer-btn {
          padding: 4px 10px;
          border: 1px solid rgba(200, 169, 81, 0.3);
          border-radius: 4px;
          background: transparent;
          color: #e0d8c8;
          font-size: 0.75rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .hm-layer-btn.active {
          background: rgba(200, 169, 81, 0.2);
          border-color: #c8a951;
          color: #c8a951;
        }
        .hm-layer-btn:hover {
          border-color: #c8a951;
        }
        .hm-map-wrap {
          flex: 1;
          position: relative;
          overflow: hidden;
        }
        .hm-map-svg {
          width: 100%;
          height: 100%;
          display: block;
          cursor: grab;
          touch-action: none;
        }
        .hm-map-svg.panning {
          cursor: grabbing;
        }
        .hm-slider-bar {
          padding: 10px 16px;
          background: rgba(10, 15, 26, 0.95);
          border-top: 1px solid rgba(200, 169, 81, 0.15);
          display: flex;
          align-items: center;
          gap: 12px;
          z-index: 10;
        }
        .hm-slider {
          flex: 1;
          -webkit-appearance: none;
          appearance: none;
          height: 4px;
          background: rgba(200, 169, 81, 0.2);
          border-radius: 2px;
          outline: none;
        }
        .hm-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #c8a951;
          cursor: pointer;
          box-shadow: 0 0 6px rgba(200, 169, 81, 0.5);
        }
        .hm-slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #c8a951;
          cursor: pointer;
          border: none;
        }
        .hm-zoom-controls {
          position: absolute;
          top: 12px;
          right: 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          z-index: 5;
        }
        .hm-zoom-btn {
          width: 32px;
          height: 32px;
          border: 1px solid rgba(200, 169, 81, 0.3);
          border-radius: 4px;
          background: rgba(10, 15, 26, 0.85);
          color: #e0d8c8;
          font-size: 1.1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .hm-zoom-btn:hover {
          border-color: #c8a951;
          color: #c8a951;
        }
        .hm-tooltip {
          position: absolute;
          pointer-events: none;
          background: rgba(10, 15, 26, 0.95);
          border: 1px solid rgba(200, 169, 81, 0.4);
          border-radius: 6px;
          padding: 8px 12px;
          font-size: 0.8rem;
          color: #e0d8c8;
          z-index: 20;
          max-width: 200px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
        }
        .hm-tooltip strong {
          color: #c8a951;
          display: block;
          margin-bottom: 2px;
        }
        .hm-legend {
          position: absolute;
          bottom: 12px;
          left: 12px;
          background: rgba(10, 15, 26, 0.9);
          border: 1px solid rgba(200, 169, 81, 0.15);
          border-radius: 6px;
          padding: 8px 12px;
          font-size: 0.7rem;
          z-index: 5;
        }
        .hm-legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 3px;
        }
        .hm-legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        .hm-legend-line {
          width: 16px;
          height: 2px;
        }
        .hm-info-panel {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(10, 15, 26, 0.95);
          border: 1px solid rgba(200, 169, 81, 0.3);
          border-radius: 8px;
          padding: 12px 16px;
          font-size: 0.8rem;
          z-index: 15;
          max-width: 260px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
        }
        .hm-info-panel h3 {
          color: #c8a951;
          margin: 0 0 6px;
          font-size: 0.95rem;
        }
        .hm-info-panel p {
          margin: 0 0 4px;
          color: rgba(224, 216, 200, 0.8);
          line-height: 1.4;
        }
        .hm-info-close {
          position: absolute;
          top: 6px;
          right: 8px;
          background: none;
          border: none;
          color: rgba(224, 216, 200, 0.5);
          cursor: pointer;
          font-size: 1rem;
        }
        .hm-info-close:hover {
          color: #e0d8c8;
        }
        @keyframes dash-flow {
          to { stroke-dashoffset: -20; }
        }
        .hm-trade-route {
          animation: dash-flow 1.5s linear infinite;
        }
        @keyframes pulse {
          0%, 100% { r: 3; opacity: 0.8; }
          50% { r: 5; opacity: 1; }
        }
        .hm-city-pulse {
          animation: pulse 2s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hm-trade-route,
          .hm-city-pulse {
            animation: none;
          }
        }
      `}</style>

      <div className="hm-toolbar">
        <span className="hm-era-label">{eraLabel}</span>
        <div className="hm-layers">
          {(
            [
              ["civilizations", "文明"],
              ["tradeRoutes", "贸易路线"],
              ["battles", "战役"],
              ["migrations", "迁徙"],
            ] as [LayerKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              className={layers[key] ? "hm-layer-btn active" : "hm-layer-btn"}
              aria-pressed={layers[key]}
              onClick={() => toggleLayer(key)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="hm-map-wrap">
        <svg
          ref={svgRef}
          className={isPanning ? "hm-map-svg panning" : "hm-map-svg"}
          viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <defs>
            <radialGradient id="hm-bg-grad" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#0f1724" />
              <stop offset="100%" stopColor="#070b12" />
            </radialGradient>
            <filter id="hm-glow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect x="-500" y="-500" width="2960" height="1600" fill="url(#hm-bg-grad)" />

          <g opacity="0.3">
            {Object.entries(CONTINENT_PATHS).map(([id, path]) => (
              <path
                key={id}
                d={path}
                fill="rgba(200, 169, 81, 0.05)"
                stroke="rgba(200, 169, 81, 0.15)"
                strokeWidth="1"
              />
            ))}
          </g>

          {layers.migrations &&
            visibleMigrations.map((m) => (
              <path
                key={m.id}
                d={m.path}
                fill="none"
                stroke="rgba(100, 200, 255, 0.4)"
                strokeWidth="2"
                strokeDasharray="8 4"
                className="hm-trade-route"
              >
                <title>
                  {m.name} ({formatYear(m.startYear)} - {formatYear(m.endYear)})
                </title>
              </path>
            ))}

          {layers.civilizations &&
            visibleCivilizations.map((civ) => (
              <path
                key={civ.id}
                d={civ.path}
                fill={civ.color}
                fillOpacity={0.25}
                stroke={civ.color}
                strokeWidth="1.5"
                strokeOpacity={0.6}
              >
                <title>
                  {civ.name} ({formatYear(civ.startYear)} - {formatYear(civ.endYear)})
                </title>
              </path>
            ))}

          {layers.tradeRoutes &&
            visibleTradeRoutes.map((route) => (
              <path
                key={route.id}
                d={route.path}
                fill="none"
                stroke={route.color}
                strokeWidth="2.5"
                strokeDasharray="6 4"
                strokeLinecap="round"
                className="hm-trade-route"
                opacity={hoveredRoute?.id === route.id ? 1 : 0.7}
                onMouseEnter={() => setHoveredRoute(route)}
                onMouseLeave={() => setHoveredRoute(null)}
                style={{ cursor: "pointer" }}
              >
                <title>
                  {route.name} ({formatYear(route.startYear)} - {formatYear(route.endYear)})
                </title>
              </path>
            ))}

          {layers.battles &&
            visibleBattles.map((b) => (
              <g
                key={b.id}
                onMouseEnter={() => setHoveredBattle(b)}
                onMouseLeave={() => setHoveredBattle(null)}
                style={{ cursor: "pointer" }}
              >
                <circle cx={b.x} cy={b.y} r="3" fill="#E74C3C" opacity={0.8} />
                <circle
                  cx={b.x}
                  cy={b.y}
                  r="6"
                  fill="none"
                  stroke="#E74C3C"
                  strokeWidth="1"
                  opacity={0.4}
                >
                  {!reduceMotion && (
                    <>
                      <animate attributeName="r" values="3;8;3" dur="2s" repeatCount="indefinite" />
                      <animate
                        attributeName="opacity"
                        values="0.6;0;0.6"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    </>
                  )}
                </circle>
                {hoveredBattle?.id === b.id && (
                  <text
                    x={b.x}
                    y={b.y - 10}
                    textAnchor="middle"
                    fill="#E74C3C"
                    fontSize="8"
                    fontWeight="600"
                  >
                    {b.name}
                  </text>
                )}
              </g>
            ))}

          {layers.civilizations &&
            visibleCities.map((city) => (
              <g
                key={city.id}
                onMouseEnter={() => setHoveredCity(city)}
                onMouseLeave={() => setHoveredCity(null)}
                onClick={() => setChosenCity(selectedCity?.id === city.id ? null : city)}
                style={{ cursor: "pointer" }}
              >
                <circle cx={city.x} cy={city.y} r="3" fill="#c8a951" className="hm-city-pulse" />
                <circle
                  cx={city.x}
                  cy={city.y}
                  r={selectedCity?.id === city.id ? 7 : 5}
                  fill="none"
                  stroke="#c8a951"
                  strokeWidth="1"
                  opacity={0.5}
                />
                {(hoveredCity?.id === city.id || selectedCity?.id === city.id) && (
                  <text
                    x={city.x}
                    y={city.y - 10}
                    textAnchor="middle"
                    fill="#e0d8c8"
                    fontSize="8"
                    fontWeight="600"
                    style={{ pointerEvents: "none" }}
                  >
                    {city.name}
                  </text>
                )}
              </g>
            ))}
        </svg>

        <div className="hm-zoom-controls">
          <button
            className="hm-zoom-btn"
            onClick={() => handleZoom(0.7)}
            title="Zoom In"
            type="button"
          >
            +
          </button>
          <button
            className="hm-zoom-btn"
            onClick={() => handleZoom(1.4)}
            title="Zoom Out"
            type="button"
          >
            −
          </button>
          <button className="hm-zoom-btn" onClick={resetView} title="Reset" type="button">
            ⟲
          </button>
        </div>

        {selectedCity && (
          <div className="hm-info-panel">
            <button className="hm-info-close" onClick={() => setChosenCity(null)} type="button">
              ✕
            </button>
            <h3>{selectedCity.name}</h3>
            <p>
              {selectedCity.civilization} · {formatYear(selectedCity.startYear)} –{" "}
              {formatYear(selectedCity.endYear)}
            </p>
          </div>
        )}

        {hoveredRoute && !selectedCity && (
          <div className="hm-tooltip" style={{ top: 60, left: 16 }}>
            <strong>{hoveredRoute.name}</strong>
            {formatYear(hoveredRoute.startYear)} – {formatYear(hoveredRoute.endYear)}
          </div>
        )}

        <div className="hm-legend">
          <div className="hm-legend-item">
            <span className="hm-legend-dot" style={{ background: "#c8a951" }} />
            城市
          </div>
          <div className="hm-legend-item">
            <span className="hm-legend-dot" style={{ background: "#E74C3C" }} />
            战役
          </div>
          <div className="hm-legend-item">
            <span className="hm-legend-line" style={{ background: "#F1C40F" }} />
            贸易路线
          </div>
          <div className="hm-legend-item">
            <span className="hm-legend-line" style={{ background: "rgba(100,200,255,0.6)" }} />
            迁徙
          </div>
        </div>
      </div>

      <div className="hm-slider-bar">
        <span style={{ fontSize: "0.75rem", color: "rgba(224,216,200,0.5)" }}>3000 BCE</span>
        <input
          type="range"
          className="hm-slider"
          min={-3000}
          max={2000}
          step={50}
          value={yearStep}
          aria-valuetext={eraLabel}
          onChange={(e) => setYearStep(Number(e.target.value))}
          aria-label="Era slider"
        />
        <span style={{ fontSize: "0.75rem", color: "rgba(224,216,200,0.5)" }}>2000 CE</span>
      </div>
    </div>
  );
}
