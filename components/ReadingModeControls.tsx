"use client";

import { useLayoutEffect, useState } from "react";
import { useFocusParagraph } from "@/components/article/useFocusParagraph";
import {
  isReadingMode,
  READING_MODE_STORAGE_KEY as STORAGE_KEY,
  type ReadingMode,
} from "@/lib/reading-mode";

const MODES: { id: ReadingMode; label: string; hint: string }[] = [
  { id: "standard", label: "标准", hint: "标准字号与行距" },
  { id: "focus", label: "专注", hint: "随滚动突出当前段落" },
  { id: "spacious", label: "宽松", hint: "放大字号，增加行距" },
];

let unsavedMode: ReadingMode | null = null;

export function ReadingModeControls() {
  const [mode, setMode] = useState<ReadingMode>("standard");
  useFocusParagraph(mode === "focus");

  useLayoutEffect(() => {
    // Sync before paint: the head script may already have applied 专注 / 宽松.
    // A failed write still applies to the current document across article navigation.
    if (unsavedMode && document.documentElement.dataset.readingMode === unsavedMode) {
      setMode(unsavedMode);
      return;
    }
    unsavedMode = null;
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // Keep the mode already applied by the head script or the previous article.
      saved = document.documentElement.dataset.readingMode ?? null;
    }
    const initialMode = isReadingMode(saved) ? saved : "standard";
    setMode(initialMode);
    document.documentElement.dataset.readingMode = initialMode;
  }, []);

  function selectMode(nextMode: ReadingMode) {
    setMode(nextMode);
    document.documentElement.dataset.readingMode = nextMode;
    try {
      window.localStorage.setItem(STORAGE_KEY, nextMode);
      unsavedMode = null;
    } catch {
      unsavedMode = nextMode;
    }
  }

  return (
    <div className="print-hidden border-border-faint mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t pt-2">
      <span className="text-fg-secondary text-sm">阅读版式</span>
      <div role="group" aria-label="文章阅读模式" className="inline-flex flex-wrap gap-1">
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-label={`${item.label}阅读模式`}
            title={item.hint}
            aria-pressed={mode === item.id}
            onClick={() => selectMode(item.id)}
            className="text-fg-secondary hover:text-fg-primary aria-pressed:border-brass-ink aria-pressed:text-fg-primary min-h-11 min-w-12 border-b-2 border-transparent px-2.5 text-sm aria-pressed:font-semibold"
          >
            {item.label}
          </button>
        ))}
      </div>
      {mode !== "standard" && (
        <span className="text-fg-secondary text-sm" role="status">
          {MODES.find((item) => item.id === mode)?.hint}
        </span>
      )}
    </div>
  );
}
