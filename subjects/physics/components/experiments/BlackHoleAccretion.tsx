"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/subjects/physics/lib/cn";
import {
  backgroundStars,
  CENTRAL_MASK_RADIUS,
  diskParticleAt,
  diskParticles,
  jetParticleAt,
  jetParticles,
} from "./accretion-scene";
import { useExperimentCanvas } from "./use-experiment-canvas";
import { useExperimentReducedMotion } from "./use-experiment-reduced-motion";

function circle(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();
}

function drawAccretionScene(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  seconds: number,
  showJet: boolean
) {
  const extent = Math.min(width, height);
  if (extent <= 0) return;
  const cx = width / 2;
  const cy = height / 2;
  const maskRadius = extent * CENTRAL_MASK_RADIUS;

  const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(width, height) * 0.6);
  bg.addColorStop(0, "#0a0612");
  bg.addColorStop(1, "#060814");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  for (const star of backgroundStars) {
    ctx.fillStyle = `rgba(200, 210, 240, ${star.opacity})`;
    circle(ctx, star.x * width, star.y * height, Math.max(0.5, star.size * extent));
  }

  const glowRadius = maskRadius * 4;
  const glow = ctx.createRadialGradient(cx, cy, maskRadius, cx, cy, glowRadius);
  glow.addColorStop(0, "rgba(255, 140, 50, 0.3)");
  glow.addColorStop(0.5, "rgba(255, 80, 30, 0.1)");
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  circle(ctx, cx, cy, glowRadius);

  for (const particle of diskParticles) {
    const { x, y, proximity, opacity } = diskParticleAt(particle, seconds);
    // False color emphasizes the inner flow without assigning temperatures.
    const hue = Math.max(0, particle.hue - proximity * 30);
    const lightness = 50 + proximity * 25;
    const radius = particle.size * extent;
    ctx.fillStyle = `hsla(${hue}, 90%, ${lightness}%, ${opacity})`;
    circle(ctx, cx + x * extent, cy + y * extent, radius);
    if (proximity > 0.7) {
      ctx.fillStyle = `hsla(${hue}, 100%, 80%, ${opacity * 0.3})`;
      circle(ctx, cx + x * extent, cy + y * extent, radius * 3);
    }
  }

  if (showJet) {
    for (const particle of jetParticles) {
      const { x, distance, size, opacity } = jetParticleAt(particle, seconds);
      ctx.fillStyle = `hsla(210, 80%, 75%, ${opacity})`;
      circle(ctx, cx + x * extent, cy - distance * extent, size * extent);
      ctx.fillStyle = `hsla(210, 80%, 75%, ${opacity * 0.8})`;
      circle(ctx, cx + x * extent, cy + distance * extent, size * extent);
    }
  }

  // The mask locates the black hole in the diagram without predicting its image.
  const mask = ctx.createRadialGradient(cx, cy, 0, cx, cy, maskRadius);
  mask.addColorStop(0, "#000000");
  mask.addColorStop(0.8, "#000000");
  mask.addColorStop(1, "rgba(0, 0, 0, 0.9)");
  ctx.fillStyle = mask;
  circle(ctx, cx, cy, maskRadius);

  ctx.fillStyle = "#c4c8d4";
  ctx.font = "11px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("吸积盘", Math.max(8, cx - extent * 0.43), cy - extent * 0.2);
  ctx.fillText("黑洞位置", cx + 2.1 * maskRadius, cy + 2.3 * maskRadius + 6);
  ctx.strokeStyle = "rgba(168, 173, 189, 0.6)";
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(cx + maskRadius, cy);
  ctx.lineTo(cx + maskRadius * 2, cy + maskRadius * 2.3);
  ctx.stroke();
  if (showJet) {
    ctx.textAlign = "center";
    ctx.fillText("相对论性喷流", cx, Math.max(13, cy - extent * 0.42));
  }
}

