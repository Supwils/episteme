"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/subjects/physics/lib/cn";
import { useTierCard } from "./TierRouteProvider";
import { getTierExperiment, getExperimentHref } from "@/subjects/physics/lib/experiments";
import { getSectionConfig, getSectionRoute } from "@/subjects/physics/lib/section";
import { getViewMode } from "@/subjects/physics/lib/tier";
import { useUiStore } from "@/subjects/physics/store/useUiStore";
import { useUniverseStore } from "@/subjects/physics/store/useUniverseStore";

/**
 * Reads its text from the cards the shell's server layout provides, not from
 * the tier's atlas chunk: the card has to be in the server HTML, and it must
 * neither suspend (hydration would wait for a lazy chunk) nor sit in a
 * Suspense boundary (React streams a boundary of this size as a hidden segment
 * instead of inline HTML).
 */
export function SubjectCard({ className }: { className?: string }) {
  const tier = useUniverseStore((state) => state.currentTier);
  const section = useUniverseStore((state) => state.section);
  const openPanel = useUiStore((state) => state.openPanel);
  const cfg = getSectionConfig(section);
  const meta = cfg.tiers[tier] ?? cfg.tiers[cfg.defaultTier]!;
  const content = useTierCard(tier);
  const experiment = getTierExperiment(tier);
  const otherView = getViewMode(usePathname() ?? "") === "3d" ? "handwritten" : "3d";

  return (
    <section className={cn("pointer-events-auto flex flex-col gap-3", className)}>
      <div>
        <h1 className="font-display text-fg-primary text-2xl leading-tight font-semibold md:text-[1.75rem]">
          {content?.name.primary ?? meta.shortLabel}
        </h1>
        <p lang="en" className="text-fg-muted mt-0.5 text-sm">
          {content?.name.latin ?? meta.label}
        </p>
      </div>

      {content?.tagline && <p className="text-fg-secondary text-sm">{content.tagline}</p>}
      {content?.whisper && (
        <p className="text-fg-secondary hidden text-sm leading-relaxed md:block">
          {content.whisper}
        </p>
      )}

      {content && content.dataCards.length > 0 && (
        <dl className="border-fg-disabled/30 hidden border-y py-2 md:block">
          {content.dataCards.map((card) => (
            <div key={card.label} className="flex items-baseline justify-between gap-4 py-1">
              <dt className="text-fg-muted shrink-0 text-sm">{card.label}</dt>
              <dd data-num className="text-fg-primary text-right text-sm">
                {card.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <div className="flex flex-wrap items-center gap-x-5">
        <button
          type="button"
          data-open-atlas
          data-atlas-tier={tier}
          disabled={!content}
          onClick={() => openPanel(tier)}
          className="border-fg-secondary text-fg-primary hover:border-accent-warm min-h-11 border px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40"
        >
          展开讲解
        </button>
        {section === "universe" && (
          <Link
            prefetch={false}
            href={getSectionRoute("universe", tier, otherView)}
            className="text-fg-secondary hover:text-fg-primary inline-flex min-h-11 items-center text-sm underline underline-offset-4"
          >
            {otherView === "3d" ? "看三维模型" : "看手绘图"}
          </Link>
        )}
        {experiment && (
          <Link
            prefetch={false}
            href={getExperimentHref(experiment.id)}
            className="text-fg-secondary hover:text-fg-primary inline-flex min-h-11 items-center text-sm underline underline-offset-4"
          >
            动手：{experiment.title}
          </Link>
        )}
      </div>
    </section>
  );
}
