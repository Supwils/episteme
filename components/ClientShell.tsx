"use client";

import dynamic from "next/dynamic";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { SearchLauncher } from "./SearchLauncher";
import { NavigationProgress } from "./NavigationProgress";
import { RevealObserver } from "./motion/RevealObserver";

const ScrollToTop = dynamic(() => import("./ScrollToTop").then((m) => m.ScrollToTop), {
  ssr: false,
});
const ReadingPathBar = dynamic(() => import("./ReadingPathBar").then((m) => m.ReadingPathBar), {
  ssr: false,
});
const NarrationPlayer = dynamic(
  () => import("./narration/NarrationPlayer").then((m) => m.NarrationPlayer),
  { ssr: false }
);

/** Chapters are articles at /<domain>/<section>/<slug>; a shallower page is never one. */
const READING_STEP_MIN_DEPTH = 3;

/**
 * The bar's chunk carries every reading route (all chapter titles and blurbs),
 * and this shell is on every route. Fetch it only where the bar can show: a
 * route is active (`?path=`), or the page is deep enough to be a chapter and
 * does not already end with the in-page invite (article/ArticleExits). Once
 * fetched the bar stays mounted and decides for itself.
 */
function ReadingPathGate() {
  const routeActive = Boolean(useSearchParams().get("path"));
  const pathname = usePathname();
  const [wanted, setWanted] = useState(false);
  useEffect(() => {
    if (wanted) return;
    const deepEnough = pathname.split("/").filter(Boolean).length >= READING_STEP_MIN_DEPTH;
    if (routeActive || (deepEnough && !document.querySelector(".article-exits"))) setWanted(true);
  }, [wanted, routeActive, pathname]);
  return wanted ? <ReadingPathBar /> : null;
}

export function ClientShell() {
  return (
    <>
      <NavigationProgress />
      <RevealObserver />
      <SearchLauncher />
      <ScrollToTop />
      {/* useSearchParams would otherwise opt every statically rendered page out to client rendering. */}
      <Suspense fallback={null}>
        <ReadingPathGate />
      </Suspense>
      <NarrationPlayer />
    </>
  );
}
