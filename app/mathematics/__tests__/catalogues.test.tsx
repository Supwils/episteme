// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it } from "vitest";
import MathConceptsPage from "../concepts/page";
import MathDialoguesPage from "../dialogues/page";
import MathematicsKnowledgeBasePage from "../knowledge-base/page";
import MathematiciansPage from "../mathematicians/page";
import MathParadoxesPage from "../paradoxes/page";
import TheoremsPage from "../theorems/page";
import { mathematicsKB } from "@/lib/mathematics-kb";
import { getMathConceptSlugs } from "@/subjects/mathematics/lib/concepts";
import { getMathDialogueSlugs } from "@/subjects/mathematics/lib/dialogues";
import { getMathematicianSlugs } from "@/subjects/mathematics/lib/mathematicians";
import { getMathParadoxSlugs } from "@/subjects/mathematics/lib/paradoxes";
import { getTheoremSlugs } from "@/subjects/mathematics/lib/theorems";

afterEach(cleanup);

const CATALOGUES: [string, () => ReactElement, () => string[]][] = [
  ["concepts", MathConceptsPage, getMathConceptSlugs],
  ["dialogues", MathDialoguesPage, getMathDialogueSlugs],
  ["knowledge-base", MathematicsKnowledgeBasePage, () => mathematicsKB.getSlugs()],
  ["mathematicians", MathematiciansPage, getMathematicianSlugs],
  ["paradoxes", MathParadoxesPage, getMathParadoxSlugs],
  ["theorems", TheoremsPage, getTheoremSlugs],
];

describe("mathematics catalogues", () => {
  it.each(CATALOGUES)("%s lists every article under one h1", (section, Page, slugs) => {
    const { container } = render(<Page />);
    const prefix = `/mathematics/${section}/`;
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

  it("groups mathematicians by a Chinese era name, oldest first", () => {
    render(<MathematiciansPage />);
    const eras = [...document.querySelectorAll(".section-browser__heading h2")].map(
      (h) => h.textContent
    );
    expect(eras).toEqual(["古代", "近代", "现代", "当代"]);
    expect(screen.getByText(/^前 287–前 212 · 古希腊/)).toBeTruthy();
  });
});
