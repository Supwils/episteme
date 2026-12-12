"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/subjects/physics/lib/cn";
import {
  degToRad,
  DIAGRAM_HEIGHT,
  DIAGRAM_WIDTH,
  fitMotionOffset,
  FORCE_LABEL_LINE_HEIGHT,
  getArrowGeometry,
  getMotionLimits,
} from "./force-diagram-geometry";

type Force = {
  id: string;
  label: string;
  magnitude: number;
  angle: number;
  color: string;
  adjustable: boolean;
  min?: number;
  max?: number;
};

type Scenario = {
  id: string;
  name: string;
  description: string;
  objectLabel: string;
  objectShape: "rect" | "circle" | "triangle";
  objectX: number;
  objectY: number;
  inclineAngle?: number;
  forces: Force[];
};

const INCLINE_ANGLE = 30;
const OBJECT_SIZE = 40;
const SPRING_ANCHOR_DISTANCE = 140;
const SPRING_MIN_LENGTH = 14;
const INITIAL_INCLINE_GRAVITY = 98;
const STANDARD_GRAVITY = 9.8;
const ZERO_OFFSET = { x: 0, y: 0 };
const ANIMATION_SCALE = 15;
const ANIMATION_DAMPING = 0.995;
const MAX_FRAME_SECONDS = 0.05;

const SCENARIOS: Scenario[] = [
  {
    id: "incline",
    name: "斜面上的木块",
    description:
      "物体在倾斜平面上受重力、法向力和摩擦力作用。木块从静止开始，摩擦力不超过重力沿斜面的分力",
    objectLabel: "m",
    objectShape: "rect",
    objectX: 400,
    objectY: 250,
    inclineAngle: INCLINE_ANGLE,
    forces: [
      {
        id: "gravity",
        label: "Fg",
        magnitude: INITIAL_INCLINE_GRAVITY,
        angle: 90,
        color: "#ef4444",
        adjustable: true,
        min: 10,
        max: 200,
      },
      {
        id: "normal",
        label: "Fn",
        magnitude: INITIAL_INCLINE_GRAVITY * Math.cos(degToRad(INCLINE_ANGLE)),
        angle: INCLINE_ANGLE - 90,
        color: "#3b82f6",
        adjustable: false,
      },
      {
        id: "friction",
        label: "Ff",
        magnitude: 24.5,
        angle: INCLINE_ANGLE - 180,
        color: "#f97316",
        adjustable: true,
        min: 0,
        max: 60,
      },
    ],
  },
  {
    id: "pulley",
    name: "滑轮系统",
    description: "通过轻质滑轮连接的两个物体，绳中张力相等",
    objectLabel: "m₁",
    objectShape: "rect",
    objectX: 300,
    objectY: 250,
    forces: [
      {
        id: "gravity",
        label: "Fg",
        magnitude: 98,
        angle: 90,
        color: "#ef4444",
        adjustable: true,
        min: 10,
        max: 200,
      },
      {
        id: "tension",
        label: "T",
        magnitude: 68.6,
        angle: -90,
        color: "#22c55e",
        adjustable: true,
        min: 0,
        max: 200,
      },
    ],
  },
  {
    id: "freefall",
    name: "自由落体",
    description: "物体仅在重力作用下自由下落（忽略空气阻力）",
    objectLabel: "m",
    objectShape: "circle",
    objectX: 400,
    objectY: 250,
    forces: [
      {
        id: "gravity",
        label: "Fg",
        magnitude: 98,
        angle: 90,
        color: "#ef4444",
        adjustable: true,
        min: 10,
        max: 200,
      },
    ],
  },
  {
    id: "spring",
    name: "弹簧系统",
    description: "物体连接在弹簧上，受弹力和重力作用",
    objectLabel: "m",
    objectShape: "rect",
    objectX: 400,
    objectY: 255,
    forces: [
      {
        id: "gravity",
        label: "Fg",
        magnitude: 49,
        angle: 90,
        color: "#ef4444",
        adjustable: true,
        min: 10,
        max: 200,
      },
      {
        id: "spring",
        label: "Fs",
        magnitude: 49,
        angle: -90,
        color: "#8b5cf6",
        adjustable: true,
        min: 0,
        max: 200,
      },
    ],
  },
];

function computeNetForce(forces: Force[]): {
  fx: number;
  fy: number;
  magnitude: number;
  angle: number;
} {
  let fx = 0;
  let fy = 0;
  for (const f of forces) {
    const rad = degToRad(f.angle);
    fx += Math.cos(rad) * f.magnitude;
    fy += Math.sin(rad) * f.magnitude;
  }
  const magnitude = Math.sqrt(fx * fx + fy * fy);
  const angle = (Math.atan2(fy, fx) * 180) / Math.PI;
  return { fx, fy, magnitude, angle };
}

