import Link from "next/link";
import { ECONOMICS_SIMULATIONS, getSimulationHref } from "@/subjects/economics/lib/simulations";

export function EconomicsSimulationLinks({ articlePath }: { articlePath: string }) {
  const simulations = ECONOMICS_SIMULATIONS.filter(({ reading }) => reading.path === articlePath);
  if (!simulations.length) return null;

  return (
    <nav
      aria-label="相关互动模拟"
      className="border-border-faint mb-6 flex flex-wrap gap-3 border-b pb-3"
    >
      {simulations.map(({ id, label }) => (
        <Link
          key={id}
          href={getSimulationHref(id)}
          className="text-accent-gold text-sm underline underline-offset-4"
        >
          打开{label}
        </Link>
      ))}
    </nav>
  );
}
