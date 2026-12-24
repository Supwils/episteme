"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  evaluateFoodNetwork,
  FOOD_NETWORKS,
  FOOD_ROLES,
  foodLinks,
  getFoodNetwork,
  type FoodNetwork,
} from "../../lib/food-web";

type Case = { network: FoodNetwork; selected: string; removed: readonly string[] };
type Point = { x: number; y: number };

const NODE_WIDTH = 132;
const NODE_HEIGHT = 60;
const ROW_GAP = 115;
const COLUMN_GAP = 18;
const FIRST_NETWORK = FOOD_NETWORKS[0]!;
const CONTROL =
  "border-border-faint bg-bg-near text-fg-secondary hover:text-fg-primary focus-visible:outline-accent-green min-h-11 border px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40";

function defaultCase(network: FoodNetwork): Case {
  return { network, selected: network.nodes[0]!.id, removed: [] };
}

function readCase(): Case {
  const params = new URLSearchParams(window.location.search);
  const network = getFoodNetwork(params.get("ecosystem") ?? "") ?? FIRST_NETWORK;
  const view = defaultCase(network);
  const selected = params.get("organism");
  if (selected && network.nodes.some(({ id }) => id === selected)) view.selected = selected;
  const ids = new Set(params.getAll("remove"));
  view.removed = network.nodes
    .filter(({ id, role }) => role !== "resource" && ids.has(id))
    .map(({ id }) => id);
  return view;
}

function writeCase({ network, selected, removed }: Case) {
  const url = new URL(window.location.href);
  if (network === FIRST_NETWORK) url.searchParams.delete("ecosystem");
  else url.searchParams.set("ecosystem", network.id);
  if (selected === network.nodes[0]?.id) url.searchParams.delete("organism");
  else url.searchParams.set("organism", selected);
  url.searchParams.delete("remove");
  for (const id of removed) url.searchParams.append("remove", id);
  if (url.href !== window.location.href) window.history.replaceState(null, "", url);
}

function createLayout(network: FoodNetwork) {
  const rows = [0, 1, 2].map((row) =>
    network.nodes.filter(({ role }) => FOOD_ROLES[role].row === row)
  );
  const width = Math.max(...rows.map((row) => row.length)) * (NODE_WIDTH + COLUMN_GAP) + COLUMN_GAP;
  const positions = new Map<string, Point>();
  rows.forEach((row, index) => {
    row.forEach(({ id }, column) => {
      positions.set(id, {
        x: (width + (2 * column + 1 - row.length) * (NODE_WIDTH + COLUMN_GAP)) / 2,
        y: 45 + index * ROW_GAP,
      });
    });
  });
  return { width, height: 320, positions };
}

function lineBetween(resource: Point, consumer: Point) {
  const dx = consumer.x - resource.x;
  const dy = consumer.y - resource.y;
  const unit = 1 / Math.max(Math.abs(dx) / (NODE_WIDTH / 2), Math.abs(dy) / (NODE_HEIGHT / 2));
  return {
    x1: resource.x + dx * unit,
    y1: resource.y + dy * unit,
    x2: consumer.x - dx * unit,
    y2: consumer.y - dy * unit,
  };
}

