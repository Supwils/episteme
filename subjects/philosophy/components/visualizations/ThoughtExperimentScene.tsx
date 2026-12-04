"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { AutonomousScene, TransplantScene } from "./ThoughtExperimentStillScenes";
import {
  AT_RISK,
  Caption,
  Five,
  GROUND_Y,
  LOST,
  Label,
  MONO,
  MainTrack,
  Person,
  SAFE,
  TRACK,
  Trolley,
  fate,
} from "./thought-experiment-scene-parts";

// The switch sits ahead of the trolley, the five further down the main track
// and the one on the branch, so each outcome carries the trolley to its victim.
function ClassicScene({ nodeId }: { nodeId: string }) {
  const route =
    nodeId === "pulled"
      ? { x: [0, 100, 180, 270], y: [0, 0, -70, -70] }
      : nodeId === "not-pulled"
        ? { x: [0, 225], y: [0, 0] }
        : undefined;
  const oneColor = fate(nodeId, "pulled", SAFE);
  return (
    <>
      <MainTrack />
      <polyline
        points={`190,${GROUND_Y} 270,110 460,110`}
        fill="none"
        stroke={TRACK}
        strokeWidth="3"
      />
      {nodeId === "root" && (
        <g>
          <line
            x1="190"
            y1={GROUND_Y}
            x2="190"
            y2="210"
            stroke="var(--color-accent-gold)"
            strokeWidth="3"
          />
          <line
            x1="190"
            y1="210"
            x2="172"
            y2="222"
            stroke="var(--color-accent-gold)"
            strokeWidth="3"
          />
          <circle cx="172" cy="222" r="5" fill="var(--color-accent-gold)" />
          <Label x={212} y={220} color="var(--color-accent-gold)">
            杠杆
          </Label>
        </g>
      )}
      <Five firstX={340} color={fate(nodeId, "not-pulled", AT_RISK)} />
      <Person x={400} groundY={110} color={oneColor} />
      <Label x={400} y={68} color={oneColor}>
        1人
      </Label>
      <Trolley startX={60} route={route} />
    </>
  );
}

// The footbridge crosses the track between the trolley and the five.
function FootbridgeScene({ nodeId }: { nodeId: string }) {
  const pushed = nodeId === "pushed";
  const route = pushed
    ? { x: [0, 115], y: [0, 0] }
    : nodeId === "not-pushed"
      ? { x: [0, 225], y: [0, 0] }
      : undefined;
  const manColor = pushed ? LOST : "var(--color-warning)";
  return (
    <>
      <MainTrack />
      <line x1="195" y1="96" x2="265" y2="96" stroke={TRACK} strokeWidth="3" />
      <line x1="200" y1="96" x2="200" y2={GROUND_Y} stroke={TRACK} strokeWidth="1.5" />
      <line x1="260" y1="96" x2="260" y2={GROUND_Y} stroke={TRACK} strokeWidth="1.5" />
      <Label x={176} y={99} color="var(--color-fg-muted)">
        天桥
      </Label>
      <Five firstX={340} color={fate(nodeId, "not-pushed", AT_RISK)} />
      <Trolley startX={60} route={route} />
      <motion.g
        animate={pushed ? { y: 84 } : undefined}
        transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <Person x={230} groundY={96} headRadius={10} color={manColor} />
        <text x="246" y="66" fill={manColor} fontSize="8" fontFamily={MONO}>
          胖子
        </text>
      </motion.g>
    </>
  );
}

// The branch arches over the five and rejoins the main track beyond them:
// without the one on it, a diverted trolley would come round and hit the five.
function LoopScene({ nodeId }: { nodeId: string }) {
  const route =
    nodeId === "diverted"
      ? { x: [0, 85, 125, 188], y: [0, 0, -65, -87] }
      : nodeId === "not-diverted"
        ? { x: [0, 155], y: [0, 0] }
        : undefined;
  const oneColor = fate(nodeId, "diverted", SAFE);
  return (
    <>
      <MainTrack />
      <path
        d={`M 150 ${GROUND_Y} C 150 60, 430 60, 430 ${GROUND_Y}`}
        fill="none"
        stroke={TRACK}
        strokeWidth="2"
      />
      <Five firstX={250} color={fate(nodeId, "not-diverted", AT_RISK)} />
      <Person x={290} groundY={90} color={oneColor} />
      <Label x={290} y={48} color={oneColor}>
        1人（挡车）
      </Label>
      <Trolley startX={40} route={route} />
    </>
  );
}

const TRACK_SCENES: Record<
  string,
  { Scene: (props: { nodeId: string }) => ReactNode; caption: string }
> = {
  classic: { Scene: ClassicScene, caption: "经典电车难题 · Classic Trolley" },
  "fat-man": { Scene: FootbridgeScene, caption: "胖子变体 · Fat Man" },
  loop: { Scene: LoopScene, caption: "环形变体 · Loop" },
};

export function TrolleySVG({ nodeId, scenarioId }: { nodeId: string; scenarioId: string }) {
  const track = TRACK_SCENES[scenarioId];
  return (
    <svg viewBox="0 0 500 260" className="h-full w-full">
      {scenarioId === "transplant" && <TransplantScene nodeId={nodeId} />}
      {scenarioId === "autonomous" && <AutonomousScene nodeId={nodeId} />}
      {track && (
        <>
          <track.Scene nodeId={nodeId} />
          {nodeId !== "root" && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              <Caption muted={nodeId.includes("not")}>{track.caption}</Caption>
            </motion.g>
          )}
        </>
      )}
    </svg>
  );
}
