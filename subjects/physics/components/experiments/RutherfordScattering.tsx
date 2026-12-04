"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useExperimentReducedMotion } from "./use-experiment-reduced-motion";
import { cn } from "@/subjects/physics/lib/cn";
import {
  coulombLengthFm,
  RUTHERFORD,
  rutherfordPath,
  scatteringAngle,
  scatteringClass,
  type ScatteringPath,
} from "./classic-experiment-models";
import { useExperimentCanvas } from "./use-experiment-canvas";

type Counts = { total: number; passed: number; scattered: number; reflected: number };
type Outcome = ReturnType<typeof scatteringClass>;
type Particle = { path: ScatteringPath; outcome: Outcome; age: number; counted: boolean };
const emptyCounts = (): Counts => ({ total: 0, passed: 0, scattered: 0, reflected: 0 });
const colors = { passed: "#6ad0ff", scattered: "#ffb45a", reflected: "#ff7b7b" };
const SINGLE_VIEW_WIDTH_FM = 900;

function drawApparatus(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = "#060814";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "rgba(255,180,90,.12)";
  ctx.fillRect(w * 0.575, h * 0.08, w * 0.03, h * 0.84);
  ctx.fillStyle = "#6ad0ff";
  ctx.fillRect(w * 0.035, h * 0.15, w * 0.025, h * 0.7);
  ctx.fillStyle = "#ffb45a";
  ctx.beginPath();
  ctx.arc(w * 0.59, h * 0.5, 3, 0, 2 * Math.PI);
  ctx.fill();
  ctx.font = "11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#b4bdcc";
  ctx.fillText("平行入射α粒子", w * 0.26, h * 0.08);
  ctx.fillText("Au核（放大）", w * 0.59, h * 0.95);
}

function drawParticle(ctx: CanvasRenderingContext2D, p: Particle, w: number, h: number) {
  const points = p.path.points;
  const first = points[0];
  if (!first) return;
  ctx.strokeStyle = colors[p.outcome];
  ctx.fillStyle = ctx.strokeStyle;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(first.x * w, first.y * h);
  let last = first;
  for (let i = 1; i < points.length; i++) {
    const next = points[i]!;
    if (next.time > p.age) {
      const fraction = Math.max(0, (p.age - last.time) / (next.time - last.time));
      last = {
        x: last.x + fraction * (next.x - last.x),
        y: last.y + fraction * (next.y - last.y),
        time: p.age,
      };
      ctx.lineTo(last.x * w, last.y * h);
      break;
    }
    last = next;
    ctx.lineTo(last.x * w, last.y * h);
  }
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(last.x * w, last.y * h, 2.5, 0, 2 * Math.PI);
  ctx.fill();
}

