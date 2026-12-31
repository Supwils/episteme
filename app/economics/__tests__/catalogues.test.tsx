// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it } from "vitest";
import CaseStudiesPage from "../case-studies/page";
import ConceptsPage from "../concepts/page";
import DebatesPage from "../debates/page";
import DialoguesPage from "../dialogues/page";
import EconomistsPage from "../economists/page";
import KnowledgeBasePage from "../knowledge-base/page";
import SchoolsPage from "../schools/page";
import TheoriesPage from "../theories/page";
import {
  getCaseStudySlugs,
  getConceptSlugs,
  getDebateSlugs,
  getDialogueSlugs,
  getEconomistSlugs,
  getKnowledgeBaseSlugs,
  getSchoolSlugs,
  getTheorySlugs,
} from "@/subjects/economics/lib/mdx";

afterEach(cleanup);

const CATALOGUES: [string, () => ReactElement, () => string[]][] = [
  ["case-studies", CaseStudiesPage, getCaseStudySlugs],
  ["concepts", ConceptsPage, getConceptSlugs],
  ["debates", DebatesPage, getDebateSlugs],
  ["dialogues", DialoguesPage, getDialogueSlugs],
  ["economists", EconomistsPage, getEconomistSlugs],
  ["knowledge-base", KnowledgeBasePage, getKnowledgeBaseSlugs],
  ["schools", SchoolsPage, getSchoolSlugs],
  ["theories", TheoriesPage, getTheorySlugs],
];

function groupNames() {
  return [...document.querySelectorAll(".section-browser__heading h2")].map(
    (heading) => heading.textContent
  );
}

describe("economics catalogues", () => {
  it.each(CATALOGUES)("%s lists every article under one h1", (section, Page, slugs) => {
    const { container } = render(<Page />);
    const prefix = `/economics/${section}/`;
    const linksIn = (area: string) =>
      [...container.querySelectorAll(`${area} a[href^="${prefix}"]`)].map((link) =>
        link.getAttribute("href")!.slice(prefix.length)
      );
    expect(linksIn(".section-browser__entries").toSorted()).toEqual(slugs().toSorted());
    // The opening picks repeat articles from the catalogue below them, each once.
    const picks = linksIn(".section-lead");
    expect(new Set(picks).size).toBe(picks.length);
    expect(slugs()).toEqual(expect.arrayContaining(picks));
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("groups cases by period with the country diagnoses last", () => {
    render(<CaseStudiesPage />);
    expect(groupNames()).toEqual([
      "1945 年以前",
      "1945–1989",
      "1990–2009",
      "2010 年以后",
      "国家与地区诊断",
    ]);
  });

  it("offers theory branches as working filters", () => {
    render(<TheoriesPage />);
    const chips = within(screen.getByRole("group", { name: "按分类筛选" }));
    expect(chips.getAllByRole("button").map((chip) => chip.textContent)).toEqual([
      "全部",
      "微观经济学",
      "宏观经济学",
      "国际经济学",
      "发展经济学",
      "行为经济学",
      "博弈论",
      "制度经济学",
    ]);
    // Seven thin branches: each card names its own instead of a heading over one row.
    fireEvent.click(chips.getByRole("button", { name: "制度经济学" }));
    const cards = [...document.querySelectorAll(".section-browser__info")];
    expect(cards.length).toBeGreaterThan(0);
    for (const card of cards) expect(card.textContent).toContain("制度经济学");
  });
});
