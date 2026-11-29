"use client";

import { useEffect } from "react";
import { isSafeInternalPath } from "@/lib/urls";

export function OfflineArticle({ url }: { url: string }) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !isSafeInternalPath(url)) return;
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
    let retained = false;
    function canPrepare() {
      return !retained && document.visibilityState === "visible" && navigator.onLine;
    }
    function schedule() {
      clearTimeout(timer);
      if (!canPrepare()) return;
      timer = setTimeout(() => {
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
        if (navigation?.workerStart && new URL(navigation.name).pathname === article.pathname)
          return;
        worker.postMessage({ type: "episteme:retain-article", path: article.pathname });
        retained = true;
      }, 1500);
    }
    function retry() {
      retained = false;
      schedule();
    }
    schedule();
    container.addEventListener("controllerchange", schedule);
    document.addEventListener("visibilitychange", schedule);
    window.addEventListener("online", retry);
    return () => {
      clearTimeout(timer);
      container.removeEventListener("controllerchange", schedule);
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("online", retry);
    };
  }, [url]);
  return null;
}
