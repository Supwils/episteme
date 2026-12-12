"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AtlasMenu } from "./chrome/AtlasMenu";
import { MobileNav } from "./MobileNav";
import { NavDropdown } from "./NavDropdown";
import { currentNavLocation, type NavGroup } from "./nav-data";
import { NoScriptNavigation } from "./NoScriptNavigation";
import { SearchTrigger } from "./SearchTrigger";
import { ThemeToggle } from "./ThemeToggle";
// Type only: importing lib/subject-nav at runtime would ship every domain's
// configuration (it derives from lib/new-domains) to each page with a header.
import type { SubjectNavConfig } from "@/lib/subject-nav";

type Indicator = { left: number; width: number } | null;

/**
 * The one header every subject shares (rendered through the server shell
 * components/chrome/DomainHeader, which resolves this subject's `nav` and
 * supplies the domain seal as `mark`).
 * Layout: back-to-platform · seal + subject name · tabs · 更多 · 全部领域 ·
 * search · theme. The tabs never wrap: they scroll sideways with edge fades,
 * and one indicator slides to the active tab instead of each tab painting its
 * own pill.
 */
export function SubjectHeader({
  nav: config,
  mark,
}: {
  nav: SubjectNavConfig;
  mark?: React.ReactNode;
}) {
  const pathname = usePathname();
  const stripRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLAnchorElement>(null);
  const [indicator, setIndicator] = useState<Indicator>(null);
  const [fade, setFade] = useState({ start: false, end: false });

  const measureFade = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const max = strip.scrollWidth - strip.clientWidth;
    const start = strip.scrollLeft > 2;
    const end = strip.scrollLeft < max - 2;
    setFade((previous) =>
      previous.start === start && previous.end === end ? previous : { start, end }
    );
  }, []);

  // Scroll the strip only. Calling scrollIntoView on a tab can move the
  // keyboard starting point as well as the whole document.
  useLayoutEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const align = () => {
      const tab = activeRef.current;
      setIndicator(tab ? { left: tab.offsetLeft, width: tab.offsetWidth } : null);
      if (tab) {
        const right = tab.offsetLeft + tab.offsetWidth;
        if (tab.offsetLeft < strip.scrollLeft || right > strip.scrollLeft + strip.clientWidth) {
          strip.scrollLeft = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
        }
      }
      measureFade();
    };
    align();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", align);
      return () => window.removeEventListener("resize", align);
    }
    const observer = new ResizeObserver(align);
    observer.observe(strip);
    if (activeRef.current) observer.observe(activeRef.current);
    return () => observer.disconnect();
  }, [pathname, measureFade]);

  const { home, label, accent, items } = config;
  const onHome = pathname === home;

  // On an immersive splash home the header would cover the splash's own top
  // chrome — hide it there, but keep it on every sub-page.
  if (onHome && config.immersiveHome) return null;

  const moreGroup: NavGroup | null = config.more
    ? {
        label: "更多",
        en: "More",
        sections: [
          {
            label: "更多",
            en: "More",
            items: config.more.map((item) => ({ ...item, en: "", color: accent })),
          },
        ],
      }
    : null;

  const tint = `color-mix(in oklab, ${accent} 42%, var(--color-fg-primary))`;
  const fadeMask = [
    fade.start ? "transparent 0, #000 1.5rem" : "#000 0",
    fade.end ? "#000 calc(100% - 1.5rem), transparent 100%" : "#000 100%",
  ].join(", ");

  return (
    <header className="border-border-faint bg-bg-overlay sticky top-0 z-50 border-b backdrop-blur-xl">
      <nav
        aria-label={`${label}导航`}
        className="mx-auto flex h-14 max-w-[1400px] items-center gap-1 px-2 max-sm:h-auto max-sm:flex-wrap max-sm:gap-y-0 max-sm:py-1 min-[400px]:gap-3 min-[400px]:px-4 sm:px-6"
      >
        <Link
          href="/"
          aria-label="返回首页"
          className="text-fg-secondary hover:text-fg-primary flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1 text-[12px] transition-colors"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M10 12L6 8l4-4" />
          </svg>
          <span className="hidden sm:inline">首页</span>
        </Link>

        <span aria-hidden className="bg-border-subtle h-4 w-px shrink-0" />

        <Link
          href={home}
          aria-label={label}
          aria-current={onHome ? "page" : undefined}
          className="font-display flex min-h-11 min-w-0 flex-1 items-center gap-1.5 overflow-hidden text-sm font-semibold tracking-tight transition-opacity hover:opacity-80 sm:flex-none sm:gap-2"
          style={{ color: tint }}
        >
          {mark}
          <span className="max-sm:leading-tight sm:truncate">{label}</span>
        </Link>

        <div className="contents max-sm:order-last max-sm:flex max-sm:w-full max-sm:min-w-0 max-sm:items-center">
          <div
            ref={stripRef}
            onScroll={measureFade}
            className="relative flex min-w-0 flex-1 [scrollbar-width:none] items-center gap-1 overflow-x-auto [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            style={{ maskImage: `linear-gradient(to right, ${fadeMask})` }}
          >
            {/* Vertical centering lives in the inline transform: Tailwind v4's
                translate utilities use the separate `translate` property and
                would stack with it. */}
            {indicator && (
              <span
                aria-hidden
                className="subject-tab-indicator pointer-events-none absolute top-1/2 h-8 rounded-full"
                style={{
                  left: 0,
                  width: indicator.width,
                  transform: `translate(${indicator.left}px, -50%)`,
                  backgroundColor: `color-mix(in srgb, ${accent} 14%, transparent)`,
                }}
              />
            )}
            {items.map((item) => {
              const current = currentNavLocation(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  ref={current ? activeRef : undefined}
                  aria-current={current}
                  className={`relative shrink-0 rounded-full px-3 py-1.5 text-[13px] whitespace-nowrap transition-colors ${
                    current ? "font-medium" : "text-fg-secondary hover:text-fg-primary"
                  }`}
                  // Mix toward the theme's foreground so both themes keep the
                  // subject hue while clearing WCAG AA.
                  style={current ? { color: tint } : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {moreGroup && (
            <div data-script-only className="shrink-0">
              <NavDropdown group={moreGroup} />
            </div>
          )}
        </div>

        <NoScriptNavigation more={config.more} />
        <div
          data-script-only
          className="flex shrink-0 items-center gap-1 max-sm:ml-auto min-[400px]:gap-2"
        >
          <div id="subject-mobile-toc" className="empty:hidden lg:hidden" />
          <AtlasMenu triggers="single" />
          <SearchTrigger />
          <ThemeToggle />
          <MobileNav />
        </div>
      </nav>
    </header>
  );
}
