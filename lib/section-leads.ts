import SECTION_LEADS from "@/generated/section-leads.json";

export type SectionPicture =
  | { kind: "figure"; id: string }
  | { kind: "image"; id: string; alt: string };

/** What a section's list page opens with; `refs` counts the articles that link to it. */
export type SectionLead = {
  slug: string;
  refs: number;
  picture?: SectionPicture;
  next: { slug: string; refs: number }[];
};

export function sectionLead(domain: string, section: string): SectionLead | undefined {
  return (SECTION_LEADS as unknown as Record<string, SectionLead>)[`${domain}/${section}`];
}
