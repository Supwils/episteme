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
    const links = [...container.querySelectorAll("ul a")]
      .map((link) => link.getAttribute("href")!)
      .filter((href) => href.startsWith(prefix))
      .map((href) => href.slice(prefix.length));
    expect(links.toSorted()).toEqual(slugs().toSorted());
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("groups mathematicians by a Chinese era name, oldest first", () => {
    render(<MathematiciansPage />);
    const eras = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(eras).toEqual(["古代", "近代", "现代", "当代"]);
    expect(screen.getByText(/^前 287–前 212 · 古希腊/)).toBeTruthy();
  });
});
