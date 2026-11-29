import Link from "next/link";
import { SpritePlate, SpriteSeal } from "@/components/design/SpriteSeal";
import { pigmentVar } from "@/lib/design/palette";
import { dailyReadingLabel, type DailyPick } from "@/lib/daily-display";

export function DailyKnowledgeCard({ pick }: { pick: DailyPick }) {
  const pigment = pigmentVar(pick.cluster);
  return (
    <article
      className="edition-feature"
      style={{ "--edition-pigment": pigment } as React.CSSProperties}
    >
      <Link href={pick.url} aria-labelledby="edition-lead-title" className="edition-feature__link">
        <div className="edition-feature__copy">
          <p className="edition-kicker">
            <SpriteSeal domain={pick.domain} size={24} color={pigment} />
            {pick.label}
            {pick.year !== undefined && (
              <span>· {pick.year < 0 ? `公元前 ${-pick.year}` : pick.year} 年</span>
            )}
          </p>
          <h2 id="edition-lead-title">{pick.title}</h2>
          <p className="edition-feature__summary">{pick.description}</p>
          <span className="edition-text-link" aria-hidden="true">
            {dailyReadingLabel(pick.url)} →
          </span>
        </div>
        <div className="edition-feature__art">
          <SpritePlate fit="meet" domain={pick.domain} accent={pigment} />
        </div>
      </Link>
    </article>
  );
}