export function RutherfordScattering({ className }: { className?: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [stats, setStats] = useState<Counts>(emptyCounts);
  const [single, setSingle] = useState(false);
  const [energyMeV, setEnergyMeV] = useState<number>(RUTHERFORD.energyMeV);
  const [impactFm, setImpactFm] = useState(20);
  const reduceMotion = useExperimentReducedMotion();
  const particles = useRef<Particle[]>([]);
  const counts = useRef(emptyCounts());
  const aspect = useRef(16 / 9);
  const spawnClock = useRef(0);
  const uiClock = useRef(0);
  const pause = useCallback(() => setIsPlaying(false), []);
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      aspect.current = w / h;
      drawApparatus(ctx, w, h);
      if (single) {
        const path = rutherfordPath(impactFm, aspect.current, energyMeV, SINGLE_VIEW_WIDTH_FM);
        const outcome = scatteringClass(impactFm, energyMeV);
        drawParticle(ctx, { path, outcome, age: path.duration, counted: true }, w, h);
      } else {
        for (const particle of particles.current) drawParticle(ctx, particle, w, h);
      }
    },
    [energyMeV, impactFm, single]
  );
  const step = useCallback(
    (seconds: number) => {
      spawnClock.current += seconds;
      while (spawnClock.current >= 0.25) {
        spawnClock.current -= 0.25;
        const impact = ((Math.random() - 0.5) * RUTHERFORD.widthFm * 0.68) / aspect.current;
        particles.current.push({
          path: rutherfordPath(impact, aspect.current, energyMeV),
          outcome: scatteringClass(impact, energyMeV),
          age: 0,
          counted: false,
        });
        counts.current.total++;
      }
      for (const particle of particles.current) {
        particle.age += seconds;
        if (!particle.counted && particle.age >= particle.path.duration) {
          counts.current[particle.outcome]++;
          particle.counted = true;
        }
      }
      particles.current = particles.current.filter((p) => p.age <= p.path.duration + 1);
      uiClock.current += seconds;
      if (uiClock.current >= 0.1) {
        setStats({ ...counts.current });
        uiClock.current = 0;
      }
      return true;
    },
    [energyMeV]
  );
  const { canvasRef, render, stop } = useExperimentCanvas(draw, step, isPlaying, pause);
  useEffect(() => {
    if (reduceMotion) {
      stop();
      pause();
      setStats({ ...counts.current });
    }
  }, [reduceMotion, pause, stop]);

  const reset = () => {
    stop();
    pause();
    particles.current = [];
    counts.current = emptyCounts();
    spawnClock.current = 0;
    uiClock.current = 0;
    setStats(emptyCounts());
    render();
  };
  const start = () => {
    if (!reduceMotion) {
      setIsPlaying(true);
      return;
    }
    const impacts = [-1000, -300, -10, 0, 10, 300, 1000, 1500];
    counts.current = emptyCounts();
    particles.current = impacts.map((impact) => {
      const path = rutherfordPath(impact, aspect.current, energyMeV);
      const outcome = scatteringClass(impact, energyMeV);
      counts.current.total++;
      counts.current[outcome]++;
      return { path, outcome, age: path.duration, counted: true };
    });
    setStats({ ...counts.current });
    render();
  };
  const completed = stats.passed + stats.scattered + stats.reflected;
  const fraction = completed
    ? ((100 * (stats.scattered + stats.reflected)) / completed).toFixed(1)
    : "0.0";
  const length = coulombLengthFm(energyMeV);
  const angle = (scatteringAngle(impactFm, energyMeV) * 180) / Math.PI;
  const nearest = length + Math.hypot(length, impactFm);
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-wrap gap-2" role="group" aria-label="散射视图">
        {([false, true] as const).map((targeted) => (
          <button
            key={String(targeted)}
            type="button"
            aria-pressed={single === targeted}
            onClick={() => {
              if (single === targeted) return;
              reset();
              setSingle(targeted);
            }}
            className="border-border-subtle text-fg-secondary aria-pressed:text-fg-primary aria-pressed:bg-bg-panel min-h-9 rounded-full border px-3 text-sm"
          >
            {targeted ? "单粒子" : "粒子束"}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-fg-secondary grid gap-1 text-sm">
          入射能量 {energyMeV.toFixed(1)} MeV
          <input
            type="range"
            aria-label="入射能量"
            aria-valuetext={`${energyMeV.toFixed(1)} MeV`}
            min={2.5}
            max={10}
            step={0.5}
            value={energyMeV}
            onChange={(event) => {
              reset();
              setEnergyMeV(event.currentTarget.valueAsNumber);
            }}
            className="accent-accent-cool min-h-8 w-full"
          />
        </label>
        {single && (
          <label className="text-fg-secondary grid gap-1 text-sm">
            瞄准距离 b = {impactFm} fm
            <input
              type="range"
              aria-label="瞄准距离"
              aria-valuetext={`${impactFm} fm`}
              min={0}
              max={150}
              value={impactFm}
              onChange={(event) => setImpactFm(event.currentTarget.valueAsNumber)}
              className="accent-accent-cool min-h-8 w-full"
            />
          </label>
        )}
      </div>
      {single ? (
        <dl className="bg-bg-panel grid grid-cols-2 gap-2 rounded-lg p-3 text-xs">
          <div>
            <dt className="text-fg-secondary">最终散射角</dt>
            <dd className="text-fg-primary mt-1 font-mono">{angle.toFixed(2)}°</dd>
          </div>
          <div>
            <dt className="text-fg-secondary">最近核距（球心之间）</dt>
            <dd className="text-fg-primary mt-1 font-mono">{nearest.toFixed(2)} fm</dd>
          </div>
        </dl>
      ) : (
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4" aria-label="示意粒子计数">
          {[
            ["已发射", stats.total],
            ["小角度＜5°", stats.passed],
            ["偏转5°–90°", stats.scattered],
            ["后向＞90°", stats.reflected],
          ].map(([label, value]) => (
            <div key={label} className="bg-bg-panel rounded-lg p-2">
              <span className="text-fg-muted">{label}</span>
              <p className="text-fg-primary font-mono">{value}</p>
            </div>
          ))}
        </div>
      )}
      <div className="border-fg-disabled/30 bg-bg-deep aspect-[16/9] w-full overflow-hidden rounded-xl border">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={
            single
              ? `单粒子库仑散射轨迹，最终偏转 ${angle.toFixed(2)} 度`
              : "固定金核的单次库仑散射示意，轨迹颜色按渐近出射角分类"
          }
          className="h-full w-full"
        />
      </div>
      {!single && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={
              isPlaying
                ? () => {
                    stop();
                    pause();
                    setStats({ ...counts.current });
                  }
                : start
            }
            aria-pressed={isPlaying}
            className="bg-accent-cool/20 text-accent-cool hover:bg-accent-cool/30 rounded-lg px-4 py-2 text-sm transition-colors"
          >
            {isPlaying
              ? "暂停"
              : reduceMotion
                ? "显示示意轨迹"
                : stats.total
                  ? "继续发射"
                  : "发射α粒子"}
          </button>
          <button
            onClick={reset}
            className="bg-fg-disabled/20 text-fg-secondary hover:bg-fg-disabled/30 rounded-lg px-4 py-2 text-sm transition-colors"
          >
            重置
          </button>
        </div>
      )}
      <p className="text-fg-muted text-xs">
        {single
          ? `单粒子图宽 ${SINGLE_VIEW_WIDTH_FM} fm。保持 b 相同，比较 5 MeV 和 10 MeV。`
          : `已完成 ${completed} 条，其中 ≥5° 占 ${fraction}%（本页示意样本）。`}
        蓝色是小角度，金色是偏转，红色是后向。
      </p>
      <div className="border-accent-warm/20 bg-accent-warm/5 text-fg-secondary rounded-lg border p-3 text-xs">
        <p>
          单核模型以固定金核（Z = 79）计算 α
          粒子的非相对论库仑散射，忽略核反冲、电子屏蔽、能损和多次散射。 粒子束图宽为 6000
          fm，瞄准距离在图中均匀取样。核的大小和播放速度为示意。
        </p>
        <p className="mt-2 font-mono">
          tan(θ/2) = a/|b|，a = Zze²/(8πε₀E) ≈ {length.toFixed(2)} fm
        </p>
        <p className="mt-2">
          1909年Geiger与Marsden的散射实验及Rutherford1911年的分析支持电荷和质量集中于很小的核区。大角度比例依入射能量、箔厚和角度选择而变，不能给所有实验一个固定百分数。
        </p>
        <a
          href="https://www.lnl.infn.it/wp-content/uploads/Articolo_Rutherford_1911.pdf"
          className="text-accent-cool mt-2 inline-block underline"
        >
          Rutherford1911原文 · §2–3单次散射
        </a>
      </div>
    </div>
  );
}
