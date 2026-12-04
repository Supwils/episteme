"use client";

import { useState, useMemo, useId } from "react";
import { cn } from "@/subjects/physics/lib/cn";
import { ZoomableExperimentDiagram } from "./ZoomableExperimentDiagram";

import {
  carnotCyclePoints,
  isothermalPath,
  adiabaticPath,
  carnotEnergy,
  type CarnotParams,
} from "./experiment-models";

const SVG_W = 700;
const SVG_H = 400;
const PAD = { left: 60, right: 40, top: 40, bottom: 60 };
const PLOT_W = SVG_W - PAD.left - PAD.right;
const PLOT_H = SVG_H - PAD.top - PAD.bottom;
const STAGES = [
  { id: "AB", arrow: "A→B", color: "#ef4444", label: "等温膨胀" },
  { id: "BC", arrow: "B→C", color: "#60a5fa", label: "绝热膨胀" },
  { id: "CD", arrow: "C→D", color: "#fb923c", label: "等温压缩" },
  { id: "DA", arrow: "D→A", color: "#c084fc", label: "绝热压缩" },
] as const;
const MODES = [
  { id: "linear", label: "线性坐标" },
  { id: "log", label: "双对数坐标" },
] as const;
const coordinateFormat = new Intl.NumberFormat("zh-CN", { maximumSignificantDigits: 4 });
type PlotScale = (typeof MODES)[number]["id"];
type StageId = (typeof STAGES)[number]["id"];

function makeAxis(min: number, max: number, scale: PlotScale) {
  const forward = scale === "log" ? Math.log : (value: number) => value;
  const inverse = scale === "log" ? Math.exp : (value: number) => value;
  const start = forward(min);
  const span = forward(max) - start;
  return {
    fraction: (value: number) => (forward(value) - start) / span,
    tick: (fraction: number) => inverse(start + fraction * span),
  };
}

interface ThermodynamicCyclesProps {
  className?: string;
}

