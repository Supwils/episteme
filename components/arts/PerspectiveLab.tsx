"use client";

import { useId, useState } from "react";
import { perspectiveBox, twoPointBox, type Point } from "@/lib/arts/perspective";

const PROJECTIONS = [
  { id: "one", label: "一点透视" },
  { id: "two", label: "两点透视" },
] as const;

type Projection = (typeof PROJECTIONS)[number]["id"];
const polygonPoints = (points: readonly Point[]) => points.map(({ x, y }) => `${x},${y}`).join(" ");

function Segment({ from, to }: { from: Point; to: Point }) {
  return <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} />;
}

function VanishingPoint({ point, name }: { point: Point; name: string }) {
  return (
    <g fill="var(--color-fg-primary)">
      <circle cx={point.x} cy={point.y} r={3} />
      <text x={point.x} y={point.y - 7} textAnchor="middle" fontSize={8}>
        {name}
      </text>
    </g>
  );
}

function OnePointBox({
  vanishing,
  depth,
  showGuides,
}: {
  vanishing: Point;
  depth: number;
  showGuides: boolean;
}) {
  const { front, back } = perspectiveBox(vanishing, depth);
  return (
    <>
      {showGuides && (
        <g stroke="var(--color-fg-secondary)" strokeOpacity={0.55} strokeDasharray="3 3">
          {front.map((point, index) => (
            <Segment key={index} from={point} to={vanishing} />
          ))}
        </g>
      )}
      <g fill="none">
        <polygon
          points={polygonPoints(back)}
          stroke="var(--color-fg-muted)"
          strokeDasharray="3 2"
          strokeWidth={1.1}
        />
        <g stroke="#b0785a" strokeWidth={1.5}>
          <polygon points={polygonPoints(front)} />
          {front.map((point, index) => (
            <Segment key={index} from={point} to={back[index]!} />
          ))}
        </g>
      </g>
    </>
  );
}

function TwoPointBox({
  left,
  right,
  horizon,
  depth,
  showGuides,
}: {
  left: number;
  right: number;
  horizon: number;
  depth: number;
  showGuides: boolean;
}) {
  const box = twoPointBox(left, right, horizon, depth);
  const [nearTop, nearBottom] = box.near;
  const [leftTop, leftBottom] = box.left;
  const [rightTop, rightBottom] = box.right;
  const [farTop, farBottom] = box.far;
  const leftPoint = { x: left, y: horizon };
  const rightPoint = { x: right, y: horizon };
  return (
    <>
      {showGuides && (
        <g fill="none" strokeWidth={0.8} strokeDasharray="3 3">
          <g stroke="#b0785a">
            {[nearTop, nearBottom, rightTop!, rightBottom!].map((point, index) => (
              <Segment key={index} from={point} to={leftPoint} />
            ))}
          </g>
          <g stroke="#7697bc">
            {[nearTop, nearBottom, leftTop!, leftBottom!].map((point, index) => (
              <Segment key={index} from={point} to={rightPoint} />
            ))}
          </g>
        </g>
      )}
      <g
        fill="none"
        stroke="var(--color-fg-muted)"
        strokeOpacity={0.65}
        strokeWidth={0.9}
        strokeDasharray="3 2"
      >
        <Segment from={farBottom!} to={leftBottom!} />
        <Segment from={farBottom!} to={rightBottom!} />
        <Segment from={farBottom!} to={farTop!} />
      </g>
      <g strokeWidth={1.4}>
        <polygon
          points={polygonPoints([nearTop, leftTop!, leftBottom!, nearBottom])}
          fill="#b0785a26"
          stroke="#b0785a"
        />
        <polygon
          points={polygonPoints([nearTop, rightTop!, rightBottom!, nearBottom])}
          fill="#7697bc26"
          stroke="#7697bc"
        />
        {horizon < nearTop.y && (
          <polygon
            points={polygonPoints([nearTop, leftTop!, farTop!, rightTop!])}
            fill="#ffffff12"
            stroke="var(--color-fg-muted)"
          />
        )}
      </g>
    </>
  );
}

