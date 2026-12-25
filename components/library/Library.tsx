"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { requestSearch } from "@/components/search/open-request";
import { DOMAIN_CLUSTERS, type DomainClusterId } from "@/lib/domain-clusters";
import { Binding, bindingStyle } from "./Binding";
import { Icon, Ornament } from "./Icons";
import { onDesk, VOLUMES, type Volume } from "./volumes";
import { usePageNavigation } from "./navigation";
import { Reader } from "./Reader";

const shelves = [{ id: "all", label: "全部藏书" }, ...DOMAIN_CLUSTERS] as const;
type Shelf = DomainClusterId | "all";

function RoomTools() {
  const [expanded, setExpanded] = useState(false);
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    setSupported(document.fullscreenEnabled);
    const changed = () => setExpanded(!!document.fullscreenElement);
    changed();
    document.addEventListener("fullscreenchange", changed);
    return () => document.removeEventListener("fullscreenchange", changed);
  }, []);

  return (
    <div className="lib-tools">
      <Link href="/" prefetch={false}>
        <Icon name="back" size={16} />
        返回首页
      </Link>
      <button
        type="button"
        aria-label="全站搜索"
        onClick={(event) => {
          event.currentTarget.focus();
          requestSearch();
        }}
      >
        <Icon name="search" />
        搜索
      </button>
      {supported && (
        <button
          type="button"
          aria-label={expanded ? "退出全屏" : "全屏"}
          onClick={(event) => {
            const room = event.currentTarget.closest<HTMLElement>(".lib-room")!;
            const toggle = expanded ? document.exitFullscreen() : room.requestFullscreen();
            void toggle.catch(() => setSupported(false));
          }}
        >
          <Icon name={expanded ? "shrink" : "expand"} />
        </button>
      )}
    </div>
  );
}

function ShelfPicker({ shelf, choose }: { shelf: Shelf; choose: (shelf: Shelf) => void }) {
  return (
    <nav aria-label="学科分类" className="lib-shelves">
      {shelves.map(({ id, label }) => (
        <button key={id} type="button" aria-pressed={shelf === id} onClick={() => choose(id)}>
          {label}
        </button>
      ))}
      <label>
        <select
          aria-label="选择学科分类"
          value={shelf}
          onChange={(event) => choose(event.target.value as Shelf)}
        >
          {shelves.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
        <Icon name="down" size={16} />
      </label>
    </nav>
  );
}

function lightCover(event: PointerEvent<HTMLButtonElement>) {
  if (event.pointerType !== "mouse") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const fraction = (event.clientX - bounds.left) / bounds.width;
  event.currentTarget.style.setProperty("--glint", `${fraction * 100}%`);
  event.currentTarget.style.setProperty("--tilt", `${(fraction - 0.5) * 12}deg`);
}

type Reading = { volume: Volume; source: DOMRect };
type DeskProps = {
  books: Volume[];
  selected: number;
  move: (step: number) => void;
  read: (book: Reading) => void;
};

function OpenBook({
  current,
  selected,
  total,
  open,
}: {
  current: Volume;
  selected: number;
  total: number;
  open: () => void;
}) {
  return (
    <div className="lib-actions">
      <button className="lib-open" type="button" aria-haspopup="dialog" onClick={open}>
        <Icon name="book" size={21} />
        翻开此书
      </button>
      <div className="lib-counter" aria-live="polite" aria-atomic="true">
        <span className="sr-only">{current.label}，第</span>
        {String(selected + 1).padStart(2, "0")}
        <span className="lib-track">
          <span style={{ width: `${(100 * (selected + 1)) / total}%` }} />
        </span>
        <span className="sr-only">本，共</span>
        {String(total).padStart(2, "0")}
        <span className="sr-only">本</span>
      </div>
    </div>
  );
}

function Desk({ books, selected, move, read }: DeskProps) {
  const center = useRef<HTMLButtonElement>(null);
  const current = books[selected]!;
  const navigation = usePageNavigation(move, true);
  return (
    <div className="lib-desk" {...navigation}>
      <button type="button" className="lib-arrow" aria-label="上一本" onClick={() => move(-1)}>
        <Icon name="back" size={26} />
      </button>
      {onDesk(books, selected).map(({ slot, volume }) => (
        <button
          type="button"
          key={volume.id}
          ref={slot === 0 ? center : null}
          className="lib-volume"
          data-slot={slot}
          style={bindingStyle(volume)}
          aria-label={`翻开${volume.label}`}
          aria-haspopup="dialog"
          onPointerMove={lightCover}
          onClick={(event) => read({ volume, source: event.currentTarget.getBoundingClientRect() })}
        >
          <Binding volume={volume} />
        </button>
      ))}
      <button type="button" className="lib-arrow" aria-label="下一本" onClick={() => move(1)}>
        <Icon name="next" size={26} />
      </button>
      <OpenBook
        current={current}
        selected={selected}
        total={books.length}
        open={() => read({ volume: current, source: center.current!.getBoundingClientRect() })}
      />
    </div>
  );
}

export function Library() {
  const [shelf, setShelf] = useState<Shelf>("all");
  const [selected, setSelected] = useState(0);
  const [reading, setReading] = useState<Reading | null>(null);
  const books = shelf === "all" ? VOLUMES : VOLUMES.filter((book) => book.cluster === shelf);
  const move = (step: number) => setSelected((i) => (i + books.length + step) % books.length);

  return (
    <section className="lib-room" data-script-only aria-label="格致藏书阁">
      <div className="lib-dust" aria-hidden="true" />
      <RoomTools />
      <header className="lib-header">
        <h1>
          <Ornament />
          格致藏书阁
          <Ornament />
        </h1>
        <ShelfPicker
          shelf={shelf}
          choose={(next) => {
            setShelf(next);
            setSelected(0);
          }}
        />
      </header>
      <Desk books={books} selected={selected} move={move} read={setReading} />
      {reading && <Reader {...reading} close={() => setReading(null)} />}
    </section>
  );
}
