"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const ACCENT = "var(--color-accent-gold)";

import {
  ALGOS,
  N,
  INITIAL_HEIGHTS,
  INPUT_PATTERNS,
  randomArray,
  sortingInput,
  type InputPattern,
} from "./sorting-model";
import "./sorting-visualizer.css";
export { INITIAL_HEIGHTS, shuffledHeights } from "./sorting-model";

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

const SPEEDS = [
  { label: "慢", ms: 320 },
  { label: "中", ms: 140 },
  { label: "快", ms: 45 },
];

export function SortingVisualizer() {
  const reduced = usePrefersReducedMotion();
  const [algoKey, setAlgoKey] = useState<string>("quick");
  const [base, setBase] = useState<number[]>(() => [...INITIAL_HEIGHTS]);
  const [pattern, setPattern] = useState<InputPattern>("random");
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);

  const algo = ALGOS.find((a) => a.key === algoKey) ?? ALGOS[0]!;
  const operationLabel = algo.key === "merge" ? "写回" : "交换";

  const input = useMemo(() => sortingInput(pattern, base), [pattern, base]);
  const comparisons = useMemo(
    () => ALGOS.map((method) => ({ method, frames: method.run(input) })),
    [input]
  );
  const steps = comparisons.find(({ method }) => method.key === algo.key)!.frames;
  const cur = steps[Math.min(frame, steps.length - 1)]!;
  const done = frame >= steps.length - 1;

  // Fresh data per visit, but only after hydration has matched the server.
  useEffect(() => {
    setBase(randomArray());
  }, []);

  // reset the playhead whenever the algorithm or data set changes
  useEffect(() => {
    setFrame(0);
    setPlaying(false);
  }, [algoKey, input]);

  const timer = useRef<number | null>(null);
  useEffect(() => {
    if (!playing) return;
    if (done) {
      setPlaying(false);
      return;
    }
    timer.current = window.setTimeout(
      () => setFrame((f) => Math.min(f + 1, steps.length - 1)),
      SPEEDS[speedIdx]!.ms
    );
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [playing, frame, done, speedIdx, steps.length]);

  const maxH = 100;

  return (
    <figure className="sorting-visualizer border-border-faint bg-bg-near my-8 border">
      <figcaption className="border-border-faint flex items-center justify-between gap-2 border-b px-4 py-2.5">
        <span
          className="font-mono text-[10px] tracking-[0.22em] uppercase"
          style={{ color: ACCENT }}
        >
          排序算法 · 可视化
        </span>
        <span className="text-fg-muted font-mono text-[10px]">{N} 个元素</span>
      </figcaption>

      {/* algorithm choices */}
      <div
        className="border-border-faint flex flex-wrap gap-1.5 border-b px-4 py-3"
        role="group"
        aria-label="排序算法"
      >
        {ALGOS.map((a) => {
          const on = a.key === algoKey;
          return (
            <button
              key={a.key}
              type="button"
              aria-pressed={on}
              onClick={() => setAlgoKey(a.key)}
              className="border px-2.5 py-1 font-mono text-[11px] transition-colors"
              style={{
                borderColor: on ? ACCENT : "var(--color-border-subtle)",
                color: on ? ACCENT : "var(--color-fg-muted)",
                backgroundColor: on
                  ? `color-mix(in srgb, ${ACCENT} 8%, transparent)`
                  : "transparent",
              }}
            >
              {a.label}
            </button>
          );
        })}
      </div>

      <div className="border-border-faint flex flex-wrap items-center gap-2 border-b px-4 py-3">
        <label className="text-fg-secondary flex items-center gap-2 text-xs">
          数据排列
          <select
            value={pattern}
            onChange={(event) => setPattern(event.currentTarget.value as InputPattern)}
            className="border-border-subtle bg-bg-elevated text-fg-primary min-h-9 rounded-md border px-2 text-sm"
          >
            {INPUT_PATTERNS.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <p className="text-fg-secondary text-xs">切换算法时沿用同一组输入。</p>
      </div>

      {/* bars */}
      <div className="px-4 pt-5 sm:px-6">
        <div
          className="flex h-44 items-end justify-center gap-[3px]"
          role="img"
          aria-label={`${algo.label}过程：当前第 ${Math.min(frame + 1, steps.length)} / ${steps.length} 步，已完成 ${cur.swaps} 次${operationLabel}`}
        >
          {cur.arr.map((h, i) => {
            const isActive = cur.active && (i === cur.active[0] || i === cur.active[1]);
            const isSorted = cur.sorted[i];
            const color = isActive
              ? "var(--sorting-active)"
              : isSorted
                ? "var(--sorting-sorted)"
                : ACCENT;
            return (
              <div
                key={i}
                className={reduced ? "" : "transition-[height] duration-75"}
                style={{
                  height: `${(h / maxH) * 100}%`,
                  width: `${100 / N}%`,
                  maxWidth: "16px",
                  backgroundColor: color,
                  opacity: isSorted && !isActive ? 0.55 : 1,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* controls */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-1.5">
          <Ctrl
            label={playing ? "暂停" : "播放"}
            onClick={() => (done ? (setFrame(0), setPlaying(true)) : setPlaying((p) => !p))}
            primary
          />
          <Ctrl
            label="单步"
            onClick={() => {
              setPlaying(false);
              setFrame((f) => Math.min(f + 1, steps.length - 1));
            }}
            disabled={done}
          />
          <Ctrl
            label="重置"
            onClick={() => {
              setPlaying(false);
              setFrame(0);
            }}
          />
          <Ctrl
            label="打乱"
            onClick={() => {
              setPattern("random");
              setBase(randomArray());
            }}
          />
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-fg-disabled font-mono text-[9px] tracking-[0.18em] uppercase">
            速度
          </span>
          {SPEEDS.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setSpeedIdx(i)}
              aria-pressed={i === speedIdx}
              className="border px-2 py-0.5 font-mono text-[11px] transition-colors"
              style={{
                borderColor: i === speedIdx ? ACCENT : "var(--color-border-subtle)",
                color: i === speedIdx ? ACCENT : "var(--color-fg-muted)",
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="text-fg-muted ml-auto flex gap-4 font-mono text-[11px]">
          <span>
            比较 <span className="text-fg-secondary">{cur.comps}</span>
          </span>
          <span>
            {operationLabel} <span className="text-fg-secondary">{cur.swaps}</span>
          </span>
        </div>
      </div>

      {/* complexity row */}
      <div className="border-border-faint text-fg-muted grid grid-cols-2 gap-x-4 gap-y-1 border-t px-4 py-3 font-mono text-[11px] sm:grid-cols-4 sm:px-6">
        <span>
          最好 <span className="text-fg-secondary">{algo.best}</span>
        </span>
        <span>
          平均 <span className="text-fg-secondary">{algo.avg}</span>
        </span>
        <span>
          最坏 <span className="text-fg-secondary">{algo.worst}</span>
        </span>
        <span>
          空间 <span className="text-fg-secondary">{algo.space}</span>
        </span>
      </div>

      <p className="text-fg-muted border-border-faint border-t px-4 py-3 text-xs leading-relaxed sm:px-6">
        {algo.note}
        <span className="text-fg-disabled">
          {" "}
          条形高度即数值。
          <span style={{ color: "var(--sorting-active)" }}>橙色</span>为正在比较/{operationLabel}、
          <span style={{ color: "var(--sorting-sorted)" }}>绿色</span>
          {algo.key === "insertion" ? "为当前有序前缀的一部分。" : "为已就位。"}
        </span>
      </p>
      <div className="border-border-faint border-t px-4 py-3 sm:px-6">
        <table className="w-full table-fixed text-left text-xs">
          <caption className="text-fg-primary mb-2 text-left text-sm font-semibold">
            同一输入的最终操作数
          </caption>
          <thead className="text-fg-secondary">
            <tr>
              <th scope="col" className="w-[31%] pb-2">
                算法
              </th>
              <th scope="col" className="pb-2">
                比较次数
              </th>
              <th scope="col" className="pb-2">
                交换次数
              </th>
              <th scope="col" className="pb-2">
                写回原数组
              </th>
            </tr>
          </thead>
          <tbody className="text-fg-primary">
            {comparisons.map(({ method, frames }) => {
              const { comps, swaps } = frames[frames.length - 1]!;
              const useBuffer = method.key === "merge";
              return (
                <tr key={method.key} className="border-border-faint border-t">
                  <th scope="row" className="py-2 font-normal">
                    {method.label}
                  </th>
                  <td className="py-2 font-mono">{comps}</td>
                  <td className="py-2 font-mono">{useBuffer ? "—" : swaps}</td>
                  <td className="py-2 font-mono">{useBuffer ? swaps : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function Ctrl({
  label,
  onClick,
  disabled,
  primary,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  primary?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="border px-3 py-1 font-mono text-[11px] transition-colors disabled:opacity-35"
      style={{
        borderColor: primary ? ACCENT : "var(--color-border-subtle)",
        color: primary ? ACCENT : "var(--color-fg-secondary)",
        backgroundColor: primary ? `color-mix(in srgb, ${ACCENT} 8%, transparent)` : "transparent",
      }}
    >
      {label}
    </button>
  );
}
