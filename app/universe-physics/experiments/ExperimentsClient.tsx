"use client";

import { useEffect, useRef, type ComponentType } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { cn } from "@/subjects/physics/lib/cn";
import {
  EXPERIMENT_QUERY,
  PHYSICS_EXPERIMENTS,
  getExperimentHref,
  getPhysicsReadingHref,
  type PhysicsExperimentId,
} from "@/subjects/physics/lib/experiments";

const experimentLoading = (
  <div className="text-fg-muted flex h-64 items-center justify-center text-sm" role="status">
    正在加载实验…
  </div>
);

const MillersUrey = dynamic(
  () => import("@/subjects/physics/components/experiments/MillersUrey").then((m) => m.MillersUrey),
  { ssr: false, loading: () => experimentLoading }
);
const DoubleSlit = dynamic(
  () => import("@/subjects/physics/components/experiments/DoubleSlit").then((m) => m.DoubleSlit),
  { ssr: false, loading: () => experimentLoading }
);
const GalileosRamp = dynamic(
  () =>
    import("@/subjects/physics/components/experiments/GalileosRamp").then((m) => m.GalileosRamp),
  { ssr: false, loading: () => experimentLoading }
);
const RutherfordScattering = dynamic(
  () =>
    import("@/subjects/physics/components/experiments/RutherfordScattering").then(
      (m) => m.RutherfordScattering
    ),
  { ssr: false, loading: () => experimentLoading }
);
const CavendishExperiment = dynamic(
  () =>
    import("@/subjects/physics/components/experiments/CavendishExperiment").then(
      (m) => m.CavendishExperiment
    ),
  { ssr: false, loading: () => experimentLoading }
);
const PendulumWave = dynamic(
  () =>
    import("@/subjects/physics/components/experiments/PendulumWave").then((m) => m.PendulumWave),
  { ssr: false, loading: () => experimentLoading }
);
const BlackHoleAccretion = dynamic(
  () =>
    import("@/subjects/physics/components/experiments/BlackHoleAccretion").then(
      (m) => m.BlackHoleAccretion
    ),
  { ssr: false, loading: () => experimentLoading }
);
const WaveInterference = dynamic(
  () =>
    import("@/subjects/physics/components/experiments/WaveInterference").then(
      (m) => m.WaveInterference
    ),
  { ssr: false, loading: () => experimentLoading }
);
const ThermodynamicCycles = dynamic(
  () =>
    import("@/subjects/physics/components/visualizations/ThermodynamicCycles").then(
      (m) => m.ThermodynamicCycles
    ),
  { ssr: false, loading: () => experimentLoading }
);
const LensOptics = dynamic(
  () => import("@/subjects/physics/components/visualizations/LensOptics").then((m) => m.LensOptics),
  { ssr: false, loading: () => experimentLoading }
);
const CircuitBuilder = dynamic(
  () =>
    import("@/subjects/physics/components/visualizations/CircuitBuilder").then(
      (m) => m.CircuitBuilder
    ),
  { ssr: false, loading: () => experimentLoading }
);

const ForceDiagram = dynamic(
  () =>
    import("@/subjects/physics/components/visualizations/ForceDiagram").then((m) => m.ForceDiagram),
  { ssr: false, loading: () => experimentLoading }
);
const WaveVisualizer = dynamic(
  () =>
    import("@/subjects/physics/components/visualizations/WaveVisualizer").then(
      (m) => m.WaveVisualizer
    ),
  { ssr: false, loading: () => experimentLoading }
);

const EXPERIMENT_COMPONENTS: Record<PhysicsExperimentId, ComponentType> = {
  "miller-urey": MillersUrey,
  "double-slit": DoubleSlit,
  "galileos-ramp": GalileosRamp,
  rutherford: RutherfordScattering,
  cavendish: CavendishExperiment,
  "pendulum-wave": PendulumWave,
  "black-hole-accretion": BlackHoleAccretion,
  "wave-interference": WaveInterference,
  "thermodynamic-cycles": ThermodynamicCycles,
  "lens-optics": LensOptics,
  "circuit-builder": CircuitBuilder,
  "force-diagram": ForceDiagram,
  "wave-visualizer": WaveVisualizer,
};

