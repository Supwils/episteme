"use client";

import { useId, useState } from "react";
import {
  beatRate,
  EQUAL_FIFTH,
  MIDDLE_C,
  PURE_FIFTH,
  stackFifths,
  type Step,
} from "@/lib/arts/tuning";
import { useTonePair } from "./useTonePair";

const FIFTHS = {
  pure: { label: "纯五度 3∶2", ratio: PURE_FIFTH },
  equal: { label: "十二平均律", ratio: EQUAL_FIFTH },
} as const;
type Tuning = keyof typeof FIFTHS;

const CENTER = 130;
const RADIUS = 92;
const BUTTON =
  "border-border-faint text-fg-secondary hover:border-fg-muted aria-pressed:border-fg-secondary aria-pressed:bg-bg-elevated aria-pressed:text-fg-primary focus-visible:outline-accent-gold min-h-11 rounded-full border px-4 text-sm focus-visible:outline-2 focus-visible:outline-offset-2";

/** One turn of the circle is one octave, clockwise from the top. */
function onCircle(cents: number, radius: number) {
  const angle = (cents / 1200) * 2 * Math.PI;
  return {
    x: Number((CENTER + radius * Math.sin(angle)).toFixed(2)),
    y: Number((CENTER - radius * Math.cos(angle)).toFixed(2)),
  };
}

