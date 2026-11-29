"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  panelNodeFromCards,
  parseSummitCards,
  type SummitCardFile,
  type SummitPanelNode,
} from "@/lib/summit-cards";
import { parseSummitLayout, SUMMIT_NODE_STRIDE, type SummitLayoutFile } from "@/lib/summit-layout";
import { SummitPanel } from "./SummitPanel";
import { revealSummitNode, summitIndexFromHash } from "./summit-dom";
import type { SummitLens, SummitScene } from "./summit-scene";

const NARROW = "(max-width: 767px)";
const CARDS_TIMEOUT_MS = 5_000;
const LAYOUT_TIMEOUT_MS = 30_000;

export function SummitStage({ children, revision }: { children: ReactNode; revision: string }) {
  const [mode, setMode] = useState<"plan" | "loading" | "solid" | "failed">("plan");
  const [canvasKey, setCanvasKey] = useState(0);
  const [lens, setLens] = useState<SummitLens>("domain");
  const [cursor, setCursor] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const [panel, setPanel] = useState<SummitPanelNode | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef<HTMLParagraphElement>(null);
  const sceneRef = useRef<SummitScene | null>(null);
  const pendingRef = useRef<AbortController | null>(null);
  const layoutRef = useRef<SummitLayoutFile | null>(null);
  const cardsRef = useRef<SummitCardFile | null>(null);
  const keyboardGroups = useRef<number[][]>([]);
  const lensRef = useRef(lens);
  const chosen = useRef(false);
  lensRef.current = lens;

  const openNode = useCallback((index: number) => {
    setCursor(index);
    setSelected(index);
  }, []);

  const closePanel = useCallback(() => {
    setSelected(null);
    setPanel(null);
  }, []);

  const releaseScene = useCallback(() => {
    pendingRef.current?.abort();
    pendingRef.current = null;
    sceneRef.current?.dispose();
    sceneRef.current = null;
    layoutRef.current = null;
    cardsRef.current = null;
    keyboardGroups.current = [];
  }, []);

  const startScene = useCallback(async () => {
    const canvas = canvasRef.current;
    const labels = labelRef.current;
    if (!canvas || !labels || sceneRef.current || pendingRef.current) return;
    const controller = new AbortController();
    pendingRef.current = controller;
    const { signal } = controller;
    setNotice("");
    setMode("loading");
    try {
      const [parsed, fetchedCards] = await Promise.all([
        loadSummitAsset("/summit-layout.json", LAYOUT_TIMEOUT_MS, signal, parseSummitLayout).then(
          (data) => {
            if (!data || data.revision !== revision) throw new Error("layout");
            return data;
          }
        ),
        loadSummitAsset("/summit-cards.json", CARDS_TIMEOUT_MS, signal, parseSummitCards),
      ]);
      const cards =
        fetchedCards?.revision === revision &&
        fetchedCards.l.length === parsed.nodes.length / SUMMIT_NODE_STRIDE
          ? fetchedCards
          : null;
      if (signal.aborted) return;
      const { mountSummitScene } = await import("./summit-scene");
      if (signal.aborted) return;
      const mounted = mountSummitScene(
        canvas,
        labels,
        parsed,
        (index) => cards?.l[index] ?? "",
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        (text, x, y) => placeHover(hoverRef.current, rootRef.current, text, x, y),
        (index) => {
          revealSummitNode(index);
          openNode(index);
        }
      );
      if (!mounted) {
        setMode("failed");
        setNotice("这部浏览器画不出立体图。平面图和目录仍然可用。");
        return;
      }
      layoutRef.current = parsed;
      cardsRef.current = cards;
      keyboardGroups.current = groupSummitNodes(parsed);
      mounted.setLens(lensRef.current);
      sceneRef.current = mounted;
      setMode("solid");
      if (!cards) setNotice("立体图已载入，节点说明暂不可用。可用下方目录继续阅读。");
    } catch {
      if (signal.aborted) return;
      controller.abort();
      setMode("failed");
      setNotice("立体图没有载入。平面图和目录仍然可用。");
    } finally {
      if (pendingRef.current === controller) pendingRef.current = null;
    }
  }, [revision, openNode]);

  useEffect(() => {
    const media = window.matchMedia(NARROW);
    if (!media.matches) void startScene();
    const onChange = () => {
      if (!media.matches && !chosen.current) void startScene();
    };
    media.addEventListener("change", onChange);
    return () => {
      media.removeEventListener("change", onChange);
      releaseScene();
    };
  }, [startScene, releaseScene]);

  useEffect(() => {
    sceneRef.current?.setLens(lens);
  }, [lens]);

  useEffect(() => {
    if (mode === "solid")
      sceneRef.current?.setSelected(cursor, neighborIndexes(cardsRef.current, cursor));
  }, [cursor, mode]);

  useEffect(() => {
    if (mode !== "solid") {
      setPanel(null);
      return;
    }
    if (selected === null || !cardsRef.current || !layoutRef.current) {
      setPanel(null);
      if (selected !== null) setNotice("这篇的说明没有载入。平面图和目录仍然可用。");
      return;
    }
    setPanel(panelNodeFromCards(cardsRef.current, layoutRef.current, selected));
  }, [selected, mode]);

  useEffect(() => {
    const apply = () => openSummitHash(openNode);
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [openNode]);

  const onKeyDown = (event: KeyboardEvent<HTMLCanvasElement>) => {
    if (event.key === "Escape") {
      setCursor(null);
      closePanel();
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      openNode(cursor ?? keyboardGroups.current[0]?.[0] ?? 0);
      return;
    }
    const delta =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -1
          : 0;
    if (delta === 0) return;
    event.preventDefault();
    const switchDomain = event.key === "ArrowLeft" || event.key === "ArrowRight";
    setCursor((current) => stepSummitCursor(keyboardGroups.current, current, delta, switchDomain));
  };

  const cursorLabel = mode === "solid" && cursor !== null ? cardsRef.current?.l[cursor] : "";
  return (
    <div ref={rootRef} className="summit-stage" data-mode={mode}>
      <div className="summit-plan">{children}</div>
      <canvas
        key={canvasKey}
        ref={canvasRef}
        className="summit-canvas"
        role="img"
        aria-label="格致山立体图。左右键切换学科，上下键浏览该学科的节点，回车打开说明。"
        tabIndex={mode === "solid" ? 0 : -1}
        onKeyDown={onKeyDown}
      />
      <div ref={labelRef} className="summit-labels" />
      <p ref={hoverRef} className="summit-hover" hidden />
      <div className="summit-toolbar">
        <button
          type="button"
          className="summit-button"
          aria-pressed={mode === "solid"}
          onClick={() => {
            chosen.current = true;
            if (mode === "solid" || mode === "loading") {
              releaseScene();
              // The disposed renderer permanently loses this canvas's WebGL context.
              if (mode === "solid") setCanvasKey((key) => key + 1);
              closePanel();
              setCursor(null);
              setMode("plan");
              setNotice("");
            } else void startScene();
          }}
        >
          {mode === "loading" ? "取消载入立体图" : mode === "solid" ? "看平面" : "看立体"}
        </button>
        {mode === "solid" && (
          <fieldset className="summit-lenses">
            <legend className="sr-only">立体图上色</legend>
            {(["domain", "level"] as const).map((value) => (
              <label key={value}>
                <input
                  className="sr-only"
                  type="radio"
                  name="summit-lens"
                  value={value}
                  checked={lens === value}
                  onChange={() => setLens(value)}
                />
                <span>{value === "domain" ? "按学科" : "按阶段"}</span>
              </label>
            ))}
          </fieldset>
        )}
      </div>
      {mode === "loading" || notice || (cursorLabel && !panel) ? (
        <p className="summit-notice" role="status">
          {mode === "loading" ? "正在载入立体图，仍可查看平面图。" : notice || cursorLabel}
        </p>
      ) : null}
      {panel ? (
        <SummitPanel node={panel} onOpen={(link) => openNode(link.index)} onClose={closePanel} />
      ) : null}
    </div>
  );
}

function loadSummitAsset<T>(
  path: string,
  timeoutMs: number,
  signal: AbortSignal,
  parse: (value: unknown) => T | null
): Promise<T | null> {
  if (signal.aborted) return Promise.resolve(null);
  const controller = new AbortController();
  return new Promise((resolve) => {
    let settled = false;
    const finish = (data: T | null) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      signal.removeEventListener("abort", cancel);
      resolve(data);
    };
    const cancel = () => {
      controller.abort();
      finish(null);
    };
    const timeout = window.setTimeout(cancel, timeoutMs);
    signal.addEventListener("abort", cancel, { once: true });
    fetch(path, { signal: controller.signal, cache: "no-cache" })
      .then(async (response) => (response.ok ? parse(await response.json()) : null))
      .then(finish, () => finish(null));
  });
}

