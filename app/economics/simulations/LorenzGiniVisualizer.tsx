"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  createLorenzCurvePoints,
  getLorenzIncomeShare,
} from "@/subjects/economics/lib/lorenz-model";
import "@/subjects/economics/components/visualizations/lab-controls.css";

export function LorenzGiniVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gini, setGini] = useState(0.4);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const pad = 40;
    const plotW = w - pad * 2;
    const plotH = h - pad * 2;

    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(200, 164, 90, 0.06)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const x = pad + (plotW / 10) * i;
      const y = pad + (plotH / 10) * i;
      ctx.beginPath();
      ctx.moveTo(x, pad);
      ctx.lineTo(x, pad + plotH);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(pad + plotW, y);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(200, 164, 90, 0.3)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad, pad);
    ctx.lineTo(pad, pad + plotH);
    ctx.lineTo(pad + plotW, pad + plotH);
    ctx.stroke();

    const toX = (v: number) => pad + v * plotW;
    const toY = (v: number) => pad + plotH - v * plotH;

    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "rgba(200, 164, 90, 0.2)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    ctx.lineTo(toX(1), toY(1));
    ctx.stroke();
    ctx.setLineDash([]);

    const curve = createLorenzCurvePoints(gini);
    ctx.strokeStyle = "#c8a45a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    curve.slice(1).forEach(({ x, y }) => ctx.lineTo(toX(x), toY(y)));
    ctx.stroke();

    ctx.fillStyle = "rgba(200, 164, 90, 0.08)";
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    curve.slice(1).forEach(({ x, y }) => ctx.lineTo(toX(x), toY(y)));
    ctx.lineTo(toX(1), toY(1));
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(200, 164, 90, 0.5)";
    ctx.save();
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("累计人口占比", pad + plotW / 2, pad + plotH + 20);
    ctx.translate(pad - 20, pad + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("累计收入占比", 0, 0);
    ctx.restore();
  }, [gini]);

  useEffect(() => {
    draw();
  }, [draw]);

  return (
    <div className="chart-container">
      <h3 className="font-display text-fg-primary mb-4 text-lg font-semibold">
        洛伦兹曲线与基尼系数
      </h3>
      <div className="text-fg-secondary flex flex-wrap gap-4 text-xs">
        <span className="flex items-center gap-2">
          <span className="border-fg-muted w-4 border-t border-dashed" aria-hidden="true" />
          完全平等线
        </span>
        <span className="flex items-center gap-2">
          <span className="bg-accent-gold h-0.5 w-4" aria-hidden="true" />
          洛伦兹曲线
        </span>
      </div>
      <canvas
        ref={canvasRef}
        width={500}
        height={360}
        className="w-full rounded-lg"
        style={{ maxWidth: 500 }}
        role="img"
        aria-label={`洛伦兹曲线图，基尼系数${gini.toFixed(2)}`}
      />
      <div className="mt-4">
        <label htmlFor="lorenz-gini" className="data-label">
          基尼系数 {gini.toFixed(2)}
        </label>
        <input
          id="lorenz-gini"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={gini}
          onChange={(e) => setGini(Number(e.target.value))}
          className="sim-slider"
        />
        <div className="text-fg-disabled mt-1 flex justify-between text-xs">
          <span>0 (完全平等)</span>
          <span>1 (完全不平等)</span>
        </div>
      </div>
      <p role="status" className="text-fg-secondary mt-3 text-sm">
        收入最低的 50% 人口在当前模型中获得 {(100 * getLorenzIncomeShare(0.5, gini)).toFixed(1)}%
        的总收入。
      </p>
    </div>
  );
}
