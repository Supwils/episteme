import Link from "next/link";
import { PHYSICS_EXPERIMENTS, getExperimentHref } from "@/subjects/physics/lib/experiments";

export function PhysicsExperimentLinks({ articleSlug }: { articleSlug: string }) {
  const experiments = PHYSICS_EXPERIMENTS.filter(
    ({ reading }) => reading?.slug === articleSlug.normalize("NFC")
  );
  if (!experiments.length) return null;

  return (
    <nav
      aria-label="相关物理实验"
      className="border-fg-disabled/30 mb-6 flex flex-wrap gap-3 border-b pb-3"
    >
      {experiments.map(({ id, title }) => (
        <Link
          key={id}
          href={getExperimentHref(id)}
          className="text-accent-cool text-sm underline underline-offset-4"
        >
          打开{title}
        </Link>
      ))}
    </nav>
  );
}
