import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import type { Entry } from "@/app/new/book/route";
import { useModalDialog } from "@/components/interaction/useModalDialog";
import { bindingStyle, Cover } from "./Binding";
import { Icon } from "./Icons";
import { usePageNavigation } from "./navigation";
import { Article, Contents, ENTRIES_PER_PAGE } from "./Pages";
import { clearPaper, useCoverMotion, usePageTurn } from "./turn";
import { filterEntries, useBook } from "./useBook";
import type { Volume } from "./volumes";

function useLeaves() {
  const [leaves, setLeaves] = useState(() =>
    window.matchMedia("(min-width: 760px)").matches ? 2 : 1
  );
  useEffect(() => {
    const view = window.matchMedia("(min-width: 760px)");
    const change = () => setLeaves(view.matches ? 2 : 1);
    view.addEventListener("change", change);
    return () => view.removeEventListener("change", change);
  }, []);
  return leaves;
}

function usePosition() {
  const [position, setPosition] = useState({ page: 0, count: 1 });
  const measure = useCallback((count: number) => {
    setPosition((prev) =>
      prev.count === count ? prev : { page: Math.floor((prev.page * count) / prev.count), count }
    );
  }, []);
  return { position, setPosition, measure };
}

function useReading(volume: Volume, prepare: (step: number) => void) {
  const leaves = useLeaves();
  const catalog = useBook<Entry>(volume.id);
  const [entry, setEntry] = useState<Entry | null>(null);
  const prose = useBook<string>(volume.id, entry?.url ?? null);
  const [query, setQuery] = useState("");
  const [indexPage, setIndexPage] = useState(0);
  const { position, setPosition, measure } = usePosition();
  const entries = filterEntries(catalog.value ?? [], query);
  const spread = entry ? position.page : Math.ceil(indexPage / leaves);
  const first = (n: number) => Math.max(0, n * leaves - (leaves - 1));
  const indexPages = Math.ceil(entries.length / ENTRIES_PER_PAGE);
  const count = entry ? position.count : Math.max(1, Math.ceil((indexPages + leaves - 1) / leaves));
  const move = (step: number) => {
    const next = spread + step;
    if (next < 0 || next >= count) return;
    prepare(step);
    if (entry) setPosition({ page: next, count });
    else setIndexPage(first(next));
  };
  return {
    leaves,
    entry,
    entries,
    query,
    spread,
    count,
    first: first(spread) * ENTRIES_PER_PAGE,
    move,
    measure,
    prose,
    resource: entry ? prose : catalog,
    search(value: string) {
      setIndexPage(0);
      setQuery(value);
    },
    read(next: Entry | null) {
      prepare(next ? 1 : -1);
      if (next) setIndexPage(Math.floor(entries.indexOf(next) / ENTRIES_PER_PAGE));
      setEntry(next);
      setPosition({ page: 0, count: 1 });
    },
  };
}

type Reading = ReturnType<typeof useReading>;

function usePageFocus(dialog: RefObject<HTMLDialogElement | null>, state: Reading) {
  const previous = useRef<Entry | null>(null);
  useLayoutEffect(() => {
    const root = dialog.current!;
    if (!root.open) return;
    const prior = previous.current;
    previous.current = state.entry;
    if (prior && !state.entry) {
      const links = root.querySelectorAll<HTMLElement>(".lib-block > .lib-print [data-entry]");
      const origin = [...links].find((link) => link.dataset.entry === prior.url);
      (origin ?? root).focus({ preventScroll: true });
    } else if (
      !root.contains(document.activeElement) ||
      document.activeElement?.matches(":disabled")
    ) {
      root.focus({ preventScroll: true });
    }
  }, [dialog, state.entry, state.spread, state.resource.value]);
}

