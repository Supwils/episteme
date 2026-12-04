"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/subjects/physics/lib/cn";

type Tab = "single" | "superposition" | "standing" | "spectrum";

const TAB_LABELS: Record<Tab, string> = {
  single: "单波",
  superposition: "叠加",
  standing: "驻波",
  spectrum: "电磁谱",
};

const SVG_WIDTH = 800;
const SVG_HEIGHT = 300;
const PADDING_X = 40;
const PADDING_Y = 30;
const PLOT_W = SVG_WIDTH - 2 * PADDING_X;
const WAVE_SPEED = PLOT_W / 2;
const LIGHT_SPEED = 299_792_458;

const EM_BANDS = [
  { name: "无线电波", wl: 1e4, color: "#8b5cf6", range: "3 kHz – 300 GHz" },
  { name: "微波", wl: 0.1, color: "#6366f1", range: "300 MHz – 300 GHz" },
  { name: "红外线", wl: 1e-5, color: "#ef4444", range: "700 nm – 1 mm" },
  { name: "可见光", wl: 5.5e-7, color: "#22c55e", range: "380 – 700 nm" },
  { name: "紫外线", wl: 3e-7, color: "#3b82f6", range: "10 – 380 nm" },
  { name: "X射线", wl: 1e-9, color: "#a855f7", range: "0.01 – 10 nm" },
  { name: "伽马射线", wl: 1e-12, color: "#ec4899", range: "< 0.01 nm" },
];

function formatFreq(f: number): string {
  if (f >= 1e18) return `${(f / 1e18).toFixed(1)} EHz`;
  if (f >= 1e15) return `${(f / 1e15).toFixed(1)} PHz`;
  if (f >= 1e12) return `${(f / 1e12).toFixed(1)} THz`;
  if (f >= 1e9) return `${(f / 1e9).toFixed(1)} GHz`;
  if (f >= 1e6) return `${(f / 1e6).toFixed(1)} MHz`;
  if (f >= 1e3) return `${(f / 1e3).toFixed(1)} kHz`;
  return `${f.toFixed(0)} Hz`;
}

function formatWavelength(wl: number): string {
  if (wl >= 1e3) return `${(wl / 1e3).toFixed(0)} km`;
  if (wl >= 1) return `${wl.toFixed(0)} m`;
  if (wl >= 1e-3) return `${(wl * 1e3).toFixed(1)} mm`;
  if (wl >= 1e-6) return `${(wl * 1e6).toFixed(0)} μm`;
  if (wl >= 1e-9) return `${(wl * 1e9).toFixed(0)} nm`;
  return `${(wl * 1e12).toFixed(0)} pm`;
}

function travelDisplacement(
  amplitude: number,
  frequency: number,
  phase: number,
  x: number,
  time: number
) {
  return amplitude * Math.sin(2 * Math.PI * frequency * (x / WAVE_SPEED - time) + phase);
}

function travelingTerm(amplitude: number, frequency: number, phase: number) {
  return `${amplitude}·sin(2π·${frequency.toFixed(1)}·(x/${WAVE_SPEED} − t) + ${phase.toFixed(2)})`;
}

function buildWavePath(displacementAt: (x: number) => number): string {
  const points: string[] = [];
  const steps = 200;
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * PLOT_W;
    const y = SVG_HEIGHT / 2 - displacementAt(x);
    points.push(`${i === 0 ? "M" : "L"}${(PADDING_X + x).toFixed(2)},${y.toFixed(2)}`);
  }
  return points.join(" ");
}

function standingShape(harmonics: number, x: number) {
  return Math.sin((harmonics * Math.PI * x) / PLOT_W);
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  unit,
  valueText,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  valueText?: string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center gap-3">
      <label htmlFor={id} className="text-fg-secondary w-20 shrink-0 text-xs">
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={valueText ?? (unit ? `${value}${unit}` : undefined)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="accent-accent-cool min-w-0 flex-1"
      />
      <span className="text-fg-muted w-16 text-right font-mono text-xs">
        {valueText ?? `${step < 1 ? value.toFixed(step < 0.1 ? 2 : 1) : value}${unit ?? ""}`}
      </span>
    </div>
  );
}

function EquationDisplay({ equation }: { equation: string }) {
  return (
    <div className="border-accent-cool/20 bg-accent-cool/5 rounded-lg border px-4 py-2">
      <p className="text-accent-cool font-mono text-xs">{equation}</p>
    </div>
  );
}