function ExperimentList({ search = "" }: { search?: string }) {
  return (
    <ul aria-label="实验列表" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {PHYSICS_EXPERIMENTS.map((experiment) => (
        <li key={experiment.id}>
          <Link
            id={`experiment-card-${experiment.id}`}
            href={getExperimentHref(experiment.id, search)}
            prefetch={false}
            scroll={false}
            aria-labelledby={`experiment-title-${experiment.id}`}
            aria-describedby={`experiment-summary-${experiment.id}`}
            className={cn(
              "group border-fg-disabled/30 bg-bg-panel/50 flex h-full flex-col rounded-xl border p-5 text-left motion-safe:transition-colors",
              "hover:border-accent-cool/40 hover:bg-bg-panel/80",
              "focus-visible:ring-accent-cool focus-visible:ring-offset-bg-deep focus-visible:ring-2 focus-visible:ring-offset-2"
            )}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="bg-accent-cool/10 text-accent-cool rounded-full px-2.5 py-0.5 text-xs">
                {experiment.field}
              </span>
              <span className="text-fg-muted font-mono text-xs">{experiment.year}</span>
            </div>
            <h2
              id={`experiment-title-${experiment.id}`}
              className="text-fg-primary group-hover:text-accent-cool text-lg font-medium motion-safe:transition-colors"
            >
              {experiment.title}
            </h2>
            <p className="text-fg-muted mt-1 text-xs">{experiment.subtitle}</p>
            <p
              id={`experiment-summary-${experiment.id}`}
              className="text-fg-secondary mt-3 flex-1 text-sm leading-relaxed"
            >
              {experiment.description}
            </p>
            <div
              aria-hidden="true"
              className="text-accent-cool mt-4 flex items-center gap-1 text-xs"
            >
              打开实验
              <svg
                className="h-3 w-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ExperimentSelection() {
  const params = useSearchParams();
  const search = params?.toString() ?? "";
  const requested = params?.get(EXPERIMENT_QUERY);
  const experiment = PHYSICS_EXPERIMENTS.find(({ id }) => id === requested);
  const activeId = experiment?.id;
  const previousId = useRef(activeId);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const previous = previousId.current;
    if (activeId === previous) return;
    previousId.current = activeId;
    if (activeId) headingRef.current?.focus();
    else document.getElementById(`experiment-card-${previous}`)?.focus();
  }, [activeId]);

  if (!experiment) return <ExperimentList search={search} />;

  const ActiveComponent = EXPERIMENT_COMPONENTS[experiment.id];
  return (
    <section aria-labelledby="active-experiment-title">
      <Link
        href={getExperimentHref(undefined, search)}
        prefetch={false}
        scroll={false}
        className="text-fg-secondary hover:text-fg-primary mb-6 inline-flex min-h-11 items-center gap-2 text-sm motion-safe:transition-colors"
      >
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        返回实验列表
      </Link>

      <h2
        ref={headingRef}
        id="active-experiment-title"
        tabIndex={-1}
        className="font-display text-fg-primary scroll-mt-24 text-2xl font-semibold focus:outline-none"
      >
        {experiment.title}
      </h2>
      <p className="text-fg-secondary mt-1 mb-6 text-sm">{experiment.description}</p>

      <noscript>
        <style>{`.physics-experiment-controls { display: none; }`}</style>
        <p className="text-fg-secondary text-sm">启用 JavaScript 后即可操作实验模型。</p>
      </noscript>
      <div className="physics-experiment-controls border-fg-disabled/30 bg-bg-panel/30 rounded-2xl border p-4 sm:p-6">
        <ActiveComponent key={experiment.id} />
      </div>
      {experiment.reading && (
        <Link
          href={getPhysicsReadingHref(experiment.reading.slug)}
          className="text-accent-cool mt-5 inline-block text-sm underline underline-offset-4"
        >
          延伸阅读 · {experiment.reading.title}
        </Link>
      )}
    </section>
  );
}

export default function ExperimentsClient() {
  return (
    <div className="bg-bg-deep min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Sub-nav */}
        <nav className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/universe-physics/universe/observable"
            className="text-fg-muted hover:text-fg-secondary flex items-center gap-2 text-xs transition-colors"
          >
            <svg
              className="h-3 w-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            宇宙地图
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/universe-physics/universe/observable"
              className="text-fg-muted hover:text-fg-secondary font-mono text-[10px] tracking-[0.2em] uppercase transition-colors"
            >
              UNIVERSE
            </Link>
            <span className="text-fg-disabled">·</span>
            <Link
              href="/universe-physics/physics/classical-mechanics"
              className="text-fg-muted hover:text-fg-secondary font-mono text-[10px] tracking-[0.2em] uppercase transition-colors"
            >
              PHYSICS
            </Link>
            <span className="text-fg-disabled">·</span>
            <span className="text-accent-cool font-mono text-[10px] tracking-[0.2em] uppercase">
              EXPERIMENTS
            </span>
          </div>
        </nav>

        <header className="mb-10 text-center">
          <h1 className="font-display text-fg-primary text-3xl font-semibold sm:text-4xl">
            交互实验与物理模型
          </h1>
          <p className="text-fg-secondary mt-3 text-sm sm:text-base">
            通过交互演示，探索科学实验与理想模型的联系
          </p>
        </header>

        <ExperimentSelection />
      </div>
    </div>
  );
}
