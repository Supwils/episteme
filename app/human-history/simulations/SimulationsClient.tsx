"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  lazy,
  useEffect,
  useRef,
  type ComponentType,
  type LazyExoticComponent,
  type ReactNode,
} from "react";
import {
  getHistorySimulationHref,
  HISTORY_SCENARIOS,
  type HistoryScenarioId,
} from "@/subjects/history/components/simulations/catalog";
import type { ScenarioRouteProps } from "@/subjects/history/components/simulations/ScenarioReader";

const scenarioReaders: Record<
  HistoryScenarioId,
  LazyExoticComponent<ComponentType<ScenarioRouteProps>>
> = {
  "no-columbus": lazy(() => import("@/subjects/history/components/simulations/WhatIfNoColumbus")),
  "greece-falls": lazy(() => import("@/subjects/history/components/simulations/WhatIfGreeceFalls")),
  "printing-never": lazy(
    () => import("@/subjects/history/components/simulations/WhatIfPrintingNever")
  ),
  "wwi-averted": lazy(() => import("@/subjects/history/components/simulations/WhatIfWWIAverted")),
  "internet-delayed": lazy(
    () => import("@/subjects/history/components/simulations/WhatIfInternetDelayed")
  ),
};

function ScenarioCatalog({ header, search }: { header: ReactNode; search: string }) {
  return (
    <>
      {header}
      <ul className="sim-gallery-grid" aria-label="历史模拟场景">
        {HISTORY_SCENARIOS.map(({ id, title, year, tagline }) => (
          <li key={id}>
            <Link
              id={`history-scenario-${id}`}
              href={getHistorySimulationHref(id, undefined, search)}
              className="sim-gallery-card"
              aria-labelledby={`history-scenario-title-${id}`}
              aria-describedby={`history-scenario-desc-${id}`}
              prefetch={false}
              scroll={false}
            >
              <span className="sim-gallery-card-year">{year}</span>
              <h2 id={`history-scenario-title-${id}`} className="sim-gallery-card-title">
                {title}
              </h2>
              <p id={`history-scenario-desc-${id}`} className="sim-gallery-card-tagline">
                {tagline}
              </p>
              <span className="sim-gallery-card-cta" aria-hidden="true">
                打开场景 →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function ScenarioSelection({ catalogHeader }: { catalogHeader: ReactNode }) {
  const params = useSearchParams();
  const search = params?.toString() ?? "";
  const scenario = HISTORY_SCENARIOS.find(({ id }) => id === params?.get("sim"));
  const id = scenario?.id;
  const previousId = useRef(id);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const previous = previousId.current;
    if (id === previous) return;
    previousId.current = id;
    if (id) heading.current?.focus();
    else document.getElementById(`history-scenario-${previous}`)?.focus();
  }, [id]);

  if (!scenario) return <ScenarioCatalog header={catalogHeader} search={search} />;

  const Scenario = scenarioReaders[scenario.id];
  return (
    <article aria-labelledby="history-scenario-heading">
      <Link
        href={getHistorySimulationHref(undefined, undefined, search)}
        className="sim-gallery-back"
        prefetch={false}
        scroll={false}
      >
        <span aria-hidden="true">←</span> 场景列表
      </Link>
      <header className="sim-gallery-header">
        <p className="sim-gallery-card-year">{scenario.year}</p>
        <h1 id="history-scenario-heading" className="sim-gallery-title" ref={heading} tabIndex={-1}>
          {scenario.title}
        </h1>
        <p className="sim-gallery-desc">{scenario.tagline}</p>
      </header>
      <Scenario key={scenario.id} branch={params?.get("branch") ?? null} search={search} />
    </article>
  );
}

/** The subject trail in the header is server-only, so the page renders it and passes it in. */
export default function SimulationsClient({ catalogHeader }: { catalogHeader: ReactNode }) {
  return (
    <div className="sim-gallery">
      <ScenarioSelection catalogHeader={catalogHeader} />
    </div>
  );
}
