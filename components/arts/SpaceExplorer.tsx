"use client";

import { useState } from "react";
import {
  HALL,
  HALL_BAYS,
  SPACE_VIEWS,
  hallSlice,
  type HallBay,
  type SpaceView,
} from "@/lib/arts/space-views";

const FRAME = "var(--color-fg-secondary)";
const MUTED = "var(--color-fg-muted)";
const PAPER = "var(--color-bg-near)";
const CUT = "#ab664f";

const hallWidth = HALL.columns[HALL.columns.length - 1]!;
const halfDepth = HALL.depth / 2;

function Plan({ bay }: { bay: HallBay }) {
  const x = (meters: number) => 42 + meters * 13;
  const y = (meters: number) => 124 - meters * 12;
  const sliceX = x(hallSlice(bay).center);
  const entryLeft = x(HALL.entrance.left);
  const entryRight = x(HALL.entrance.right);

  return (
    <g>
      <rect
        x={x(bay.from)}
        y={y(HALL.depth)}
        width={x(bay.to) - x(bay.from)}
        height={y(0) - y(HALL.depth)}
        fill={CUT}
        opacity="0.16"
      />
      <path
        d={`M ${entryLeft} ${y(0)} H ${x(0)} V ${y(HALL.depth)} H ${x(hallWidth)} V ${y(0)} H ${entryRight}`}
        fill="none"
        stroke={FRAME}
        strokeWidth="1.7"
      />
      {HALL.columns.map((column) => (
        <g key={column}>
          <path
            d={`M ${x(column)} ${y(HALL.depth)} V ${y(0)}`}
            fill="none"
            stroke={MUTED}
            strokeWidth="0.7"
            strokeDasharray="2 2"
          />
          {[0, HALL.depth].map((depth) => (
            <rect
              key={depth}
              x={x(column) - 2}
              y={y(depth) - 2}
              width="4"
              height="4"
              fill={FRAME}
            />
          ))}
        </g>
      ))}
      <path d={`M ${sliceX} 20 V 130`} stroke={CUT} strokeWidth="1.6" strokeDasharray="4 2.5" />
      <g fill={MUTED} fontSize="7" textAnchor="middle">
        <text x={sliceX} y="15" fill={CUT}>
          {bay.name}剖切线
        </text>
        <text x={(entryLeft + entryRight) / 2} y="141">
          正面入口
        </text>
      </g>
    </g>
  );
}

function Section({ bay }: { bay: HallBay }) {
  const { opening } = hallSlice(bay);
  const x = (meters: number) => 55 + meters * 15;
  const y = (meters: number) => 121 - meters * 13;
  const floor = y(0);

  return (
    <g>
      <path
        d={`M ${x(0)} ${floor} V ${y(HALL.eaves)} L ${x(halfDepth)} ${y(HALL.ridge)} L ${x(HALL.depth)} ${y(HALL.eaves)} V ${floor} Z`}
        fill={CUT}
        opacity="0.16"
      />
      <path
        d={`M ${x(0)} ${y(opening)} V ${y(HALL.eaves)} L ${x(halfDepth)} ${y(HALL.ridge)} L ${x(HALL.depth)} ${y(HALL.eaves)} V ${floor}`}
        fill="none"
        stroke={FRAME}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d={`M 40 ${floor} H 190`} stroke={FRAME} strokeWidth="1.3" />
      {opening > 0 && (
        <g>
          <path
            d={`M ${x(0)} ${floor} V ${y(opening)}`}
            stroke={CUT}
            strokeDasharray="2.5 2.3"
            strokeWidth="1.25"
          />
          <text x={x(0) + 6} y={y(opening / 2) + 2} fontSize="7" fill={CUT}>
            入口
          </text>
        </g>
      )}
      <path
        d={`M 195 ${floor} H 191 M 193 ${floor} V ${y(HALL.ridge)} M 191 ${y(HALL.ridge)} H 195`}
        stroke={MUTED}
        fill="none"
        strokeWidth="0.75"
      />
      <g fill={MUTED} fontSize="7">
        <text x="199" y={(y(HALL.ridge) + floor) / 2 + 3}>
          {HALL.ridge} m
        </text>
        <text x={x(0)} y="138" textAnchor="middle">
          正面
        </text>
        <text x={x(halfDepth)} y="138" textAnchor="middle">
          {HALL.depth} m
        </text>
        <text x={x(HALL.depth)} y="138" textAnchor="middle">
          背面
        </text>
      </g>
    </g>
  );
}