export function BlackHoleAccretion({ className }: { className?: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showJet, setShowJet] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const clock = useRef(0);
  const uiClock = useRef(0);
  const reducedMotion = useExperimentReducedMotion();
  const pause = useCallback(() => {
    setIsPlaying(false);
    setElapsed(clock.current);
  }, []);
  const draw = useCallback(
    (context: CanvasRenderingContext2D, width: number, height: number) =>
      drawAccretionScene(context, width, height, clock.current, showJet),
    [showJet]
  );
  const step = useCallback((seconds: number) => {
    clock.current += seconds;
    if (clock.current - uiClock.current >= 0.1) {
      uiClock.current = clock.current;
      setElapsed(clock.current);
    }
    return true;
  }, []);
  const { canvasRef, render, stop } = useExperimentCanvas(
    draw,
    step,
    isPlaying && !reducedMotion,
    pause
  );
  useEffect(() => {
    if (reducedMotion) {
      stop();
      pause();
    }
  }, [reducedMotion, stop, pause]);

  const togglePlayback = () => {
    if (reducedMotion) {
      step(0.25);
      render();
    } else if (isPlaying) {
      stop();
      pause();
    } else {
      setIsPlaying(true);
    }
  };

  const reset = () => {
    stop();
    clock.current = 0;
    uiClock.current = 0;
    pause();
    render();
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="border-fg-disabled/30 bg-bg-deep w-full overflow-hidden rounded-xl border">
        <div className="border-fg-disabled/30 flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2">
          <p className="text-accent-warm font-mono text-xs">黑洞吸积盘</p>
          <p className="text-fg-muted text-[10px]">{diskParticles.length} 粒子形态示意</p>
        </div>
        <div className="aspect-[16/9] w-full">
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={showJet ? "气体向内绕转的吸积盘及向外喷流示意" : "气体向内绕转的吸积盘示意"}
            className="h-full w-full"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={togglePlayback}
          className="bg-accent-warm/20 text-accent-warm hover:bg-accent-warm/30 rounded-lg px-4 py-2 text-sm transition-colors"
        >
          {reducedMotion ? "推进0.25秒" : isPlaying ? "暂停" : "开始演示"}
        </button>
        <button
          type="button"
          onClick={() => setShowJet((visible) => !visible)}
          aria-pressed={showJet}
          className={cn(
            "rounded-lg px-4 py-2 text-sm transition-colors",
            showJet
              ? "bg-accent-cool/20 text-accent-cool hover:bg-accent-cool/30"
              : "bg-fg-disabled/20 text-fg-secondary hover:bg-fg-disabled/30"
          )}
        >
          显示喷流
        </button>
        <button
          type="button"
          onClick={reset}
          className="bg-fg-disabled/20 text-fg-secondary hover:bg-fg-disabled/30 rounded-lg px-4 py-2 text-sm transition-colors"
        >
          重置
        </button>
        <p className="text-fg-muted font-mono text-xs" aria-live={isPlaying ? "off" : "polite"}>
          演示时间 {elapsed.toFixed(2)} s
        </p>
      </div>

      <div className="border-accent-warm/20 bg-accent-warm/5 rounded-lg border p-3">
        <p className="text-fg-secondary text-xs">
          <span className="text-accent-warm font-medium">黑洞与吸积盘：</span>
          带有足够角动量的气体可以形成吸积盘；盘内应力或盘风把角动量向外传递后，气体才能持续向内流动。
          不同系统的辐射可覆盖多个波段。部分系统在视界外形成接近光速的喷流，磁场在其中起重要作用；
          喷流中的物质没有从事件视界内部逃出。
        </p>
        <p className="text-fg-muted mt-2 text-xs">
          本图仅演示形态与流动方向。颜色、速度和尺度均为示意，未计算相对论光线传播，不能用来读取视界、阴影或光子环的大小。
          <a
            href="https://science.nasa.gov/universe/black-holes/anatomy/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cool ml-1 underline underline-offset-2"
          >
            NASA：黑洞结构
          </a>
          {" · "}
          <a
            href="https://doi.org/10.1038/nature04912"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cool underline underline-offset-2"
          >
            角动量输运研究
          </a>
        </p>
      </div>
    </div>
  );
}
