"use client";

import type { ComponentType } from "react";
import dynamic from "next/dynamic";
import type { InteractiveExperimentSlug } from "./experiment-slugs";

const TrolleyProblem = dynamic(
  () => import("@/subjects/philosophy/components/experiments/TrolleyProblem")
);
const PlatosCave = dynamic(() => import("@/subjects/philosophy/components/experiments/PlatosCave"));
const ChineseRoom = dynamic(
  () => import("@/subjects/philosophy/components/experiments/ChineseRoom")
);
const ExperienceMachine = dynamic(
  () => import("@/subjects/philosophy/components/experiments/ExperienceMachine")
);
const VeilOfIgnorance = dynamic(
  () => import("@/subjects/philosophy/components/experiments/VeilOfIgnorance")
);
const ShipOfTheseus = dynamic(
  () => import("@/subjects/philosophy/components/experiments/ShipOfTheseus")
);
const BuridansAss = dynamic(
  () => import("@/subjects/philosophy/components/experiments/BuridansAss")
);

const EXPERIMENTS: Record<InteractiveExperimentSlug, ComponentType> = {
  "trolley-problem": TrolleyProblem,
  "platos-cave": PlatosCave,
  "chinese-room": ChineseRoom,
  "experience-machine": ExperienceMachine,
  "veil-of-ignorance": VeilOfIgnorance,
  "ship-of-theseus": ShipOfTheseus,
  "buridans-ass": BuridansAss,
};

export default function InteractiveExperimentClient({ slug }: { slug: InteractiveExperimentSlug }) {
  const Experiment = EXPERIMENTS[slug];
  return <Experiment />;
}