function Axes({ verticalScale = 1 }: { verticalScale?: number }) {
  return (
    <g>
      <line
        x1={PADDING_X}
        y1={SVG_HEIGHT / 2}
        x2={SVG_WIDTH - PADDING_X}
        y2={SVG_HEIGHT / 2}
        stroke="currentColor"
        className="text-fg-disabled/40"
        strokeWidth={1}
        strokeDasharray="4 4"
      />
      <line
        x1={PADDING_X}
        y1={PADDING_Y}
        x2={PADDING_X}
        y2={SVG_HEIGHT - PADDING_Y}
        stroke="currentColor"
        className="text-fg-disabled/40"
        strokeWidth={1}
      />
      <text
        x={SVG_WIDTH - PADDING_X + 8}
        y={SVG_HEIGHT / 2 + 4}
        className="fill-fg-muted text-[10px]"
      >
        x
      </text>
      <text x={PADDING_X + 4} y={PADDING_Y - 6} className="fill-fg-muted text-[10px]">
        y
      </text>
      {[1, -1].map((direction) => {
        const y = SVG_HEIGHT / 2 - direction * 100;
        return (
          <g key={direction} className="text-fg-muted">
            <line x1={PADDING_X - 3} x2={PADDING_X + 3} y1={y} y2={y} stroke="currentColor" />
            <text x={PADDING_X - 7} y={y + 3} textAnchor="end" fill="currentColor" fontSize={10}>
              {direction * 100 * verticalScale}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function SingleWaveTab({ time }: { time: number }) {
  const [amplitude, setAmplitude] = useState(80);
  const [frequency, setFrequency] = useState(1);
  const [phase, setPhase] = useState(0);

  const wavePath = useMemo(
    () => buildWavePath((x) => travelDisplacement(amplitude, frequency, phase, x, time)),
    [amplitude, frequency, phase, time]
  );

  const wavelength = WAVE_SPEED / frequency;
  const period = 1 / frequency;

  return (
    <div className="flex flex-col gap-4">
      <svg
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label="单波的位移曲线"
        className="w-full"
      >
        <Axes />
        <path d={wavePath} fill="none" stroke="#6ad0ff" strokeWidth={2.5} />
        <g>
          <line
            x1={PADDING_X}
            y1={SVG_HEIGHT / 2 - amplitude}
            x2={PADDING_X + 6}
            y2={SVG_HEIGHT / 2 - amplitude}
            stroke="#ffb45a"
            strokeWidth={1}
          />
          <text
            x={PADDING_X + 10}
            y={SVG_HEIGHT / 2 - amplitude + 4}
            className="fill-accent-warm text-[10px]"
          >
            A = {amplitude.toFixed(0)}
          </text>
        </g>
      </svg>

      <EquationDisplay equation={`y(x,t) = ${travelingTerm(amplitude, frequency, phase)}`} />

      <div className="grid grid-cols-3 gap-3">
        <div className="border-fg-disabled/30 bg-bg-panel/50 rounded-lg border px-3 py-2">
          <p className="text-fg-muted text-[10px]">波长 λ</p>
          <p className="text-fg-primary font-mono text-sm">{wavelength.toFixed(1)} 图示单位</p>
        </div>
        <div className="border-fg-disabled/30 bg-bg-panel/50 rounded-lg border px-3 py-2">
          <p className="text-fg-muted text-[10px]">周期 T</p>
          <p className="text-fg-primary font-mono text-sm">{period.toFixed(2)} s</p>
        </div>
        <div className="border-fg-disabled/30 bg-bg-panel/50 rounded-lg border px-3 py-2">
          <p className="text-fg-muted text-[10px]">波速 v</p>
          <p className="text-fg-primary font-mono text-sm">{WAVE_SPEED} 图示单位/s</p>
        </div>
      </div>

      <div className="space-y-3">
        <Slider
          label="振幅 A"
          value={amplitude}
          min={10}
          max={120}
          step={1}
          onChange={setAmplitude}
        />
        <Slider
          label="频率 f"
          value={frequency}
          min={0.5}
          max={4}
          step={0.1}
          unit=" Hz"
          onChange={setFrequency}
        />
        <Slider
          label="相位 φ"
          value={phase}
          min={0}
          max={6.28}
          step={0.01}
          unit=" rad"
          onChange={setPhase}
        />
      </div>
    </div>
  );
}

function SuperpositionTab({ time }: { time: number }) {
  const [amp1, setAmp1] = useState(70);
  const [freq1, setFreq1] = useState(1);
  const [phase1, setPhase1] = useState(0);
  const [amp2, setAmp2] = useState(50);
  const [freq2, setFreq2] = useState(2);
  const [phase2, setPhase2] = useState(0);

  const [path1, path2, resultantPath] = useMemo(() => {
    const first = (x: number) => travelDisplacement(amp1, freq1, phase1, x, time) / 2;
    const second = (x: number) => travelDisplacement(amp2, freq2, phase2, x, time) / 2;
    return [
      buildWavePath(first),
      buildWavePath(second),
      buildWavePath((x) => first(x) + second(x)),
    ];
  }, [amp1, freq1, phase1, amp2, freq2, phase2, time]);

  return (
    <div className="flex flex-col gap-4">
      <svg
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label="两列波及其合成位移曲线"
        className="w-full"
      >
        <Axes verticalScale={2} />
        <path d={path1} fill="none" stroke="#6ad0ff" strokeWidth={1.5} opacity={0.5} />
        <path d={path2} fill="none" stroke="#ffb45a" strokeWidth={1.5} opacity={0.5} />
        <path d={resultantPath} fill="none" stroke="#22c55e" strokeWidth={2.5} />
      </svg>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="bg-accent-cool inline-block h-0.5 w-4" />
          <span className="text-fg-muted text-xs">波 1</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-accent-warm inline-block h-0.5 w-4" />
          <span className="text-fg-muted text-xs">波 2</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block h-0.5 w-4 bg-green-500" />
          <span className="text-fg-muted text-xs">合成波</span>
        </div>
      </div>

      <EquationDisplay
        equation={`y(x,t) = ${travelingTerm(amp1, freq1, phase1)} + ${travelingTerm(amp2, freq2, phase2)}`}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <p className="text-accent-cool text-xs font-medium">波 1</p>
          <Slider label="振幅 A₁" value={amp1} min={10} max={120} step={1} onChange={setAmp1} />
          <Slider
            label="频率 f₁"
            value={freq1}
            min={0.5}
            max={4}
            step={0.1}
            unit=" Hz"
            onChange={setFreq1}
          />
          <Slider
            label="相位 φ₁"
            value={phase1}
            min={0}
            max={6.28}
            step={0.01}
            unit=" rad"
            onChange={setPhase1}
          />
        </div>
        <div className="space-y-2">
          <p className="text-accent-warm text-xs font-medium">波 2</p>
          <Slider label="振幅 A₂" value={amp2} min={10} max={120} step={1} onChange={setAmp2} />
          <Slider
            label="频率 f₂"
            value={freq2}
            min={0.5}
            max={4}
            step={0.1}
            unit=" Hz"
            onChange={setFreq2}
          />
          <Slider
            label="相位 φ₂"
            value={phase2}
            min={0}
            max={6.28}
            step={0.01}
            unit=" rad"
            onChange={setPhase2}
          />
        </div>
      </div>
    </div>
  );
}

function StandingWaveTab({ time }: { time: number }) {
  const [amplitude, setAmplitude] = useState(80);
  const [harmonics, setHarmonics] = useState(3);
  const frequency = (harmonics * WAVE_SPEED) / (2 * PLOT_W);

  const wavePath = useMemo(
    () =>
      buildWavePath(
        (x) => amplitude * standingShape(harmonics, x) * Math.cos(2 * Math.PI * frequency * time)
      ),
    [amplitude, frequency, harmonics, time]
  );

  const [envelopeTop, envelopeBottom] = useMemo(() => {
    const envelope = (x: number) => amplitude * Math.abs(standingShape(harmonics, x));
    return [buildWavePath(envelope), buildWavePath((x) => -envelope(x))];
  }, [amplitude, harmonics]);

  const nodes = useMemo(() => {
    const result: number[] = [];
    for (let n = 0; n <= harmonics; n++) {
      result.push(PADDING_X + (n / harmonics) * PLOT_W);
    }
    return result;
  }, [harmonics]);

  const antinodes = useMemo(() => {
    const result: number[] = [];
    for (let n = 0; n < harmonics; n++) {
      result.push(PADDING_X + ((n + 0.5) / harmonics) * PLOT_W);
    }
    return result;
  }, [harmonics]);

  return (
    <div className="flex flex-col gap-4">
      <svg
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label="两端固定的驻波位移曲线"
        className="w-full"
      >
        <Axes />
        <path d={envelopeTop} fill="none" stroke="#3a3e4a" strokeWidth={1} strokeDasharray="4 4" />
        <path
          d={envelopeBottom}
          fill="none"
          stroke="#3a3e4a"
          strokeWidth={1}
          strokeDasharray="4 4"
        />
        <path d={wavePath} fill="none" stroke="#6ad0ff" strokeWidth={2.5} />
        {nodes.map((nx, i) => (
          <g key={`node-${i}`}>
            <line
              x1={nx}
              y1={SVG_HEIGHT / 2 - 12}
              x2={nx}
              y2={SVG_HEIGHT / 2 + 12}
              stroke="#ef4444"
              strokeWidth={2}
            />
            <circle cx={nx} cy={SVG_HEIGHT / 2} r={4} fill="#ef4444" />
            <text
              x={nx}
              y={SVG_HEIGHT / 2 + 26}
              textAnchor="middle"
              className="fill-red-400 text-[9px]"
            >
              N
            </text>
          </g>
        ))}
        {antinodes.map((ax, i) => (
          <g key={`antinode-${i}`}>
            <circle
              cx={ax}
              cy={SVG_HEIGHT / 2}
              r={6}
              fill="none"
              stroke="#22c55e"
              strokeWidth={1.5}
              strokeDasharray="3 2"
            />
            <text
              x={ax}
              y={SVG_HEIGHT / 2 + 26}
              textAnchor="middle"
              className="fill-green-400 text-[9px]"
            >
              A
            </text>
          </g>
        ))}
      </svg>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full bg-red-500" />
          <span className="text-fg-muted text-xs">波节 (Node)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full border border-green-500" />
          <span className="text-fg-muted text-xs">波腹 (Antinode)</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="bg-fg-disabled inline-block h-0.5 w-4"
            style={{ borderTop: "1px dashed #3a3e4a" }}
          />
          <span className="text-fg-muted text-xs">包络线</span>
        </div>
      </div>

      <EquationDisplay
        equation={`y(x,t) = ${amplitude}·sin(${harmonics}πx/L)·cos(2π·${frequency}·t)，L = ${PLOT_W} 图示单位`}
      />

      <div className="space-y-3">
        <Slider
          label="振幅 A"
          value={amplitude}
          min={20}
          max={120}
          step={1}
          onChange={setAmplitude}
        />
        <Slider label="谐波 n" value={harmonics} min={1} max={8} step={1} onChange={setHarmonics} />
      </div>

      <div className="border-accent-cool/20 bg-accent-cool/5 rounded-lg border p-3">
        <p className="text-fg-secondary text-xs">
          <span className="text-accent-cool font-medium">驻波：</span>
          两列频率和振幅相同的波沿相反方向传播时，可以叠加成驻波。
          波节（N）处的位移始终为零，波腹（A）处的振幅最大。 第 {harmonics} 谐波有 {nodes.length}{" "}
          个波节（含两端）和 {antinodes.length} 个波腹。
        </p>
      </div>
    </div>
  );
}

function EMSpectrumTab() {
  const [bandIndex, setBandIndex] = useState(3);
  const band = EM_BANDS[bandIndex]!;
  const wl = band.wl;
  const freq = LIGHT_SPEED / wl;

  return (
    <div className="flex flex-col gap-4">
      <div className="border-fg-disabled/30 bg-bg-deep relative overflow-hidden rounded-xl border p-4">
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {EM_BANDS.map((b, i) => (
            <button
              key={b.name}
              onClick={() => setBandIndex(i)}
              aria-pressed={i === bandIndex}
              className={cn(
                "focus-visible:outline-accent-cool rounded-lg py-3 text-center focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-all motion-safe:duration-200",
                i === bandIndex
                  ? "ring-offset-bg-deep ring-2 ring-offset-2"
                  : "opacity-60 hover:opacity-80"
              )}
              style={{
                background: `linear-gradient(135deg, ${b.color}22, ${b.color}44)`,
                boxShadow: i === bandIndex ? `0 0 0 2px ${b.color}` : undefined,
                borderColor: b.color,
              }}
            >
              <p className="text-[10px] font-medium" style={{ color: b.color }}>
                {b.name}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-center">
          <div
            className="h-24 w-full rounded-lg"
            style={{
              background: `linear-gradient(90deg, ${band.color}00, ${band.color}, ${band.color}00)`,
              boxShadow: `0 0 60px ${band.color}40`,
            }}
          />
        </div>

        <p className="text-fg-muted mt-2 text-center text-xs">{band.range}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="border-fg-disabled/30 bg-bg-panel/50 rounded-lg border px-3 py-2">
          <p className="text-fg-muted text-[10px]">频率</p>
          <p className="text-fg-primary font-mono text-sm">{formatFreq(freq)}</p>
        </div>
        <div className="border-fg-disabled/30 bg-bg-panel/50 rounded-lg border px-3 py-2">
          <p className="text-fg-muted text-[10px]">波长</p>
          <p className="text-fg-primary font-mono text-sm">{formatWavelength(wl)}</p>
        </div>
      </div>

      <EquationDisplay
        equation={`c = λ · f  →  ${formatFreq(freq)} × ${formatWavelength(wl)} ≈ 3×10⁸ m/s`}
      />

      <div className="space-y-3">
        <Slider
          label="电磁波段"
          value={bandIndex}
          valueText={band.name}
          min={0}
          max={EM_BANDS.length - 1}
          step={1}
          onChange={(v) => setBandIndex(Math.round(v))}
        />
      </div>

      <div className="border-accent-cool/20 bg-accent-cool/5 rounded-lg border p-3">
        <p className="text-fg-secondary text-xs">
          <span className="text-accent-cool font-medium">电磁波谱：</span>
          所有电磁波在真空中以光速 c ≈ 3×10⁸ m/s 传播，满足 c = λf。
          从低频长波长的无线电波到高频短波长的伽马射线，
          本质都是振荡的电场与磁场在空间中传播。可见光只是其中极窄的一段（380–700 nm）。
        </p>
        <a
          className="text-accent-cool mt-2 inline-block text-xs underline"
          href="https://www.nist.gov/pml/special-publication-330/sp-330-section-2"
        >
          NIST 真空光速定义
        </a>
      </div>
    </div>
  );
}

export function WaveVisualizer({ className }: { className?: string }) {
  const [tab, setTab] = useState<Tab>("single");
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!isPlaying || reducedMotion) return;
    let previous = performance.now();
    function tick(now: number) {
      const elapsed = (now - previous) / 1000;
      previous = now;
      setTime((current) => current + elapsed);
      frame = requestAnimationFrame(tick);
    }
    let frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isPlaying, reducedMotion]);

  const handlePlayToggle = () => {
    if (reducedMotion) {
      setIsPlaying(false);
      setTime((t) => t + 0.125);
      return;
    }
    setIsPlaying((p) => !p);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setTime(0);
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="bg-bg-panel/50 flex items-center gap-1 rounded-lg p-1">
        {(Object.keys(TAB_LABELS) as Tab[]).map((t) => (
          <button
            key={t}
            aria-pressed={tab === t}
            onClick={() => {
              setTab(t);
              setTime(0);
              setIsPlaying(false);
            }}
            className={cn(
              "flex-1 rounded-md px-3 py-2 text-xs font-medium transition-colors",
              tab === t
                ? "bg-accent-cool/20 text-accent-cool"
                : "text-fg-muted hover:text-fg-secondary"
            )}
          >
            {TAB_LABELS[t]}
          </button>
        ))}
      </div>

      {tab !== "spectrum" && (
        <div className="flex items-center gap-2">
          <button
            onClick={handlePlayToggle}
            className="bg-accent-cool/20 text-accent-cool hover:bg-accent-cool/30 rounded-lg px-4 py-2 text-sm transition-colors"
          >
            {reducedMotion ? "前进一步" : isPlaying ? "暂停" : "播放"}
          </button>
          <button
            onClick={handleReset}
            className="bg-fg-disabled/20 text-fg-secondary hover:bg-fg-disabled/30 rounded-lg px-4 py-2 text-sm transition-colors"
          >
            重置
          </button>
          <span className="text-fg-muted ml-auto font-mono text-xs">t = {time.toFixed(2)} s</span>
        </div>
      )}

      {tab === "single" && <SingleWaveTab time={time} />}
      {tab === "superposition" && <SuperpositionTab time={time} />}
      {tab === "standing" && <StandingWaveTab time={time} />}
      {tab === "spectrum" && <EMSpectrumTab />}
    </div>
  );
}