function ForceArrow({
  cx,
  cy,
  magnitude,
  angle,
  color,
  label,
}: {
  cx: number;
  cy: number;
  magnitude: number;
  angle: number;
  color: string;
  label: string;
}) {
  const { radians: rad, tipX, tipY, labelX, labelY } = getArrowGeometry({ magnitude, angle });
  const x2 = cx + tipX;
  const y2 = cy + tipY;
  const headLen = Math.min(10, Math.hypot(tipX, tipY));
  const ha1x = x2 - headLen * Math.cos(rad - 0.4);
  const ha1y = y2 - headLen * Math.sin(rad - 0.4);
  const ha2x = x2 - headLen * Math.cos(rad + 0.4);
  const ha2y = y2 - headLen * Math.sin(rad + 0.4);

  const lx = cx + labelX;
  const ly = cy + labelY;

  return (
    <g>
      <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={color} strokeWidth={3} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${ha1x},${ha1y} ${ha2x},${ha2y}`} fill={color} />
      <text
        x={lx}
        y={ly}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={color}
        fontSize={14}
        fontWeight="bold"
      >
        {label}
      </text>
      <text
        x={lx}
        y={ly + FORCE_LABEL_LINE_HEIGHT}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={color}
        fontSize={11}
        opacity={0.8}
      >
        {magnitude.toFixed(1)} N
      </text>
    </g>
  );
}

function ObjectShape({
  cx,
  cy,
  shape,
  label,
  inclineAngle,
}: {
  cx: number;
  cy: number;
  shape: "rect" | "circle" | "triangle";
  label: string;
  inclineAngle?: number;
}) {
  const size = OBJECT_SIZE;
  if (shape === "circle") {
    return (
      <g>
        <circle cx={cx} cy={cy} r={size / 2} fill="#6b7280" stroke="#9ca3af" strokeWidth={2} />
        <text
          x={cx - 9}
          y={cy}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#fff"
          fontSize={14}
          fontWeight="bold"
        >
          {label}
        </text>
      </g>
    );
  }
  if (shape === "triangle") {
    const s = size;
    const points = `${cx},${cy - s * 0.6} ${cx - s * 0.6},${cy + s * 0.4} ${cx + s * 0.6},${cy + s * 0.4}`;
    return (
      <g>
        <polygon points={points} fill="#6b7280" stroke="#9ca3af" strokeWidth={2} />
        <text
          x={cx}
          y={cy + 2}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#fff"
          fontSize={14}
          fontWeight="bold"
        >
          {label}
        </text>
      </g>
    );
  }
  return (
    <g transform={inclineAngle ? `rotate(${inclineAngle}, ${cx}, ${cy})` : undefined}>
      <rect
        x={cx - size / 2}
        y={cy - size / 2}
        width={size}
        height={size}
        rx={4}
        fill="#6b7280"
        stroke="#9ca3af"
        strokeWidth={2}
      />
      <text
        x={cx - 10}
        y={cy - 10}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#fff"
        fontSize={14}
        fontWeight="bold"
      >
        {label}
      </text>
    </g>
  );
}

function InclinePlane({ cx, cy, angle }: { cx: number; cy: number; angle: number }) {
  const halfWidth = 160;
  const rad = degToRad(angle);
  const contactY = cy + OBJECT_SIZE / (2 * Math.cos(rad));
  const rise = halfWidth * Math.tan(rad);
  const x1 = cx - halfWidth;
  const y1 = contactY - rise;
  const x2 = cx + halfWidth;
  const y2 = contactY + rise;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#4b5563"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <line x1={x1} y1={y1} x2={x1} y2={y1 + 80} stroke="#374151" strokeWidth={2} />
      <line x1={x1} y1={y1 + 80} x2={x2} y2={y2 + 80} stroke="#374151" strokeWidth={2} />
      <line x1={x2} y1={y2} x2={x2} y2={y2 + 80} stroke="#374151" strokeWidth={2} />
    </g>
  );
}

function SpringCoil({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  const coils = 6;
  const coilWidth = 16;
  const totalH = y2 - y1;
  const step = totalH / coils;
  let d = `M ${x} ${y1}`;
  for (let i = 0; i < coils; i++) {
    const cy = y1 + step * (i + 0.5);
    d += ` Q ${x + coilWidth} ${cy} ${x} ${cy + step / 2}`;
    d += ` Q ${x - coilWidth} ${cy + step} ${x} ${cy + step}`;
  }
  return <path d={d} fill="none" stroke="#8b5cf6" strokeWidth={2.5} />;
}

function Slider({
  label,
  value,
  min,
  max,
  color,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  color: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-8 text-right text-sm font-medium" style={{ color }}>
        {label}
      </span>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={label === "Fg" ? 1 : 0.1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full"
        style={{
          accentColor: color,
          background: `linear-gradient(to right, ${color} ${((value - min) / (max - min)) * 100}%, #374151 ${((value - min) / (max - min)) * 100}%)`,
        }}
      />
      <span className="w-16 text-right text-xs text-gray-400 tabular-nums">
        {value.toFixed(1)} N
      </span>
    </div>
  );
}

