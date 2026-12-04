"use client";

import { useEffect, useMemo, useState } from "react";
import {
  traversalFrames,
  traversalPath,
  TRAVERSAL_EDGES as EDGES,
  TRAVERSAL_NODES as NODES,
  type TraversalMode,
} from "./graph-traversal-model";

const ACCENT = "var(--color-accent-blue, #4f9cf0)";
const ACTIVE = "#4f9cf0";
const PENDING = "#e0a458";
const VISITED = "#98c379";
const MODES = [
  { id: "bfs", label: "广度优先 BFS", frontier: "队列（队首 → 队尾）" },
  { id: "dfs", label: "深度优先 DFS", frontier: "递归栈（栈底 → 栈顶）" },
] as const;
const CONTROL =
  "border-border-subtle text-fg-secondary aria-pressed:border-fg-secondary aria-pressed:bg-bg-elevated aria-pressed:text-fg-primary min-h-8 rounded-md border px-2.5 text-xs disabled:opacity-40";

function nodeLabel(id: number) {
  return NODES[id]!.label;
}

export function GraphTraversal() {
  const [mode, setMode] = useState<TraversalMode>("bfs");
  const [start, setStart] = useState(0);
  const [target, setTarget] = useState(8);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);

  const algorithm = MODES.find(({ id }) => id === mode)!;
  const frames = useMemo(() => traversalFrames(mode, start), [mode, start]);
  const current = frames[frame]!;
  const done = frame === frames.length - 1;
  const currentNode = current.event.kind === "finish" ? null : current.event.node;
  const path = traversalPath(current, target);
  const pathEdges = new Set(
    path.slice(1).map((id, index) => [path[index]!, id].sort((a, b) => a - b).join("-"))
  );
  const visited = new Set(current.visited);
  const frontier = new Set(current.frontier);
  const event = current.event;

  useEffect(() => {
    if (!playing || done) return;
    const timer = window.setTimeout(() => {
      setFrame(frame + 1);
      if (frame + 1 === frames.length - 1) setPlaying(false);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [playing, frame, frames.length, done]);

  function goTo(next: number) {
    setPlaying(false);
    setFrame(next);
  }

  function selectStart(next: number) {
    if (next === start) return;
    goTo(0);
    setStart(next);
  }

  const eventText =
    event.kind === "finish"
      ? "遍历完成"
      : event.kind === "backtrack"
        ? `回溯：${nodeLabel(event.from)} 出栈，回到 ${nodeLabel(event.node)}`
        : `当前访问节点 ${nodeLabel(event.node)}`;

  return (
    <figure className="border-border-faint bg-bg-near my-8 overflow-hidden rounded-xl border">
      <figcaption className="border-border-faint flex items-center justify-between gap-2 border-b px-4 py-2.5">
        <span className="text-fg-primary text-sm font-semibold">图遍历实验</span>
        <span className="text-fg-muted font-mono text-xs">{NODES.length} 个节点</span>
      </figcaption>
      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2" role="group" aria-label="遍历算法">
            {MODES.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={mode === id}
                className={CONTROL}
                onClick={() => {
                  if (mode !== id) {
                    goTo(0);
                    setMode(id);
                  }
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="text-fg-secondary flex items-center gap-2 text-xs">
            目标节点
            <select
              value={target}
              onChange={(event) => setTarget(Number(event.currentTarget.value))}
              className="border-border-subtle bg-bg-elevated text-fg-primary min-h-8 rounded-md border px-2 font-mono"
            >
              {NODES.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="选择起点">
          <span className="text-fg-secondary mr-1 text-xs" aria-hidden="true">
            起点
          </span>
          {NODES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === start}
              className={`${CONTROL} font-mono`}
              onClick={() => selectStart(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <svg
          viewBox="0 0 100 100"
          className="bg-bg-elevated mx-auto block h-64 w-full rounded-lg"
          role="img"
          aria-label={`${algorithm.label}遍历，${eventText}`}
        >
          {EDGES.map(([a, b]) => {
            const from = NODES[a];
            const to = NODES[b];
            const isPath = pathEdges.has(`${a}-${b}`);
            const inTree = current.parents[a] === b || current.parents[b] === a;
            return (
              <line
                key={`${a}-${b}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isPath ? ACTIVE : inTree ? VISITED : "var(--color-border-subtle)"}
                strokeWidth={isPath ? 2.2 : inTree ? 1.25 : 0.8}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
          {NODES.map(({ id, label, x, y }) => {
            const color =
              currentNode === id
                ? ACTIVE
                : frontier.has(id)
                  ? PENDING
                  : visited.has(id)
                    ? VISITED
                    : "var(--color-fg-muted)";
            return (
              <g key={id} onClick={() => selectStart(id)} className="cursor-pointer">
                <circle
                  cx={x}
                  cy={y}
                  r="6"
                  fill={color}
                  fillOpacity="0.23"
                  stroke={color}
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                <text
                  x={x}
                  y={y + 2.4}
                  textAnchor="middle"
                  className="fill-fg-primary pointer-events-none font-mono text-[6.5px] font-medium select-none"
                >
                  {label}
                </text>
                {id === start && (
                  <circle
                    cx={x}
                    cy={y}
                    r="8.2"
                    fill="none"
                    stroke={ACCENT}
                    strokeWidth="1"
                    strokeDasharray="2 1.5"
                    vectorEffect="non-scaling-stroke"
                  />
                )}
                {id === target && (
                  <circle
                    cx={x}
                    cy={y}
                    r="9.2"
                    fill="none"
                    stroke="var(--color-fg-secondary)"
                    strokeWidth="0.8"
                    vectorEffect="non-scaling-stroke"
                  />
                )}
              </g>
            );
          })}
        </svg>

        <div className="border-border-faint space-y-2 rounded-lg border p-3 text-sm leading-relaxed">
          <p className="text-fg-primary font-medium" aria-live={playing ? "off" : "polite"}>
            {eventText}
          </p>
          <div className="text-fg-secondary">
            {algorithm.frontier}{" "}
            <span className="text-fg-primary font-mono">
              {current.frontier.map(nodeLabel).join(" · ") || "∅"}
            </span>
          </div>
          <div className="text-fg-secondary">
            访问顺序{" "}
            <span className="text-fg-primary font-mono">
              {current.visited.map(nodeLabel).join(" → ")}
            </span>
          </div>
          <div className="text-fg-secondary">
            {mode === "bfs" ? "最少边数路径" : "DFS 发现路径"}{" "}
            <span className="text-fg-primary font-mono">
              {path.length
                ? `${path.map(nodeLabel).join(" → ")}（${path.length - 1} 条边）`
                : `尚未发现 ${nodeLabel(target)}`}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className={CONTROL}
            onClick={() => {
              if (done) setFrame(0);
              setPlaying(!playing);
            }}
          >
            {playing ? "暂停" : "播放"}
          </button>
          <button
            type="button"
            className={CONTROL}
            disabled={frame === 0}
            onClick={() => goTo(frame - 1)}
          >
            上一步
          </button>
          <button type="button" className={CONTROL} disabled={done} onClick={() => goTo(frame + 1)}>
            单步
          </button>
          <button
            type="button"
            className={CONTROL}
            disabled={done}
            onClick={() => goTo(frames.length - 1)}
          >
            最后一步
          </button>
          <button type="button" className={CONTROL} onClick={() => goTo(0)}>
            重置
          </button>
          <span className="text-fg-muted ml-auto font-mono text-xs">
            {frame + 1} / {frames.length}
          </span>
        </div>
        <p className="text-fg-secondary text-xs leading-relaxed">
          蓝线标出到目标节点的路径，绿线显示其他发现边。
          {mode === "bfs"
            ? " 橙色为队列中待访问的节点。每条边等长时，BFS 先发现的路径使用最少的边。"
            : " 橙色为仍在递归栈中的祖先节点。DFS 走到分支末端才回溯，路径边数取决于邻居顺序。"}
        </p>
      </div>
    </figure>
  );
}
