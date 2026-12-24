"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import type { KnowledgeLevel } from "@/lib/knowledge-levels";
import { ALL_DOMAINS, DOMAIN_COLORS, NODE_TYPE_LABELS } from "../lib/constants";
import { DOMAIN_META } from "./detail-panel/constants";

export type GraphLegendProps = {
  nodeCounts: Record<string, number>;
  edgeCounts: Record<string, number>;
  knowledgeLevel?: KnowledgeLevel | null;
  targetNodeCount?: number;
};

// Built from the filter bar's sources, so every domain drawn on the canvas has
// an entry and the entries add up to the node total below.
const DOMAIN_ITEMS = ALL_DOMAINS.map((id) => ({
  id,
  label: DOMAIN_META[id].label,
  color: DOMAIN_COLORS[id],
}));

// Node type sets only a node's size on the canvas, never its colour, so this
// row is a count by type with a neutral marker. It lists the largest types and
// folds the rest into one entry, so the row adds up to the node total too.
const NODE_TYPE_IDS = Object.keys(NODE_TYPE_LABELS) as Array<keyof typeof NODE_TYPE_LABELS>;
const TYPE_ROW_LIMIT = 8;

function typeRow(nodeCounts: Record<string, number>) {
  const present = NODE_TYPE_IDS.map((id) => ({
    id,
    label: NODE_TYPE_LABELS[id],
    count: nodeCounts[id] ?? 0,
  }))
    .filter((type) => type.count > 0)
    .sort((a, b) => b.count - a.count);
  const rest = present.slice(TYPE_ROW_LIMIT);
  return {
    shown: present.slice(0, TYPE_ROW_LIMIT),
    restKinds: rest.length,
    restCount: rest.reduce((sum, type) => sum + type.count, 0),
  };
}

export function GraphLegend({
  nodeCounts,
  edgeCounts,
  knowledgeLevel,
  targetNodeCount = 0,
}: GraphLegendProps) {
  const reducedMotion = usePrefersReducedMotion();
  const totalNodes = ALL_DOMAINS.reduce((sum, domain) => sum + (nodeCounts[domain] ?? 0), 0);
  const totalEdges = Object.values(edgeCounts).reduce((sum, n) => sum + n, 0);
  const types = typeRow(nodeCounts);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.3, ease: "easeOut" }}
      className="border-border-faint bg-bg-floating/80 inline-flex flex-col gap-2.5 rounded-xl border px-4 py-3 shadow-[0_4px_24px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.03)] backdrop-blur-xl"
      role="region"
      aria-label="图谱图例"
    >
      {/* Domain row */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        {DOMAIN_ITEMS.map((domain) => (
          <div
            key={domain.id}
            className="flex items-center gap-1.5"
            title={`${domain.label}: ${nodeCounts[domain.id] ?? 0} 个节点`}
          >
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: domain.color }}
            />
            <span className="text-fg-muted text-[0.7rem]">{domain.label}</span>
            {(nodeCounts[domain.id] ?? 0) > 0 && (
              <span className="text-fg-muted text-[0.6rem] tabular-nums">
                {nodeCounts[domain.id]}
              </span>
            )}
          </div>
        ))}
      </div>

      {types.shown.length > 0 && (
        <>
          <div className="h-px bg-[var(--hover-bg)]" aria-hidden="true" />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5" data-legend-row="types">
            {types.shown.map((type) => (
              <div
                key={type.id}
                className="flex items-center gap-1.5"
                title={`${type.label}: ${type.count} 个节点`}
              >
                <span className="border-fg-muted h-2 w-2 shrink-0 rounded-full border" />
                <span className="text-fg-muted text-[0.7rem]">{type.label}</span>
                <span className="text-fg-muted text-[0.6rem] tabular-nums">{type.count}</span>
              </div>
            ))}
            {types.restCount > 0 && (
              <div
                className="flex items-center gap-1.5"
                title={`其余 ${types.restKinds} 种类型: ${types.restCount} 个节点`}
              >
                <span className="text-fg-muted text-[0.7rem]">其他</span>
                <span className="text-fg-muted text-[0.6rem] tabular-nums">{types.restCount}</span>
              </div>
            )}
          </div>
        </>
      )}

      {/* Stats summary */}
      {(totalNodes > 0 || totalEdges > 0) && (
        <>
          <div className="h-px bg-[var(--hover-bg)]" aria-hidden="true" />
          <div className="text-fg-muted flex items-center gap-3 text-[0.6rem]">
            {totalNodes > 0 && <span>{totalNodes} 个节点</span>}
            {totalEdges > 0 && <span>{totalEdges} 条关系</span>}
            {knowledgeLevel ? (
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full border border-amber-400" aria-hidden="true" />
                L{knowledgeLevel} 目标 {targetNodeCount} · 前置 {totalNodes - targetNodeCount}
              </span>
            ) : null}
          </div>
        </>
      )}
    </motion.div>
  );
}