function PrintedPages({ volume, state }: { volume: Volume; state: Reading }) {
  const { resource, entry, prose, measure, spread } = state;
  if (resource.value === null) {
    return (
      <div className="lib-message" role="alert">
        暂时无法加载{entry ? "正文" : "目录"}
        <button type="button" onClick={resource.retry}>
          重试
        </button>
      </div>
    );
  }
  if (!resource.value)
    return (
      <div className="lib-message" role="status">
        正在取书…
      </div>
    );
  if (entry)
    return <Article entry={entry} paragraphs={prose.value!} spread={spread} measure={measure} />;
  return <Contents volume={volume} {...state} />;
}

function Toolbar({ state, title, close }: { state: Reading; title: string; close: () => void }) {
  const { entry, query, search, read } = state;
  return (
    <div className="lib-reader-bar">
      {entry ? (
        <>
          <button type="button" onClick={() => read(null)}>
            <Icon name="contents" />
            返回目录
          </button>
          <span>{title} · 文字版</span>
          <a href={entry.url} target="_blank" rel="noopener noreferrer">
            查看原文
            <Icon name="link" size={15} />
          </a>
        </>
      ) : (
        <>
          <span>{title}</span>
          <label>
            <Icon name="search" size={16} />
            <input
              type="search"
              aria-label="在本书中查找文章"
              placeholder="在书中查找题名"
              value={query}
              onChange={(event) => search(event.target.value)}
            />
          </label>
        </>
      )}
      <button type="button" aria-label="合上书" onClick={close}>
        <Icon name="close" size={24} />
      </button>
    </div>
  );
}

function Pager({ state }: { state: Reading }) {
  const { count, spread, move } = state;
  return (
    <div className="lib-pager">
      <button type="button" aria-label="上一页" disabled={spread === 0} onClick={() => move(-1)}>
        <Icon name="back" size={18} />
        上一页
      </button>
      <span aria-live="polite" aria-atomic="true">
        {spread + 1} / {count}
      </span>
      <button
        type="button"
        aria-label="下一页"
        disabled={spread >= count - 1}
        onClick={() => move(1)}
      >
        下一页
        <Icon name="next" size={18} />
      </button>
    </div>
  );
}

function Paper({ children, title }: { children: ReactNode; title: string }) {
  return (
    <div className="lib-paper">
      <div className="lib-running">
        <span>格致藏书阁</span>
        <span>{title}</span>
      </div>
      {children}
    </div>
  );
}

function TurningSheet({ layer }: { layer: RefObject<HTMLDivElement | null> }) {
  return (
    <div
      ref={layer}
      className="lib-turn"
      aria-hidden="true"
      inert
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget.lastElementChild) clearPaper(event.currentTarget);
      }}
    >
      <div className="lib-still" />
      <div className="lib-moving">
        <div className="lib-recto" />
        <div className="lib-verso" />
      </div>
    </div>
  );
}

type ReaderProps = { volume: Volume; source: DOMRect; close: () => void };

export function Reader({ volume, source, close }: ReaderProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const binding = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);
  const { print, layer, prepare } = usePageTurn();
  const state = useReading(volume, prepare);
  const navigation = usePageNavigation(state.move);
  useModalDialog(true, dialog, { initialFocusRef: dialog });
  usePageFocus(dialog, state);
  const shut = useCoverMotion(binding, front, source, close);
  return (
    <dialog
      ref={dialog}
      className="lib-reader"
      style={bindingStyle(volume)}
      data-leaves={state.leaves}
      aria-label={`${volume.title} · 阅读`}
      onKeyDown={navigation.onKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        shut();
      }}
    >
      <Toolbar state={state} title={volume.label} close={shut} />
      <div
        className="lib-open-book"
        onTouchStart={navigation.onTouchStart}
        onTouchEnd={navigation.onTouchEnd}
      >
        <div ref={binding} className="lib-block">
          <div ref={print} className="lib-print">
            <Paper title={volume.label}>
              <PrintedPages volume={volume} state={state} />
            </Paper>
          </div>
          <TurningSheet layer={layer} />
        </div>
        <div ref={front} className="lib-opening" aria-hidden="true">
          <Cover volume={volume} />
        </div>
      </div>
      {state.resource.value && <Pager state={state} />}
    </dialog>
  );
}
