"use client";

import { clsx } from "clsx";
import { ALL_DOMAINS, DOMAIN_COLORS } from "../lib/constants";
import { DOMAIN_META } from "./detail-panel/constants";

const DOMAINS = ALL_DOMAINS.map((id) => ({
  id,
  label: DOMAIN_META[id].label,
  color: DOMAIN_COLORS[id],
}));

type DomainFiltersProps = {
  activeDomains: Set<string>;
  onDomainToggle: (domain: string) => void;
  isMobile?: boolean;
  showCloseButton?: boolean;
  closeButtonRef?: React.Ref<HTMLButtonElement>;
  onClose?: () => void;
};

export function DomainFilters({
  activeDomains,
  onDomainToggle,
  isMobile = false,
  showCloseButton = false,
  onClose,
  closeButtonRef,
}: DomainFiltersProps) {
  return (
    <div
      className={clsx(
        "flex items-center gap-1.5",
        isMobile
          ? "w-full max-w-full min-w-0 overflow-x-auto overscroll-x-contain pb-1"
          : "min-w-0 flex-wrap"
      )}
      data-testid="domain-filters"
    >
      {showCloseButton && onClose && (
        <button
          type="button"
          ref={closeButtonRef}
          onClick={onClose}
          className={clsx(
            "text-fg-muted hover:text-fg-primary/70 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors",
            isMobile && "bg-bg-floating sticky left-0 z-10"
          )}
          aria-label="收起筛选栏"
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-3.5 w-3.5"
          >
            <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
          </svg>
        </button>
      )}
      {DOMAINS.map((domain) => {
        const isActive = activeDomains.has(domain.id);
        const isLastActive = isActive && activeDomains.size === 1;
        return (
          <button
            key={domain.id}
            type="button"
            disabled={isLastActive}
            title={isLastActive ? "至少保留一个学科" : undefined}
            onClick={() => onDomainToggle(domain.id)}
            className={clsx(
              "flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium",
              "border transition-all duration-200",
              "focus-visible:outline-2 focus-visible:outline-offset-2",
              isActive
                ? "border-border-faint text-fg-primary"
                : "border-border-faint text-fg-muted hover:border-border-subtle hover:text-fg-primary"
            )}
            style={{
              background: isActive ? `${domain.color}20` : "transparent",
              outlineColor: domain.color,
            }}
            aria-pressed={isActive}
            aria-label={`${isActive ? "隐藏" : "显示"}${domain.label}领域`}
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full transition-opacity duration-200"
              style={{
                backgroundColor: domain.color,
                opacity: isActive ? 1 : 0.3,
              }}
            />
            <span className={isMobile ? "inline" : "hidden sm:inline"}>{domain.label}</span>
          </button>
        );
      })}
    </div>
  );
}
