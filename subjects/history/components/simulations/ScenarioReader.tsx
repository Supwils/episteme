"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { getHistorySimulationHref, type HistoryScenarioId } from "./catalog";

export interface ScenarioEvidence {
  time: string;
  fact: string;
  source: { label: string; url: string };
}

export interface ScenarioBranch {
  id: string;
  title: string;
  premise: string;
  steps: readonly { title: string; reasoning: string }[];
  limit: string;
}

export interface HistoryScenarioDetail {
  id: HistoryScenarioId;
  evidence: readonly ScenarioEvidence[];
  branches: readonly ScenarioBranch[];
  question: string;
}

export interface ScenarioRouteProps {
  branch: string | null;
  search: string;
}

export function ScenarioReader({
  scenario,
  branch,
  search,
}: ScenarioRouteProps & { scenario: HistoryScenarioDetail }) {
  const active = scenario.branches.find(({ id }) => id === branch);
  const activeId = active?.id;
  const priorBranch = useRef(activeId);
  const branchHeading = useRef<HTMLHeadingElement>(null);
  const headingId = useId();

  useEffect(() => {
    const previous = priorBranch.current;
    if (activeId === previous) return;
    priorBranch.current = activeId;
    if (activeId) {
      branchHeading.current?.focus({ preventScroll: true });
      branchHeading.current?.scrollIntoView({ block: "start", behavior: "instant" });
    } else {
      document.getElementById(`scenario-branch-${previous}`)?.focus();
    }
  }, [activeId]);

  return (
    <div className="sim-scenario-layout">
      <section className="sim-scenario-panel" aria-labelledby={`${headingId}-facts`}>
        <h2 id={`${headingId}-facts`} className="sim-scenario-heading">
          史实与来源
        </h2>
        <ol className="sim-scenario-facts" role="list">
          {scenario.evidence.map(({ time, fact, source }) => (
            <li key={time}>
              <p className="sim-scenario-time">{time}</p>
              <p>{fact}</p>
              <a href={source.url} className="sim-scenario-source">
                {source.label}
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="sim-scenario-panel" aria-labelledby={`${headingId}-branches`}>
        <h2 id={`${headingId}-branches`} className="sim-scenario-heading">
          改变一个条件
        </h2>
        <p className="sim-scenario-question">{scenario.question}</p>
        <nav aria-label="推演分支" className="sim-choice-grid">
          {scenario.branches.map(({ id, title, premise }) => (
            <Link
              key={id}
              id={`scenario-branch-${id}`}
              href={getHistorySimulationHref(scenario.id, id, search)}
              scroll={false}
              prefetch={false}
              aria-current={active?.id === id ? "true" : undefined}
              aria-labelledby={`scenario-branch-title-${id}`}
              aria-describedby={`scenario-branch-premise-${id}`}
              className="sim-choice-card"
            >
              <span id={`scenario-branch-title-${id}`} className="sim-choice-label">
                {title}
              </span>
              <span id={`scenario-branch-premise-${id}`} className="sim-choice-desc">
                {premise}
              </span>
            </Link>
          ))}
        </nav>

        {active && (
          <section className="sim-branch-result" aria-labelledby={`${headingId}-result`}>
            <h3
              id={`${headingId}-result`}
              ref={branchHeading}
              tabIndex={-1}
              className="sim-scenario-heading"
            >
              假设推演 · {active.title}
            </h3>
            <ol className="sim-timeline" role="list">
              {active.steps.map(({ title, reasoning }) => (
                <li key={title} className="sim-timeline-item">
                  <span className="sim-timeline-dot" aria-hidden="true" />
                  <div className="sim-timeline-content">
                    <h4 className="sim-timeline-year">{title}</h4>
                    <p className="sim-timeline-event">{reasoning}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="sim-branch-limit">
              <h4>推演在哪一步最不确定？</h4>
              <p>{active.limit}</p>
            </div>
          </section>
        )}
      </section>
    </div>
  );
}
