"use client";

import { clsx } from "clsx";
import { useState, useMemo, useCallback, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { CIVILIZATIONS, DIMENSIONS } from "../../lib/civilization-comparison";

const MAX_SELECTION = 3;
const CHART_SIZE = 420;
const CHART_CENTER = CHART_SIZE / 2;
const CHART_RADIUS = 160;
const RING_COUNT = 5;

function polarToCartesian(angle: number, radius: number): { x: number; y: number } {
  const rad = ((angle - 90) * Math.PI) / 180;
  return {
    x: CHART_CENTER + radius * Math.cos(rad),
    y: CHART_CENTER + radius * Math.sin(rad),
  };
}

function getAxisEndpoints(): {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  labelX: number;
  labelY: number;
}[] {
  const angleStep = 360 / DIMENSIONS.length;
  return DIMENSIONS.map((_, i) => {
    const angle = i * angleStep;
    const end = polarToCartesian(angle, CHART_RADIUS);
    const label = polarToCartesian(angle, CHART_RADIUS + 28);
    return {
      x1: CHART_CENTER,
      y1: CHART_CENTER,
      x2: end.x,
      y2: end.y,
      labelX: label.x,
      labelY: label.y,
    };
  });
}

function getPolygonPoints(scores: Record<string, number>): string {
  const angleStep = 360 / DIMENSIONS.length;
  return DIMENSIONS.map((dim, i) => {
    const value = scores[dim.key] ?? 0;
    const radius = (value / 10) * CHART_RADIUS;
    const point = polarToCartesian(i * angleStep, radius);
    return `${point.x},${point.y}`;
  }).join(" ");
}

function getRingPath(radius: number): string {
  const angleStep = 360 / DIMENSIONS.length;
  const points = DIMENSIONS.map((_, i) => {
    const p = polarToCartesian(i * angleStep, radius);
    return `${p.x},${p.y}`;
  });
  return `M${points.join("L")}Z`;
}

interface HoverInfo {
  dimensionIndex: number;
  civilizationId: string;
  x: number;
  y: number;
}

export default function CivilizationCompare() {
  const [selected, setSelected] = useState<string[]>(["roman", "han"]);
  const [hoverInfo, setHoverInfo] = useState<HoverInfo | null>(null);
  const prefersReduced = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);

  const axisData = useMemo(() => getAxisEndpoints(), []);

  const toggleCivilization = useCallback((id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((c) => c !== id);
      if (prev.length >= MAX_SELECTION) return prev;
      return [...prev, id];
    });
  }, []);

  const selectedCivs = useMemo(
    () => CIVILIZATIONS.filter((c) => selected.includes(c.id)),
    [selected]
  );

  const handleDotHover = useCallback((dimIndex: number, civId: string, e: React.MouseEvent) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    setHoverInfo({
      dimensionIndex: dimIndex,
      civilizationId: civId,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleDotLeave = useCallback(() => setHoverInfo(null), []);

  const hoverCiv = hoverInfo ? CIVILIZATIONS.find((c) => c.id === hoverInfo.civilizationId) : null;
  const hoverDim = hoverInfo ? DIMENSIONS[hoverInfo.dimensionIndex] : null;
  const hoverValue = hoverCiv && hoverDim ? hoverCiv.scores[hoverDim.key] : null;

  return (
    <section className="civ-compare">
      <header className="civ-compare__header">
        <h2 className="civ-compare__title">文明比较矩阵</h2>
        <p className="civ-compare__subtitle">
          选择最多 {MAX_SELECTION} 个文明，通过六维雷达图对比它们的综合实力
        </p>
      </header>

      <div className="civ-compare__body">
        <aside className="civ-compare__selector" role="group" aria-label="选择文明">
          {CIVILIZATIONS.map((civ) => {
            const isSelected = selected.includes(civ.id);
            const isDisabled = !isSelected && selected.length >= MAX_SELECTION;
            return (
              <label
                key={civ.id}
                className={clsx(
                  "civ-option",
                  isSelected && "civ-option--selected",
                  isDisabled && "civ-option--disabled"
                )}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  disabled={isDisabled}
                  onChange={() => toggleCivilization(civ.id)}
                  className="civ-option__input"
                />
                <span className="civ-option__swatch" style={{ backgroundColor: civ.color }} />
                <span className="civ-option__name">{civ.name}</span>
                <span className="civ-option__peak">{civ.peak}</span>
              </label>
            );
          })}
        </aside>

        <div className="civ-compare__chart-wrap">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${CHART_SIZE} ${CHART_SIZE}`}
            className="civ-compare__svg"
            role="img"
            aria-label="文明比较雷达图"
          >
            <defs>
              {selectedCivs.map((civ) => (
                <linearGradient
                  key={`grad-${civ.id}`}
                  id={`grad-${civ.id}`}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor={civ.color} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={civ.color} stopOpacity={0.08} />
                </linearGradient>
              ))}
            </defs>

            {Array.from({ length: RING_COUNT }, (_, i) => {
              const radius = ((i + 1) / RING_COUNT) * CHART_RADIUS;
              return (
                <path
                  key={`ring-${i}`}
                  d={getRingPath(radius)}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth={i === RING_COUNT - 1 ? 1.2 : 0.6}
                  opacity={0.5}
                />
              );
            })}

            {axisData.map((axis, i) => (
              <line
                key={`axis-${i}`}
                x1={axis.x1}
                y1={axis.y1}
                x2={axis.x2}
                y2={axis.y2}
                stroke="var(--border)"
                strokeWidth={0.6}
                opacity={0.4}
              />
            ))}

            {axisData.map((axis, i) => (
              <text
                key={`label-${i}`}
                x={axis.labelX}
                y={axis.labelY}
                textAnchor="middle"
                dominantBaseline="central"
                className="civ-compare__axis-label"
              >
                {DIMENSIONS[i]?.icon} {DIMENSIONS[i]?.label}
              </text>
            ))}

            {Array.from({ length: RING_COUNT }, (_, i) => {
              const value = ((i + 1) / RING_COUNT) * 10;
              const pos = polarToCartesian(315, ((i + 1) / RING_COUNT) * CHART_RADIUS + 2);
              return (
                <text
                  key={`ring-label-${i}`}
                  x={pos.x + 6}
                  y={pos.y - 4}
                  className="civ-compare__ring-label"
                >
                  {value}
                </text>
              );
            })}

            {selectedCivs.map((civ) => (
              <motion.polygon
                key={civ.id}
                points={getPolygonPoints(civ.scores)}
                fill={`url(#grad-${civ.id})`}
                stroke={civ.color}
                strokeWidth={2}
                initial={prefersReduced ? undefined : { opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: `${CHART_CENTER}px ${CHART_CENTER}px` }}
              />
            ))}

            {selectedCivs.map((civ) =>
              DIMENSIONS.map((dim, i) => {
                const angleStep = 360 / DIMENSIONS.length;
                const value = civ.scores[dim.key] ?? 0;
                const radius = (value / 10) * CHART_RADIUS;
                const point = polarToCartesian(i * angleStep, radius);
                return (
                  <circle
                    key={`dot-${civ.id}-${dim.key}`}
                    cx={point.x}
                    cy={point.y}
                    r={4}
                    fill={civ.color}
                    stroke="var(--bg)"
                    strokeWidth={1.5}
                    className="civ-compare__dot"
                    onMouseEnter={(e) => handleDotHover(i, civ.id, e)}
                    onMouseLeave={handleDotLeave}
                  />
                );
              })
            )}
          </svg>

          {hoverInfo && hoverCiv && hoverDim && hoverValue !== null && (
            <div
              className="civ-compare__tooltip"
              style={{
                left: hoverInfo.x,
                top: hoverInfo.y - 48,
              }}
            >
              <span style={{ color: hoverCiv.color, fontWeight: 600 }}>{hoverCiv.name}</span>
              <span>
                {hoverDim.icon} {hoverDim.label}
              </span>
              <span className="civ-compare__tooltip-value">{hoverValue}/10</span>
            </div>
          )}
        </div>
      </div>

      {selectedCivs.length > 0 && (
        <div className="civ-compare__facts">
          {selectedCivs.map((civ) => (
            <motion.article
              key={civ.id}
              className="civ-fact-card"
              initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{ borderLeftColor: civ.color }}
            >
              <div className="civ-fact-card__header">
                <span className="civ-fact-card__swatch" style={{ backgroundColor: civ.color }} />
                <h3 className="civ-fact-card__name">{civ.name}</h3>
              </div>
              <div className="civ-fact-card__meta">
                <span>🏛 首都: {civ.capital}</span>
                <span>📅 建立: {civ.founded}</span>
                <span>📅 终结: {civ.ended}</span>
                <span>⭐ 鼎盛: {civ.peak}</span>
              </div>
              <p className="civ-fact-card__desc">{civ.fact}</p>
              <div className="civ-fact-card__scores">
                {DIMENSIONS.map((dim) => {
                  const val = civ.scores[dim.key] ?? 0;
                  return (
                    <div key={dim.key} className="civ-fact-score">
                      <span className="civ-fact-score__label">
                        {dim.icon} {dim.label}
                      </span>
                      <div className="civ-fact-score__bar-track">
                        <motion.div
                          className="civ-fact-score__bar-fill"
                          style={{ backgroundColor: civ.color }}
                          initial={prefersReduced ? undefined : { width: 0 }}
                          animate={{ width: `${(val / 10) * 100}%` }}
                          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                      <span className="civ-fact-score__value">{val}</span>
                    </div>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {selectedCivs.length === 0 && (
        <div className="civ-compare__empty">
          <p>请从上方选择文明以开始对比</p>
        </div>
      )}
    </section>
  );
}
