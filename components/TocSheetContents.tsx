"use client";

import { useState, type MouseEvent, type RefObject } from "react";

import "./toc-sheet.css";

export type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
  share: number;
};

export function TocSheetDialog({
  sheetRef,
  items,
  activeId,
  closeRef,
  onClose,
  onJump,
}: {
  sheetRef: RefObject<HTMLDialogElement | null>;
  items: TocItem[];
  activeId: string;
  closeRef: RefObject<HTMLButtonElement | null>;
  onClose(): void;
  onJump(event: MouseEvent<HTMLAnchorElement>, id: string): void;
}) {
  const [query, setQuery] = useState("");
  const term = query.trim().normalize("NFKC").toLowerCase();
  const matches = term
    ? items.filter((item) => item.text.normalize("NFKC").toLowerCase().includes(term))
    : items;

  return (
    <dialog
      ref={sheetRef}
      id="mobile-toc-sheet"
      aria-modal="true"
      aria-label="目录"
      className="print-hidden bg-scrim fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none items-end overflow-hidden border-0 p-0 text-inherit backdrop-blur-[2px] backdrop:bg-transparent open:flex"
      onCancel={(event) => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="toc-sheet">
        <header>
          <div className="toc-sheet__bar">
            <h2>目录</h2>
            <button ref={closeRef} type="button" aria-label="关闭目录" onClick={onClose}>
              关闭
            </button>
          </div>
          {items.length >= 10 && (
            <input
              type="search"
              aria-label="查找章节标题"
              placeholder="查找章节标题"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          )}
          <p role="status" className="toc-sheet__count">
            {term ? `找到 ${matches.length} 个标题` : `共 ${items.length} 个标题`}
          </p>
        </header>
        <nav aria-label="文章章节" className="toc-sheet__links">
          {matches.map((item) => (
            <a
              key={item.id}
              href={`#${encodeURIComponent(item.id)}`}
              data-level={item.level}
              aria-current={activeId === item.id ? "location" : undefined}
              onClick={(event) => onJump(event, item.id)}
            >
              {item.text}
            </a>
          ))}
          {matches.length === 0 && (
            <button
              type="button"
              onClick={(event) => {
                event.currentTarget.closest("dialog")?.querySelector("input")?.focus();
                setQuery("");
              }}
            >
              清除搜索，查看全部章节
            </button>
          )}
        </nav>
      </div>
    </dialog>
  );
}
