"use client";

import { useEffect, useRef, useState } from "react";
import { buildLearningRouteUrl, type LearningRouteUrlState } from "@/lib/learning-route-url";

function copyWithSelection(url: string) {
  const previous = document.activeElement;
  const input = document.createElement("textarea");
  input.value = url;
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  try {
    input.select();
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    input.remove();
    if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
  }
}

export function LearningRouteShareButton({ state }: { state: LearningRouteUrlState }) {
  const [feedback, setFeedback] = useState<"copied" | "failed" | null>(null);
  const [manualUrl, setManualUrl] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const latestAttempt = useRef(0);

  useEffect(
    () => () => {
      latestAttempt.current++;
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    []
  );

  const copyRoute = async () => {
    const attempt = ++latestAttempt.current;
    setManualUrl(null);
    const shareUrl = new URL(buildLearningRouteUrl(window.location.href, state));
    if (state.mode === "all-nodes" && shareUrl.pathname === "/") {
      shareUrl.searchParams.delete("confluence");
      shareUrl.searchParams.delete("confluenceMinutes");
      if (shareUrl.searchParams.get("source") === "home-confluence")
        shareUrl.searchParams.delete("source");
      if (!shareUrl.href.includes("#") || shareUrl.hash === "#knowledge-confluence") {
        shareUrl.hash = "knowledge-continuum";
      }
    }
    const url = shareUrl.href;
    let success = true;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      if (attempt !== latestAttempt.current) return;
      success = copyWithSelection(url);
    }
    if (attempt !== latestAttempt.current) return;
    setFeedback(success ? "copied" : "failed");
    if (!success) setManualUrl(url);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setFeedback(null), 2000);
  };

  const feedbackLabel = feedback === "copied" ? "路线链接已复制" : "复制失败，可手动复制";
  return (
    <>
      <button
        type="button"
        onClick={() => void copyRoute()}
        className="text-fg-muted hover:text-fg-primary mt-2 min-h-8 border-b border-current text-[10px] transition-colors motion-reduce:transition-none"
      >
        <span aria-live="polite">{feedback ? feedbackLabel : "复制当前路线链接"}</span>
      </button>
      {manualUrl && (
        <label className="text-fg-secondary mt-2 block text-left text-[10px]">
          手动复制路线链接
          <input
            type="text"
            readOnly
            value={manualUrl}
            onFocus={(event) => event.currentTarget.select()}
            className="border-border-faint bg-bg-base text-fg-primary mt-1 block min-h-8 w-full border px-2"
          />
        </label>
      )}
    </>
  );
}
