"use client";

import { useState, useId, useRef, useEffect, useMemo } from "react";

import {
  type Tool,
  type Preset,
  type Point,
  type Line,
  type CircleShape,
  type AnimStep,
  GRID_SIZE,
  CANVAS_W,
  CANVAS_H,
  LABEL_OFFSET,
  PRESETS,
  dist,
  snapToGrid,
  getPointById,
  angleArcPath,
  angleArcMidpoint,
  createGeometryIds,
  buildGeometryPreset,
} from "./geometry-model";

export default function GeometryExplorer() {
  const [activePreset, setActivePreset] = useState<Preset | null>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [tool, setTool] = useState<Tool>("select");
  const [snap, setSnap] = useState(true);
  const [userPoints, setUserPoints] = useState<Point[]>([]);
  const [userLines, setUserLines] = useState<Line[]>([]);
  const [userCircles, setUserCircles] = useState<CircleShape[]>([]);
  const [lineStart, setLineStart] = useState<string | null>(null);
  const [circleCenter, setCircleCenter] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const instanceId = useId();
  const drawingIds = useRef<ReturnType<typeof createGeometryIds> | null>(null);
  if (!drawingIds.current) drawingIds.current = createGeometryIds(instanceId);
  const labelIndex = useRef(0);
  const uid = drawingIds.current.uid;
  const nextLabel = () => "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[labelIndex.current++ % 26]!;
  const animSteps = useMemo(
    () => (activePreset ? buildGeometryPreset(activePreset) : []),
    [activePreset]
  );

  const currentStep: AnimStep | null = animSteps[step] ?? null;

  useEffect(() => {
    if (playing && activePreset && animSteps.length > 0) {
      timerRef.current = setInterval(() => {
        setStep((prev) => {
          if (prev >= animSteps.length - 1) {
            setPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1800);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [playing, activePreset, animSteps.length]);

  function selectPreset(p: Preset) {
    if (timerRef.current) clearInterval(timerRef.current);
    setActivePreset(p);
    setStep(0);
    setPlaying(false);
  }

  function togglePlay() {
    if (!activePreset) return;
    if (step >= animSteps.length - 1) {
      setStep(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  }

  function nextStep() {
    if (step < animSteps.length - 1) setStep((s) => s + 1);
  }

  function prevStep() {
    if (step > 0) setStep((s) => s - 1);
  }

  function getSvgCoords(e: React.MouseEvent<SVGSVGElement>): { x: number; y: number } {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    let x = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
    let y = ((e.clientY - rect.top) / rect.height) * CANVAS_H;
    if (snap) {
      x = snapToGrid(x);
      y = snapToGrid(y);
    }
    return { x, y };
  }

  function handleCanvasClick(e: React.MouseEvent<SVGSVGElement>) {
    if (activePreset) return;
    const { x, y } = getSvgCoords(e);
    const label = nextLabel();

    if (tool === "point") {
      setUserPoints((prev) => [...prev, { id: uid(), x, y, label }]);
    } else if (tool === "line") {
      const clicked = userPoints.find((p) => Math.abs(p.x - x) < 12 && Math.abs(p.y - y) < 12);
      if (clicked) {
        if (lineStart) {
          if (lineStart !== clicked.id) {
            setUserLines((prev) => [...prev, { id: uid(), p1: lineStart, p2: clicked.id }]);
          }
          setLineStart(null);
        } else {
          setLineStart(clicked.id);
        }
      } else {
        const newPt = { id: uid(), x, y, label };
        setUserPoints((prev) => [...prev, newPt]);
        if (lineStart) {
          setUserLines((prev) => [...prev, { id: uid(), p1: lineStart, p2: newPt.id }]);
          setLineStart(null);
        } else {
          setLineStart(newPt.id);
        }
      }
    } else if (tool === "circle") {
      const clicked = userPoints.find((p) => Math.abs(p.x - x) < 12 && Math.abs(p.y - y) < 12);
      if (clicked) {
        if (circleCenter) {
          const center = userPoints.find((p) => p.id === circleCenter);
          if (center) {
            const r = dist(center, clicked);
            setUserCircles((prev) => [...prev, { id: uid(), center: circleCenter, radius: r }]);
          }
          setCircleCenter(null);
        } else {
          setCircleCenter(clicked.id);
        }
      } else {
        const newPt = { id: uid(), x, y, label };
        setUserPoints((prev) => [...prev, newPt]);
        if (circleCenter) {
          const center = userPoints.find((p) => p.id === circleCenter);
          if (center) {
            const r = dist(center, newPt);
            setUserCircles((prev) => [...prev, { id: uid(), center: circleCenter, radius: r }]);
          }
          setCircleCenter(null);
        } else {
          setCircleCenter(newPt.id);
        }
      }
    }
  }

  function clearCanvas() {
    setUserPoints([]);
    setUserLines([]);
    setUserCircles([]);
    setLineStart(null);
    setCircleCenter(null);
  }

  const displayPoints = currentStep ? currentStep.points : userPoints;
  const displayLines = currentStep ? currentStep.lines : userLines;
  const displayCircles = currentStep ? currentStep.circles : userCircles;
  const displayAngles = currentStep ? currentStep.angles : [];
  const displayDistances = currentStep ? currentStep.distances : [];
  const highlightIds = currentStep ? new Set(currentStep.highlight) : new Set<string>();

  return (
    <div className="border-border-faint bg-bg-panel w-full overflow-hidden border">
      <div className="border-border-faint flex flex-wrap items-center gap-2 border-b px-4 py-3">
        <span className="text-fg-muted mr-2 font-mono text-[10px] tracking-[0.22em] uppercase">
          预设构造
        </span>
        {(Object.entries(PRESETS) as [Preset, (typeof PRESETS)[Preset]][]).map(([key, val]) => (
          <button
            key={key}
            onClick={() => selectPreset(key)}
            className={`flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] tracking-[0.12em] transition-all ${
              activePreset === key
                ? "border-accent-indigo text-accent-indigo bg-accent-indigo/10"
                : "border-border-faint text-fg-secondary hover:border-fg-disabled/40 hover:text-fg-primary"
            }`}
          >
            <span className="text-sm">{val.icon}</span>
            {val.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row">
        <div className="flex-1 p-4">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            className="bg-bg-elevated border-border-faint w-full cursor-crosshair border"
            onClick={handleCanvasClick}
          >
            <defs>
              <pattern
                id={`${instanceId}-grid-small`}
                width={GRID_SIZE}
                height={GRID_SIZE}
                patternUnits="userSpaceOnUse"
              >
                <path
                  d={`M ${GRID_SIZE} 0 L 0 0 0 ${GRID_SIZE}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.3"
                  className="text-fg-disabled/20"
                />
              </pattern>
              <pattern
                id={`${instanceId}-grid-large`}
                width={GRID_SIZE * 5}
                height={GRID_SIZE * 5}
                patternUnits="userSpaceOnUse"
              >
                <rect
                  width={GRID_SIZE * 5}
                  height={GRID_SIZE * 5}
                  fill={`url(#${instanceId}-grid-small)`}
                />
                <path
                  d={`M ${GRID_SIZE * 5} 0 L 0 0 0 ${GRID_SIZE * 5}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.6"
                  className="text-fg-disabled/30"
                />
              </pattern>
            </defs>

            <rect width={CANVAS_W} height={CANVAS_H} fill={`url(#${instanceId}-grid-large)`} />

            {displayCircles.map((c) => {
              const center = getPointById(displayPoints, c.center);
              if (!center) return null;
              return (
                <circle
                  key={c.id}
                  cx={center.x}
                  cy={center.y}
                  r={c.radius}
                  fill="none"
                  stroke={c.construction ? "#475569" : "#6366f1"}
                  strokeWidth={c.construction ? 0.8 : 1.5}
                  strokeDasharray={c.construction ? "4 3" : "none"}
                  opacity={c.construction ? 0.5 : 0.8}
                />
              );
            })}

            {displayLines.map((l) => {
              const p1 = getPointById(displayPoints, l.p1);
              const p2 = getPointById(displayPoints, l.p2);
              if (!p1 || !p2) return null;
              return (
                <line
                  key={l.id}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={l.construction ? "#475569" : "#818cf8"}
                  strokeWidth={l.construction ? 0.8 : 1.8}
                  strokeDasharray={l.construction ? "4 3" : "none"}
                  opacity={l.construction ? 0.5 : 0.9}
                />
              );
            })}

            {displayAngles.map((a) => {
              const vertex = getPointById(displayPoints, a.vertex);
              if (!vertex) return null;
              const path = angleArcPath(vertex, a.from, a.to);
              const mid = angleArcMidpoint(vertex, a.from, a.to);
              return (
                <g key={a.id}>
                  <path d={path} fill="none" stroke={a.color} strokeWidth={1.2} opacity={0.8} />
                  <text
                    x={mid.x}
                    y={mid.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={a.color}
                    fontSize="10"
                    fontFamily="monospace"
                    opacity={0.9}
                  >
                    {a.degrees}°
                  </text>
                </g>
              );
            })}

            {displayDistances.map((d) => (
              <text
                key={d.id}
                x={d.x}
                y={d.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill={d.color}
                fontSize="10"
                fontFamily="monospace"
                opacity={0.85}
              >
                {d.value}
              </text>
            ))}

            {displayPoints.map((p) => {
              const isHighlight = highlightIds.has(p.id);
              return (
                <g key={p.id}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={isHighlight ? 5 : 3.5}
                    fill={isHighlight ? "#22d3ee" : "#e2e8f0"}
                    stroke={isHighlight ? "#22d3ee" : "#94a3b8"}
                    strokeWidth={isHighlight ? 2 : 1}
                  />
                  {p.label && (
                    <text
                      x={p.x}
                      y={p.y - LABEL_OFFSET}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="var(--color-fg-primary)"
                      fontSize="11"
                      fontFamily="monospace"
                      fontWeight="600"
                    >
                      {p.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="border-border-faint w-full border-t p-4 lg:w-64 lg:border-t-0 lg:border-l">
          {activePreset ? (
            <div className="space-y-4">
              <div>
                <h3 className="text-fg-primary font-display mb-1 text-sm font-semibold">
                  {PRESETS[activePreset].label}
                </h3>
                <p className="text-fg-muted font-mono text-[10px] tracking-[0.18em] uppercase">
                  {PRESETS[activePreset].labelEn}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevStep}
                  disabled={step === 0}
                  className="border-border-faint text-fg-secondary hover:text-fg-primary flex h-8 w-8 items-center justify-center border transition-colors disabled:opacity-30"
                >
                  ◀
                </button>
                <button
                  onClick={togglePlay}
                  className="border-accent-indigo text-accent-indigo hover:bg-accent-indigo/10 flex h-8 flex-1 items-center justify-center border transition-colors"
                >
                  {playing ? "⏸" : step >= animSteps.length - 1 ? "↻" : "▶"}
                </button>
                <button
                  onClick={nextStep}
                  disabled={step >= animSteps.length - 1}
                  className="border-border-faint text-fg-secondary hover:text-fg-primary flex h-8 w-8 items-center justify-center border transition-colors disabled:opacity-30"
                >
                  ▶
                </button>
              </div>

              <div className="text-fg-disabled font-mono text-[10px] tracking-[0.18em]">
                步骤 {step + 1} / {animSteps.length}
              </div>

              <div className="bg-bg-elevated border-border-faint border p-3">
                <p className="text-fg-secondary text-[13px] leading-relaxed">
                  {currentStep?.description ?? ""}
                </p>
              </div>

              <button
                onClick={() => {
                  if (timerRef.current) clearInterval(timerRef.current);
                  setActivePreset(null);
                  setStep(0);
                  setPlaying(false);
                }}
                className="border-border-faint text-fg-muted hover:text-fg-primary w-full border py-1.5 font-mono text-[11px] tracking-[0.12em] transition-colors"
              >
                自由绘制模式
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <h3 className="text-fg-primary font-display mb-1 text-sm font-semibold">
                  几何作图工具
                </h3>
                <p className="text-fg-muted font-mono text-[10px] tracking-[0.18em] uppercase">
                  Compass & Straightedge
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(["select", "point", "line", "circle"] as Tool[]).map((t) => {
                  const labels: Record<Tool, string> = {
                    select: "选择",
                    point: "点",
                    line: "线段",
                    circle: "圆",
                  };
                  return (
                    <button
                      key={t}
                      onClick={() => {
                        setTool(t);
                        setLineStart(null);
                        setCircleCenter(null);
                      }}
                      className={`border px-2.5 py-1 font-mono text-[11px] tracking-[0.12em] transition-all ${
                        tool === t
                          ? "border-accent-indigo text-accent-indigo bg-accent-indigo/10"
                          : "border-border-faint text-fg-secondary hover:border-fg-disabled/40"
                      }`}
                    >
                      {labels[t]}
                    </button>
                  );
                })}
              </div>

              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={snap}
                  onChange={(e) => setSnap(e.target.checked)}
                  className="accent-accent-indigo"
                />
                <span className="text-fg-secondary font-mono text-[11px] tracking-[0.12em]">
                  网格吸附
                </span>
              </label>

              {tool === "line" && lineStart && (
                <p className="text-accent-cyan font-mono text-[11px]">
                  已选起点，点击第二个点画线段
                </p>
              )}
              {tool === "circle" && circleCenter && (
                <p className="text-accent-cyan font-mono text-[11px]">已选圆心，点击一点确定半径</p>
              )}

              <div className="text-fg-disabled font-mono text-[10px] leading-relaxed tracking-[0.1em]">
                <p>点：{userPoints.length} 个</p>
                <p>线段：{userLines.length} 条</p>
                <p>圆：{userCircles.length} 个</p>
              </div>

              <button
                onClick={clearCanvas}
                className="border-border-faint text-fg-muted hover:text-fg-primary w-full border py-1.5 font-mono text-[11px] tracking-[0.12em] transition-colors"
              >
                清空画布
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
