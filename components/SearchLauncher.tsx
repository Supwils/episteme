"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { isInOpenDialog } from "./interaction/dialog-events";
import { loadSearchDialog } from "./search/load-search-dialog";

type SearchDialog = Awaited<ReturnType<typeof loadSearchDialog>>;
type SearchRequest = {
  location: string;
  origin: HTMLElement | null;
  phase: "loading" | "failed";
};

/** Warm the dialog before the click lands (the header trigger calls this on hover/focus). */
export function preloadSearch() {
  void loadSearchDialog().catch(() => {});
}

/**
 * Keeps ⌘K and the `open-global-search` event wired on every page while the
 * dialog itself — its code, its styles, the seals it shows — loads only on the
 * first request. After that the loaded dialog owns both listeners.
 */
function SearchLauncherForRoute() {
  const location = `${usePathname()}?${useSearchParams().toString()}`;
  const [request, setRequest] = useState<SearchRequest | null>(null);
  const [slowRequest, setSlowRequest] = useState<SearchRequest | null>(null);
  const [Dialog, setDialog] = useState<SearchDialog | null>(null);
  const [ready, setReady] = useState(false);
  const recoveryRef = useRef<HTMLElement>(null);
  const searchPageRef = useRef<HTMLAnchorElement>(null);
  const current = request?.location === location ? request : null;
  const dialogMounted = ready || (current !== null && Dialog !== null);
  const onReady = useCallback(() => {
    setReady(true);
    setRequest(null);
  }, []);
  const dismiss = useCallback(() => {
    if (recoveryRef.current?.contains(document.activeElement)) {
      current?.origin?.focus({ preventScroll: true });
    }
    setRequest(null);
  }, [current]);

  useEffect(() => {
    if (dialogMounted) return;
    // Returning to the original URL must not revive a request from an earlier visit.
    setRequest((previous) => (previous?.location === location ? previous : null));
    const open = () => {
      const origin = document.activeElement;
      setRequest((previous) => {
        if (previous?.location === location) return previous;
        return {
          location,
          origin: origin instanceof HTMLElement ? origin : null,
          phase: "loading",
        };
      });
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.isComposing || event.keyCode === 229) return;
      if (
        event.key === "Escape" &&
        current &&
        !event.defaultPrevented &&
        !isInOpenDialog(event.target)
      ) {
        dismiss();
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        if (!event.repeat) open();
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("open-global-search", open);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("open-global-search", open);
    };
  }, [current, dialogMounted, dismiss, location]);

  useEffect(() => {
    if (!current || current.phase === "failed" || Dialog) return;
    let active = true;
    const timer = window.setTimeout(() => setSlowRequest(current), 1500);
    void loadSearchDialog().then(
      (loaded) => {
        if (!active) return;
        setDialog(() => loaded);
      },
      () => {
        if (active) setRequest({ ...current, phase: "failed" });
      }
    );
    return () => {
      active = false;
      window.clearTimeout(timer);
      setSlowRequest(null);
    };
  }, [current, Dialog]);

  useEffect(() => {
    if (current?.phase === "failed" && document.activeElement === current.origin) {
      searchPageRef.current?.focus({ preventScroll: true });
    }
  }, [current]);

  if (dialogMounted && Dialog) return <Dialog openOnMount onReady={onReady} />;
  if (!current || (current.phase !== "failed" && current !== slowRequest)) return null;

  return (
    <aside
      ref={recoveryRef}
      aria-label="快捷搜索恢复"
      className="border-border-subtle bg-bg-panel text-fg-primary fixed top-16 right-3 left-3 z-[600] rounded-lg border p-4 shadow-lg sm:left-auto"
    >
      <p role="status" className="text-sm">
        {current.phase === "failed" ? "快捷搜索暂时无法加载。" : "正在加载快捷搜索…"}
      </p>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <a ref={searchPageRef} href="/search" className="underline">
          打开搜索页
        </a>
        {/* Turbopack retains rejected chunk requests until the document reloads. */}
        <button type="button" onClick={() => window.location.reload()} className="underline">
          重新加载本页
        </button>
        <button type="button" onClick={dismiss}>
          关闭
        </button>
      </div>
    </aside>
  );
}

export function SearchLauncher() {
  return (
    <Suspense fallback={null}>
      <SearchLauncherForRoute />
    </Suspense>
  );
}
