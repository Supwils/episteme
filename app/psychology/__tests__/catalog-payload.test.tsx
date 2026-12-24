import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import type { SectionListEntry } from "@/components/domain/DomainSectionListBrowser";
import DebatesPage from "../debates/page";
import DialoguesPage from "../dialogues/page";
import DisordersPage from "../disorders/page";
import ExperimentsPage from "../experiments/page";
import PsychologyKnowledgeBasePage from "../knowledge-base/page";
import PhenomenaPage from "../phenomena/page";
import SchoolsPage from "../schools/page";
import TheoristsPage from "../theorists/page";

const ENTRY_FIELDS = [
  "slug",
  "title",
  "titleEn",
  "excerpt",
  "tags",
  "category",
  "info0",
  "people",
] satisfies (keyof SectionListEntry)[];

// Entries cross into a client component, so an article body or an unused field
// here would be sent with every visit even though nothing on screen shows it.
describe("psychology catalog client payloads", () => {
  it.each([
    ["debates", DebatesPage],
    ["dialogues", DialoguesPage],
    ["disorders", DisordersPage],
    ["experiments", ExperimentsPage],
    ["knowledge-base", PsychologyKnowledgeBasePage],
    ["phenomena", PhenomenaPage],
    ["schools", SchoolsPage],
    ["theorists", TheoristsPage],
  ])("sends only card fields for %s", (section, page) => {
    const { props } = page() as ReactElement<{ section: string; entries: SectionListEntry[] }>;
    expect(props.section).toBe(section);
    expect(props.entries.length).toBeGreaterThan(0);
    for (const entry of props.entries) {
      expect(ENTRY_FIELDS).toEqual(expect.arrayContaining(Object.keys(entry)));
      expect(entry.excerpt).not.toBe("");
      expect(entry.excerpt.length).toBeLessThan(400);
      expect(entry.category).not.toBe("");
    }
  });
});
