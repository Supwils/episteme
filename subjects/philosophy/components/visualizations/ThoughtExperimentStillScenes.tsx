"use client";

import { motion } from "framer-motion";
import {
  AT_RISK,
  Caption,
  GROUND_Y,
  LOST,
  Label,
  MONO,
  Person,
  SAFE,
  TRACK,
  fate,
} from "./thought-experiment-scene-parts";

export function TransplantScene({ nodeId }: { nodeId: string }) {
  const visitorColor = fate(nodeId, "sacrificed", SAFE);
  const patientColor = fate(nodeId, "spared", AT_RISK);
  return (
    <>
      <rect
        x="180"
        y="30"
        width="140"
        height="70"
        rx="8"
        fill="var(--color-bg-elevated)"
        stroke="var(--color-border-subtle)"
        strokeWidth="1"
      />
      <Label x={250} y={55} color="var(--color-fg-muted)">
        手术室
      </Label>
      <Label x={250} y={75} color="var(--color-fg-secondary)">
        Operating Room
      </Label>

      <Person x={130} groundY={215} color={visitorColor} />
      <Label x={130} y={170} color={visitorColor}>
        健康体检者
      </Label>
      {nodeId === "sacrificed" && (
        <Label x={130} y={230} color={AT_RISK}>
          ✕
        </Label>
      )}

      {[310, 340, 370, 400, 430].map((x, i) => (
        <g key={x}>
          <Person x={x} groundY={215} color={patientColor} />
          <text
            x={x}
            y="170"
            textAnchor="middle"
            fill={patientColor}
            fontSize="8"
            fontFamily={MONO}
          >
            病人{i + 1}
          </text>
          {nodeId === "spared" && (
            <Label x={x} y={230} color={LOST}>
              ✕
            </Label>
          )}
        </g>
      ))}

      <Caption muted>器官移植 · Transplant</Caption>
    </>
  );
}

const STRAIGHT_ON = "M 122 164 L 350 164";
const SWERVE = "M 122 164 Q 200 164 250 86";

// Pedestrians straight ahead, the wall off to the side: going straight hits
// them, swerving hits the wall, as the scenario text says.
export function AutonomousScene({ nodeId }: { nodeId: string }) {
  const hitsWall = nodeId === "protect-pedestrians";
  const hitsPeople = nodeId === "protect-passenger";
  const random = nodeId === "random";
  const taken = [hitsPeople || random ? STRAIGHT_ON : null, hitsWall || random ? SWERVE : null];
  return (
    <>
      <line x1="40" y1={GROUND_Y} x2="460" y2={GROUND_Y} stroke={TRACK} strokeWidth="2" />
      <path
        d={STRAIGHT_ON}
        fill="none"
        stroke={TRACK}
        strokeWidth="1"
        strokeDasharray="4 3"
        opacity="0.6"
      />
      <path
        d={SWERVE}
        fill="none"
        stroke={TRACK}
        strokeWidth="1"
        strokeDasharray="4 3"
        opacity="0.6"
      />
      <Label x={240} y={158} color="var(--color-fg-muted)">
        直行
      </Label>
      <Label x={166} y={132} color="var(--color-fg-muted)">
        转向
      </Label>

      <rect
        x="60"
        y="150"
        width="60"
        height="28"
        rx="4"
        fill={hitsWall ? LOST : "var(--color-info)"}
        opacity="0.7"
      />
      <text
        x="90"
        y="168"
        textAnchor="middle"
        fill="var(--color-bg-deep)"
        fontSize="8"
        fontFamily={MONO}
      >
        AUTO
      </text>
      <Label x={90} y={140} color="var(--color-fg-muted)">
        自动驾驶汽车
      </Label>

      <rect x="230" y="66" width="70" height="18" rx="2" fill={TRACK} opacity="0.5" />
      <Label x={265} y={56} color="var(--color-fg-muted)">
        墙
      </Label>

      {[360, 380, 400, 420, 440].map((x) => (
        <Person
          key={x}
          x={x}
          headRadius={6}
          color={hitsPeople ? LOST : hitsWall ? SAFE : AT_RISK}
        />
      ))}
      <Label x={400} y={136} color="var(--color-fg-muted)">
        5 位行人
      </Label>

      {taken.map(
        (d) =>
          d && (
            <motion.path
              key={d}
              d={d}
              fill="none"
              stroke={random ? "var(--color-warning)" : AT_RISK}
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
            />
          )
      )}
      {random && (
        <Label x={136} y={150} color="var(--color-warning)">
          ?
        </Label>
      )}

      <Caption muted>自动驾驶 · Autonomous Vehicle</Caption>
    </>
  );
}
