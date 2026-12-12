"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface PageWrapperProps {
  load: () => Promise<{ render: () => void; cleanup: () => void }>;
  title: string;
  fallbackHref: string;
  fallbackLabel: string;
}

export default function PageWrapper({
  load,
  title,
  fallbackHref,
  fallbackLabel,
}: PageWrapperProps) {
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
    <div style={{ minHeight: "100%" }}>
      {status !== "ready" && (
        <section className="px-4 py-6">
          <h1 className="section-title">{title}</h1>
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
