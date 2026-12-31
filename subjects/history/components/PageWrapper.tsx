"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface PageWrapperProps {
  load: () => Promise<{ render: () => void; cleanup: () => void }>;
  fallbackHref: string;
  fallbackLabel: string;
}

export default function PageWrapper({ load, fallbackHref, fallbackLabel }: PageWrapperProps) {
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    void load()
      .then(({ render, cleanup: dispose }) => {
        // History renderers target #app. A late chunk must not render into the next route.
        if (cancelled) return;
        cleanup = dispose;
        render();
        setStatus("ready");
      })
      .catch(() => {
        if (cancelled) return;
        cleanup?.();
        cleanup = undefined;
        element.replaceChildren();
        setStatus("failed");
      });
    return () => {
      cancelled = true;
      cleanup?.();
      element.replaceChildren();
    };
  }, [load]);

  return (
    // Hold a screen of space while the renderer loads, so the footer does not jump.
    <div className={status === "loading" ? "min-h-dvh" : undefined}>
      {status !== "ready" && (
        <section className="pb-6">
          {status === "failed" && (
            <p role="alert">
              交互内容未能载入。
              <button type="button" className="underline" onClick={() => window.location.reload()}>
                重新载入
              </button>
            </p>
          )}
          <Link href={fallbackHref} prefetch={false} className="underline">
            {fallbackLabel}
          </Link>
        </section>
      )}
      <div id="app" ref={host} />
    </div>
  );
}
