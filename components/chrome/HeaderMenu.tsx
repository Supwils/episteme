"use client";

import { isInOpenDialog } from "../interaction/dialog-events";
import { lockDocumentScroll } from "../interaction/scroll-lock";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { HEADER_MENUS, type HeaderMenuId } from "../nav-data";
import "./header.css";

const loadPanels = () => import("./HeaderPanels").then((m) => m.HeaderPanels);
const HeaderPanels = dynamic(loadPanels, { ssr: false });

const PANEL_ID = "header-panel";
const OPEN_DELAY = 90;
const CLOSE_DELAY = 220;

/**
 * 页头菜单。全站页头有「学科 / 阅读 / 图与实验」三个入口，学科页头只有「全部领域」一个；
 * 它们打开同一张全宽面板，在入口之间移动时只换内容，不收起再展开。
 * 鼠标停留即开，点按可固定；键盘按下方向键时焦点落到面板的第一项。
 * 面板内容在指针或焦点第一次靠近时才加载，学科印的字形不进全站共享包。
 */
export function HeaderMenu({ menus }: { menus: readonly HeaderMenuId[] }) {
  const pathname = usePathname();
  const [active, setActive] = useState<HeaderMenuId | null>(null);
  // Kept while the sheet closes, so it does not empty before it has gone.
  const [shown, setShown] = useState<HeaderMenuId | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const focusObserver = useRef<MutationObserver | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // The hover opens the sheet before the same pointer can click: that click pins it.
  const openedByHover = useRef(false);
  const open = active !== null;

  const cancelFocus = useCallback(() => {
    focusObserver.current?.disconnect();
    focusObserver.current = null;
  }, []);

  const show = useCallback((menu: HeaderMenuId) => {
    clearTimeout(timer.current);
    setShown(menu);
    setActive(menu);
  }, []);

  const close = useCallback(
    (returnFocus: boolean) => {
      clearTimeout(timer.current);
      cancelFocus();
      openedByHover.current = false;
      setActive(null);
      if (returnFocus) openerRef.current?.focus();
    },
    [cancelFocus]
  );

  // Only a change of page closes the sheet. This also runs once after hydration, which can be
  // later than the reader's first key press.
  const shownFor = useRef(pathname);
  useEffect(() => {
    if (shownFor.current === pathname) return;
    shownFor.current = pathname;
    close(false);
  }, [pathname, close]);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      cancelFocus();
    },
    [cancelFocus]
  );

  useEffect(() => {
    if (!open) return;
    return lockDocumentScroll(document);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (isInOpenDialog(event.target)) return;
      if (event.key !== "Escape") return;
      const focused = document.activeElement;
      close(focused === document.body || Boolean(rootRef.current?.contains(focused)));
    };
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (!event.matches) close(false);
    };
    desktop.addEventListener("change", onBreakpoint);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      desktop.removeEventListener("change", onBreakpoint);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  /** The panel's code may still be loading, so wait for its first link to appear. */
  const focusFirst = (menu: HeaderMenuId) => {
    cancelFocus();
    const panel = panelRef.current;
    if (!panel) return;
    const focusedAtOpen = document.activeElement;
    const tryFocus = () => {
      if (document.activeElement !== focusedAtOpen) {
        cancelFocus();
        return;
      }
      if (panel.hidden) return;
      const first = panel.querySelector<HTMLElement>(`[data-menu="${menu}"] a`);
      if (!first) return;
      cancelFocus();
      first.focus();
    };
    const observer = new MutationObserver(tryFocus);
    focusObserver.current = observer;
    observer.observe(panel, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["hidden"],
    });
    tryFocus();
  };

  const onPointerEnter = (menu: HeaderMenuId, event: React.PointerEvent<HTMLButtonElement>) => {
    void loadPanels();
    if (event.pointerType === "touch") return;
    clearTimeout(timer.current);
    if (menu === active) return;
    const button = event.currentTarget;
    const enter = () => {
      cancelFocus();
      openerRef.current = button;
      openedByHover.current = true;
      show(menu);
    };
    if (open) enter();
    else timer.current = setTimeout(enter, OPEN_DELAY);
  };

  const onPointerLeave = (event: React.PointerEvent) => {
    clearTimeout(timer.current);
    if (event.pointerType === "touch") return;
    timer.current = setTimeout(() => {
      if (openedByHover.current && !panelRef.current?.contains(document.activeElement)) {
        close(false);
      }
    }, CLOSE_DELAY);
  };

  const onClick = (menu: HeaderMenuId, event: React.MouseEvent<HTMLButtonElement>) => {
    openerRef.current = event.currentTarget;
    if (active === menu && !openedByHover.current) {
      close(false);
      return;
    }
    openedByHover.current = false;
    show(menu);
    if (event.detail === 0) focusFirst(menu);
    else cancelFocus();
  };

  return (
    <div
      ref={rootRef}
      className="header-menu"
      onPointerLeave={onPointerLeave}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next) && !isInOpenDialog(next)) close(false);
      }}
    >
      {menus.map((menu) => (
        <button
          key={menu}
          type="button"
          className="header-link"
          aria-expanded={active === menu}
          aria-controls={PANEL_ID}
          onPointerEnter={(event) => onPointerEnter(menu, event)}
          onFocus={() => void loadPanels()}
          onBlur={(event) => {
            if (event.currentTarget === openerRef.current) cancelFocus();
          }}
          onClick={(event) => onClick(menu, event)}
          onKeyDown={(event) => {
            if (event.key !== "ArrowDown") return;
            event.preventDefault();
            openerRef.current = event.currentTarget;
            openedByHover.current = false;
            show(menu);
            focusFirst(menu);
          }}
        >
          {menus.length === 1 ? "全部领域" : HEADER_MENUS[menu]}
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <path d="M2 3.5 5 6.5 8 3.5" />
          </svg>
        </button>
      ))}
      <div
        ref={panelRef}
        id={PANEL_ID}
        role="region"
        aria-label={shown ? HEADER_MENUS[shown] : undefined}
        hidden={!open}
        className="header-sheet"
        onPointerEnter={() => clearTimeout(timer.current)}
      >
        {shown && <HeaderPanels menu={shown} onNavigate={() => close(false)} />}
      </div>
      <div className="header-scrim" aria-hidden="true" onPointerDown={() => close(false)} />
    </div>
  );
}