function inclinePull(gravity: number, angle: number) {
  return Math.round(gravity * Math.sin(degToRad(angle)) * 10) / 10;
}

const DEFAULT_SCENARIO = SCENARIOS[0]!;

export function ForceDiagram({ className }: { className?: string }) {
  const [scenarioId, setScenarioId] = useState<string>(DEFAULT_SCENARIO.id);
  const [forces, setForces] = useState<Force[]>(DEFAULT_SCENARIO.forces);
  const [animating, setAnimating] = useState(false);
  const [objectOffset, setObjectOffset] = useState(ZERO_OFFSET);
  const offsetRef = useRef(ZERO_OFFSET);
  const velocityRef = useRef(ZERO_OFFSET);
  const reducedMotion = usePrefersReducedMotion();

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? DEFAULT_SCENARIO;

  function resetMotion() {
    setObjectOffset(ZERO_OFFSET);
    offsetRef.current = ZERO_OFFSET;
    velocityRef.current = ZERO_OFFSET;
  }

  function selectScenario(nextScenario: Scenario) {
    setScenarioId(nextScenario.id);
    setForces(nextScenario.forces);
    setAnimating(false);
    resetMotion();
  }

  function updateForceMagnitude(forceId: string, value: number) {
    const incline = scenario.inclineAngle;
    setForces((previous) => {
      const next = previous.map((force) =>
        force.id === forceId ? { ...force, magnitude: value } : force
      );
      if (incline === undefined) return next;
      // On the incline the normal force follows gravity, and friction on a block
      // starting at rest cannot exceed the pull along the slope.
      const gravity = next.find((force) => force.id === "gravity")?.magnitude ?? 0;
      const slopePull = inclinePull(gravity, incline);
      return next.map((force) => {
        if (force.id === "normal") {
          return { ...force, magnitude: gravity * Math.cos(degToRad(incline)) };
        }
        if (force.id === "friction") {
          return { ...force, magnitude: Math.min(force.magnitude, slopePull) };
        }
        return force;
      });
    });
  }

  const netForce = useMemo(() => computeNetForce(forces), [forces]);
  const visibleForces = useMemo(() => forces.filter(({ magnitude }) => magnitude > 0), [forces]);
  // Mass follows the gravity arrow (m = Fg / g), so free fall reads 9.8 m/s² at any weight.
  const gravityMagnitude = forces.find((force) => force.id === "gravity")?.magnitude ?? 0;
  const mass = gravityMagnitude / STANDARD_GRAVITY;
  const acceleration = netForce.magnitude / mass;
  const accelX = (netForce.fx / mass) * ANIMATION_SCALE;
  const accelY = (netForce.fy / mass) * ANIMATION_SCALE;
  const showNetForce = visibleForces.length > 1 && netForce.magnitude > 0.5;
  const minSpringOffset =
    scenario.id === "spring"
      ? SPRING_MIN_LENGTH + OBJECT_SIZE / 2 - SPRING_ANCHOR_DISTANCE
      : undefined;
  const motionLimits = useMemo(
    () =>
      getMotionLimits(
        { x: scenario.objectX, y: scenario.objectY },
        showNetForce ? [...visibleForces, netForce] : visibleForces,
        minSpringOffset
      ),
    [minSpringOffset, netForce, scenario, showNetForce, visibleForces]
  );
  const visibleOffset = fitMotionOffset(objectOffset, motionLimits);
  const cx = scenario.objectX + visibleOffset.x;
  const cy = scenario.objectY + visibleOffset.y;

  function handleAnimate() {
    if (animating) {
      setAnimating(false);
      return;
    }
    resetMotion();
    setAnimating(true);
  }

  useEffect(() => {
    if (!animating) return;
    if (reducedMotion) {
      setAnimating(false);
      return;
    }

    let frame: number;
    let lastTime = performance.now();
    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, MAX_FRAME_SECONDS);
      lastTime = now;
      const velocity = {
        x: (velocityRef.current.x + accelX * dt) * ANIMATION_DAMPING,
        y: (velocityRef.current.y + accelY * dt) * ANIMATION_DAMPING,
      };
      const previousOffset = offsetRef.current;
      const proposed = {
        x: previousOffset.x + velocity.x * dt,
        y: previousOffset.y + velocity.y * dt,
      };
      const next = fitMotionOffset(proposed, motionLimits);
      if (next.x !== previousOffset.x || next.y !== previousOffset.y) {
        offsetRef.current = next;
        setObjectOffset(next);
      }
      velocityRef.current = next.x === proposed.x && next.y === proposed.y ? velocity : ZERO_OFFSET;
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [accelX, accelY, animating, motionLimits, reducedMotion]);

  const netArrow = showNetForce ? (
    <ForceArrow
      cx={cx}
      cy={cy}
      magnitude={netForce.magnitude}
      angle={netForce.angle}
      color="#a855f7"
      label="Fnet"
    />
  ) : null;

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-wrap gap-2">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            onClick={() => selectScenario(s)}
            aria-pressed={s.id === scenarioId}
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              s.id === scenarioId
                ? "bg-purple-600 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            )}
          >
            {s.name}
          </button>
        ))}
      </div>

      <p className="text-sm text-gray-400">{scenario.description}</p>

      <div className="overflow-hidden rounded-xl border border-gray-700 bg-gray-900/60">
        <svg
          viewBox={`0 0 ${DIAGRAM_WIDTH} ${DIAGRAM_HEIGHT}`}
          className="h-auto w-full"
          style={{ minHeight: 300 }}
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1f2937" strokeWidth={0.5} />
            </pattern>
          </defs>
          <rect width={DIAGRAM_WIDTH} height={DIAGRAM_HEIGHT} fill="#111827" />
          <rect width={DIAGRAM_WIDTH} height={DIAGRAM_HEIGHT} fill="url(#grid)" />

          {scenarioId === "incline" && scenario.inclineAngle !== undefined && (
            <InclinePlane
              cx={scenario.objectX}
              cy={scenario.objectY}
              angle={scenario.inclineAngle}
            />
          )}

          {scenarioId === "spring" && (
            <SpringCoil
              x={scenario.objectX}
              y1={scenario.objectY - SPRING_ANCHOR_DISTANCE}
              y2={cy - OBJECT_SIZE / 2}
            />
          )}

          <ObjectShape
            cx={cx}
            cy={cy}
            shape={scenario.objectShape}
            label={scenario.objectLabel}
            inclineAngle={scenarioId === "incline" ? scenario.inclineAngle : undefined}
          />

          {visibleForces.map((f) => (
            <ForceArrow
              key={f.id}
              cx={cx}
              cy={cy}
              magnitude={f.magnitude}
              angle={f.angle}
              color={f.color}
              label={f.label}
            />
          ))}

          {netArrow}
        </svg>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-gray-700 bg-gray-900/60 p-4">
          <h3 className="text-sm font-semibold text-gray-200">力的调节</h3>
          {forces.map((f) =>
            f.adjustable ? (
              <Slider
                key={f.id}
                label={f.label}
                value={f.magnitude}
                min={f.min ?? 0}
                max={
                  f.id === "friction"
                    ? Math.min(f.max ?? 200, inclinePull(gravityMagnitude, INCLINE_ANGLE))
                    : (f.max ?? 200)
                }
                color={f.color}
                onChange={(v) => updateForceMagnitude(f.id, v)}
              />
            ) : null
          )}
          <p className="border-t border-gray-700 pt-2 text-xs text-gray-400">
            质量由重力换算：m = Fg ÷ 9.8 m/s²
          </p>
        </div>

        <div className="space-y-3 rounded-xl border border-gray-700 bg-gray-900/60 p-4">
          <h3 className="text-sm font-semibold text-gray-200">计算结果</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">合力 Fx</span>
              <span className="text-gray-200 tabular-nums">{netForce.fx.toFixed(2)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">合力 Fy</span>
              <span className="text-gray-200 tabular-nums">{netForce.fy.toFixed(2)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium text-purple-400">合力 |F|</span>
              <span className="font-medium text-purple-300 tabular-nums">
                {netForce.magnitude.toFixed(2)} N
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">质量 m</span>
              <span className="text-gray-200 tabular-nums">{mass.toFixed(2)} kg</span>
            </div>
            <div className="flex justify-between border-t border-gray-700 pt-2">
              <span className="font-medium text-purple-400">加速度 a</span>
              <span className="font-medium text-purple-300 tabular-nums">
                {acceleration.toFixed(2)} m/s²
              </span>
            </div>
          </div>

          <button
            onClick={handleAnimate}
            disabled={reducedMotion}
            title={reducedMotion ? "已启用减少动态效果" : undefined}
            className={cn(
              "mt-2 w-full rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
              animating
                ? "bg-red-600 text-white hover:bg-red-700"
                : "bg-purple-600 text-white hover:bg-purple-700"
            )}
          >
            {animating ? "停止动画" : "运行动画"}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-3 rounded bg-red-500" /> 重力
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-3 rounded bg-blue-500" /> 法向力
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-3 rounded bg-orange-500" /> 摩擦力
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-3 rounded bg-green-500" /> 张力
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-3 rounded bg-violet-500" /> 弹力
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-3 rounded bg-purple-500" /> 合力
        </span>
      </div>
    </div>
  );
}
