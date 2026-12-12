"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Suspense,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { TouchPanButton } from "@/components/interaction/TouchPanButton";
import { useDiagramPan } from "@/components/interaction/useDiagramPan";
import {
  cladePath,
  treeSelectionHref,
  getPhylogeny,
  type CladeId,
  type PhylogenyModel,
  type PhylogenyNode,
} from "../lib/phylogeny";
import {
  CLADE_HEIGHT,
  CLADE_WIDTH,
  layoutPhylogeny,
  type CladePosition,
} from "../lib/phylogeny-layout";

const MODELS = {
  lineage: {
    label: "宿主亲缘树",
    description: "真核宿主与阿斯加德古菌亲缘最近。线粒体来自细菌的内共生，相关证据见真核生物分支。",
  },
  classification: {
    label: "三域分类",
    description:
      "1990 年提出的分类将细菌、古菌与真核生物列在同一分类层级。此视图展示三个名称怎样组织代表性类群。",
  },
} as const;
const MODEL_IDS = Object.keys(MODELS) as PhylogenyModel[];
const TREES = { lineage: getPhylogeny("lineage"), classification: getPhylogeny("classification") };
const ROOT = "luca";
const ZOOM_MIN = 75;
const ZOOM_MAX = 150;

type TreeView = {
  model: PhylogenyModel;
  selected: CladeId;
  expanded: ReadonlySet<CladeId>;
};

function openPath(model: PhylogenyModel, selected: CladeId, expanded: ReadonlySet<CladeId>) {
  const next = new Set(expanded);
  for (const node of cladePath(TREES[model], selected)) {
    if (node.children.length) next.add(node.id);
  }
  return next;
}

type Selection = Pick<TreeView, "model" | "selected">;

function selectionFromParams(modelParam?: string | null, nodeParam?: string | null): Selection {
  const model = modelParam === "classification" ? "classification" : "lineage";
  const wanted = nodeParam as CladeId | null;
  const selected = wanted && TREES[model].has(wanted) ? wanted : ROOT;
  return { model, selected };
}

function writeAddress({ model, selected }: TreeView) {
  const url = new URL(window.location.href);
  if (model === "lineage") url.searchParams.delete("model");
  else url.searchParams.set("model", model);
  if (selected === ROOT) url.searchParams.delete("node");
  else url.searchParams.set("node", selected);
  if (url.href !== window.location.href) window.history.replaceState(null, "", url);
}

const CONTROL =
  "border-border-faint bg-bg-near text-fg-secondary hover:text-fg-primary focus-visible:outline-accent-green min-h-11 border px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40";

function AddressObserver({ onAddress }: { onAddress: (selection: Selection) => void }) {
  const search = useSearchParams().toString();
  useEffect(() => {
    const params = new URLSearchParams(search);
    onAddress(selectionFromParams(params.get("model"), params.get("node")));
  }, [onAddress, search]);
  return null;
}

function centerClade(
  surface: HTMLDivElement | null,
  position: CladePosition | undefined,
  scale: number
) {
  if (!surface || !position) return;
  const x = (position.x + CLADE_WIDTH / 2) * scale;
  const y = (position.y + CLADE_HEIGHT / 2) * scale;
  surface.scrollLeft = x - surface.clientWidth / 2;
  surface.scrollTop = y - surface.clientHeight / 2;
}

