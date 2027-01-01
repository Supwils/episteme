"use client";

import { useLayoutEffect, useState } from "react";
import { requestSearch } from "./search/open-request";
import { preloadSearch } from "./SearchLauncher";

function searchShortcutLabel(): string {
  const platform = `${navigator.platform} ${navigator.userAgent}`;
  return /Mac|iPhone|iPad|iPod/i.test(platform) ? "⌘K" : "Ctrl+K";
}

/** `wide` draws the button as the search field it opens; otherwise it is an icon and a word. */
export function SearchTrigger({ wide = false }: { wide?: boolean }) {
  const [shortcut, setShortcut] = useState("⌘K");
  useLayoutEffect(() => {
    setShortcut(searchShortcutLabel());
  }, []);

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    event.currentTarget.focus({ preventScroll: true });
    requestSearch();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      onPointerEnter={preloadSearch}
      onFocus={preloadSearch}
      className="gs-trigger"
      data-wide={wide || undefined}
      aria-label="打开搜索（⌘K / Ctrl+K）"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="9" cy="9" r="6" />
        <path d="m14 14 4.5 4.5" />
      </svg>
      <span className="gs-trigger-label">{wide ? "搜索文章、概念、人物" : "搜索"}</span>
      <kbd className="gs-trigger-kbd">{shortcut}</kbd>
    </button>
  );
}
