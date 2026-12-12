"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useExperimentReducedMotion } from "./use-experiment-reduced-motion";
import { cn } from "@/subjects/physics/lib/cn";
import { TORSION, torsionResponse, type TorsionGeometry } from "./classic-experiment-models";
import { useExperimentCanvas } from "./use-experiment-canvas";

type Point = { x: number; y: number };

function torsionPhase(seconds: number): string {
  if (seconds < TORSION.approachSeconds) return "放置大球，扭杆固定";
  if (seconds < TORSION.endSeconds) return "引力矩驱动扭转";
  return "接近平衡";
}

function drawMass(ctx: CanvasRenderingContext2D, point: Point, radius: number, large: boolean) {
  const gradient = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius);
  gradient.addColorStop(0, large ? "#ffb45a" : "#6ad0ff");
  gradient.addColorStop(1, large ? "#a8651c" : "#1f5fa8");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(point.x, point.y, radius, 0, 2 * Math.PI);
  ctx.fill();
  ctx.fillStyle = "#ecf0ff";
  ctx.font = "11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(large ? "M" : "m", point.x, point.y + 4);
}
function drawForce(ctx: CanvasRenderingContext2D, from: Point, toward: Point) {
  const angle = Math.atan2(toward.y - from.y, toward.x - from.x);
  const end = { x: from.x + (toward.x - from.x) * 0.75, y: from.y + (toward.y - from.y) * 0.75 };
  ctx.strokeStyle = "rgba(255,180,90,.65)";
  ctx.fillStyle = ctx.strokeStyle;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(end.x, end.y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(end.x, end.y);
  ctx.lineTo(end.x - 5 * Math.cos(angle - 0.5), end.y - 5 * Math.sin(angle - 0.5));
  ctx.lineTo(end.x - 5 * Math.cos(angle + 0.5), end.y - 5 * Math.sin(angle + 0.5));
  ctx.fill();
}
function drawBalance(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  seconds: number,
  geometry: TorsionGeometry
) {
  const { angle } = torsionResponse(seconds, geometry);
  const visualAngle = angle * TORSION.visualGain;
  const center = { x: w * 0.5, y: h * 0.48 };
  const arm = w * 0.22;
  const approach = Math.min(1, seconds / TORSION.approachSeconds);
  const offset = h * 0.35 * (1 - approach) + (arm * geometry.separationM * approach) / TORSION.armM;
  ctx.fillStyle = "#060814";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(168,173,189,.4)";
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(center.x - arm, center.y);
  ctx.lineTo(center.x + arm, center.y);
  ctx.stroke();
  ctx.setLineDash([]);
  const small = [-1, 1].map((sign) => ({
    x: center.x + sign * arm * Math.cos(visualAngle),
    y: center.y + sign * arm * Math.sin(visualAngle),
  }));
  const large = [-1, 1].map((sign) => ({ x: center.x + sign * arm, y: center.y + sign * offset }));
  ctx.strokeStyle = "#a8adbd";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(small[0]!.x, small[0]!.y);
  ctx.lineTo(small[1]!.x, small[1]!.y);
  ctx.stroke();
  for (let i = 0; i < 2; i++) {
    if (seconds >= TORSION.approachSeconds) drawForce(ctx, small[i]!, large[i]!);
    drawMass(ctx, large[i]!, Math.min(18, w * 0.05), true);
    drawMass(ctx, small[i]!, Math.min(10, w * 0.026), false);
  }
  ctx.fillStyle = "#ecf0ff";
  ctx.beginPath();
  ctx.arc(center.x, center.y, 3, 0, 2 * Math.PI);
  ctx.fill();
  ctx.fillStyle = "#b4bdcc";
  ctx.font = "11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("俯视 · 悬丝垂直于图面", center.x, h * 0.08);
  ctx.fillText(torsionPhase(seconds), center.x, h * 0.94);
  ctx.fillStyle = "#ffb45a";
  ctx.fillText(`图示偏角 ${((visualAngle * 180) / Math.PI).toFixed(2)}°`, center.x, h * 0.8);
}

export function CavendishExperiment({ className }: { className?: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [geometry, setGeometry] = useState<TorsionGeometry>(TORSION);
  const clock = useRef(0);
  const uiClock = useRef(0);
  const reduceMotion = useExperimentReducedMotion();
  const pause = useCallback(() => {
    setElapsed(clock.current);
    uiClock.current = 0;
    setIsPlaying(false);
  }, []);
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) =>
      drawBalance(ctx, w, h, clock.current, geometry),
    [geometry]
  );
  const step = useCallback((seconds: number) => {
    clock.current = Math.min(TORSION.endSeconds, clock.current + seconds);
    uiClock.current += seconds;
    const finished = clock.current >= TORSION.endSeconds;
    if (uiClock.current >= 0.1 || finished) {
      setElapsed(clock.current);
      uiClock.current = 0;
    }
    return !finished;
  }, []);
  const { canvasRef, render, stop } = useExperimentCanvas(draw, step, isPlaying, pause);
  useEffect(() => {
    if (reduceMotion) {
      stop();
      pause();
    }
  }, [reduceMotion, pause, stop]);
  const reset = () => {
    stop();
    setIsPlaying(false);
    clock.current = 0;
    uiClock.current = 0;
    setElapsed(0);
    render();
  };
  const changeGeometry = (next: Partial<TorsionGeometry>) => {
    reset();
    setGeometry((current) => ({ ...current, ...next }));
  };
  const start = () => {
    if (reduceMotion) {
      clock.current = TORSION.endSeconds;
      setElapsed(clock.current);
      render();
      return;
    }
    if (clock.current >= TORSION.endSeconds) {
      clock.current = 0;
      setElapsed(0);
    }
    setIsPlaying(true);
  };
  const response = torsionResponse(elapsed, geometry);
  const degrees = (response.angle * 180) / Math.PI;
  const equilibriumDegrees = (response.equilibrium * 180) / Math.PI;
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-fg-secondary grid gap-1 text-sm">
          <span>
            每个大球质量{" "}
            <strong className="text-fg-primary font-mono">
              {geometry.largeMassKg.toFixed(1)} kg
            </strong>
          </span>
          <input
            type="range"
            aria-label="每个大球质量"
            aria-valuetext={`${geometry.largeMassKg.toFixed(1)} 千克`}
            min={0.5}
            max={2.5}
            step={0.1}
            value={geometry.largeMassKg}
            onChange={(event) => changeGeometry({ largeMassKg: event.currentTarget.valueAsNumber })}
            className="accent-accent-cool min-h-8 w-full"
          />
        </label>
        <label className="text-fg-secondary grid gap-1 text-sm">
          <span>
            近邻球心距{" "}
            <strong className="text-fg-primary font-mono">
              {(geometry.separationM * 100).toFixed(1)} cm
            </strong>
          </span>
          <input
            type="range"
            aria-label="近邻球心距"
            aria-valuetext={`${(geometry.separationM * 100).toFixed(1)} 厘米`}
            min={5}
            max={11}
            step={0.5}
            value={geometry.separationM * 100}
            onChange={(event) =>
              changeGeometry({ separationM: event.currentTarget.valueAsNumber / 100 })
            }
            className="accent-accent-cool min-h-8 w-full"
          />
        </label>
      </div>
      <p className="text-fg-secondary text-xs leading-relaxed">
        保持质量不变，对比 5 cm 和 10 cm 的近邻引力，再看远端大球抵消了多少力矩。
      </p>
      <dl className="bg-bg-panel grid grid-cols-2 gap-3 rounded-lg p-3 text-xs sm:grid-cols-4">
        <div>
          <dt className="text-fg-secondary">单个近邻引力</dt>
          <dd className="text-fg-primary mt-1 font-mono">
            {(response.nearForce * 1e9).toFixed(3)} nN
          </dd>
        </div>
        <div>
          <dt className="text-fg-secondary">远端抵消比例</dt>
          <dd className="text-fg-primary mt-1 font-mono">
            {(response.opposingFraction * 100).toFixed(2)}%
          </dd>
        </div>
        <div>
          <dt className="text-fg-secondary">净引力矩</dt>
          <dd className="text-fg-primary mt-1 font-mono">
            {(response.torque * 1e9).toFixed(3)} nN·m
          </dd>
        </div>
        <div>
          <dt className="text-fg-secondary">预测平衡偏角</dt>
          <dd className="text-fg-primary mt-1 font-mono">{equilibriumDegrees.toFixed(5)}°</dd>
        </div>
      </dl>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-bg-panel rounded-lg p-2">
          <p className="text-fg-secondary">{torsionPhase(elapsed)}</p>
          <p className="text-fg-muted mt-1">演示时间 {elapsed.toFixed(1)}s</p>
        </div>
        <div className="bg-bg-panel rounded-lg p-2">
          <p className="text-fg-muted">模型实际偏角</p>
          <p className="text-accent-warm mt-1 font-mono">{degrees.toFixed(5)}°</p>
        </div>
      </div>
      <div className="border-fg-disabled/30 bg-bg-deep aspect-[4/3] w-full overflow-hidden rounded-xl border">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="扭秤俯视示意，箭头表示近邻引力，偏角放大 1000 倍"
          className="h-full w-full"
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={
            isPlaying
              ? () => {
                  stop();
                  pause();
                }
              : start
          }
          aria-pressed={isPlaying}
          className="bg-accent-cool/20 text-accent-cool hover:bg-accent-cool/30 rounded-lg px-4 py-2 text-sm transition-colors"
        >
          {isPlaying
            ? "暂停"
            : reduceMotion
              ? "显示平衡示意"
              : elapsed >= TORSION.endSeconds
                ? "重新演示"
                : elapsed > 0
                  ? "继续"
                  : "放置大铅球"}
        </button>
        <button
          onClick={reset}
          className="bg-fg-disabled/20 text-fg-secondary hover:bg-fg-disabled/30 rounded-lg px-4 py-2 text-sm transition-colors"
        >
          重置扭杆
        </button>
      </div>
      <p className="text-fg-muted text-xs">
        蓝球 m、金球 M。箭头表示近邻引力，球大小为示意。偏角放大 1000 倍，动力过程按 20 倍速播放。
      </p>
      <div className="border-accent-warm/20 bg-accent-warm/5 text-fg-secondary rounded-lg border p-3 text-xs">
        <p className="font-mono">Iθ¨ + cθ˙ + κθ = τ_g；平衡时 κθ = τ_g</p>
        <p className="mt-2">
          小球 m = 20 g，半臂长 L = 0.10 m，κ = 1.1×10⁻⁶ N·m/rad。单个近邻引力为 GMm/r²。
          在未转动的几何下，远端大球的切向力矩方向相反，抵消比例为 [r/√(4L² + r²)]³。
          动画把净力矩当作常量并忽略杆的惯量，释放后采用临界阻尼响应。
        </p>
        <p className="mt-2">
          模型以 CODATA 2022 的 G = 6.67430×10⁻¹¹ N·m²/kg²
          计算偏角。真实实验反过来，先测偏角与校准装置，再估计 G。
        </p>
        <p className="mt-2">
          卡文迪什在 1798 年报告了地球平均密度。这里用现代记号演示扭秤测量原理。
        </p>
        <div className="text-accent-cool mt-2 flex flex-wrap gap-3 underline">
          <a href="https://makingscience.royalsociety.org/items/l-and-p_11_68/paper-experiments-to-determine-the-density-of-the-earth-by-henry-cavendish">
            1798原稿与出版记录
          </a>
          <a href="https://physics.nist.gov/cuu/Constants/">NIST · CODATA常数</a>
        </div>
      </div>
    </div>
  );
}
