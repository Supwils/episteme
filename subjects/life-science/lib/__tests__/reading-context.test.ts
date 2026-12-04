import { describe, expect, it } from "vitest";
import { getSpeciesCatalog } from "@/lib/species-catalog";
import {
  getEvidenceForTimeline,
  getTimelineContextForExtinction,
  getTimelineContextForSpecies,
} from "../reading-context";
import { getAllTimelineEvents } from "../timeline-events";
import { getAllExtinctions } from "../extinctions";

describe("life science reading context", () => {
  it("links both the detailed fossil essay and structured records to their timeline evidence", () => {
    expect(getEvidenceForTimeline("cambrian-explosion").map(({ href }) => href)).toEqual([
      "/life-science/species/haikouichthys",
      "/life-science/species/anomalocaris",
      "/life-science/species/hallucigenia",
    ]);
    expect(getTimelineContextForSpecies("haikouichthys")[0]?.href).toBe(
      "/life-science/timeline/cambrian-explosion"
    );
    expect(getTimelineContextForSpecies("grypania").map(({ href }) => href)).toEqual([
      "/life-science/timeline/eukaryotes",
      "/life-science/timeline/first-multicellular",
    ]);
  });

  it("published context links resolve to canonical routes, are unique and work both ways", () => {
    const species = new Set(getSpeciesCatalog().map(({ slug }) => slug));
    const extinctions = new Set(getAllExtinctions().map(({ id }) => id));
    const timeline = getAllTimelineEvents();
    const names = new Set(timeline.map(({ event }) => event));
    for (const event of timeline) {
      expect(event.connections.filter((name) => !names.has(name))).toEqual([]);
      const evidence = getEvidenceForTimeline(event.id);
      expect(new Set(evidence.map(({ href }) => href)).size).toBe(evidence.length);
      for (const { href, title, note } of evidence) {
        const slug = href.split("/").at(-1)!;
        expect(title).toBeTruthy();
        expect(note).toBeTruthy();
        const isSpecies = href.startsWith("/life-science/species/");
        expect((isSpecies ? species : extinctions).has(slug)).toBe(true);
        const context = isSpecies
          ? getTimelineContextForSpecies(slug)
          : getTimelineContextForExtinction(slug);
        expect(context.map((entry) => entry.href)).toContain(`/life-science/timeline/${event.id}`);
      }
    }
    expect(getEvidenceForTimeline("holocene")).toEqual([]);
    expect(getEvidenceForTimeline("age-of-fish").map(({ href }) => href)).toContain(
      "/life-science/extinctions/devonian"
    );
    expect(getTimelineContextForExtinction("cretaceous")[0]?.href).toBe(
      "/life-science/timeline/kpg-extinction"
    );
  });
});