export function ThermodynamicCycles({ className }: ThermodynamicCyclesProps) {
  const [T_h, setT_h] = useState(600);
  const [T_c, setT_c] = useState(300);
  const [V_max, setV_max] = useState(4);
  const [scale, setScale] = useState<PlotScale>("linear");
  const [selectedStage, setSelectedStage] = useState<StageId | null>(null);
  const gradientId = useId();
  const arrowId = useId();
  const fieldId = useId();

  const params: CarnotParams = useMemo(
    () => ({
      T_h,
      T_c,
      V_a: 0.001,
      V_b: 0.001 * V_max,
      n: 1,
    }),
    [T_h, T_c, V_max]
  );

  const points = useMemo(() => carnotCyclePoints(params), [params]);

  const allVols = points.map((p) => p.x);
  const vMin = Math.min(...allVols) * 0.8;
  const vMax = Math.max(...allVols) * 1.2;

  const ab = useMemo(
    () => isothermalPath(params.V_a, params.V_b, points[0]!.y, 100),
    [params, points]
  );
  const bc = useMemo(() => adiabaticPath(points[1]!.x, points[2]!.x, points[1]!.y, 100), [points]);
  const cd = useMemo(() => isothermalPath(points[2]!.x, points[3]!.x, points[2]!.y, 100), [points]);
  const da = useMemo(() => adiabaticPath(points[3]!.x, points[0]!.x, points[3]!.y, 100), [points]);

  const allPressures = points.map((point) => point.y);
  const pMin = Math.min(...allPressures) * 0.8;
  const pMax = Math.max(...allPressures) * 1.2;
  const volumeAxis = makeAxis(vMin, vMax, scale);
  const pressureAxis = makeAxis(pMin, pMax, scale);

  function toSvgX(v: number): number {
    return PAD.left + volumeAxis.fraction(v) * PLOT_W;
  }

  function toSvgY(p: number): number {
    return PAD.top + (1 - pressureAxis.fraction(p)) * PLOT_H;
  }

  function buildPathD(pts: { v: number; p: number }[]): string {
    return pts
      .map(
        (pt, i) => `${i === 0 ? "M" : "L"} ${toSvgX(pt.v).toFixed(1)} ${toSvgY(pt.p).toFixed(1)}`
      )
      .join(" ");
  }

  const cyclePathD = buildPathD([...ab, ...bc.slice(1), ...cd.slice(1), ...da.slice(1)]) + " Z";
  const processes = STAGES.map((stage, index) => ({ ...stage, points: [ab, bc, cd, da][index]! }));

  const energy = carnotEnergy(params);
  const efficiency = energy.efficiency;

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="图表坐标">
        {MODES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setScale(id)}
            aria-pressed={scale === id}
            className={cn(
              "focus-visible:outline-accent-cool min-h-11 rounded-lg px-4 text-sm focus-visible:outline-2 focus-visible:outline-offset-2",
              scale === id
                ? "bg-accent-cool/20 text-accent-cool"
                : "bg-fg-disabled/20 text-fg-secondary hover:bg-fg-disabled/30"
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <ZoomableExperimentDiagram
        title="卡诺循环 PV 图"
        viewBoxWidth={SVG_W}
        viewBoxHeight={SVG_H}
        minimumFontSize={9}
      >
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="w-full"
          role="img"
          aria-label={`理想气体可逆卡诺循环压强体积图，${scale === "linear" ? "线性" : "双对数"}坐标，A到B到C到D顺时针`}
        >
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0.05" />
            </linearGradient>
            <marker id={arrowId} markerWidth={6} markerHeight={6} refX={5} refY={3} orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#f5f6fa" />
            </marker>
          </defs>

          <rect width={SVG_W} height={SVG_H} fill="#0a0a14" />

          {Array.from({ length: 6 }).map((_, i) => {
            const x = PAD.left + (i / 5) * PLOT_W;
            return (
              <g key={`gx-${i}`}>
                <line
                  x1={x}
                  y1={PAD.top}
                  x2={x}
                  y2={PAD.top + PLOT_H}
                  stroke="#1a1a2e"
                  strokeWidth={0.5}
                />
                <text
                  x={x}
                  y={SVG_H - 20}
                  textAnchor="middle"
                  fill="#9ca3af"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {coordinateFormat.format(1000 * volumeAxis.tick(i / 5))}
                </text>
              </g>
            );
          })}
          {Array.from({ length: 5 }).map((_, i) => {
            const y = PAD.top + (i / 4) * PLOT_H;
            return (
              <g key={`gy-${i}`}>
                <line
                  x1={PAD.left}
                  y1={y}
                  x2={PAD.left + PLOT_W}
                  y2={y}
                  stroke="#1a1a2e"
                  strokeWidth={0.5}
                />
                <text
                  x={PAD.left - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="#9ca3af"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {coordinateFormat.format(pressureAxis.tick(1 - i / 4) / 1e5)}
                </text>
              </g>
            );
          })}

          {scale === "linear" && <path d={cyclePathD} fill={`url(#${gradientId})`} stroke="none" />}

          {processes.map((process) => (
            <g key={process.id} opacity={selectedStage && selectedStage !== process.id ? 0.38 : 1}>
              <path
                d={buildPathD(process.points)}
                fill="none"
                stroke={process.color}
                strokeWidth={selectedStage === process.id ? 3 : 2}
              />
              {selectedStage === process.id && (
                <path
                  d={buildPathD(process.points.slice(46, 55))}
                  fill="none"
                  stroke="#f5f6fa"
                  strokeWidth={1.3}
                  markerEnd={`url(#${arrowId})`}
                />
              )}
            </g>
          ))}

          {points.map((pt) => (
            <g key={pt.label}>
              <circle
                cx={toSvgX(pt.x)}
                cy={toSvgY(pt.y)}
                r={5}
                fill="#fff"
                fillOpacity={0.2}
                stroke="#fff"
                strokeWidth={1}
              />
              <text
                x={toSvgX(pt.x) + 10}
                y={toSvgY(pt.y) - 8}
                fill="#f5f6fa"
                fontSize="12"
                fontFamily="monospace"
                fontWeight="700"
              >
                {pt.label}
              </text>
            </g>
          ))}

          <text
            x={PAD.left + PLOT_W / 2}
            y={SVG_H - 4}
            textAnchor="middle"
            fill="#9ca3af"
            fontSize="10"
            fontFamily="monospace"
          >
            体积 V (L)
          </text>
          <text
            x={14}
            y={PAD.top + PLOT_H / 2}
            textAnchor="middle"
            fill="#9ca3af"
            fontSize="10"
            fontFamily="monospace"
            transform={`rotate(-90, 14, ${PAD.top + PLOT_H / 2})`}
          >
            压强 P (bar)
          </text>
        </svg>
      </ZoomableExperimentDiagram>
      <p className="text-fg-muted text-xs">
        {scale === "linear"
          ? "线性 P–V 图中，着色的封闭区域对应循环净功。"
          : "双对数坐标展开低压、小体积区域。循环净功读取下方的 W。"}
      </p>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="高亮循环阶段">
        {STAGES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedStage(selectedStage === item.id ? null : item.id)}
            aria-pressed={selectedStage === item.id}
            className="text-fg-secondary hover:bg-fg-disabled/20 aria-pressed:bg-accent-cool/15 focus-visible:outline-accent-cool inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-xs focus-visible:outline-2"
          >
            <span
              className="inline-block h-0.5 w-4 rounded"
              style={{ backgroundColor: item.color }}
            />
            {item.label} {item.arrow}
          </button>
        ))}
      </div>

      <div className="border-accent-cool/20 bg-accent-cool/5 rounded-lg border px-4 py-2">
        <p className="text-accent-cool font-mono text-xs">
          η = 1 − T_c/T_h = 1 − {T_c}/{T_h} = {(efficiency * 100).toFixed(1)}%
        </p>
        <p className="text-accent-cool mt-1 font-mono text-xs">
          Q_h = {energy.heatIn.toFixed(1)} J · |Q_c| = {energy.heatOut.toFixed(1)} J · W ={" "}
          {energy.work.toFixed(1)} J
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="border-fg-disabled/30 bg-bg-panel/50 space-y-3 rounded-xl border p-4">
          <h3 className="text-fg-secondary text-sm font-semibold">参数调节</h3>
          <div className="flex items-center gap-3">
            <label htmlFor={`${fieldId}-hot`} className="text-fg-muted w-20 shrink-0 text-xs">
              T_h (热源)
            </label>
            <input
              type="range"
              id={`${fieldId}-hot`}
              min={400}
              max={1000}
              step={10}
              value={T_h}
              aria-valuetext={`${T_h} 开尔文`}
              onChange={(e) => {
                const next = Number(e.target.value);
                setT_h(next);
                setT_c((current) => Math.min(current, next - 50));
              }}
              className="min-w-0 flex-1 accent-red-500"
            />
            <span className="text-fg-muted w-16 text-right font-mono text-xs">{T_h} K</span>
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor={`${fieldId}-cold`} className="text-fg-muted w-20 shrink-0 text-xs">
              T_c (冷源)
            </label>
            <input
              type="range"
              id={`${fieldId}-cold`}
              min={200}
              max={T_h - 50}
              step={10}
              value={T_c}
              aria-valuetext={`${T_c} 开尔文`}
              onChange={(e) => setT_c(Number(e.target.value))}
              className="min-w-0 flex-1 accent-blue-500"
            />
            <span className="text-fg-muted w-16 text-right font-mono text-xs">{T_c} K</span>
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor={`${fieldId}-volume`} className="text-fg-muted w-20 shrink-0 text-xs">
              V_B / V_A
            </label>
            <input
              type="range"
              id={`${fieldId}-volume`}
              min={2}
              max={8}
              step={0.5}
              value={V_max}
              aria-valuetext={`${V_max} 倍`}
              onChange={(e) => setV_max(Number(e.target.value))}
              className="min-w-0 flex-1 accent-purple-500"
            />
            <span className="text-fg-muted w-16 text-right font-mono text-xs">
              ×{V_max.toFixed(1)}
            </span>
          </div>
        </div>

        <div className="border-fg-disabled/30 bg-bg-panel/50 rounded-xl border p-4">
          <table className="w-full text-right text-xs">
            <caption className="text-fg-secondary mb-3 text-left text-sm font-semibold">
              四个状态点
            </caption>
            <thead className="text-fg-muted">
              <tr>
                <th scope="col" className="pb-2 text-left">
                  点
                </th>
                <th scope="col" className="pb-2">
                  V (L)
                </th>
                <th scope="col" className="pb-2">
                  P (bar)
                </th>
                <th scope="col" className="pb-2">
                  T (K)
                </th>
              </tr>
            </thead>
            <tbody className="text-fg-primary font-mono tabular-nums">
              {points.map((point) => (
                <tr key={point.label} className="border-fg-disabled/30 border-t">
                  <th scope="row" className="py-2 text-left">
                    {point.label}
                  </th>
                  <td>{coordinateFormat.format(point.x * 1000)}</td>
                  <td>{coordinateFormat.format(point.y / 1e5)}</td>
                  <td>{point.temperature}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="border-fg-disabled/30 bg-bg-panel/50 rounded-xl border p-4">
        <table className="w-full text-right text-xs">
          <caption className="text-fg-secondary mb-3 text-left text-sm font-semibold">
            每个阶段的能量变化
          </caption>
          <thead className="text-fg-muted">
            <tr>
              <th scope="col" className="pb-2 text-left">
                阶段
              </th>
              <th scope="col" className="pb-2">
                Q (J)
              </th>
              <th scope="col" className="pb-2">
                W (J)
              </th>
              <th scope="col" className="pb-2">
                ΔU (J)
              </th>
            </tr>
          </thead>
          <tbody className="text-fg-primary font-mono tabular-nums">
            {energy.stages.map((stage, index) => {
              const process = STAGES[index]!;
              return (
                <tr
                  key={process.id}
                  className={cn(
                    "border-fg-disabled/30 border-t",
                    selectedStage === process.id && "bg-accent-cool/15"
                  )}
                >
                  <th scope="row" className="py-2 text-left">
                    {process.arrow}
                  </th>
                  <td>{stage.heat.toFixed(1)}</td>
                  <td>{stage.work.toFixed(1)}</td>
                  <td>{stage.deltaU.toFixed(1)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="text-fg-muted mt-2 text-xs leading-relaxed">
          ΔU = Q − W。Q 为正表示气体吸热，W 为正表示气体对外做功。
        </p>
      </div>

      <div className="border-accent-cool/20 bg-accent-cool/5 rounded-lg border p-3">
        <p className="text-fg-secondary text-xs leading-relaxed">
          <span className="text-accent-cool font-medium">卡诺循环：</span>
          源自卡诺 1824 年对热机的研究。本图采用 1 mol 理想气体、固定 γ=1.4 的可逆模型。
          由两个等温过程和两个绝热过程组成，其效率仅取决于热源和冷源的温度，
          是工作在同一对恒温热库之间热机的效率上限。温度使用 K。
          <a
            href="https://openstax.org/books/university-physics-volume-2/pages/4-5-the-carnot-cycle"
            className="text-accent-cool ml-1 underline underline-offset-2"
          >
            OpenStax 卡诺循环
          </a>
        </p>
      </div>
    </div>
  );
}
