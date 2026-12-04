import { describe, expect, it } from "vitest";
import { ALL_EDGES, ALL_NODES } from "../graph-data";
import { EXTINCTION_NODES, SPECIES_NODES } from "../lifescience-nodes";
import { getSpeciesById } from "@/subjects/life-science/lib/species";
import { getSpeciesProse } from "@/lib/species-prose";
import { getExtinctionById } from "@/subjects/life-science/lib/extinctions";
import { getTimelineEventById } from "@/subjects/life-science/lib/timeline-events";
import { findNodeIdByUrl } from "../../hooks/useLocateByUrl";

const canonicalPhilosophyNodes = [
  "buddhism-philosophy",
  "epicureanism",
  "idealism",
  "philosophy-of-mind",
  "skepticism",
  "utilitarianism",
];

describe("knowledge graph integrity", () => {
  it("keeps every node id globally unique", () => {
    const nodeIds = ALL_NODES.map((node) => node.id);
    expect(new Set(nodeIds).size).toBe(nodeIds.length);
  });

  it("uses the school article as the canonical graph node for merged philosophy topics", () => {
    for (const slug of canonicalPhilosophyNodes) {
      expect(ALL_NODES.filter((node) => node.id === `philosophy:${slug}`)).toEqual([
        expect.objectContaining({ type: "school", slug }),
      ]);
    }
  });

  it("keeps distinct experiment and phenomenon pages separately addressable", () => {
    expect(ALL_NODES).toContainEqual(
      expect.objectContaining({
        id: "psychology:learned-helplessness",
        type: "experiment",
        url: "/psychology/experiments/learned-helplessness",
      })
    );
    expect(ALL_NODES).toContainEqual(
      expect.objectContaining({
        id: "psychology:learned-helplessness-phenomenon",
        type: "phenomenon",
        url: "/psychology/phenomena/learned-helplessness-phenomenon",
      })
    );
  });

  it("keeps every edge attached to a real node", () => {
    const nodeIds = new Set(ALL_NODES.map((node) => node.id));
    const danglingEdges = ALL_EDGES.filter(
      (edge) => !nodeIds.has(edge.source) || !nodeIds.has(edge.target)
    ).map((edge) => `${edge.source} -> ${edge.target}`);

    expect(danglingEdges).toEqual([]);
  });

  it("does not attribute unrelated fossils and historical extinctions to the K–Pg boundary", () => {
    const boundary = "lifescience:end-cretaceous";
    const unsupported = new Set(
      ["stegosaurus", "velociraptor", "mammuthus", "dodo"].map((id) => `lifescience:${id}`)
    );
    const claims = ALL_EDGES.filter(
      ({ source, target }) =>
        (target === boundary && unsupported.has(source)) ||
        (source === boundary && unsupported.has(target))
    );
    expect(claims).toEqual([]);
    expect(
      ALL_EDGES.some(
        ({ source, target }) => source === "lifescience:tyrannosaurus-rex" && target === boundary
      )
    ).toBe(true);
  });

  it("publishes exact available routes for legacy life-science graph nodes", () => {
    const nodes = new Map(ALL_NODES.map((node) => [node.id, node]));
    const knownAliases: Record<string, string> = {
      "tyrannosaurus-rex": "tyrannosaurus",
      "homo-neanderthalensis": "neanderthalensis",
      mammuthus: "mammoth",
      "australopithecus-afarensis": "australopithecus",
    };
    for (const node of SPECIES_NODES) {
      const slug = knownAliases[node.slug] ?? node.slug;
      expect(getSpeciesById(slug) || getSpeciesProse(slug), node.label).toBeTruthy();
      expect(nodes.get(node.id)?.url, node.label).toBe(`/life-science/species/${slug}`);
    }
    for (const node of EXTINCTION_NODES) {
      const href = nodes.get(node.id)?.url;
      expect(href).toMatch(/^\/life-science\/extinctions\/[\w-]+$/);
      expect(getExtinctionById(href!.split("/").at(-1)!)).toBeDefined();
    }
    expect(getTimelineEventById("great-oxidation")).toBeDefined();
    expect(nodes.get("lifescience:great-oxidation")).toMatchObject({
      type: "event",
      url: "/life-science/timeline/great-oxidation#significance",
    });
    for (const [slug, alias] of Object.entries(knownAliases)) {
      expect(findNodeIdByUrl(ALL_NODES, `/life-science/species/${alias}`)).toBe(
        `lifescience:${slug}`
      );
    }
  });
});