function Axon({ bay }: { bay: HallBay }) {
  // The same meter coordinates feed this oblique projection and the orthographic views.
  const point = (x: number, y: number, z: number) =>
    `${120 + (x - hallWidth / 2) * 10 + (y - halfDepth) * 6},${115 + (x - hallWidth / 2) * 2 - (y - halfDepth) * 3 - z * 11}`;
  const roofGable = (x: number) =>
    `${point(x, 0, HALL.eaves)} ${point(x, halfDepth, HALL.ridge)} ${point(x, HALL.depth, HALL.eaves)}`;
  const frame = (x: number) => `${point(x, 0, 0)} ${roofGable(x)} ${point(x, HALL.depth, 0)}`;
  const { center } = hallSlice(bay);

  return (
    <g>
      <polygon
        points={`${point(0, 0, 0)} ${point(hallWidth, 0, 0)} ${point(hallWidth, HALL.depth, 0)} ${point(0, HALL.depth, 0)}`}
        stroke={FRAME}
        strokeWidth="1.2"
        fill={PAPER}
      />
      <polygon
        points={`${point(bay.from, 0, 0)} ${point(bay.to, 0, 0)} ${point(bay.to, HALL.depth, 0)} ${point(bay.from, HALL.depth, 0)}`}
        fill={CUT}
        opacity="0.2"
      />
      <g stroke={MUTED} fill="none" strokeWidth="0.85">
        {HALL.columns.map((column) => (
          <polyline key={column} points={frame(column)} />
        ))}
        <polyline
          points={`${point(0, HALL.depth, HALL.eaves)} ${point(hallWidth, HALL.depth, HALL.eaves)}`}
        />
      </g>
      <polygon
        points={frame(center)}
        fill={CUT}
        fillOpacity="0.22"
        stroke={CUT}
        strokeDasharray="3 2"
        strokeWidth="1"
      />
      <g stroke={FRAME} fill="none" strokeWidth="1.35">
        <polyline points={`${point(0, 0, HALL.eaves)} ${point(hallWidth, 0, HALL.eaves)}`} />
        <polyline
          points={`${point(0, halfDepth, HALL.ridge)} ${point(hallWidth, halfDepth, HALL.ridge)}`}
        />
        <polyline
          points={`${point(HALL.entrance.left, 0, 0)} ${point(HALL.entrance.left, 0, HALL.entrance.height)} ${point(HALL.entrance.right, 0, HALL.entrance.height)} ${point(HALL.entrance.right, 0, 0)}`}
        />
      </g>
    </g>
  );
}

const DRAWINGS = { plan: Plan, section: Section, axon: Axon } satisfies Record<
  SpaceView,
  typeof Plan
>;

function choiceClass(active: boolean) {
  return `min-h-10 rounded-full border px-3 py-1.5 text-[13px] ${
    active
      ? "border-fg-secondary text-fg-primary bg-bg-elevated"
      : "border-border-faint text-fg-muted"
  }`;
}

export function SpaceExplorer() {
  const [view, setView] = useState<(typeof SPACE_VIEWS)[number]>(SPACE_VIEWS[0]);
  const [bay, setBay] = useState<HallBay>(HALL_BAYS[1]);
  const Drawing = DRAWINGS[view.id];
  const hasOpening = hallSlice(bay).opening > 0;

  return (
    <div className="border-border-faint bg-bg-near rounded-2xl border p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap justify-between gap-x-6 gap-y-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="图纸类型">
          {SPACE_VIEWS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item === view}
              onClick={() => setView(item)}
              className={choiceClass(item === view)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="剖切开间">
          {HALL_BAYS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item === bay}
              onClick={() => setBay(item)}
              className={choiceClass(item === bay)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
      <svg
        viewBox="0 0 240 150"
        className="bg-bg-elevated mb-4 h-auto w-full rounded-xl"
        role="img"
        aria-label={`三开间厅堂的${view.name}`}
      >
        <Drawing bay={bay} />
      </svg>
      <p className="text-fg-secondary text-[14.5px] leading-relaxed">{view.what}</p>
      <p className="text-fg-primary mt-2 text-sm" aria-live="polite">
        从正面左侧量 {hallSlice(bay).center} 米，在{bay.name}中央剖切。正面
        {hasOpening ? "切到入口。" : "切到实体墙。"}
      </p>
    </div>
  );
}
