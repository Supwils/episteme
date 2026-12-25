"use client";

import { isInOpenDialog } from "./interaction/dialog-events";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { currentNavLocation, type NavGroup } from "./nav-data";

/**
 * A single category trigger + dropdown panel. Opens on hover (with a small
 * intent delay so the cursor can travel into the panel) and on click/keyboard;
 * closes on Escape or outside click. Keyboard: ArrowDown/ArrowUp on the
 * trigger opens the panel and focuses the first/last item; arrows + Home/End
 * cycle items; Tab moves on and closes (menubar pattern). Entrance animation
 * is gated on prefers-reduced-motion in globals.css.
 */
export function NavDropdown({ group }: { group: NavGroup }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  // A pointer that hovers the trigger opens the panel 80 ms before it can click,
  // so that click must pin the panel instead of toggling it shut again.
  const openedByHover = useRef(false);
  const panelId = `nav-dropdown-${group.label}`;

  const allItems = group.sections.flatMap((s) => s.items);
  const isActive = allItems.some((item) => currentNavLocation(pathname, item.href));

  const openSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (openTimer.current) clearTimeout(openTimer.current);
    // Small intent delay so sweeping the cursor across the nav doesn't flash panels.
    const wasOpen = open;
    openTimer.current = setTimeout(() => {
      if (!wasOpen) openedByHover.current = true;
      setOpen(true);
    }, 80);
  };
  const closeSoon = () => {
    if (openTimer.current) clearTimeout(openTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      if (!ref.current?.querySelector('[role="menu"]')?.contains(document.activeElement)) {
        setOpen(false);
      }
    }, 120);
  };

  const onTriggerClick = () => {
    if (openTimer.current) clearTimeout(openTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (open && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setOpen(!open);
  };

  const getMenuItems = () =>
    Array.from(ref.current?.querySelectorAll<HTMLAnchorElement>('[role="menuitem"]') ?? []);

  const openAndFocus = (edge: "first" | "last") => {
    if (openTimer.current) clearTimeout(openTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
    requestAnimationFrame(() => {
      const items = getMenuItems();
      (edge === "first" ? items[0] : items[items.length - 1])?.focus();
    });
  };

  const onTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      openAndFocus("first");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      openAndFocus("last");
    }
  };

  const onPanelKeyDown = (e: React.KeyboardEvent) => {
    const items = getMenuItems();
    const current = items.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      items[(current + 1) % items.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      items[(current - 1 + items.length) % items.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      items[items.length - 1]?.focus();
    } else if (e.key === "Tab") {
      // Return focus to the trigger before the panel unmounts, so the browser's
      // default Tab moves to the next nav control instead of restarting at <body>.
      triggerRef.current?.focus();
      setOpen(false);
    }
  };

  useEffect(() => {
    setOpen(false);
    openedByHover.current = false;
    return () => {
      if (openTimer.current) clearTimeout(openTimer.current);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (isInOpenDialog(e.target)) return;
      if (e.key === "Escape") {
        const focusWasInside = ref.current?.contains(document.activeElement);
        setOpen(false);
        if (focusWasInside) triggerRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative max-sm:static"
      onMouseEnter={openSoon}
      onMouseLeave={closeSoon}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={open ? panelId : undefined}
        onClick={onTriggerClick}
        onKeyDown={onTriggerKeyDown}
        className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm transition-colors ${
          open
            ? "text-fg-primary"
            : isActive
              ? // fg (not accent-gold) so the active state stays readable on
                // domains that re-pin surfaces, e.g. cosmology's permanent dark
                // canvas under a light global theme.
                "text-fg-primary font-medium"
              : "text-fg-secondary hover:text-fg-primary"
        }`}
      >
        {group.label}
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden
        >
          <path
            d="M2 3.5 L5 6.5 L8 3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        // Wrapper spans the gap as a transparent hover bridge so the cursor
        // can travel from trigger to panel without crossing a dead zone.
        <div
          id={panelId}
          onKeyDown={onPanelKeyDown}
          className="absolute top-full right-0 z-50 w-max min-w-44 pt-1 max-sm:inset-x-2 max-sm:w-auto"
        >
          <div
            role="menu"
            aria-label={group.label}
            className="nav-dropdown-panel border-border-subtle bg-bg-floating max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-lg border p-1.5 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.35)]"
          >
            {allItems.map((item) => {
              const active = currentNavLocation(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  aria-current={active}
                  onClick={() => setOpen(false)}
                  className={`hover:bg-hover-bg hover:text-fg-primary focus-visible:bg-hover-bg flex min-h-10 items-center rounded-md px-3 text-sm whitespace-nowrap transition-colors ${
                    active ? "text-fg-primary font-semibold" : "text-fg-secondary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
