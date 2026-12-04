"use client";

import { clsx } from "clsx";
import { availableScientistArticleHref } from "@/lib/scientist-article-href";
import type { GraphNode } from "../../data/types";
import { DOMAIN_META, resolveNodeUrl } from "./constants";
import { Reveal } from "./Reveal";

type NodeActionsProps = {
  node: GraphNode;
};

const LIFE_SCIENCE_CATALOGS = {
  species: { href: "/life-science/species", label: "浏览物种图鉴" },
  extinction: { href: "/life-science/extinctions", label: "浏览大灭绝纪事" },
};

export function NodeActions({ node }: NodeActionsProps) {
  const articleHref = availableScientistArticleHref(resolveNodeUrl(node));
  const catalog =
    node.domain === "life-science" && (node.type === "species" || node.type === "extinction")
      ? LIFE_SCIENCE_CATALOGS[node.type]
      : null;
  const link = articleHref ? { href: articleHref, label: "查看详情" } : catalog;
  if (!link) return null;

  const meta = DOMAIN_META[node.domain];

  return (
    <Reveal>
      <a
        href={link.href}
        className={clsx(
          "inline-flex w-fit items-center gap-2 rounded-lg border px-4 py-2.5 text-[13px] font-medium transition-all duration-200",
          meta.border,
          meta.bg,
          "text-fg-primary",
          "hover:bg-[var(--hover-bg)]"
        )}
      >
        {link.label}
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-3.5"
        >
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </a>
    </Reveal>
  );
}
