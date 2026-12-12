"use client";

import { usePathname } from "next/navigation";
import {
  getSectionConfig,
  getSectionFromPath,
  getSectionRoute,
  tierFromRoutePath,
} from "@/subjects/physics/lib/section";
import { getViewMode } from "@/subjects/physics/lib/tier";
import type { TierCards } from "@/subjects/physics/lib/tier-card";
import type { TierExcerpts } from "./tier-excerpts";

// A leaf page (including handwritten/loading.tsx's children) may be streamed
// into a hidden React segment. The two section layouts render this sibling
// outside those boundaries, using the same synchronous route data as the HUD.
export function TierReading({ cards, excerpts }: { cards: TierCards; excerpts: TierExcerpts }) {
  const pathname = usePathname() ?? "";
  const tier = tierFromRoutePath(pathname);
  if (!tier) return null;
  const card = cards[tier];
  const excerpt = excerpts[tier];
  if (!card || !excerpt) return null;

  const fact = card.dataCards[0];
  const section = getSectionFromPath(pathname);
  const { tierOrder } = getSectionConfig(section);
  const view = getViewMode(pathname);
  const navLabel = section === "universe" ? "宇宙尺度" : "物理主题";

  return (
    <noscript>
      <style>{".physics-tier-interactive { display: none !important; }"}</style>
      <article data-tier-reading={tier} className="mx-auto max-w-3xl px-6 py-10 leading-relaxed">
        <h1 className="text-3xl font-semibold">{card.name.primary}</h1>
        <p className="text-fg-secondary mt-2">{card.tagline}</p>
        {fact && (
          <dl className="border-border-subtle my-6 border-l-2 pl-4">
            <dt className="text-fg-secondary text-sm">{fact.label}</dt>
            <dd>
              {fact.value}
              {excerpt.factHint && <span className="ml-2">{excerpt.factHint}</span>}
            </dd>
          </dl>
        )}
        <h2 className="mt-8 text-xl font-semibold">{excerpt.opening.heading}</h2>
        {excerpt.opening.body.map((paragraph) => (
          <p key={paragraph} className="mt-3">
            {paragraph}
          </p>
        ))}
        <h2 className="mt-8 text-xl font-semibold">深入阅读</h2>
        <ul className="mt-3 space-y-2">
          {excerpt.articles.map(({ href, title }) => (
            <li key={href}>
              <a href={href} className="text-accent-cool underline underline-offset-4">
                {title}
              </a>
            </li>
          ))}
        </ul>
        <nav aria-label={navLabel} className="border-border-subtle mt-8 border-t pt-6">
          <h2 className="text-xl font-semibold">{navLabel}</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
            {tierOrder.map((id) => (
              <li key={id}>
                {id === tier ? (
                  <span aria-current="page">{card.name.primary}</span>
                ) : (
                  <a
                    href={getSectionRoute(section, id, view)}
                    className="text-accent-cool underline underline-offset-4"
                  >
                    {cards[id]?.name.primary}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </noscript>
  );
}
