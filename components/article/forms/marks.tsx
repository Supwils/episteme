import type { ReactNode } from "react";
import { anthropologyForm } from "@/components/landing/forms/anthropology";
import { chemistryForm } from "@/components/landing/forms/chemistry";
import { cosmologyForm } from "@/components/landing/forms/cosmology";
import { earthScienceForm, Patterns } from "@/components/landing/forms/earth-science";
import { economicsForm } from "@/components/landing/forms/economics";
import { educationForm } from "@/components/landing/forms/education";
import { engineeringForm } from "@/components/landing/forms/engineering";
import { lifeScienceForm } from "@/components/landing/forms/life-science";
import { linguisticsForm } from "@/components/landing/forms/linguistics";
import { mathematicsForm } from "@/components/landing/forms/mathematics";
import { philosophyForm } from "@/components/landing/forms/philosophy";
import { psychologyForm } from "@/components/landing/forms/psychology";
import { sociologyForm } from "@/components/landing/forms/sociology";
import type { LandingForm } from "@/components/landing/forms/types";
import { ArrowTip, universePhysicsForm } from "@/components/landing/forms/universe-physics";
import { sectionLabel } from "@/lib/subject-trail";

/** The other subjects open their articles with type and rules alone. */
const FORMS: Record<string, LandingForm> = {
  anthropology: anthropologyForm,
  chemistry: chemistryForm,
  cosmology: cosmologyForm,
  "earth-science": earthScienceForm,
  economics: economicsForm,
  education: educationForm,
  engineering: engineeringForm,
  "life-science": lifeScienceForm,
  linguistics: linguisticsForm,
  mathematics: mathematicsForm,
  philosophy: philosophyForm,
  psychology: psychologyForm,
  sociology: sociologyForm,
  "universe-physics": universePhysicsForm,
};

/** Sections every subject has; no subject draws a figure of its own for them. */
const SHARED_SECTIONS = new Set(["frontier", "practice"]);

/**
 * The drawing a section carries on its subject's home page, for the section's own
 * list and its articles, so each page answers the entry a reader came from.
 */
export function subjectMark(url: string): ReactNode {
  const [, subject = "", section = "", slug] = url.split("/");
  if (subject === "computer-science") {
    return (
      <>
        ~/{subject}/
        {slug ? (
          <>
            {section}/<b>{slug}</b>
          </>
        ) : (
          <b>{section}</b>
        )}
      </>
    );
  }
  const form = FORMS[subject];
  const label = sectionLabel(subject, section);
  if (!form?.sectionMark || !label || SHARED_SECTIONS.has(section)) return null;
  const mark = form.sectionMark(
    { href: `/${subject}/${section}`, label } as Parameters<
      NonNullable<LandingForm["sectionMark"]>
    >[0],
    0
  );
  if (!mark) return null;
  return (
    <>
      {subject === "earth-science" && <Patterns />}
      {subject === "universe-physics" && (
        <svg width="0" height="0">
          <defs>
            <ArrowTip />
          </defs>
        </svg>
      )}
      {mark}
    </>
  );
}
