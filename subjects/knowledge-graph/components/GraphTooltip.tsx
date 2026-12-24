"use client";

import { memo, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { clsx } from "clsx";
import type { GraphNode } from "../data/types";
import { DOMAIN_COLORS, nodeTypeLabel, POINTER_X_VAR, POINTER_Y_VAR } from "../lib/constants";
import { DOMAIN_META, domainChipStyle } from "./detail-panel/constants";
import { GraphDescriptionsContext } from "../lib/graph-descriptions-context";

export type GraphTooltipProps = {
  node: GraphNode | null;
  /** A fixed viewport point, or null to follow the pointer. */
  position: { x: number; y: number } | null;
  connectedCount: number;
};

const OFFSET_X = 16;
const OFFSET_Y = 16;

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isMobile;
}

export const GraphTooltip = memo(function GraphTooltip({
  node,
  position,
  connectedCount,
}: GraphTooltipProps) {
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const descriptions = useContext(GraphDescriptionsContext);

  if (!node) return null;

  const typeLabel = nodeTypeLabel(node);
  const description = descriptions?.get(node.id) ?? node.description;
  const truncatedDesc = description.length > 80 ? description.slice(0, 80) + "…" : description;

  return (
    <AnimatePresence>
      {node ? (
        <motion.div
          key={node.id}
          role="tooltip"
          aria-label={`${node.label} 信息`}
          initial={{ opacity: 0, scale: 0.95, y: 4 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95, y: 4 }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.15, ease: "easeOut" }}
          className={clsx(
            "border-border-faint pointer-events-none z-[100] max-w-[300px] overflow-hidden rounded-lg border shadow-[0_12px_32px_-16px_rgba(0,0,0,0.4)]",
            isMobile ? "fixed top-3 left-1/2 -translate-x-1/2" : "fixed"
          )}
          style={
            isMobile
              ? {
                  background: "var(--color-bg-overlay)",
                  backdropFilter: "blur(20px) saturate(1.2)",
                  WebkitBackdropFilter: "blur(20px) saturate(1.2)",
                }
              : {
                  left: position
                    ? position.x + OFFSET_X
                    : `calc(var(${POINTER_X_VAR}, 0px) + ${OFFSET_X}px)`,
                  top: position
                    ? position.y + OFFSET_Y
                    : `calc(var(${POINTER_Y_VAR}, 0px) + ${OFFSET_Y}px)`,
                  background: "var(--color-bg-overlay)",
                  backdropFilter: "blur(20px) saturate(1.2)",
                  WebkitBackdropFilter: "blur(20px) saturate(1.2)",
                }
          }
        >
          <div
            className="flex flex-col gap-2 p-3"
            style={{ borderLeft: `3px solid ${DOMAIN_COLORS[node.domain]}` }}
          >
            {/* Domain badge */}
            <span
              className="text-fg-primary inline-flex w-fit items-center rounded border px-2 py-0.5 text-[0.6875rem]"
              style={domainChipStyle(node.domain)}
            >
              {DOMAIN_META[node.domain].label}
            </span>

            {/* Title */}
            <h4 className="text-fg-primary text-[1rem] leading-tight font-semibold">
              {node.label}
            </h4>

            {/* Type + era */}
            <div className="text-fg-muted flex flex-wrap items-center gap-2 text-xs">
              <span>{typeLabel}</span>
              {node.era ? (
                <>
                  <span aria-hidden className="text-fg-disabled">
                    ·
                  </span>
                  <span>{node.era}</span>
                </>
              ) : null}
              {connectedCount > 0 ? (
                <>
                  <span aria-hidden className="text-fg-disabled">
                    ·
                  </span>
                  <span>{connectedCount} 个关联</span>
                </>
              ) : null}
            </div>

            {/* Description preview */}
            {truncatedDesc ? (
              <p className="text-fg-secondary text-[0.8125rem] leading-relaxed">{truncatedDesc}</p>
            ) : null}

            {/* Click hint */}
            <span className="text-fg-muted mt-0.5 text-[0.6875rem]">点击查看详情</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
});