function OctaveCircle({ steps, label }: { steps: readonly Step[]; label: string }) {
  const points = steps.map((step) => onCircle(step.cents, RADIUS));
  const last = steps.length - 1;
  const gap = steps[last]!.cents;
  const showsGap = last === 12 && gap > 1;
  const gapEnd = onCircle(gap, RADIUS + 14);
  return (
    <svg
      viewBox="0 0 260 260"
      role="img"
      aria-label={label}
      className="mx-auto h-auto w-full max-w-md"
    >
      <circle
        cx={CENTER}
        cy={CENTER}
        r={RADIUS}
        fill="none"
        stroke="var(--color-border-strong)"
        strokeWidth={1}
      />
      <g stroke="var(--color-fg-muted)" strokeWidth={0.8}>
        {Array.from({ length: 12 }, (_, index) => {
          const from = onCircle(index * 100, RADIUS - 4);
          const to = onCircle(index * 100, RADIUS + 4);
          return <line key={index} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />;
        })}
      </g>
      <polyline
        points={points.map(({ x, y }) => `${x},${y}`).join(" ")}
        fill="none"
        stroke="var(--color-fg-secondary)"
        strokeOpacity={0.55}
        strokeWidth={0.9}
      />
      {showsGap && (
        <path
          d={`M${CENTER} ${CENTER - RADIUS - 14}A${RADIUS + 14} ${RADIUS + 14} 0 0 1 ${gapEnd.x} ${gapEnd.y}`}
          fill="none"
          stroke="var(--color-accent-gold)"
          strokeWidth={4}
        />
      )}
      {steps.map((step, index) => {
        const point = points[index]!;
        // The thirteenth name would sit on top of the first, so it goes inside the circle.
        const text = onCircle(step.cents, index === 12 ? RADIUS - 16 : RADIUS + 22);
        const current = index === last;
        return (
          <g key={step.name}>
            <circle
              cx={point.x}
              cy={point.y}
              r={current ? 5 : 3}
              fill={current ? "var(--color-accent-gold)" : "var(--color-fg-secondary)"}
            />
            <text
              x={text.x}
              y={text.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={11}
              fill={current ? "var(--color-fg-primary)" : "var(--color-fg-secondary)"}
            >
              {step.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function describeStep(step: Step, count: number, tuning: Tuning): string {
  if (count === 0) return "从 C 出发。每往上走一个五度，超出一个八度就降低八度，放回同一个圆里。";
  if (count < 12) {
    return `向上走了 ${count} 个五度，到达 ${step.name}。降低 ${step.octavesDown} 个八度以后，它比起点高 ${step.cents.toFixed(1)} 音分。`;
  }
  return tuning === "pure"
    ? `第十二步到了 B♯。它本该和 C 重合，却高出 ${step.cents.toFixed(1)} 音分，约等于半音的四分之一。圆上的金色缺口就是这段差距。`
    : "十二步正好走完七个八度，B♯ 和 C 成了同一个音。每个五度都比 3∶2 窄约 2 音分，差距就这样分摊到了十二步里。";
}

export function TuningLab() {
  const [tuning, setTuning] = useState<Tuning>("pure");
  const [count, setCount] = useState(12);
  const { play, stop, playingId, unavailable } = useTonePair();
  const sliderId = useId();
  const steps = stackFifths(FIFTHS[tuning].ratio, count);
  const current = steps[count]!;
  const end = MIDDLE_C * current.ratio;
  const beats = beatRate(MIDDLE_C, end);
  const sounds = [
    { id: "pure", label: "听纯五度", tones: [MIDDLE_C, MIDDLE_C * PURE_FIFTH] },
    { id: "equal", label: "听平均律五度", tones: [MIDDLE_C, MIDDLE_C * EQUAL_FIFTH] },
    { id: "end", label: "同时听起点和当前音", tones: [MIDDLE_C, end] },
  ];

  return (
    <div className="border-border-faint bg-bg-near rounded-2xl border p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="每一步用哪种五度">
        {(Object.keys(FIFTHS) as Tuning[]).map((key) => (
          <button
            key={key}
            type="button"
            className={BUTTON}
            aria-pressed={tuning === key}
            onClick={() => {
              stop();
              setTuning(key);
            }}
          >
            {FIFTHS[key].label}
          </button>
        ))}
      </div>
      <div className="grid items-center gap-6 md:grid-cols-2">
        <OctaveCircle
          steps={steps}
          label={`${FIFTHS[tuning].label}，走了 ${count} 步，停在 ${current.name}`}
        />
        <div>
          <label htmlFor={sliderId} className="text-fg-secondary flex justify-between text-sm">
            <span>向上走几个五度</span>
            <span className="font-mono" aria-hidden="true">
              {count}
            </span>
          </label>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={12}
            value={count}
            aria-valuetext={`${count} 步，${current.name}`}
            onChange={(event) => {
              stop();
              setCount(Number(event.target.value));
            }}
            className="accent-accent-gold mt-1 w-full"
          />
          <p className="text-fg-primary mt-3 leading-relaxed" aria-live="polite">
            {describeStep(current, count, tuning)}
          </p>
          <dl className="text-fg-secondary mt-4 grid grid-cols-2 gap-3 text-sm tabular-nums">
            <div>
              <dt>起点 C</dt>
              <dd className="text-fg-primary">{MIDDLE_C.toFixed(2)} 赫兹</dd>
            </div>
            <div>
              <dt>当前音 {current.name}</dt>
              <dd className="text-fg-primary">{end.toFixed(2)} 赫兹</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="border-border-faint mt-6 border-t pt-4">
        <div className="flex flex-wrap gap-2">
          {sounds.map(({ id, label, tones }) => (
            <button
              key={id}
              type="button"
              className={BUTTON}
              aria-pressed={playingId === id}
              onClick={() => (playingId === id ? stop() : play(id, tones))}
            >
              {playingId === id ? "停止" : label}
            </button>
          ))}
        </div>
        <p className="text-fg-secondary mt-3 text-sm leading-relaxed">
          {count === 12 && tuning === "pure"
            ? `起点和第十二步同时响时，音量每秒起伏约 ${beats.toFixed(1)} 次。这种起伏叫“拍”，两个音越接近，起伏越慢。`
            : "每次播放三秒。请先把音量调低。"}
        </p>
        {unavailable && (
          <p role="status" className="text-fg-secondary mt-2 text-sm">
            这个浏览器不能播放合成音，图和数字仍然可以使用。
          </p>
        )}
      </div>
    </div>
  );
}
