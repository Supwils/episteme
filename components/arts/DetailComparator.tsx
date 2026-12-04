"use client";

import { useState } from "react";

const ART = { x: 18, y: 18, width: 164, height: 104 };
const FRAME_SIZE = 44;
const PRESETS = [
  {
    name: "瓶形边缘",
    x: 12,
    y: 34,
    observation: "留意瓶身左边缘。一侧靠曲线圈住形体，另一侧靠瓶身与背景的明暗差分开。",
  },
  {
    name: "两件器物之间",
    x: 60,
    y: 40,
    observation:
      "沿瓶身与右侧器物之间的留白看下去。同一条间隙，由轮廓勾出时和由色块衬出时，读法会不同。",
  },
  {
    name: "桌面边缘",
    x: 40,
    y: 100,
    observation: "看桌面横边怎样被瓶身遮住。物体与桌面的前后关系，也可以由色块的遮挡表达。",
  },
] as const;

type StillLifeMode = "line" | "mass";
type Frame = { x: number; y: number };

function frameAt(horizontal: number, vertical: number): Frame {
  return {
    x: ART.x + (horizontal * (ART.width - FRAME_SIZE)) / 100,
    y: ART.y + (vertical * (ART.height - FRAME_SIZE)) / 100,
  };
}

function StillLife({ mode }: { mode: StillLifeMode }) {
  const line = mode === "line";
  const background = "var(--color-bg-elevated)";
  return (
    <>
      <rect {...ART} fill={line ? background : "#c4a484"} />
      {line ? (
        <line x1={18} y1={108} x2={182} y2={108} stroke="var(--color-fg-muted)" />
      ) : (
        <rect x={18} y={108} width={164} height={14} fill="#5a4030" />
      )}
      <ellipse
        cx={78}
        cy={78}
        rx={28}
        ry={36}
        fill={line ? background : "#7a4a32"}
        stroke={line ? "#b0785a" : undefined}
        strokeWidth={1.6}
      />
      <rect
        x={112}
        y={48}
        width={46}
        height={58}
        fill={line ? background : "#d8c4a8"}
        stroke={line ? "#845a46" : undefined}
        strokeWidth={1.6}
      />
    </>
  );
}

function Panel({ title, frame, mode }: { title: string; frame: Frame; mode: StillLifeMode }) {
  const crop = `${frame.x} ${frame.y} ${FRAME_SIZE} ${FRAME_SIZE}`;
  return (
    <figure className="min-w-0 space-y-2">
      <figcaption className="text-fg-primary text-sm font-semibold">{title}</figcaption>
      <svg
        viewBox="18 18 164 104"
        className="h-auto w-full rounded-md"
        role="img"
        aria-label={`${title}全图与观察框`}
      >
        <StillLife mode={mode} />
        {[
          { color: "#1b1510", width: 3.2 },
          { color: "#fff7e3", width: 1.3 },
        ].map(({ color, width }) => (
          <rect
            key={color}
            {...frame}
            width={FRAME_SIZE}
            height={FRAME_SIZE}
            fill="none"
            stroke={color}
            strokeWidth={width}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <svg
        viewBox={crop}
        className="border-border-faint aspect-square w-full rounded-md border"
        role="img"
        aria-label={`${title}局部放大`}
      >
        <StillLife mode={mode} />
      </svg>
    </figure>
  );
}

export function DetailComparator() {
  const [horizontal, setHorizontal] = useState<number>(PRESETS[1].x);
  const [vertical, setVertical] = useState<number>(PRESETS[1].y);
  const frame = frameAt(horizontal, vertical);
  const selected = PRESETS.find(({ x, y }) => x === horizontal && y === vertical);

  return (
    <div className="border-border-faint bg-bg-near rounded-2xl border p-4 sm:p-6">
      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        <Panel title="轮廓优先" frame={frame} mode="line" />
        <Panel title="色块优先" frame={frame} mode="mass" />
      </div>
      <div role="group" aria-label="观察位置预设" className="mt-4 flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            aria-pressed={preset === selected}
            onClick={() => {
              setHorizontal(preset.x);
              setVertical(preset.y);
            }}
            className="border-border-faint text-fg-secondary hover:border-fg-muted aria-pressed:border-fg-secondary aria-pressed:bg-bg-elevated aria-pressed:text-fg-primary focus-visible:outline-accent-gold min-h-11 rounded-full border px-3 text-xs focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {preset.name}
          </button>
        ))}
      </div>
      {selected && (
        <p className="text-fg-secondary mt-3 text-sm leading-relaxed">{selected.observation}</p>
      )}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {[
          { name: "横向位置", value: horizontal, set: setHorizontal },
          { name: "纵向位置", value: vertical, set: setVertical },
        ].map(({ name, value, set }) => (
          <label key={name} className="block">
            <span className="text-fg-secondary mb-1 flex justify-between text-sm">
              <span>{name}</span>
              <span className="font-mono" aria-hidden="true">
                {value}%
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={value}
              onChange={(event) => set(Number(event.target.value))}
              aria-valuetext={`${value}%`}
              className="accent-accent-gold w-full"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
