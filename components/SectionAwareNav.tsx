"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { HeaderMenu } from "./chrome/HeaderMenu";
import { MobileNav } from "./MobileNav";
import { NoScriptNavigation } from "./NoScriptNavigation";
import { SearchTrigger } from "./SearchTrigger";
import { ThemeToggle } from "./ThemeToggle";
import { SECTION_SHELL_PREFIXES } from "../lib/urls";
import { subscribeToScrollFrame } from "@/lib/scroll-frame";

/** The home hero has its own search field; past it, the header's field opens up. */
const HERO_SEARCH_END = 380;

type ScrollState = "top" | "hero" | "past";

/**
 * The portal header. `brandMark` is the 格致 seal, rendered on the server by the
 * root layout so its glyph outlines never enter the shared client bundle.
 */
export function SectionAwareNav({ brandMark }: { brandMark: React.ReactNode }) {
  const pathname = usePathname();
  const [scroll, setScroll] = useState<ScrollState>("top");
  // Segment-bounded so /lawyer or /reading (404s) keep the portal chrome.
  // The graph has its own toolbar but no way home, so it keeps the portal header.
  const inSection =
    pathname !== "/knowledge-graph" &&
    SECTION_SHELL_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    );

  useLayoutEffect(() => {
    if (inSection) return;

    return subscribeToScrollFrame(({ scrollY }) => {
      setScroll(scrollY <= 8 ? "top" : scrollY < HERO_SEARCH_END ? "hero" : "past");
    });
  }, [inSection]);

  if (inSection) {
    return null;
  }

  const onHome = pathname === "/";

  return (
    <header
      className="site-header"
      data-home={onHome || undefined}
      data-scrolled={scroll !== "top" || undefined}
    >
      <nav id="site-navigation" aria-label="主导航" className="site-header__bar">
        <Link
          href="/"
          aria-label="Episteme · 格致 首页"
          aria-current={onHome ? "page" : undefined}
          className="site-header__brand"
        >
          {brandMark}
          格致
        </Link>
        <div data-script-only className="site-header__links">
          <HeaderMenu menus={["subjects", "read", "explore"]} />
          <Link
            href="/daily"
            className="header-link"
            aria-current={pathname === "/daily" ? "page" : undefined}
          >
            每日知识
          </Link>
        </div>
        <NoScriptNavigation />
        <div data-script-only className="site-header__tools">
          <SearchTrigger wide={!onHome || scroll === "past"} />
          <ThemeToggle />
          <MobileNav />
        </div>
      </nav>
    </header>
  );
}
