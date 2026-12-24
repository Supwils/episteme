"use client";

import { clsx } from "clsx";

type CrossDomainToggleProps = {
  active: boolean;
  onToggle: () => void;
  isMobile?: boolean;
};

// Toggles "only cross-domain edges": hides every same-domain link so the graph
// becomes a pure interdisciplinary map — visual proof that knowledge is one web.
export function CrossDomainToggle({ active, onToggle, isMobile = false }: CrossDomainToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={clsx(
        "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium",
        "border transition-all duration-200",
        "focus-visible:outline-accent-gold focus-visible:outline-2 focus-visible:outline-offset-2",
        active
          ? "border-accent-gold/40 bg-accent-gold/10 text-accent-gold"
          : "border-border-faint text-fg-muted hover:border-border-subtle hover:text-fg-primary"
      )}
      aria-pressed={active}
      aria-label={active ? "显示全部连接" : "只看跨学科连接"}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-3.5 w-3.5"
      >
        <circle cx="3.5" cy="8" r="2" />
        <circle cx="12.5" cy="8" r="2" />
        <path d="M5.5 8h5" strokeLinecap="round" strokeDasharray="1.5 1.5" />
      </svg>
      <span className={isMobile ? "inline" : "hidden sm:inline"}>跨域桥</span>
    </button>
  );
}