export function PhylogeneticTree({
  initialModel,
  initialNode,
}: { initialModel?: string; initialNode?: string } = {}) {
  const [view, setView] = useState<TreeView>(() => {
    const selection = selectionFromParams(initialModel, initialNode);
    return { ...selection, expanded: openPath(selection.model, selection.selected, new Set()) };
  });
  const [zoom, setZoom] = useState(100);
  const [focusedId, setFocusedId] = useState<CladeId>(view.selected);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const viewport = useRef<HTMLDivElement>(null);
  const buttons = useRef(new Map<CladeId, HTMLButtonElement>());
  const detailHeading = useRef<HTMLHeadingElement>(null);
  const focusDetails = useRef(false);
  const graphHint = useId();
  const addressSelection = useRef<Selection>({ model: view.model, selected: view.selected });

  const nodes = TREES[view.model];
  const selected = nodes.get(view.selected)!;
  const lineage = cladePath(nodes, selected.id);
  const layout = useMemo(() => layoutPhylogeny(nodes, view.expanded), [nodes, view.expanded]);
  const positions = [...layout.positions.values()];
  const visibleIds = [...layout.positions.keys()];
  const tabStop = layout.positions.has(focusedId) ? focusedId : selected.id;
  const scale = zoom / 100;
  const diagram = useDiagramPan<HTMLDivElement>({
    pan,
    onPan: ({ x, y }) => {
      if (!viewport.current) return;
      viewport.current.scrollLeft = -x;
      viewport.current.scrollTop = -y;
    },
  });
  const { cancel: cancelPan } = diagram;

  const restore = useCallback(
    ({ model, selected }: Selection) => {
      const last = addressSelection.current;
      if (last.model === model && last.selected === selected) return;
      addressSelection.current = { model, selected };
      setView({ model, selected, expanded: openPath(model, selected, new Set()) });
      setFocusedId(selected);
      cancelPan();
    },
    [cancelPan]
  );

  const selectedPosition = layout.positions.get(selected.id);
  useEffect(() => {
    centerClade(viewport.current, selectedPosition, scale);
  }, [selectedPosition, scale]);

  useEffect(() => {
    if (!focusDetails.current) return;
    focusDetails.current = false;
    detailHeading.current?.focus();
  }, [selected.id]);

  function update(next: TreeView) {
    cancelPan();
    addressSelection.current = { model: next.model, selected: next.selected };
    setView(next);
    setFocusedId(next.selected);
    writeAddress(next);
  }

  function choose(id: CladeId, toggle = false) {
    const expanded = openPath(view.model, id, view.expanded);
    if (toggle && view.selected === id && view.expanded.has(id)) expanded.delete(id);
    update({ ...view, selected: id, expanded });
  }

  function navigateDetails(id: CladeId) {
    focusDetails.current = true;
    choose(id);
  }

  function handleGraphKey(event: KeyboardEvent<HTMLButtonElement>, node: PhylogenyNode) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const index = visibleIds.indexOf(node.id);
    let target: CladeId | undefined;
    switch (event.key) {
      case "ArrowDown":
        target = visibleIds[index + 1];
        break;
      case "ArrowUp":
        target = visibleIds[index - 1];
        break;
      case "Home":
        target = ROOT;
        break;
      case "End":
        target = visibleIds.at(-1);
        break;
      case "ArrowRight":
        if (node.children.length && !view.expanded.has(node.id)) choose(node.id);
        else target = node.children[0];
        break;
      case "ArrowLeft":
        if (node.children.length && view.expanded.has(node.id)) {
          const expanded = new Set(view.expanded);
          expanded.delete(node.id);
          update({ ...view, selected: node.id, expanded });
        } else {
          target = node.parent ?? undefined;
        }
        break;
      default:
        return;
    }
    event.preventDefault();
    if (target) buttons.current.get(target)?.focus();
  }

  function changeZoom(next: number) {
    cancelPan();
    setZoom(next);
  }

  return (
    <div className="min-w-0 space-y-4">
      <Suspense fallback={null}>
        <AddressObserver onAddress={restore} />
      </Suspense>
      <div className="border-border-faint bg-bg-near grid grid-cols-1 gap-4 border p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div role="group" aria-label="生命分类示意" className="flex flex-wrap gap-2">
            {MODEL_IDS.map((model) => (
              <button
                key={model}
                type="button"
                aria-pressed={view.model === model}
                onClick={() => {
                  if (view.model === model) return;
                  update({
                    ...view,
                    model,
                    expanded: openPath(model, view.selected, view.expanded),
                  });
                }}
                className={
                  CONTROL +
                  (view.model === model
                    ? " border-accent-green/40 bg-accent-green/10 text-fg-primary"
                    : "")
                }
              >
                {MODELS[model].label}
              </button>
            ))}
          </div>

          <label className="text-fg-secondary flex w-full min-w-0 flex-col gap-1 text-xs sm:max-w-xs">
            定位类群
            <select
              className="border-border-faint bg-bg-deep text-fg-primary focus-visible:outline-accent-green min-h-11 min-w-0 border px-2 text-sm focus-visible:outline-2"
              value={selected.id}
              onChange={(event) => {
                const id = event.target.value as CladeId;
                if (nodes.has(id)) choose(id);
              }}
            >
              {[...nodes.values()].map((node) => (
                <option key={node.id} value={node.id}>
                  {node.name + " · " + node.nameEn}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="text-fg-secondary max-w-3xl text-sm leading-relaxed">
          {MODELS[view.model].description}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className={CONTROL}
            onClick={() => update({ ...view, expanded: new Set(nodes.keys()) })}
          >
            展开全部
          </button>
          <button
            type="button"
            className={CONTROL}
            onClick={() => update({ ...view, selected: ROOT, expanded: new Set([ROOT]) })}
          >
            收起分支
          </button>
          <div role="group" aria-label="图表缩放" className="flex items-center gap-1 sm:ml-auto">
            <button
              type="button"
              aria-label="缩小生命之树"
              className={CONTROL}
              disabled={zoom <= ZOOM_MIN}
              onClick={() => changeZoom(zoom - 25)}
            >
              −
            </button>
            <button
              type="button"
              aria-label={`重置视图，当前缩放 ${zoom}%`}
              className={CONTROL + " tabular-nums"}
              onClick={() => {
                changeZoom(100);
                if (zoom === 100) centerClade(viewport.current, selectedPosition, 1);
              }}
            >
              {zoom}%
            </button>
            <button
              type="button"
              aria-label="放大生命之树"
              className={CONTROL}
              disabled={zoom >= ZOOM_MAX}
              onClick={() => changeZoom(zoom + 25)}
            >
              +
            </button>
          </div>
          <TouchPanButton
            armed={diagram.armed}
            controls={diagram.surfaceId}
            onToggle={diagram.toggle}
            onCancel={cancelPan}
          />
        </div>
      </div>

      <p id={graphHint} className="text-fg-secondary text-xs leading-relaxed">
        点按类群查看分支与证据。进入图后可用上下键浏览、左右键折叠与展开。图中枝长按排版设定。
      </p>

      <div
        ref={viewport}
        id={diagram.surfaceId}
        role="region"
        aria-label="系统发育图"
        aria-describedby={graphHint}
        className="border-border-faint bg-bg-deep max-h-[25rem] min-w-0 overflow-x-auto overflow-y-hidden overscroll-x-contain border sm:max-h-[34rem]"
        onScroll={(event) =>
          setPan({ x: -event.currentTarget.scrollLeft, y: -event.currentTarget.scrollTop })
        }
        style={{
          cursor: diagram.isPanning ? "grabbing" : "grab",
          touchAction: diagram.touchAction,
        }}
        {...diagram.handlers}
      >
        <div
          className="relative mx-auto shrink-0 overflow-hidden"
          style={{ width: layout.width * scale, height: layout.height * scale }}
        >
          <div
            className="absolute top-0 left-0 origin-top-left"
            style={{ width: layout.width, height: layout.height, transform: `scale(${scale})` }}
          >
            <svg
              aria-hidden="true"
              width={layout.width}
              height={layout.height}
              className="pointer-events-none absolute inset-0"
            >
              {positions.map(({ node, x, y }) => {
                const parent = node.parent && layout.positions.get(node.parent);
                if (!parent) return null;
                const fromX = parent.x + CLADE_WIDTH / 2;
                const toX = x + CLADE_WIDTH / 2;
                const fromY = parent.y + CLADE_HEIGHT;
                const midY = (fromY + y) / 2;
                const onPath = lineage.some((clade) => clade.id === node.id);
                return (
                  <path
                    key={node.id}
                    d={`M ${fromX} ${fromY} C ${fromX} ${midY}, ${toX} ${midY}, ${toX} ${y}`}
                    fill="none"
                    className={onPath ? "stroke-fg-primary" : "stroke-fg-muted"}
                    strokeWidth={onPath ? 2.5 : 1.5}
                  />
                );
              })}
            </svg>
            <div role="group" aria-label="图中的类群">
              {positions.map(({ node, x, y }) => (
                <button
                  key={node.id}
                  ref={(element) => {
                    if (element) buttons.current.set(node.id, element);
                    else buttons.current.delete(node.id);
                  }}
                  type="button"
                  tabIndex={tabStop === node.id ? 0 : -1}
                  aria-label={node.name + "，" + node.nameEn}
                  aria-current={node.id === selected.id ? "true" : undefined}
                  aria-expanded={node.children.length ? view.expanded.has(node.id) : undefined}
                  onFocus={() => setFocusedId(node.id)}
                  onKeyDown={(event) => handleGraphKey(event, node)}
                  onClick={() => choose(node.id, true)}
                  className={`absolute flex items-center gap-2 border px-2.5 text-left focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 ${node.id === selected.id ? "bg-bg-elevated ring-1 ring-current ring-inset" : "bg-bg-near hover:bg-bg-elevated"}`}
                  style={{
                    left: x,
                    top: y,
                    width: CLADE_WIDTH,
                    height: CLADE_HEIGHT,
                    borderColor: node.color + "70",
                    color: node.color,
                  }}
                >
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-current" />
                  <span className="min-w-0 flex-1">
                    <span className="text-fg-primary block text-xs leading-snug font-semibold">
                      {node.name}
                    </span>
                    <span
                      className="text-fg-muted block truncate text-[10px] leading-snug"
                      lang="en"
                    >
                      {node.nameEn}
                    </span>
                  </span>
                  {node.children.length ? (
                    <span aria-hidden="true" className="text-sm leading-none">
                      {view.expanded.has(node.id) ? "−" : "+"}
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <noscript>
        <nav aria-label="浏览相邻类群" className="flex flex-wrap gap-4">
          {MODEL_IDS.filter((model) => model !== view.model).map((model) => (
            <a key={model} className="underline" href={treeSelectionHref(selected.id, model)}>
              {MODELS[model].label}
            </a>
          ))}
          {selected.parent && (
            <a className="underline" href={treeSelectionHref(selected.parent, view.model)}>
              上一级 · {nodes.get(selected.parent)!.name}
            </a>
          )}
          {selected.children.map((id) => (
            <a key={id} className="underline" href={treeSelectionHref(id, view.model)}>
              {nodes.get(id)!.name}
            </a>
          ))}
        </nav>
      </noscript>
      <section
        aria-label="所选类群"
        className="border-border-faint bg-bg-near grid min-w-0 gap-4 border p-4 sm:p-5"
      >
        <nav
          aria-label="所选类群的上级分支"
          className="flex flex-wrap items-center gap-x-2 gap-y-1"
        >
          {lineage.map((node) =>
            node.id === selected.id ? (
              <span key={node.id} aria-current="true" className="text-fg-primary text-xs">
                {node.name}
              </span>
            ) : (
              <span key={node.id} className="inline-flex items-center gap-2">
                <button
                  type="button"
                  className="text-fg-muted hover:text-fg-primary focus-visible:outline-accent-green min-h-8 text-xs underline underline-offset-4 focus-visible:outline-2"
                  onClick={() => navigateDetails(node.id)}
                >
                  {node.name}
                </button>
                <span aria-hidden="true" className="text-fg-muted">
                  /
                </span>
              </span>
            )
          )}
        </nav>
        <div>
          <h3
            ref={detailHeading}
            tabIndex={-1}
            className="font-display text-fg-primary scroll-mt-24 text-xl font-semibold"
          >
            {selected.name}{" "}
            <span className="text-fg-muted text-sm font-normal" lang="en">
              {selected.nameEn}
            </span>
          </h3>
          <p className="text-fg-secondary mt-2 max-w-3xl text-sm leading-relaxed">
            {selected.summary}
          </p>
        </div>
        <div role="status" className="sr-only">
          {selected.name}，已选中
        </div>
        {selected.children.length ? (
          <div role="group" aria-label="直接下级分支" className="flex flex-wrap gap-2">
            {selected.children.map((id) => (
              <button
                key={id}
                type="button"
                className={CONTROL}
                onClick={() => navigateDetails(id)}
              >
                {nodes.get(id)!.name}
              </button>
            ))}
          </div>
        ) : null}
        {selected.evidence?.length ? (
          <ul
            aria-label="相关证据"
            role="list"
            className="border-border-faint flex flex-wrap gap-x-5 border-t pt-1"
          >
            {selected.evidence.map(({ title, href }) => (
              <li key={href}>
                <Link
                  className="text-accent-green focus-visible:outline-accent-green inline-flex min-h-11 items-center text-sm underline underline-offset-4 focus-visible:outline-2"
                  href={href}
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </div>
  );
}
