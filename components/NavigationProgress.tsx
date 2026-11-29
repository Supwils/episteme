"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { isLocalRouteChange, NAVIGATION_START_EVENT } from "@/lib/navigation-progress";

const FAILSAFE_MS = 6_000;

function isNativeNavigation(event: MouseEvent): boolean {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    !(event.target instanceof Element)
  ) {
    return false;
  }

  const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
  if (!anchor || anchor.hasAttribute("download")) return false;
  const target = anchor.target.toLowerCase();
  return (!target || target === "_self") && isLocalRouteChange(anchor.href);
}

/**
 * Reports each committed change of pathname or query string. Kept in its own
 * Suspense boundary because useSearchParams would otherwise opt every
 * statically rendered page out to client rendering.
 */
function RouteCommitWatcher({ onCommit }: { onCommit: () => void }) {
  const pathname = usePathname();
  const search = useSearchParams()?.toString() ?? "";
  const route = `${pathname}?${search}`;
  const previousRouteRef = useRef(route);

  useEffect(() => {
    if (previousRouteRef.current === route) return;
    previousRouteRef.current = route;
    onCommit();
  }, [route, onCommit]);

  return null;
}

/**
 * Restores immediate feedback for client-side navigation without adding a
 * route-level loading boundary (those boundaries turn dynamic notFound()
 * responses into soft 404s after headers have streamed).
 */
export function NavigationProgress() {
  const [active, setActive] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    setActive(false);
  }, []);

  useEffect(() => {
    const start = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setActive(true);
      // Covers failed or cancelled navigations, where no route ever commits.
      timerRef.current = setTimeout(stop, FAILSAFE_MS);
    };
    // Bubble phase lets canceled clicks pass through without starting progress.
    // Next Link cancels the click itself and signals an App Router navigation separately.
    const onClick = (event: MouseEvent) => {
      if (isNativeNavigation(event)) start();
    };

    document.addEventListener("click", onClick);
    window.addEventListener(NAVIGATION_START_EVENT, start);
    window.addEventListener("pageshow", stop);
    window.addEventListener("popstate", stop);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener(NAVIGATION_START_EVENT, start);
      window.removeEventListener("pageshow", stop);
      window.removeEventListener("popstate", stop);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [stop]);

  return (
    <>
      <Suspense fallback={null}>
        <RouteCommitWatcher onCommit={stop} />
      </Suspense>
      {active ? (
        <div className="navigation-progress" role="status" aria-label="正在打开页面">
          <span className="sr-only">正在打开页面</span>
        </div>
      ) : null}
    </>
  );
}
