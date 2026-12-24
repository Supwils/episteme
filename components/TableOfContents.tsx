"use client";

import { lockDocumentScroll, lockElementScroll } from "./interaction/scroll-lock";
import { useState, useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import type { TocItem, TocSheetDialog } from "./TocSheetContents";
import { createPortal } from "react-dom";
import { getReadingScrollContainer, subscribeToScrollFrame } from "@/lib/scroll-frame";
import "./toc-rail.css";

const HEADING_SCROLL_OFFSET_REM = 6;

function headingScrollOffset() {
  const rootFontSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
  return (
    HEADING_SCROLL_OFFSET_REM *
    (Number.isFinite(rootFontSize) && rootFontSize > 0 ? rootFontSize : 16)
  );
}

function viewportTop(container: HTMLElement | null) {
  return container ? container.getBoundingClientRect().top + container.clientTop : 0;
}

function jumpToHeading(heading: HTMLElement, container: HTMLElement | null) {
  if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: true });
  (container ?? window).scrollTo({
    top:
      heading.getBoundingClientRect().top -
      viewportTop(container) +
      (container?.scrollTop ?? window.scrollY) -
      headingScrollOffset(),
    behavior: "instant",
  });
}

interface TableOfContentsProps {
  accentColor?: string;
}

export function TableOfContents({ accentColor = "#c8a45a" }: TableOfContentsProps) {
  const pathname = usePathname();
  const [{ items, container }, setContents] = useState<{
    items: TocItem[];
    container: HTMLElement | null;
  }>({ items: [], container: null });
  const [activeId, setActiveId] = useState<string>("");
  const [headerSlot, setHeaderSlot] = useState<HTMLElement | null>(null);
  const [Sheet, setSheet] = useState<typeof TocSheetDialog | null>(null);
  const [sheetLoadFailed, setSheetLoadFailed] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLOListElement>(null);
  const headingsRef = useRef<HTMLElement[]>([]);
  const sheetRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const selectedHeading = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const article = document.querySelector<HTMLElement>("main .article-reading-surface");
    const scope = article ?? document.querySelector("main") ?? document;
    const headings = Array.from(scope.querySelectorAll<HTMLElement>("h2[id], h3[id]"));
    const scrollContainer = getReadingScrollContainer(headings[0]);
    const scrollOffset =
      (scrollContainer?.scrollTop ?? window.scrollY) - viewportTop(scrollContainer);
    const tops = headings.map((h) => h.getBoundingClientRect().top + scrollOffset);
    const end = article
      ? article.getBoundingClientRect().bottom + scrollOffset
      : (scrollContainer?.scrollHeight ?? document.documentElement.scrollHeight);
    const span = Math.max(1, end - (tops[0] ?? 0));
    const tocItems: TocItem[] = headings.map((h, index) => ({
      id: h.id,
      // Article headings carry a plain label: their DOM text repeats each
      // KaTeX formula (MathML + HTML) and includes the hover `#` permalink.
      text:
        h.dataset.tocLabel ??
        Array.from(h.childNodes)
          .filter((n) => !(n instanceof HTMLElement && n.hasAttribute("data-heading-anchor")))
          .map((n) => n.textContent)
          .join(""),
      level: h.tagName === "H2" ? 2 : 3,
      share: ((tops[index + 1] ?? end) - tops[index]!) / span,
    }));
    setHeaderSlot(document.getElementById("subject-mobile-toc"));
    setContents({ items: tocItems, container: scrollContainer });
    headingsRef.current = headings;
  }, [pathname]);

  // A streamed article can mount after the browser first resolves its fragment.
  // Preserve the browser's own scroll restoration on reload and history traversal.
  useEffect(() => {
    if (!items.length || !window.location.hash) return;
    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (navigation && navigation.type !== "navigate") return;
    const target = document.querySelector<HTMLElement>(":target");
    if (!target || !headingsRef.current.includes(target)) return;
    const frame = requestAnimationFrame(() => jumpToHeading(target, container));
    return () => cancelAnimationFrame(frame);
  }, [items, container]);

  // The brass line fills the rail row by row: inside section i it advances by
  // how far the reader is through that section, so the fill tracks the text.
  useEffect(() => {
    if (items.length === 0) return;
    const headings = headingsRef.current;
    let index = -1;
    return subscribeToScrollFrame(({ progress, scrollY }) => {
      const offset = headingScrollOffset();
      const probe = scrollY + offset;
      const scrollOffset = scrollY - viewportTop(container);
      const top = (position: number) =>
        headings[position]!.getBoundingClientRect().top + scrollOffset;
      // Positions stay live across reflow. Normal scrolling only needs the two
      // headings around the reading line, even on an article with many chapters.
      if (progress === 1) index = headings.length - 1;
      else {
        while (index >= 0 && top(index) > probe) index--;
        while (index + 1 < headings.length && top(index + 1) <= probe) index++;
      }
      setActiveId(headings[index]?.id ?? "");

      const fill = progressRef.current;
      const rail = railRef.current;
      const railHeight = rail?.offsetHeight ?? 0;
      if (!fill || !rail || !railHeight) return;
      const end =
        (container?.scrollHeight ?? document.documentElement.scrollHeight) -
        (container?.clientHeight ?? window.innerHeight) +
        offset;
      let height = 0;
      if (index >= 0) {
        const start = top(index);
        const stop = index + 1 < headings.length ? Math.min(top(index + 1), end) : end;
        const within =
          progress === 1
            ? 1
            : Math.min(1, Math.max(0, (probe - start) / Math.max(1, stop - start)));
        const row = rail.children[index] as HTMLElement | undefined;
        height = (row?.offsetTop ?? 0) + (row?.offsetHeight ?? 0) * within;
      }
      fill.style.transform = `scaleY(${height / railHeight})`;
    }, container);
  }, [items, container]);

  // Highlighting the active item is purely visual — we deliberately do NOT
  // auto-scroll it into view, because doing so fought the reader's own scroll.

  useEffect(() => {
    if (!Sheet) return;
    const sheet = sheetRef.current;
    const trigger = buttonRef.current;
    if (!sheet) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setSheet(null);
    };
    if (desktop.matches || document.querySelector("dialog[open]")) {
      setSheet(null);
      return;
    }
    desktop.addEventListener("change", closeOnDesktop);
    const unlockDocument = lockDocumentScroll(document);
    const unlockContainer = container && lockElementScroll(container);
    sheet.showModal();
    closeRef.current?.focus({ preventScroll: true });
    const list = sheet.querySelector<HTMLElement>(".toc-sheet__links");
    const current = list?.querySelector<HTMLElement>('[aria-current="location"]');
    if (list && current && current.offsetTop + current.offsetHeight > list.clientHeight) {
      list.scrollTop = current.offsetTop - (list.clientHeight - current.offsetHeight) / 2;
    }

    return () => {
      sheet.close();
      unlockContainer?.();
      unlockDocument();
      desktop.removeEventListener("change", closeOnDesktop);
      const heading = selectedHeading.current;
      selectedHeading.current = null;
      if (heading?.isConnected) jumpToHeading(heading, container);
      else if (!desktop.matches && trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [Sheet, container]);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      if (window.location.href !== e.currentTarget.href) {
        window.history.pushState(null, "", e.currentTarget.href);
      }

      if (sheetRef.current) {
        selectedHeading.current = target;
        setSheet(null);
      } else {
        jumpToHeading(target, container);
      }
      setActiveId(id);
    },
    [container]
  );

  async function openSheet(event: React.MouseEvent<HTMLButtonElement>) {
    const trigger = event.currentTarget;
    const path = window.location.pathname;
    try {
      const { TocSheetDialog } = await import("./TocSheetContents");
      if (trigger.isConnected && window.location.pathname === path) {
        setSheet(() => TocSheetDialog);
      }
    } catch {
      if (trigger.isConnected) setSheetLoadFailed(true);
    }
  }

  if (items.length === 0) return null;

  return (
    <>
      {/* TOC jumps are instant so a programmatic smooth scroll cannot fight the
          reader's next wheel input. */}
      <nav aria-label="目录" className="toc-rail mb-4 hidden self-start lg:block">
        <p className="toc-rail__title">目录</p>
        <div className="toc-rail__body">
          <div aria-hidden className="toc-rail__track">
            <div ref={progressRef} className="toc-rail__fill" style={{ background: accentColor }} />
          </div>
          <ol ref={railRef} className="toc-rail__list">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} data-level={item.level} data-active={isActive || undefined}>
                  <span
                    aria-hidden
                    className="toc-rail__tick"
                    // Tick length shows how long the section is: 4–18px.
                    style={
                      {
                        "--tick": `${Math.round(4 + Math.min(1, item.share * 4) * 14)}px`,
                      } as React.CSSProperties
                    }
                  />
                  <a
                    href={`#${encodeURIComponent(item.id)}`}
                    aria-current={isActive ? "location" : undefined}
                    style={
                      isActive
                        ? {
                            color: `color-mix(in oklab, ${accentColor} 42%, var(--color-fg-primary))`,
                          }
                        : undefined
                    }
                    onClick={(e) => handleClick(e, item.id)}
                  >
                    {item.text}
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </nav>

      {createPortal(
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={sheetLoadFailed ? undefined : Boolean(Sheet)}
          aria-controls={Sheet ? "mobile-toc-sheet" : undefined}
          aria-haspopup={sheetLoadFailed ? undefined : "dialog"}
          onClick={sheetLoadFailed ? () => window.location.reload() : openSheet}
          inert={Sheet ? true : undefined}
          className={`print-hidden text-fg-primary cursor-pointer text-[13px] lg:hidden ${
            headerSlot
              ? "hover:bg-bg-panel flex min-h-11 min-w-11 items-center justify-center rounded-md"
              : "border-border-subtle bg-bg-panel fixed bottom-6 left-4 z-40 rounded-full border px-4 py-2.5 shadow-lg [[data-narration-active]_&]:bottom-[var(--narration-offset)]"
          }`}
        >
          {sheetLoadFailed ? "目录加载失败，重新载入本页" : "目录"}
        </button>,
        headerSlot ?? document.body
      )}
      {Sheet &&
        createPortal(
          <Sheet
            sheetRef={sheetRef}
            closeRef={closeRef}
            items={items}
            activeId={activeId}
            onClose={() => setSheet(null)}
            onJump={handleClick}
          />,
          container ?? document.body
        )}
    </>
  );
}
