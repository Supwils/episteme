"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { isSafeInternalPath } from "@/lib/urls";

const PREPARE_DELAY_MS = 1500;
const RETRY_DELAY_MS = 5000;
const MAX_RETRIES = 4;

export function OfflineArticle({ url }: { url: string }) {
  if (process.env.NODE_ENV !== "production" || !isSafeInternalPath(url)) return null;
  return (
    <Suspense fallback={null}>
      <RetainArticle url={url} />
    </Suspense>
  );
}

function RetainArticle({ url }: { url: string }) {
  const hasQuery = Boolean(useSearchParams()?.size);
  useEffect(() => {
    if (hasQuery) return;
    const article = new URL(url, window.location.origin);
    if (article.search || article.hash) return;
    let serviceWorker: ServiceWorkerContainer | undefined;
    try {
      serviceWorker = navigator.serviceWorker;
    } catch {
      // Worker access can be blocked even when the API is present.
      return;
    }
    if (!serviceWorker) return;
    const container = serviceWorker;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const initialController = container.controller;
    let retainedBy: ServiceWorker | null = null;
    let retries = 0;
    let retryAfter = 0;
    function canPrepare() {
      return (
        container.controller &&
        container.controller !== retainedBy &&
        document.visibilityState === "visible" &&
        navigator.onLine
      );
    }
    function schedule() {
      clearTimeout(timer);
      if (!canPrepare()) return;
      timer = setTimeout(
        () => {
          if (!canPrepare()) return;
          const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
            .connection;
          if (
            connection?.saveData ||
            window.location.pathname !== article.pathname ||
            window.location.search
          )
            return;
          const worker = container.controller;
          if (!worker) return;
          const navigation = performance.getEntriesByType("navigation")[0] as
            | PerformanceNavigationTiming
            | undefined;
          if (worker === initialController && navigation?.workerStart) {
            const original = new URL(navigation.name);
            if (original.pathname === article.pathname && original.search === article.search)
              return;
          }
          try {
            worker.postMessage({ type: "episteme:retain-article", path: article.pathname });
            retainedBy = worker;
          } catch {
            // An outgoing controller can become redundant before it receives the message.
          }
        },
        Math.max(PREPARE_DELAY_MS, Math.ceil(retryAfter - performance.now()))
      );
    }
    function retry() {
      retries = 0;
      retryAfter = 0;
      retainedBy = null;
      schedule();
    }
    function onWorkerMessage(event: MessageEvent) {
      if (
        !retainedBy ||
        event.source !== retainedBy ||
        event.source !== container.controller ||
        event.data?.type !== "episteme:retain-article-busy" ||
        event.data.path !== article.pathname ||
        retries >= MAX_RETRIES
      ) {
        return;
      }
      retries += 1;
      retryAfter = performance.now() + RETRY_DELAY_MS;
      retainedBy = null;
      schedule();
    }
    schedule();
    container.addEventListener("controllerchange", retry);
    container.addEventListener("message", onWorkerMessage);
    document.addEventListener("visibilitychange", schedule);
    window.addEventListener("online", retry);
    return () => {
      clearTimeout(timer);
      container.removeEventListener("controllerchange", retry);
      container.removeEventListener("message", onWorkerMessage);
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("online", retry);
    };
  }, [url, hasQuery]);
  return null;
}
