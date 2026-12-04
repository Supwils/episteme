"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useExperimentReducedMotion } from "./use-experiment-reduced-motion";
import { cn } from "@/subjects/physics/lib/cn";
import { cssCanvasSize, fitCanvasToDisplay } from "./canvas-size";
import { drawDoubleSlit, type SlitHit } from "./double-slit-canvas";
import { fringeVisibility, sampleScreenPosition } from "./double-slit-model";

const PATH_PRESETS = [
  { distinguishability: 0, label: "保持相干" },
  { distinguishability: 100, label: "标记路径" },
] as const;

export function DoubleSlit({ className }: { className?: string }) {
  const reduce = useExperimentReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const lastHitRef = useRef(0);
  const hitsRef = useRef<SlitHit[]>([]);
  const inputId = useId();
  const [distinguishability, setDistinguishability] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [particleCount, setParticleCount] = useState(0);
  const visibility = fringeVisibility(distinguishability / 100);
  const modeLabel =
    distinguishability === 0
      ? "保持相干"
      : distinguishability === 100
        ? "完全标记路径"
        : "部分标记路径";
  const pause = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    setIsPlaying(false);
  }, []);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const { w, h } = cssCanvasSize(canvas);
    drawDoubleSlit(context, w, h, distinguishability / 100, hitsRef.current);
  }, [distinguishability]);

  const addHit = useCallback(() => {
    hitsRef.current.push({ position: sampleScreenPosition(visibility), spread: Math.random() });
    if (hitsRef.current.length > 3000) hitsRef.current.shift();
    setParticleCount((count) => count + 1);
    render();
  }, [visibility, render]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      fitCanvasToDisplay(canvas);
      render();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    return () => observer.disconnect();
  }, [render]);

  useEffect(() => {
    if (reduce) {
      pause();
      return;
    }
    if (!isPlaying) return;
    const animate = (time: number) => {
      if (time - lastHitRef.current >= 80) {
        lastHitRef.current = time;
        addHit();
      }
      frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [isPlaying, addHit, reduce, pause]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) pause();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [pause]);

  const clearHits = () => {
    pause();
    hitsRef.current = [];
    setParticleCount(0);
    lastHitRef.current = 0;
  };

  const changeDistinguishability = (next: number) => {
    if (next === distinguishability) return;
    clearHits();
    setDistinguishability(next);
  };

  const handlePlayback = () => {
    if (isPlaying) {
      pause();
    } else if (reduce) {
      addHit();
    } else {
      lastHitRef.current = 0;
      setIsPlaying(true);
    }
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="border-fg-disabled/30 bg-bg-deep overflow-hidden rounded-xl border">
        <div className="border-fg-disabled/30 flex flex-wrap justify-between gap-2 border-b px-3 py-2 text-xs">
          <span className="text-accent-cool font-medium">{modeLabel}</span>
          <span className="text-fg-muted">远场曲线按各自峰值缩放</span>
        </div>
        <div className="aspect-[16/9] w-full">
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`双缝屏幕落点与相对概率密度，条纹可见度 ${Math.round(visibility * 100)}%`}
            className="h-full w-full"
          />
        </div>
      </div>
      <div className="flex gap-2" role="group" aria-label="路径标记预设">
        {PATH_PRESETS.map(({ distinguishability: value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => changeDistinguishability(value)}
            aria-pressed={distinguishability === value}
            className={cn(
              "flex-1 rounded-lg px-4 py-2.5 text-sm transition-colors",
              distinguishability === value
                ? "bg-accent-cool/20 text-accent-cool"
                : "bg-fg-disabled/20 text-fg-secondary hover:bg-fg-disabled/30"
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor={inputId} className="text-fg-secondary shrink-0 text-sm">
            路径可区分度 D
          </label>
          <input
            id={inputId}
            type="range"
            min={0}
            max={100}
            value={distinguishability}
            aria-valuetext={`${distinguishability}%`}
            onChange={(event) => changeDistinguishability(Number(event.target.value))}
            className="accent-accent-cool min-w-24 flex-1"
          />
          <span className="text-fg-primary w-10 text-right font-mono text-sm">
            {distinguishability}%
          </span>
        </div>
        <dl className="bg-bg-panel/50 border-fg-disabled/30 grid grid-cols-2 gap-3 rounded-lg border p-3">
          <div>
            <dt className="text-fg-muted text-xs">条纹可见度 V</dt>
            <dd className="text-accent-cool mt-1 font-mono text-sm">
              {Math.round(visibility * 100)}%
            </dd>
          </div>
          <div>
            <dt className="text-fg-muted text-xs">最佳路径猜对率</dt>
            <dd className="text-accent-warm mt-1 font-mono text-sm">
              {50 + distinguishability / 2}%
            </dd>
          </div>
        </dl>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handlePlayback}
          className="bg-accent-cool/20 text-accent-cool hover:bg-accent-cool/30 rounded-lg px-4 py-2 text-sm transition-colors"
        >
          {isPlaying ? "暂停" : "发射粒子"}
        </button>
        <button
          type="button"
          onClick={() => {
            clearHits();
            render();
          }}
          className="bg-fg-disabled/20 text-fg-secondary hover:bg-fg-disabled/30 rounded-lg px-4 py-2 text-sm transition-colors"
        >
          重置
        </button>
        <span className="text-fg-muted ml-auto text-xs" aria-live={isPlaying ? "off" : "polite"}>
          已检测 {particleCount} 个粒子
        </span>
      </div>
      <div className="border-accent-cool/20 bg-accent-cool/5 space-y-2 rounded-lg border p-3 text-xs">
        <p className="text-fg-secondary">
          <span className="text-accent-cool font-medium">两路相干：</span>
          当路径记录部分可区分时，干涉条纹变浅。完全可区分时，交叉项消失，只留下单缝衍射包络。
          理想模型选用等概率路径和纯态记录，满足 D² + V² = 1。实际实验在额外噪声下可以低于这个界限。
        </p>
        <p className="text-fg-muted">
          右侧细线表示相对概率密度，落点按检测在屏内的条件概率抽样。调整路径可区分度会开始一轮新采样。减少动态效果时，每次点击增加一个落点。画面保留最近
          3000 个落点，计数为本轮总数。
          <a
            href="https://www.feynmanlectures.caltech.edu/III_01.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cool ml-1 underline underline-offset-2"
          >
            Feynman 讲义：量子行为
          </a>
          <a
            href="https://doi.org/10.1103/PhysRevLett.77.2154"
            className="text-accent-cool ml-2 underline underline-offset-2"
          >
            Englert 可见度与路径信息关系
          </a>
        </p>
      </div>
    </div>
  );
}