export function FoodWeb() {
  const [scenario, setScenario] = useState<Case>(() => defaultCase(FIRST_NETWORK));
  const { network, selected, removed } = scenario;
  const manuallyRemoved = useMemo(() => new Set(removed), [removed]);
  const { reached, waves, detached, unsupported } = useMemo(
    () => evaluateFoodNetwork(network, manuallyRemoved),
    [network, manuallyRemoved]
  );
  const layout = useMemo(() => createLayout(network), [network]);
  const links = useMemo(() => foodLinks(network), [network]);
  const nodes = useMemo(() => new Map(network.nodes.map((node) => [node.id, node])), [network]);
  const node = nodes.get(selected)!;
  const viewport = useRef<HTMLDivElement>(null);
  const nodePicker = useRef<HTMLSelectElement>(null);
  const arrow = useId();
  const chartHint = useId();

  useEffect(() => {
    const restore = () => setScenario(readCase());
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  useEffect(() => {
    const position = layout.positions.get(selected);
    const element = viewport.current;
    if (position && element) element.scrollLeft = position.x - element.clientWidth / 2;
  }, [layout, selected]);

  function update(next: Case) {
    setScenario(next);
    writeCase(next);
  }

  const status = (id: string) => {
    if (manuallyRemoved.has(id)) return "手动移除";
    if (unsupported.has(id)) return "失去食物";
    return FOOD_ROLES[nodes.get(id)!.role].label;
  };
  const related = (ids: readonly string[]) =>
    ids.length ? ids.map((id) => nodes.get(id)!.name).join("、") : "图中无记录";

  const selectedFood = node.food ?? [];
  const selectedConsumers = links
    .filter(({ resource }) => resource === selected)
    .map(({ consumer }) => consumer);
  const selectedAvailableFood = selectedFood.filter((id) => reached.has(id));
  const connected = new Set([selected, ...selectedFood, ...selectedConsumers]);
  const count = network.nodes.filter(
    ({ id, role }) => role !== "resource" && reached.has(id)
  ).length;
  const lost = unsupported.size;

  return (
    <div className="min-w-0 space-y-4">
      <div className="border-border-faint bg-bg-near grid gap-4 border p-4 sm:p-5">
        <div role="group" aria-label="生态系统" className="flex flex-wrap gap-2">
          {FOOD_NETWORKS.map((choice) => (
            <button
              key={choice.id}
              type="button"
              aria-pressed={network.id === choice.id}
              className={
                CONTROL +
                (network.id === choice.id
                  ? " border-accent-green/50 bg-accent-green/10 text-fg-primary"
                  : "")
              }
              onClick={() => {
                if (network.id !== choice.id) update(defaultCase(choice));
              }}
            >
              {choice.name}
            </button>
          ))}
        </div>
        <p className="text-fg-secondary max-w-3xl text-sm leading-relaxed">{network.description}</p>
        <div className="flex flex-wrap items-end gap-2">
          <label className="text-fg-secondary mr-auto flex w-full flex-col gap-1 text-xs sm:max-w-56">
            定位食物网节点
            <select
              ref={nodePicker}
              className="border-border-faint bg-bg-deep text-fg-primary focus-visible:outline-accent-green min-h-11 border px-2 text-sm focus-visible:outline-2"
              value={selected}
              onChange={(event) => update({ ...scenario, selected: event.target.value })}
            >
              {network.nodes.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className={CONTROL}
            onClick={() =>
              update({
                ...scenario,
                selected: network.example.removed[0]!,
                removed: network.example.removed,
              })
            }
          >
            载入示例（仅{network.example.label}）
          </button>
          <button
            type="button"
            disabled={!removed.length}
            className={CONTROL}
            onClick={() => {
              update({ ...scenario, removed: [] });
              nodePicker.current?.focus();
            }}
          >
            重置移除
          </button>
        </div>
      </div>

      <p id={chartHint} className="text-fg-secondary text-xs leading-relaxed">
        箭头从食物指向利用它的类群。虚线表示已经中断的食物联系。
      </p>

      <div className="grid min-w-0 gap-3 xl:grid-cols-[minmax(0,1.6fr)_minmax(19rem,1fr)]">
        <div
          ref={viewport}
          role="region"
          aria-label={network.name + "食物网"}
          aria-describedby={chartHint}
          className="border-border-faint bg-bg-deep min-w-0 overflow-x-auto overscroll-x-contain border"
        >
          <div className="relative mx-auto" style={{ width: layout.width, height: layout.height }}>
            <svg
              aria-hidden="true"
              width={layout.width}
              height={layout.height}
              className="pointer-events-none absolute inset-0"
            >
              <defs>
                <marker
                  id={arrow}
                  markerWidth="6"
                  markerHeight="6"
                  refX="6"
                  refY="3"
                  orient="auto"
                  markerUnits="userSpaceOnUse"
                >
                  <path d="M 0 0 L 6 3 L 0 6 Z" className="fill-fg-muted" />
                </marker>
              </defs>
              {links.map(({ resource, consumer }) => {
                const active = reached.has(resource) && reached.has(consumer);
                const highlighted = active && (resource === selected || consumer === selected);
                return (
                  <line
                    key={resource + ":" + consumer}
                    {...lineBetween(
                      layout.positions.get(resource)!,
                      layout.positions.get(consumer)!
                    )}
                    className={highlighted ? "stroke-fg-primary" : "stroke-fg-muted"}
                    opacity={active ? 1 : 0.65}
                    strokeWidth={highlighted ? 2.5 : 1.2}
                    strokeDasharray={active ? undefined : "4 4"}
                    markerEnd={`url(#${arrow})`}
                  />
                );
              })}
            </svg>
            {network.nodes.map((item) => {
              const { x, y } = layout.positions.get(item.id)!;
              const picked = item.id === selected;
              const unavailable = manuallyRemoved.has(item.id) || unsupported.has(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.name + "，" + status(item.id)}
                  aria-pressed={picked}
                  className={`focus-visible:outline-accent-green absolute grid place-content-center border px-2 text-center focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 ${picked ? "bg-bg-elevated ring-accent-green/60 ring-2" : "bg-bg-near hover:bg-bg-elevated"} ${unavailable ? "border-dashed" : ""}`}
                  style={{
                    width: NODE_WIDTH,
                    height: NODE_HEIGHT,
                    left: x - NODE_WIDTH / 2,
                    top: y - NODE_HEIGHT / 2,
                    borderColor: unavailable ? undefined : FOOD_ROLES[item.role].color,
                  }}
                  onClick={() => update({ ...scenario, selected: item.id })}
                >
                  <span className="text-fg-primary text-sm font-semibold">{item.name}</span>
                  <span
                    className={
                      unavailable
                        ? "text-fg-primary text-xs"
                        : connected.has(item.id)
                          ? "text-fg-secondary text-xs"
                          : "text-fg-muted text-xs"
                    }
                  >
                    {status(item.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <section
          aria-label="所选节点"
          className="border-border-faint bg-bg-near min-w-0 border p-4 sm:p-5"
        >
          <h3 className="font-display text-fg-primary text-lg font-semibold">{node.name}</h3>
          <p className="text-fg-muted mt-1 text-xs">{status(node.id)}</p>
          <p className="text-fg-secondary mt-3 text-sm leading-relaxed">{node.summary}</p>
          <dl className="mt-4 grid gap-2 text-sm">
            {selectedFood.length ? (
              <div>
                <dt className="text-fg-primary">图内仍在的食物</dt>
                <dd className="text-fg-secondary">
                  {selectedAvailableFood.length
                    ? related(selectedAvailableFood)
                    : "已失去图内食物来源"}
                </dd>
              </div>
            ) : null}
            {selectedConsumers.length ? (
              <div>
                <dt className="text-fg-primary">图中利用者</dt>
                <dd className="text-fg-secondary">{related(selectedConsumers)}</dd>
              </div>
            ) : null}
          </dl>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            {node.role !== "resource" ? (
              <button
                type="button"
                className={CONTROL}
                onClick={() =>
                  update({
                    ...scenario,
                    removed: manuallyRemoved.has(selected)
                      ? removed.filter((id) => id !== selected)
                      : [...removed, selected],
                  })
                }
              >
                {manuallyRemoved.has(selected) ? "恢复 " : "移除 "}
                {node.name}
              </button>
            ) : null}
            {node.href ? (
              <Link
                className="text-accent-green focus-visible:outline-accent-green inline-flex min-h-11 items-center text-sm underline underline-offset-4 focus-visible:outline-2"
                href={node.href}
              >
                阅读图鉴
              </Link>
            ) : null}
          </div>
        </section>
      </div>

      <section aria-label="模拟结果" className="border-border-faint bg-bg-near border p-4 sm:p-5">
        <h3 className="font-display text-fg-primary text-lg font-semibold">食物依赖结果</h3>
        <p role="status" className="text-fg-secondary mt-2 text-sm tabular-nums">
          手动移除 {removed.length} 个 · 失去食物 {lost} 个 · 保留 {count} 个类群
        </p>
        {waves.length ? (
          <ol role="list" className="mt-3 grid gap-2">
            {waves.map((wave, index) => (
              <li
                key={wave.map(({ id }) => id).join(",")}
                className="border-border-faint border-t py-2 text-sm"
              >
                <span className="text-fg-muted mr-2">第 {index + 1} 轮</span>
                <span className="text-fg-primary">{wave.map(({ name }) => name).join("、")}</span>
              </li>
            ))}
          </ol>
        ) : null}
        {detached.length ? (
          <p className="text-fg-secondary mt-3 text-sm">
            {detached.map(({ name }) => name).join("、")}{" "}
            仍有图内取食关系，但都失去了通向基础能量的路径。
          </p>
        ) : null}
      </section>

      <ul role="list" aria-label="当前生态系统来源" className="flex flex-wrap gap-x-5 gap-y-1">
        {network.sources.map(({ label, href }) => (
          <li key={href}>
            <a
              href={href}
              className="text-accent-green focus-visible:outline-accent-green inline-flex min-h-11 items-center text-xs underline underline-offset-4 focus-visible:outline-2"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
