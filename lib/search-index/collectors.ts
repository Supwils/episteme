import { indexPhysics } from "./physics-index";
import { indexHistory } from "./history-index";
import { indexPhilosophy } from "./philosophy-index";
import { indexLifeScience } from "./life-science-index";
import { indexEconomics } from "./economics-index";
import { indexPsychology } from "./psychology-index";
import { indexCosmology } from "./cosmology-index";
import { indexCuriosities } from "./curiosities-index";
import { indexLabs } from "./lab-index";

async function physicsDocuments() {
  const [cosmos, physics, experiments, knowledgeBase, dialogues] = await Promise.all([
    Promise.all([
      import("@/content/universe-physics/cosmos/T0"),
      import("@/content/universe-physics/cosmos/T1"),
      import("@/content/universe-physics/cosmos/T2"),
      import("@/content/universe-physics/cosmos/T3"),
      import("@/content/universe-physics/cosmos/T4"),
      import("@/content/universe-physics/cosmos/T5"),
      import("@/content/universe-physics/cosmos/T6"),
      import("@/content/universe-physics/cosmos/T7"),
    ]),
    Promise.all([
      import("@/content/universe-physics/physics/P0-classical-mechanics"),
      import("@/content/universe-physics/physics/P1-thermodynamics"),
      import("@/content/universe-physics/physics/P2-electromagnetism"),
      import("@/content/universe-physics/physics/P3-relativity"),
      import("@/content/universe-physics/physics/P4-quantum-mechanics"),
      import("@/content/universe-physics/physics/P5-atomic-molecular"),
      import("@/content/universe-physics/physics/P6-nuclear-particle"),
      import("@/content/universe-physics/physics/P7-standard-model"),
      import("@/content/universe-physics/physics/P8-frontier"),
    ]),
    import("@/subjects/physics/lib/experiments"),
    import("@/content/universe-physics/knowledge-base-data"),
    import("@/content/universe-physics/dialogues-data"),
  ]);
  return indexPhysics(cosmos, physics, experiments, knowledgeBase, dialogues);
}

async function historyDocuments() {
  const inputs = await Promise.all([
    import("@/content/human-history/data/events.js"),
    import("@/content/human-history/data/figures.js"),
    import("@/subjects/history/components/simulations/catalog"),
    import("@/content/human-history/data/knowledge-base-data"),
  ]);
  return indexHistory(...inputs);
}

async function philosophyDocuments() {
  const inputs = await Promise.all([
    import("@/content/philosophy/thinkers-data"),
    import("@/content/philosophy/schools-data"),
    import("@/content/philosophy/isms-data"),
    import("@/content/philosophy/questions-data"),
    import("@/content/philosophy/philosophy-experiments-data"),
    import("@/content/philosophy/dialogues/index"),
    import("@/content/philosophy/concepts-data"),
  ]);
  return indexPhilosophy(...inputs);
}

async function economicsDocuments() {
  const inputs = await Promise.all([
    import("@/content/economics/economists-data"),
    import("@/content/economics/schools-data"),
    import("@/content/economics/theories-data"),
    import("@/content/economics/concepts-data"),
    import("@/content/economics/knowledge-base-data"),
    import("@/content/economics/debates-data"),
    import("@/content/economics/dialogues-data"),
  ]);
  return indexEconomics(...inputs);
}

async function psychologyDocuments() {
  const inputs = await Promise.all([
    import("@/content/psychology/theorists-data"),
    import("@/content/psychology/experiments-data"),
    import("@/content/psychology/phenomena-data"),
    import("@/content/psychology/disorders-data"),
    import("@/content/psychology/dialogues-data"),
    import("@/content/psychology/knowledge-base-data"),
    import("@/content/psychology/schools-data"),
  ]);
  return indexPsychology(...inputs);
}

async function cosmologyDocuments() {
  const inputs = await Promise.all([
    import("@/content/cosmology/eras"),
    import("@/content/cosmology/knowledge-base-data"),
    import("@/content/cosmology/dialogues-data"),
  ]);
  return indexCosmology(...inputs);
}

// Every collection is a required build input. Runtime search uses the generated
// artifact and has its own recovery policy; generation must never hide missing data.
export const ENTITY_COLLECTORS = {
  physics: physicsDocuments,
  history: historyDocuments,
  philosophy: philosophyDocuments,
  "life-science": async () => indexLifeScience(await import("@/subjects/life-science/lib/index")),
  economics: economicsDocuments,
  psychology: psychologyDocuments,
  cosmology: cosmologyDocuments,
  labs: async () => indexLabs(),
  curiosities: async () => indexCuriosities(await import("@/lib/curiosities")),
  "world-cuisine": async () => (await import("./world-cuisine-index")).worldCuisineDocuments(),
};
