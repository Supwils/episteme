"use client";

import { useId, useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import {
  DEFAULT_SIMULATION,
  ECONOMICS_SIMULATIONS,
  getSimulationHref,
  SIMULATION_QUERY,
  type EconomicsSimulationId,
} from "@/subjects/economics/lib/simulations";

const PRODUCT_EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

const loadingPlaceholder = (
  <div className="flex h-64 items-center justify-center" role="status">
    <span className="sr-only">正在加载模拟…</span>
    <div
      className="border-fg-muted h-6 w-6 rounded-full border-2 border-t-transparent motion-safe:animate-spin"
      aria-hidden="true"
    />
  </div>
);

const SupplyDemandSimulator = dynamic(
  () => import("./SupplyDemandSimulator").then((m) => m.SupplyDemandSimulator),
  { loading: () => loadingPlaceholder, ssr: false }
);
const PrisonersDilemma = dynamic(
  () => import("./PrisonersDilemma").then((m) => m.PrisonersDilemma),
  { loading: () => loadingPlaceholder, ssr: false }
);
const NashEquilibriumFinder = dynamic(
  () => import("./NashEquilibriumFinder").then((m) => m.NashEquilibriumFinder),
  { loading: () => loadingPlaceholder, ssr: false }
);
const LorenzGiniVisualizer = dynamic(
  () => import("./LorenzGiniVisualizer").then((m) => m.LorenzGiniVisualizer),
  { loading: () => loadingPlaceholder, ssr: false }
);
const AuctionSimulator = dynamic(
  () => import("./AuctionSimulator").then((m) => m.AuctionSimulator),
  { loading: () => loadingPlaceholder, ssr: false }
);
const YieldCurve = dynamic(
  () =>
    import("@/subjects/economics/components/visualizations/YieldCurve").then((m) => m.YieldCurve),
  { loading: () => loadingPlaceholder, ssr: false }
);
const PhillipsCurve = dynamic(
  () =>
    import("@/subjects/economics/components/visualizations/PhillipsCurve").then(
      (m) => m.PhillipsCurve
    ),
  { loading: () => loadingPlaceholder, ssr: false }
);
const CircularFlowDiagram = dynamic(
  () =>
    import("@/subjects/economics/components/visualizations/CircularFlowDiagram").then(
      (m) => m.CircularFlowDiagram
    ),
  { loading: () => loadingPlaceholder, ssr: false }
);
const InflationCalculator = dynamic(
  () =>
    import("@/subjects/economics/components/visualizations/InflationCalculator").then(
      (m) => m.InflationCalculator
    ),
  { loading: () => loadingPlaceholder, ssr: false }
);
const GameTheoryMatrix = dynamic(
  () =>
    import("@/subjects/economics/components/visualizations/GameTheoryMatrix").then(
      (m) => m.GameTheoryMatrix
    ),
  { loading: () => loadingPlaceholder, ssr: false }
);

const SIMULATORS: Record<EconomicsSimulationId, ComponentType> = {
  "supply-demand": SupplyDemandSimulator,
  "circular-flow": CircularFlowDiagram,
  "inflation-calculator": InflationCalculator,
  "game-theory": GameTheoryMatrix,
  "prisoners-dilemma": PrisonersDilemma,
  "nash-equilibrium": NashEquilibriumFinder,
  "lorenz-gini": LorenzGiniVisualizer,
  auction: AuctionSimulator,
  "yield-curve": YieldCurve,
  "phillips-curve": PhillipsCurve,
};

function SimulationTabs() {
  const params = useSearchParams();
  const requested = params?.get(SIMULATION_QUERY);
  const search = params?.toString();
  const activeIndex = Math.max(
    0,
    ECONOMICS_SIMULATIONS.findIndex(({ id }) => id === requested)
  );
  const [focusIndex, setFocusIndex] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const reducedMotion = usePrefersReducedMotion();

  function selectSimulation(id: EconomicsSimulationId) {
    const url = new URL(window.location.href);
    if (id === DEFAULT_SIMULATION) url.searchParams.delete(SIMULATION_QUERY);
    else url.searchParams.set(SIMULATION_QUERY, id);
    if (url.href !== window.location.href) window.history.replaceState(null, "", url);
  }

  function moveTabFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const lastIndex = ECONOMICS_SIMULATIONS.length - 1;
    let next;
    switch (event.key) {
      case "ArrowRight":
        next = index === lastIndex ? 0 : index + 1;
        break;
      case "ArrowLeft":
        next = index === 0 ? lastIndex : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = lastIndex;
        break;
      default:
        return;
    }
    event.preventDefault();
    // Moving focus should not download a simulation before the reader selects it.
    tabRefs.current[next]?.focus();
  }

  return (
    <>
      <noscript>
        <style>{`.economics-simulation-controls { display: none; }`}</style>
        <nav aria-label="经济学模拟" className="mb-8 flex flex-wrap gap-2">
          {ECONOMICS_SIMULATIONS.map(({ id, label }, index) => (
            <a
              key={id}
              href={getSimulationHref(id, search)}
              aria-current={index === activeIndex ? "page" : undefined}
              className="sim-button aria-[current=page]:border-accent-gold/50 aria-[current=page]:bg-accent-gold/20"
            >
              {label}
            </a>
          ))}
        </nav>
      </noscript>
      <div
        role="tablist"
        aria-label="经济学模拟"
        className="economics-simulation-controls mb-8 flex flex-wrap gap-2"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocusIndex(null);
        }}
      >
        {ECONOMICS_SIMULATIONS.map((sim, index) => (
          <button
            key={sim.id}
            ref={(button) => {
              tabRefs.current[index] = button;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${sim.id}`}
            aria-controls={`${baseId}-panel-${sim.id}`}
            aria-selected={activeIndex === index}
            tabIndex={(focusIndex ?? activeIndex) === index ? 0 : -1}
            onFocus={() => setFocusIndex(index)}
            onKeyDown={(event) => moveTabFocus(event, index)}
            onClick={() => {
              setFocusIndex(index);
              selectSimulation(sim.id);
            }}
            className={`sim-button ${activeIndex === index ? "!bg-accent-gold/20 !border-accent-gold/50" : ""}`}
          >
            {sim.label}
          </button>
        ))}
      </div>

      {ECONOMICS_SIMULATIONS.map(({ id, label, summary, reading }, index) => {
        const selected = activeIndex === index;
        const Simulator = SIMULATORS[id];
        return (
          <div
            key={id}
            role="tabpanel"
            id={`${baseId}-panel-${id}`}
            aria-labelledby={`${baseId}-tab-${id}`}
            hidden={!selected}
            tabIndex={selected ? 0 : undefined}
          >
            {selected && (
              <>
                <noscript>
                  <h2 className="font-display text-fg-primary text-2xl">{label}</h2>
                  <p className="text-fg-secondary mt-2 text-sm">{summary}</p>
                </noscript>
                <motion.div
                  className="economics-simulation-controls"
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.3, ease: PRODUCT_EASE }}
                >
                  <Simulator />
                </motion.div>
                <div className="border-border-faint mt-6 border-t pt-3 text-sm">
                  <Link
                    href={reading.path}
                    className="text-accent-gold underline underline-offset-4"
                  >
                    延伸阅读 · {reading.title}
                  </Link>
                </div>
              </>
            )}
          </div>
        );
      })}
    </>
  );
}

export default function SimulationsClient() {
  return (
    <div className="w-full px-6 py-16 sm:px-10 lg:px-16">
      <header className="mb-12">
        <p className="text-fg-muted mb-3 font-mono text-[10px] tracking-[0.42em] uppercase">
          economics / simulations
        </p>
        <h1 className="font-display text-fg-primary text-[2.4rem] leading-tight tracking-tight md:text-[3.2rem]">
          互动<em className="text-accent-gold italic"> 模拟</em>
        </h1>
        <p className="text-fg-secondary mt-3 max-w-xl text-sm leading-relaxed">
          通过交互式模拟深入理解经济学与博弈论的核心概念
        </p>
      </header>
      <SimulationTabs />
    </div>
  );
}
