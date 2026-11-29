"use client";

import Link from "next/link";
import { useState } from "react";
import { SpriteSeal } from "@/components/design/SpriteSeal";
import { pigmentVar } from "@/lib/design/palette";
import { DOMAIN_CLUSTERS, type DomainClusterId } from "@/lib/domain-clusters";
import type { DailyPick } from "@/lib/daily-display";

export function DailyDomainGrid({ picks }: { picks: DailyPick[] }) {
  const [selected, setSelected] = useState<DomainClusterId | "all">("all");
  const groups = DOMAIN_CLUSTERS.filter((group) => picks.some((pick) => pick.cluster === group.id));
  const cluster = groups.some((group) => group.id === selected) ? selected : "all";
  const visible = cluster === "all" ? picks : picks.filter((pick) => pick.cluster === cluster);

  return (
    <section id="daily-picks" className="edition-index" aria-labelledby="daily-picks-title">
      <div className="edition-section-head">
        <h2 id="daily-picks-title">按学科选读</h2>
        <span aria-live="polite" aria-atomic="true">
          {visible.length} 篇
        </span>
      </div>
      <div role="group" aria-label="筛选每日选读" className="edition-filters">
        <button type="button" aria-pressed={cluster === "all"} onClick={() => setSelected("all")}>
          全部
        </button>
        {groups.map((group) => (
          <button
            key={group.id}
            type="button"
            aria-pressed={cluster === group.id}
            onClick={() => setSelected(group.id)}
          >
            {group.label}
          </button>
        ))}
      </div>
      <ul className="edition-entries">
        {visible.map((pick) => (
          <li key={`${pick.domain}:${pick.title}:${pick.year ?? ""}`}>
            <Link href={pick.url} prefetch={false}>
              <div className="edition-entry__identity">
                <SpriteSeal domain={pick.domain} size={24} color={pigmentVar(pick.cluster)} />
                {pick.label}
                {pick.year !== undefined && (
                  <span>· {pick.year < 0 ? `公元前 ${-pick.year}` : pick.year} 年</span>
                )}
              </div>
              <h3>{pick.title}</h3>
              <p>{pick.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
