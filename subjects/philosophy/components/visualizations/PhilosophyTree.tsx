"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import "./philosophy-tree.css";
import {
  ERA_LABELS,
  ERA_ROWS,
  INFLUENCES,
  PHILOSOPHERS,
  TRADITION_COLUMNS,
  TRADITION_LABELS,
  TREE_SLOTS,
  type Era,
  type InfluenceEdge,
  type PhilosopherNode,
  type Tradition,
} from "./philosophy-tree-data";

const COLUMN_WIDTH = 100;
const ROW_HEIGHT = 60;
const NODE_HEIGHT = 44;
const HEAD_HEIGHT = 36;
const ERA_GUTTER = 56;

const TRADITIONS = Object.keys(TRADITION_COLUMNS) as Tradition[];
const ERAS = Object.keys(ERA_ROWS) as Era[];
const BY_ID = new Map(PHILOSOPHERS.map((person) => [person.id, person]));

type Point = { x: number; y: number };

/** Columns of hidden traditions close up, so one tradition alone fits a phone. */
function layoutColumns(visible: ReadonlySet<Tradition>) {
  const start = new Map<Tradition, number>();
  let used = 0;
  for (const tradition of TRADITIONS) {
    if (!visible.has(tradition)) continue;
    const [first, last] = TRADITION_COLUMNS[tradition];
    start.set(tradition, used);
    used += last - first + 1;
  }
  return { start, width: ERA_GUTTER + used * COLUMN_WIDTH };
}

function placeNode(person: PhilosopherNode, start: ReadonlyMap<Tradition, number>): Point {
  const [column, row] = TREE_SLOTS[person.id]!;
  const offset = column - TRADITION_COLUMNS[person.tradition][0];
  return {
    x: ERA_GUTTER + (start.get(person.tradition)! + offset + 0.5) * COLUMN_WIDTH,
    y: HEAD_HEIGHT + (row + 0.5) * ROW_HEIGHT,
  };
}

function edgePath(from: Point, to: Point, nodes: Iterable<Point>): string {
  const y1 = from.y + NODE_HEIGHT / 2;
  const y2 = to.y - NODE_HEIGHT / 2;
  const blocked = [...nodes].some(({ x, y }) => x === from.x && y > from.y && y < to.y);
  // Another name stands between two in one column: bow out past its edge.
  if (from.x === to.x && blocked) {
    const side = from.x - COLUMN_WIDTH * 0.66;
    return `M${from.x - 20} ${y1}C${side} ${y1 + 40} ${side} ${y2 - 40} ${to.x - 20} ${y2}`;
  }
  const bend = Math.max(12, (y2 - y1) / 2);
  return `M${from.x} ${y1}C${from.x} ${y1 + bend} ${to.x} ${y2 - bend} ${to.x} ${y2}`;
}

const touches = (edge: InfluenceEdge, id: string) => edge.from === id || edge.to === id;

function edgeState(edge: InfluenceEdge, selectedId: string | null) {
  if (!selectedId) return undefined;
  return touches(edge, selectedId) ? "on" : "off";
}

export function PhilosophyTree() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [visible, setVisible] = useState<ReadonlySet<Tradition>>(() => new Set(TRADITIONS));
  const selected = selectedId ? BY_ID.get(selectedId) : undefined;

  function toggleTradition(tradition: Tradition) {
    const next = new Set(visible);
    if (!next.delete(tradition)) next.add(tradition);
    if (next.size === 0) return;
    setVisible(next);
    if (selected && !next.has(selected.tradition)) setSelectedId(null);
  }

  return (
    <div className="phil-tree">
      <div className="phil-tree__filters" role="group" aria-label="显示哪些传统">
        {TRADITIONS.map((tradition) => (
          <button
            key={tradition}
            type="button"
            data-tradition={tradition}
            aria-pressed={visible.has(tradition)}
            onClick={() => toggleTradition(tradition)}
          >
            {TRADITION_LABELS[tradition]}
          </button>
        ))}
      </div>
      <div className="phil-tree__layout">
        <TreeCanvas visible={visible} selectedId={selectedId} onSelect={setSelectedId} />
        <aside
          className="phil-tree__detail"
          aria-live="polite"
          data-selected={selected ? "" : undefined}
        >
          {selected ? (
            <SelectedThinker person={selected} onSelect={setSelectedId} />
          ) : (
            <HowToRead />
          )}
        </aside>
      </div>
    </div>
  );
}

