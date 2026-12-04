"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "@/subjects/physics/lib/cn";
import { useExperimentCanvas } from "./use-experiment-canvas";
import { useExperimentReducedMotion } from "./use-experiment-reduced-motion";
import {
  buildInterferenceField,
  INTERFERENCE_WAVE_SPEED,
  relativeInterferenceIntensity,
  waveComponentsAt,
} from "./wave-interference-model";

const MODEL_WIDTH = 256;
const CREST_COLOR = [106, 208, 255] as const;
const TROUGH_COLOR = [255, 180, 90] as const;
const INTENSITY_COLOR = [232, 216, 255] as const;
const WAVE_VIEWS = [
  { id: "displacement", label: "瞬时位移" },
  { id: "intensity", label: "平均强度" },
] as const;
type WaveView = (typeof WAVE_VIEWS)[number]["id"];

export function WaveInterference({ className }: { className?: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [wavelength, setWavelength] = useState(30);
  const [sourceDist, setSourceDist] = useState(80);
  const [phaseDegrees, setPhaseDegrees] = useState(0);
  const [view, setView] = useState<WaveView>("displacement");
  const [elapsed, setElapsed] = useState(0);
  const timeRef = useRef(0);
  const uiClock = useRef(0);
  const imageDataRef = useRef<ImageData | null>(null);
  const fieldRef = useRef<ReturnType<typeof buildInterferenceField> | null>(null);
  const tmpCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useExperimentReducedMotion();
  const inputId = useId();
  const pause = useCallback(() => setIsPlaying(false), []);
  const parameters = useMemo(
    () => ({ wavelength, separation: sourceDist, phaseOffset: (phaseDegrees * Math.PI) / 180 }),
    [wavelength, sourceDist, phaseDegrees]
  );
  const omega = (2 * Math.PI * INTERFERENCE_WAVE_SPEED) / wavelength;
  const center = waveComponentsAt(0, 0, parameters);
  const centerDisplacement =
    center.real * Math.cos(omega * elapsed) + center.imaginary * Math.sin(omega * elapsed);
  const centerIntensity = relativeInterferenceIntensity(center.real, center.imaginary);
  const isIntensity = view === "intensity";

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      if (w <= 0 || h <= 0) return;
      const resW = MODEL_WIDTH;
      const resH = Math.max(1, Math.round((MODEL_WIDTH * h) / w));
      if (!imageDataRef.current || imageDataRef.current.height !== resH) {
        imageDataRef.current = ctx.createImageData(resW, resH);
      }
      const data = imageDataRef.current.data;
      if (fieldRef.current?.parameters !== parameters || fieldRef.current.height !== resH) {
        fieldRef.current = buildInterferenceField(resW, resH, parameters);
      }
      const { real, imaginary } = fieldRef.current;
      const s1x = resW / 2 - sourceDist / 2;
      const s2x = resW / 2 + sourceDist / 2;
      const temporalPhase = omega * timeRef.current;
      const cosTime = Math.cos(temporalPhase);
      const sinTime = Math.sin(temporalPhase);

      for (let cell = 0; cell < real.length; cell++) {
        const re = real[cell]!;
        const im = imaginary[cell]!;
        const signed = (re * cosTime + im * sinTime) / 2;
        const strength = isIntensity
          ? Math.sqrt(relativeInterferenceIntensity(re, im))
          : Math.abs(signed);
        const color = isIntensity ? INTENSITY_COLOR : signed >= 0 ? CREST_COLOR : TROUGH_COLOR;
        const index = cell * 4;
        data[index] = 6 + strength * (color[0] - 6);
        data[index + 1] = 8 + strength * (color[1] - 8);
        data[index + 2] = 20 + strength * (color[2] - 20);
        data[index + 3] = 255;
      }
      if (!tmpCanvasRef.current) tmpCanvasRef.current = document.createElement("canvas");
      const tmp = tmpCanvasRef.current;
      if (tmp.width !== resW || tmp.height !== resH) {
        tmp.width = resW;
        tmp.height = resH;
      }
      const tmpCtx = tmp.getContext("2d");
      if (!tmpCtx) return;
      tmpCtx.putImageData(imageDataRef.current, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(tmp, 0, 0, w, h);

      const scale = w / resW;
      const srcY = h / 2;
      const sourceXs = [s1x * scale, s2x * scale];
      for (let i = 0; i < sourceXs.length; i++) {
        const x = sourceXs[i]!;
        ctx.fillStyle = "rgba(106,208,255,0.3)";
        ctx.beginPath();
        const sourcePhase = i === 0 ? 0 : parameters.phaseOffset;
        const radius = isIntensity ? 9 : 9 + 2 * Math.cos(sourcePhase - temporalPhase);
        ctx.arc(x, srcY, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#6ad0ff";
        ctx.beginPath();
        ctx.arc(x, srcY, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.font = "11px monospace";
        ctx.textAlign = "center";
        ctx.fillText(i === 0 ? "S₁" : "S₂", x, srcY - 16);
      }
      ctx.strokeStyle = "rgba(255,255,255,0.3)";
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(sourceXs[0]!, srcY + 18);
      ctx.lineTo(sourceXs[1]!, srcY + 18);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = "rgba(255,255,255,0.9)";
      ctx.beginPath();
      ctx.arc(w / 2, srcY, 4, 0, Math.PI * 2);
      ctx.stroke();
    },
    [isIntensity, omega, parameters, sourceDist]
  );

  const step = useCallback((seconds: number) => {
    timeRef.current += seconds;
    uiClock.current += seconds;
    if (uiClock.current >= 0.1) {
      setElapsed(timeRef.current);
      uiClock.current = 0;
    }
    return true;
  }, []);
  const { canvasRef, render, stop } = useExperimentCanvas(
    draw,
    step,
    isPlaying && !isIntensity && !reducedMotion,
    pause
  );
  useEffect(() => {
    if (reducedMotion) {
      stop();
      pause();
    }
  }, [reducedMotion, stop, pause]);

  const selectView = (nextView: WaveView) => {
    if (nextView === "intensity") {
      stop();
      pause();
      setElapsed(timeRef.current);
    }
    setView(nextView);
  };

  const toggle = () => {
    if (isPlaying) {
      stop();
      pause();
      setElapsed(timeRef.current);
      return;
    }
    if (reducedMotion) {
      step(0.1);
      setElapsed(timeRef.current);
      render();
    } else setIsPlaying(true);
  };
  const reset = () => {
    stop();
    pause();
    timeRef.current = 0;
    uiClock.current = 0;
    setElapsed(0);
    render();
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div role="group" aria-label="图示物理量" className="flex flex-wrap gap-2">
        {WAVE_VIEWS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={view === id}
            onClick={() => selectView(id)}
            className={cn(
              "focus-visible:outline-accent-cool min-h-11 rounded-lg px-4 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-colors",
              view === id
                ? "bg-accent-cool/20 text-accent-cool"
                : "bg-fg-disabled/20 text-fg-secondary hover:bg-fg-disabled/30"
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="border-fg-disabled/30 bg-bg-deep aspect-[16/9] w-full overflow-hidden rounded-xl border">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={
            isIntensity
              ? "两个相干圆波源的相对平均强度，越亮表示强度越高，圆点为两个波源的中点"
              : "两个相干圆波源的瞬时位移叠加，蓝色为正、金色为负、深色接近零，圆点为两个波源的中点"
          }
          className="h-full w-full"
        />
      </div>
      <p className="text-fg-muted text-xs">
        {isIntensity ? "越亮表示平均强度越高。" : "蓝色为正位移，金色为负位移，深色接近零位移。"}
        圆点标出两个波源的中点，两条传播路径等长。
      </p>
      <dl className="border-fg-disabled/30 bg-bg-panel/40 grid grid-cols-2 gap-3 rounded-lg border p-3 text-sm">
        <div>
          <dt className="text-fg-muted text-xs">中点平均强度</dt>
          <dd className="text-accent-cool mt-1 font-mono tabular-nums">
            {(centerIntensity * 100).toFixed(1)}%
          </dd>
        </div>
        {!isIntensity && (
          <div>
            <dt className="text-fg-muted text-xs">中点瞬时位移</dt>
            <dd className="text-fg-primary mt-1 font-mono tabular-nums">
              {(Math.abs(centerDisplacement) < 0.005 ? 0 : centerDisplacement).toFixed(2)}
            </dd>
          </div>
        )}
        {isIntensity && (
          <div>
            <dt className="text-fg-muted text-xs">源间相位差</dt>
            <dd className="text-fg-primary mt-1 font-mono tabular-nums">{phaseDegrees}°</dd>
          </div>
        )}
      </dl>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <label
            htmlFor={`${inputId}-wavelength`}
            className="text-fg-secondary w-16 shrink-0 text-xs"
          >
            波长 λ
          </label>
          <input
            id={`${inputId}-wavelength`}
            type="range"
            min={15}
            max={60}
            value={wavelength}
            aria-valuetext={`${wavelength} 图示单位`}
            onChange={(e) => setWavelength(Number(e.target.value))}
            className="accent-accent-cool min-w-0 flex-1"
          />
          <span className="text-fg-muted w-8 text-right font-mono text-xs">{wavelength}</span>
        </div>
        <div className="flex items-center gap-3">
          <label
            htmlFor={`${inputId}-source-distance`}
            className="text-fg-secondary w-16 shrink-0 text-xs"
          >
            源距 d
          </label>
          <input
            id={`${inputId}-source-distance`}
            type="range"
            min={30}
            max={200}
            value={sourceDist}
            aria-valuetext={`${sourceDist} 图示单位`}
            onChange={(e) => setSourceDist(Number(e.target.value))}
            className="accent-accent-cool min-w-0 flex-1"
          />
          <span className="text-fg-muted w-8 text-right font-mono text-xs">{sourceDist}</span>
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor={`${inputId}-phase`} className="text-fg-secondary w-16 shrink-0 text-xs">
            相位差 Δφ
          </label>
          <input
            id={`${inputId}-phase`}
            type="range"
            min={-180}
            max={180}
            value={phaseDegrees}
            aria-valuetext={`${phaseDegrees} 度`}
            onChange={(e) => setPhaseDegrees(Number(e.target.value))}
            className="accent-accent-cool min-w-0 flex-1"
          />
          <span className="text-fg-muted w-8 text-right font-mono text-xs">{phaseDegrees}°</span>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="相位差预设">
          {[
            { degrees: 0, label: "同相 0°" },
            { degrees: 180, label: "反相 180°" },
          ].map(({ degrees, label }) => (
            <button
              key={degrees}
              type="button"
              aria-pressed={phaseDegrees === degrees || (degrees === 180 && phaseDegrees === -180)}
              onClick={() => setPhaseDegrees(degrees)}
              className="text-fg-secondary bg-fg-disabled/20 hover:bg-fg-disabled/30 aria-pressed:text-accent-cool aria-pressed:bg-accent-cool/15 rounded-lg px-3 py-2 text-xs"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {!isIntensity && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-pressed={isPlaying}
            className="bg-accent-cool/20 text-accent-cool hover:bg-accent-cool/30 rounded-lg px-4 py-2 text-sm transition-colors"
          >
            {isPlaying
              ? "暂停"
              : reducedMotion
                ? "推进0.1秒"
                : elapsed > 0
                  ? "继续干涉"
                  : "开始干涉"}
          </button>
          <button
            type="button"
            onClick={reset}
            className="bg-fg-disabled/20 text-fg-secondary hover:bg-fg-disabled/30 rounded-lg px-4 py-2 text-sm transition-colors"
          >
            重置时间
          </button>
          <p
            className="text-accent-cool font-mono text-xs"
            aria-live={isPlaying ? "off" : "polite"}
          >
            时间 {elapsed.toFixed(1)} s
          </p>
        </div>
      )}
      <div className="border-accent-cool/20 bg-accent-cool/5 text-fg-secondary rounded-lg border p-3 text-xs leading-relaxed">
        <p>
          同频圆波满足 u=A₁cos(kr₁−ωt)+A₂cos(kr₂−ωt+Δφ)，其中 k=2π/λ，ω=kv。
          两个波源等强，波速固定为 {INTERFERENCE_WAVE_SPEED} 图示单位/秒。传播振幅随距离按 1/√r
          减小，在源附近取有限值。
        </p>
        <p className="mt-2">
          平均强度与一个周期内的位移平方平均值成正比。这里以两列单位振幅波同相叠加的强度为 100%。
          试着在同相和反相之间切换。中点两列波等幅，反相时每一刻的位移都抵消。其他位置的瞬时位移也可能经过零点，平均强度图能显示这些位置的长期差异。
        </p>
        <a
          href="https://www.feynmanlectures.caltech.edu/I_29.html#Ch29-S5"
          target="_blank"
          rel="noreferrer"
          className="text-accent-cool mt-2 inline-block underline"
        >
          Feynman讲义 · 两源叠加、振幅与强度
        </a>
      </div>
    </div>
  );
}