function placeHover(
  hover: HTMLParagraphElement | null,
  root: HTMLDivElement | null,
  text: string,
  x: number,
  y: number
) {
  if (!hover || !root) return;
  if (!text) {
    hover.hidden = true;
    return;
  }
  const rect = root.getBoundingClientRect();
  hover.hidden = false;
  hover.style.left = `${x - rect.left + 12}px`;
  hover.style.top = `${y - rect.top + 12}px`;
  hover.textContent = text;
}

function openSummitHash(select: (index: number) => void) {
  const index = summitIndexFromHash(window.location.hash);
  if (index !== null) {
    revealSummitNode(index);
    select(index);
    return;
  }
  if (!window.location.hash.startsWith("#summit-domain-")) return;
  const element = document.getElementById(window.location.hash.slice(1));
  if (element instanceof HTMLDetailsElement) element.open = true;
}

function neighborIndexes(cards: SummitCardFile | null, index: number | null): number[] {
  if (!cards || index === null) return [];
  const value = cards.n[index];
  if (!value) return [];
  return value.split(" ").flatMap((part) => {
    const next = Number(part);
    return Number.isInteger(next) && next >= 0 ? [next] : [];
  });
}

function groupSummitNodes(layout: SummitLayoutFile): number[][] {
  const groups = new Map<number, number[]>();
  for (let offset = 0; offset < layout.nodes.length; offset += SUMMIT_NODE_STRIDE) {
    const domain = layout.nodes[offset + 4]!;
    const group = groups.get(domain) ?? [];
    group.push(offset / SUMMIT_NODE_STRIDE);
    groups.set(domain, group);
  }
  const level = (index: number) => layout.nodes[index * SUMMIT_NODE_STRIDE + 3]!;
  return [...groups.entries()]
    .sort(([a], [b]) => a - b)
    .map(([, group]) => group.sort((a, b) => level(a) - level(b)));
}

function stepSummitCursor(
  groups: number[][],
  current: number | null,
  delta: number,
  switchDomain: boolean
): number | null {
  if (current === null) return groups[0]?.[0] ?? null;
  const sector = groups.findIndex((group) => group.includes(current));
  const group = groups[sector];
  if (!group) return groups[0]?.[0] ?? null;
  if (switchDomain) return groups[(sector + delta + groups.length) % groups.length]![0]!;
  return group[(group.indexOf(current) + delta + group.length) % group.length]!;
}