function TreeCanvas({
  visible,
  selectedId,
  onSelect,
}: {
  visible: ReadonlySet<Tradition>;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}) {
  const { start, width } = layoutColumns(visible);
  const height = HEAD_HEIGHT + (ERA_ROWS.contemporary[1] + 1) * ROW_HEIGHT;
  const people = PHILOSOPHERS.filter((person) => visible.has(person.tradition));
  const points = new Map(people.map((person) => [person.id, placeNode(person, start)]));
  const edges = INFLUENCES.filter((edge) => points.has(edge.from) && points.has(edge.to));
  const related = new Set(
    edges
      .filter((edge) => selectedId && touches(edge, selectedId))
      .flatMap(({ from, to }) => [from, to])
      .concat(selectedId ?? [])
  );

  return (
    <div className="phil-tree__scroll" role="region" aria-label="哲学传承图" tabIndex={0}>
      <div className="phil-tree__canvas" style={{ width, height }}>
        {ERAS.map((era) => (
          <div
            key={era}
            className="phil-tree__era"
            style={{ top: HEAD_HEIGHT + ERA_ROWS[era][0] * ROW_HEIGHT }}
          >
            {ERA_LABELS[era]}
          </div>
        ))}
        {TRADITIONS.filter((tradition) => visible.has(tradition)).map((tradition) => {
          const [first, last] = TRADITION_COLUMNS[tradition];
          return (
            <span
              key={tradition}
              className="phil-tree__tradition"
              data-tradition={tradition}
              style={{
                left: ERA_GUTTER + start.get(tradition)! * COLUMN_WIDTH,
                width: (last - first + 1) * COLUMN_WIDTH,
              }}
            >
              {TRADITION_LABELS[tradition]}
            </span>
          );
        })}
        <svg width={width} height={height} aria-hidden="true">
          {edges.map((edge) => (
            <path
              key={`${edge.from}-${edge.to}`}
              d={edgePath(points.get(edge.from)!, points.get(edge.to)!, points.values())}
              data-state={edgeState(edge, selectedId)}
            />
          ))}
        </svg>
        {people.map((person) => {
          const { x, y } = points.get(person.id)!;
          return (
            <button
              key={person.id}
              type="button"
              data-node
              data-tradition={person.tradition}
              data-dimmed={(selectedId && !related.has(person.id)) || undefined}
              aria-pressed={selectedId === person.id}
              className="phil-tree__node"
              style={{ "--x": `${x}px`, "--y": `${y}px` } as CSSProperties}
              onClick={() => onSelect(selectedId === person.id ? null : person.id)}
            >
              <strong>{person.name}</strong>
              <span>{person.years}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function HowToRead() {
  return (
    <>
      <h2>怎样读这张图</h2>
      <p>时间从上往下走，同一传统的人站在相邻的几列。一条线从影响者连到受影响的人。</p>
      <p>点选一个名字，图上只突出和这个人直接相连的人，这里会写出连线的含义。</p>
      <p>
        图中共 {PHILOSOPHERS.length} 人、{INFLUENCES.length}{" "}
        条关系，只画出一部分重要影响。没有连线，不代表两人之间没有关系。
      </p>
    </>
  );
}

function SelectedThinker({
  person,
  onSelect,
}: {
  person: PhilosopherNode;
  onSelect: (id: string) => void;
}) {
  const received = INFLUENCES.filter((edge) => edge.to === person.id);
  const given = INFLUENCES.filter((edge) => edge.from === person.id);
  return (
    <>
      <h2>{person.name}</h2>
      <p className="phil-tree__meta">
        <span lang="en">{person.nameEn}</span> · {person.years} ·{" "}
        {TRADITION_LABELS[person.tradition]}
        {ERA_LABELS[person.era]}
      </p>
      <p>{person.summary}</p>
      <Relations title="受谁影响" edges={received} end="from" onSelect={onSelect} />
      <Relations title="影响了谁" edges={given} end="to" onSelect={onSelect} />
      {person.slug && (
        <Link href={`/philosophy/thinkers/${person.slug}`} prefetch={false}>
          阅读{person.name} →
        </Link>
      )}
    </>
  );
}

function Relations({
  title,
  edges,
  end,
  onSelect,
}: {
  title: string;
  edges: InfluenceEdge[];
  end: "from" | "to";
  onSelect: (id: string) => void;
}) {
  if (edges.length === 0) return null;
  return (
    <>
      <h3>{title}</h3>
      <ul>
        {edges.map((edge) => (
          <li key={edge[end]}>
            <button type="button" onClick={() => onSelect(edge[end])}>
              {BY_ID.get(edge[end])?.name}
            </button>
            {edge.label && <span>{edge.label}</span>}
          </li>
        ))}
      </ul>
    </>
  );
}

export function PhilosophyTreeReading() {
  return (
    <ul className="mx-auto max-w-3xl space-y-3 p-5">
      {PHILOSOPHERS.map((person) => (
        <li key={person.id}>
          {person.slug ? (
            <a className="underline" href={`/philosophy/thinkers/${person.slug}`}>
              {person.name}
            </a>
          ) : (
            <strong>{person.name}</strong>
          )}
          {" · "}
          {person.years}。{person.summary}
          {INFLUENCES.filter((edge) => edge.from === person.id).map((edge) => (
            <span key={edge.to} className="block">
              {edge.label ?? "影响"} · {PHILOSOPHERS.find((target) => target.id === edge.to)?.name}
            </span>
          ))}
        </li>
      ))}
    </ul>
  );
}
