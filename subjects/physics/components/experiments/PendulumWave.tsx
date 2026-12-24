"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/subjects/physics/lib/cn";
import { useExperimentCanvas } from "./use-experiment-canvas";
import { useExperimentReducedMotion } from "./use-experiment-reduced-motion";

import {
  AMPLITUDE_RADIANS,
  buildPendulumArray,
  CHANGED_PENDULUM,
  END_SECONDS,
  PENDULUM_COUNT,
  pendulumSample,
  REPEAT_SECONDS,
} from "./pendulum-wave-model";

const REFERENCE = buildPendulumArray(0)[CHANGED_PENDULUM]!;
const CONTROL =
  "bg-fg-disabled/20 text-fg-secondary hover:bg-fg-disabled/30 min-h-11 rounded-lg px-3 text-sm";

export function PendulumWave({ className }: { className?: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [lengthChange, setLengthChange] = useState(0);
  const timeRef = useRef(0);
  const uiClock = useRef(0);
  const reducedMotion = useExperimentReducedMotion();
  const pendulums = useMemo(() => buildPendulumArray(lengthChange), [lengthChange]);
  const changedPendulum = pendulums[CHANGED_PENDULUM]!;
  const reading = pendulumSample(changedPendulum, elapsed);
  const resetCount = pendulums.filter(
    (pendulum) => pendulumSample(pendulum, elapsed).phaseErrorDegrees < 0.5
  ).length;
  const pause = useCallback(() => {
    setIsPlaying(false);
    setElapsed(timeRef.current);
  }, []);

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      if (w <= 0 || h <= 0) return;
      const t = timeRef.current;
      const pivotY = h * 0.1;
      const maxLen = h * 0.7;
      const bobRadius = Math.max(3, Math.min(9, w / 48));
      const maxPhysicalLength = pendulums[PENDULUM_COUNT - 1]!.length;
      const margin = maxLen * Math.sin(AMPLITUDE_RADIANS) + bobRadius + 5;
      const spacing = Math.max(0, w - 2 * margin) / (PENDULUM_COUNT - 1);

      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#060814");
      grad.addColorStop(1, "#0f1320");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#3a3e4a";
      ctx.fillRect(5, pivotY - 2, w - 10, 4);

      for (const [i, pendulum] of pendulums.entries()) {
        const pivotX = margin + spacing * i;
        const len = maxLen * (pendulum.length / maxPhysicalLength);
        const angle = pendulumSample(pendulum, t).angle;
        const bobX = pivotX + len * Math.sin(angle);
        const bobY = pivotY + len * Math.cos(angle);
        const hue = i === CHANGED_PENDULUM ? 41 : 190 + (i / (PENDULUM_COUNT - 1)) * 50;

        if (i === CHANGED_PENDULUM && lengthChange !== 0) {
          const originalAngle = pendulumSample(REFERENCE, t).angle;
          const originalLength = (maxLen * REFERENCE.length) / maxPhysicalLength;
          const refX = pivotX + originalLength * Math.sin(originalAngle);
          const refY = pivotY + originalLength * Math.cos(originalAngle);
          ctx.save();
          ctx.strokeStyle = "#e2bd70";
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(pivotX, pivotY);
          ctx.lineTo(refX, refY);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.arc(refX, refY, bobRadius + 1.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        ctx.strokeStyle = `hsla(${hue}, 60%, 70%, 0.6)`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        ctx.lineTo(bobX, bobY);
        ctx.stroke();
        ctx.fillStyle = "#777";
        ctx.beginPath();
        ctx.arc(pivotX, pivotY, 2, 0, Math.PI * 2);
        ctx.fill();
        const bobGrad = ctx.createRadialGradient(
          bobX - bobRadius * 0.2,
          bobY - bobRadius * 0.2,
          0,
          bobX,
          bobY,
          bobRadius
        );
        bobGrad.addColorStop(0, `hsl(${hue}, 80%, 65%)`);
        bobGrad.addColorStop(1, `hsl(${hue}, 70%, 35%)`);
        ctx.fillStyle = bobGrad;
        ctx.beginPath();
        ctx.arc(bobX, bobY, bobRadius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "rgba(168, 173, 189, 0.8)";
      ctx.font = "10px monospace";
      ctx.textAlign = "center";
      for (const i of [0, 7, 14]) {
        ctx.fillText(`T=${pendulums[i]!.period.toFixed(2)}s`, margin + spacing * i, h - 8);
      }
    },
    [lengthChange, pendulums]
  );

  const step = useCallback((seconds: number) => {
    timeRef.current = Math.min(END_SECONDS, timeRef.current + Math.max(0, seconds));
    uiClock.current += seconds;
    if (uiClock.current >= 0.1) {
      setElapsed(timeRef.current);
      uiClock.current = 0;
    }
    return timeRef.current < END_SECONDS;
  }, []);
  const { canvasRef, render, stop } = useExperimentCanvas(draw, step, isPlaying, pause);
  useEffect(() => {
    if (reducedMotion) {
      stop();
      pause();
    }
  }, [reducedMotion, stop, pause]);

  const toggle = () => {
    if (isPlaying) {
      stop();
      pause();
      return;
    }
    if (timeRef.current >= END_SECONDS) {
      timeRef.current = 0;
      uiClock.current = 0;
      setElapsed(0);
    }
    if (reducedMotion) {
      step(0.25);
      setElapsed(timeRef.current);
      render();
    } else setIsPlaying(true);
  };
  const seek = (seconds: number) => {
    stop();
    pause();
    timeRef.current = seconds;
    uiClock.current = 0;
    setElapsed(seconds);
    render();
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="border-fg-disabled/30 bg-bg-deep aspect-[16/9] w-full overflow-hidden rounded-xl border">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="十五个独立的小角度单摆，第八个以金色标出"
          className="h-full w-full"
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-fg-secondary grid gap-2 text-sm">
          <span className="flex justify-between gap-2">
            模型时间 <span className="font-mono">{elapsed.toFixed(2)} s</span>
          </span>
          <input
            type="range"
            min="0"
            max={END_SECONDS}
            step="0.05"
            aria-label="模型时间"
            aria-valuetext={`${elapsed.toFixed(2)} 秒`}
            value={elapsed}
            onChange={(event) => seek(event.currentTarget.valueAsNumber)}
            className="accent-accent-cool w-full"
          />
        </label>
        <label className="text-fg-secondary grid gap-2 text-sm">
          <span className="flex justify-between gap-2">
            第八摆的摆长变化 <span className="font-mono">+{lengthChange}%</span>
          </span>
          <input
            type="range"
            min="0"
            max="20"
            step="1"
            aria-label="第八摆的摆长变化"
            aria-valuetext={`增加 ${lengthChange}%`}
            value={lengthChange}
            onChange={(event) => {
              stop();
              pause();
              setLengthChange(event.currentTarget.valueAsNumber);
            }}
            className="accent-accent-cool w-full"
          />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={toggle}
          aria-pressed={isPlaying}
          className="bg-accent-cool/20 text-accent-cool hover:bg-accent-cool/30 rounded-lg px-4 py-2 text-sm transition-colors"
        >
          {isPlaying
            ? "暂停"
            : reducedMotion
              ? "推进0.25秒"
              : elapsed > 0
                ? "继续摆动"
                : "释放摆球"}
        </button>
        {[0, 15, REPEAT_SECONDS, END_SECONDS].map((seconds) => (
          <button key={seconds} type="button" onClick={() => seek(seconds)} className={CONTROL}>
            {seconds === 0 ? "重置时间" : `到 ${seconds} 秒`}
          </button>
        ))}
      </div>
      <div
        className="border-fg-disabled/30 text-fg-secondary rounded-lg border p-3 text-xs leading-relaxed"
        aria-live={isPlaying ? "off" : "polite"}
      >
        <p>
          第八摆的周期 {changedPendulum.period.toFixed(3)} s · 完成 {reading.cycles.toFixed(2)}{" "}
          次振荡 · 距初相 {reading.phaseErrorDegrees.toFixed(1)}°
        </p>
        <p>
          当前回到初相附近（相差小于 0.5°）：{resetCount} / {PENDULUM_COUNT} 个摆。
        </p>
        {lengthChange > 0 && <p>金色实点为改过摆长的第八摆，虚线与空心点标出原配置。</p>}
      </div>
      <div className="border-accent-cool/20 bg-accent-cool/5 text-fg-secondary rounded-lg border p-3 text-xs leading-relaxed">
        <p>
          小角度、无阻尼单摆：T=2π√(L/g)，g=9.81
          m/s²。摆长按L=g(T/2π)²设置，统一缩放到画面；从同一小角度静止释放。
        </p>
        <p className="mt-2">
          原配置的十五个摆在 30 秒内依次完成 30 到 16 次振荡，因此同一时刻回到初相。15
          秒时，整数圈与半整数圈交替出现。将第八摆加长，在相同的 30 秒时刻对照它的相位。
        </p>
        <a
          href="https://sciencedemonstrations.fas.harvard.edu/presentations/pendulum-waves"
          target="_blank"
          rel="noreferrer"
          className="text-accent-cool mt-2 inline-block underline"
        >
          哈佛摆波装置与整数周期设计
        </a>
      </div>
    </div>
  );
}
