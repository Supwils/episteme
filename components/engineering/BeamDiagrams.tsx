"use client";

import { useId } from "react";
import {
  TEACHING_ALLOWABLE_MOMENT_KNM,
  type BeamLoads,
  type solveBeam,
} from "@/lib/engineering/simple-beam";

type BeamSolution = ReturnType<typeof solveBeam>;
const WIDTH = 490;
const HEIGHT = 358;
const X0 = 52;
const X1 = 470;
const BEAM_Y = 93;
const SHEAR_Y = 173;
const MOMENT_Y = 312;
const INK = "var(--color-fg-primary)";
const MUTED = "var(--color-fg-secondary)";
const GRID = "var(--color-border-subtle)";
const POINT_COLOR = "var(--color-warning, #c3813c)";
const PATCH_COLOR = "var(--color-accent-cyan)";
const MOMENT_COLOR = "var(--color-accent-violet)";

export function BeamDiagrams({
  solution,
  loads,
  cut,
}: {
  solution: BeamSolution;
  loads: BeamLoads;
  cut: number;
}) {
  const id = useId();
  const { at, cuts, span, maxMomentKnm, maxMomentXm } = solution;
  const section = at(cut);
  const xOf = (x: number) => X0 + (x / span) * (X1 - X0);
  const shearMaximum = Math.max(1, solution.leftKn, solution.rightKn);
  const momentMaximum = Math.max(TEACHING_ALLOWABLE_MOMENT_KNM, maxMomentKnm);
  const shearY = (shear: number) => SHEAR_Y - (shear / shearMaximum) * 33;
  const momentY = (moment: number) => MOMENT_Y - (moment / momentMaximum) * 83;
  const shearPath = cuts
    .map(
      ({ x, shearLeft, shearRight }, i) =>
        `${i ? "L" : "M"}${xOf(x)} ${shearY(shearLeft)} V${shearY(shearRight)}`
    )
    .join(" ");
  const momentPath = cuts
    .map(({ x, moment }, i) => {
      const previous = cuts[i - 1];
      if (!previous) return `M${xOf(x)} ${momentY(moment)}`;
      const dx = (x - previous.x) / 2;
      const controlY = previous.moment + previous.shearRight * dx;
      return `Q${xOf(previous.x + dx)} ${momentY(controlY)} ${xOf(x)} ${momentY(moment)}`;
    })
    .join(" ");
  const loadRange = loads.uniform;
  const patch =
    loadRange && loadRange.intensityKnPerM > 0 && loadRange.endM > loadRange.startM
      ? loadRange
      : null;
  const patchMarkers = patch ? Math.max(2, Math.ceil((patch.endM - patch.startM) / 1.6)) : 0;
  const point = loads.point?.forceKn ? loads.point : null;
  const exceedance = maxMomentKnm > TEACHING_ALLOWABLE_MOMENT_KNM + 1e-9;

  return (
    <figure>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`简支梁荷载、剪力和弯矩图。最大弯矩 ${maxMomentKnm.toFixed(1)} 千牛米，位置 ${maxMomentXm.toFixed(2)} 米。`}
        className="bg-bg-elevated block w-full rounded-xl"
      >
        <defs>
          {[
            ["force", POINT_COLOR],
            ["line-load", PATCH_COLOR],
          ].map(([name, color]) => (
            <marker
              key={name}
              id={`${id}-${name}`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path d="M0 0L10 5L0 10Z" fill={color} />
            </marker>
          ))}
        </defs>
        <g fontSize="13" fill={MUTED}>
          <text x={X0} y="22">
            荷载和支座
          </text>
          <text x={X0} y="129">
            剪力 V / kN
          </text>
          <text x={X0} y="222">
            弯矩 M / kN·m
          </text>
          <text x={X0 - 8} y={shearY(shearMaximum) + 4} textAnchor="end">
            {Number(shearMaximum.toFixed(1))}
          </text>
          <text x={X0 - 8} y={shearY(-shearMaximum) + 4} textAnchor="end">
            {Number((-shearMaximum).toFixed(1))}
          </text>
          <text x={X0 - 8} y={SHEAR_Y + 4} textAnchor="end">
            0
          </text>
          <text x={X0 - 8} y={momentY(momentMaximum) + 4} textAnchor="end">
            {Number(momentMaximum.toFixed(1))}
          </text>
          <text x={X0 - 8} y={MOMENT_Y + 4} textAnchor="end">
            0
          </text>
          {Array.from({ length: 6 }, (_, i) => {
            const position = (i * span) / 5;
            return (
              <text key={i} x={xOf(position)} y="336" textAnchor="middle">
                {position}
              </text>
            );
          })}
          <text x={X1} y="351" textAnchor="end">
            位置 / m
          </text>
        </g>
        <g stroke={GRID} fill="none" strokeWidth="1.1">
          <path d={`M${X0} ${SHEAR_Y} H${X1} M${X0} ${MOMENT_Y} H${X1}`} />
          <path
            d={`M${X0} ${shearY(shearMaximum)} H${X1} M${X0} ${shearY(-shearMaximum)} H${X1} M${X0} ${momentY(momentMaximum)} H${X1}`}
          />
          {Array.from({ length: 6 }, (_, i) => {
            const x = xOf((i * span) / 5);
            return <path key={i} d={`M${x} ${BEAM_Y} V${MOMENT_Y + 5}`} />;
          })}
        </g>
        <path d={`M${X0} ${BEAM_Y} H${X1}`} stroke={INK} strokeWidth="3" />
        {[X0, X1].map((x, i) => (
          <g key={x} stroke={MUTED} fill="none">
            <path d={`M${x} ${BEAM_Y + 1} l-7 9 h14 Z`} />
            {i === 1 && <path d={`M${x - 8} ${BEAM_Y + 13} h16`} />}
          </g>
        ))}
        {patch && (
          <g stroke={PATCH_COLOR} strokeWidth="1.5" fill="none">
            <path d={`M${xOf(patch.startM)} 63 H${xOf(patch.endM)}`} />
            {Array.from({ length: patchMarkers }, (_, i) => {
              const x = xOf(patch.startM + (i / (patchMarkers - 1)) * (patch.endM - patch.startM));
              return (
                <path key={i} d={`M${x} 63 V${BEAM_Y - 4}`} markerEnd={`url(#${id}-line-load)`} />
              );
            })}
          </g>
        )}
        {point && (
          <path
            d={`M${xOf(point.positionM)} 38 V${BEAM_Y - 4}`}
            stroke={POINT_COLOR}
            strokeWidth="2.5"
            markerEnd={`url(#${id}-force)`}
          />
        )}
        <path d={`M${xOf(cut)} ${BEAM_Y + 1} V${MOMENT_Y}`} stroke={MUTED} strokeDasharray="3 4" />
        <path d={shearPath} stroke={PATCH_COLOR} strokeWidth="2.1" fill="none" />
        <path
          d={`M${X0} ${momentY(TEACHING_ALLOWABLE_MOMENT_KNM)} H${X1}`}
          stroke={POINT_COLOR}
          strokeDasharray="5 4"
        />
        <path
          d={`${momentPath} L${X1} ${MOMENT_Y} H${X0} Z`}
          fill={MOMENT_COLOR}
          fillOpacity="0.14"
        />
        <path
          d={momentPath}
          stroke={exceedance ? "var(--color-danger, #c25b5b)" : MOMENT_COLOR}
          strokeWidth="2.25"
          fill="none"
        />
        {maxMomentKnm > 0 && (
          <circle
            cx={xOf(maxMomentXm)}
            cy={momentY(maxMomentKnm)}
            r="4"
            fill={MOMENT_COLOR}
            stroke="var(--color-bg-elevated)"
            strokeWidth="1.4"
          />
        )}
        <circle
          cx={xOf(cut)}
          cy={momentY(section.moment)}
          r="3.2"
          fill={INK}
          stroke="var(--color-bg-elevated)"
        />
      </svg>
      <figcaption className="text-fg-secondary mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
        {point && <span>长箭头是集中力</span>}
        {patch && <span>一排箭头是均布荷载</span>}
        <span>橙色虚线表示弯矩参考值</span>
      </figcaption>
    </figure>
  );
}