export function PerspectiveLab() {
  const [projection, setProjection] = useState<Projection>("one");
  const [vpX, setVpX] = useState(168);
  const [horizonHeight, setHorizonHeight] = useState(132);
  const [left, setLeft] = useState(24);
  const [right, setRight] = useState(232);
  const [depth, setDepth] = useState(45);
  const [showGuides, setShowGuides] = useState(true);
  const id = useId();
  const onePoint = projection === "one";
  const horizon = 180 - horizonHeight;
  const controls = [
    ...(onePoint
      ? [{ name: "灭点左右", value: vpX, min: 40, max: 220, set: setVpX }]
      : [
          { name: "左灭点位置", value: left, min: 16, max: 105, set: setLeft },
          { name: "右灭点位置", value: right, min: 155, max: 244, set: setRight },
        ]),
    { name: "视平线高度", value: horizonHeight, min: 70, max: 160, set: setHorizonHeight },
    { name: "进深比例", value: depth, min: 22, max: 70, set: setDepth, unit: "%" },
  ];
  const selectionClass =
    "border-border-faint text-fg-secondary hover:border-fg-muted aria-pressed:border-fg-secondary aria-pressed:bg-bg-elevated aria-pressed:text-fg-primary focus-visible:outline-accent-gold min-h-11 rounded-full border px-3 text-xs focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <div className="border-border-faint bg-bg-near rounded-2xl border p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="透视形式">
        {PROJECTIONS.map(({ id: mode, label }) => (
          <button
            key={mode}
            type="button"
            className={selectionClass}
            aria-pressed={projection === mode}
            onClick={() => setProjection(mode)}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          className={selectionClass}
          aria-pressed={showGuides}
          onClick={() => setShowGuides((visible) => !visible)}
        >
          显示辅助线
        </button>
      </div>
      <svg
        viewBox="0 0 260 180"
        className="border-border-faint bg-bg-elevated h-auto w-full rounded-lg border"
        role="img"
        aria-label={onePoint ? "一点透视箱体" : "两点透视箱体"}
      >
        {showGuides && (
          <g stroke="var(--color-fg-muted)" strokeOpacity={0.7}>
            <line x1={10} y1={horizon} x2={250} y2={horizon} strokeDasharray="5 3" />
            <text
              x={251}
              y={horizon + 12}
              textAnchor="end"
              fontSize={8}
              fill="var(--color-fg-secondary)"
              stroke="none"
            >
              视平线
            </text>
          </g>
        )}
        {onePoint ? (
          <OnePointBox
            vanishing={{ x: vpX, y: horizon }}
            depth={depth / 100}
            showGuides={showGuides}
          />
        ) : (
          <TwoPointBox
            left={left}
            right={right}
            horizon={horizon}
            depth={depth / 100}
            showGuides={showGuides}
          />
        )}
        {showGuides &&
          (onePoint ? (
            <VanishingPoint point={{ x: vpX, y: horizon }} name="灭点" />
          ) : (
            <>
              <VanishingPoint point={{ x: left, y: horizon }} name="左灭点" />
              <VanishingPoint point={{ x: right, y: horizon }} name="右灭点" />
            </>
          ))}
      </svg>
      <p className="text-fg-secondary mt-3 text-sm leading-relaxed">
        {onePoint
          ? "正面的水平边和竖边保持平行，向远处伸出的四条边通向同一个灭点。"
          : "竖边保持竖直。两组沿水平方向远去的边分别通向左、右灭点，两点始终在同一条视平线上。"}
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {controls.map(({ name, value, min, max, set, unit }, index) => (
          <label key={name} htmlFor={`${id}-control-${index}`}>
            <span className="text-fg-secondary mb-1 flex justify-between text-sm">
              <span>{name}</span>
              <span className="font-mono" aria-hidden="true">
                {value}
                {unit}
              </span>
            </span>
            <input
              id={`${id}-control-${index}`}
              type="range"
              min={min}
              max={max}
              value={value}
              onChange={(event) => set(Number(event.target.value))}
              aria-valuetext={unit ? `${value}%` : undefined}
              className="accent-accent-gold w-full"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
