import type { LabInviteData } from "@/lib/lab-invite";

const NARRATIVE: LabInviteData = {
  href: "/literature/narrative-graph",
  label: "叙事结构图谱",
  tease: "同一个守株待兔的故事，换个顺序来讲会怎样？",
};

const METER: LabInviteData = {
  href: "/literature/meter-lab",
  label: "格律与音步实验室",
  tease: "数一数五言、七言和英语诗，看停顿落在哪里。",
};

const MAP: LabInviteData = {
  href: "/literature/world-map",
  label: "世界文学时空地图",
  tease: "选一个时期，看世界各地在讲什么故事。",
};

const TRANSLATION: LabInviteData = {
  href: "/literature/translation-comparator",
  label: "译本比较器",
  tease: "并排读同一段原文的两种英译，比较节奏与用词。",
};

const BY_SLUG: Record<string, LabInviteData> = {
  "what-is-a-story": NARRATIVE,
  "plot-character-conflict": NARRATIVE,
  "time-and-narrative-order": NARRATIVE,
  "meter-and-the-line": METER,
  "metaphor-and-image": METER,
  "epic-as-public-memory": MAP,
  "world-literature-as-a-market": MAP,
  "translation-as-rewriting": TRANSLATION,
  "generated-text-and-authorship": TRANSLATION,
  "copyright-and-the-public-domain": TRANSLATION,
  "llm-training-corpus-litigation": TRANSLATION,
  "computational-literary-studies-replication": NARRATIVE,
};

const BY_SECTION: Record<string, LabInviteData> = {
  "narrative-basics": NARRATIVE,
  "poetics-and-form": METER,
  "world-traditions": MAP,
  "theory-and-method": NARRATIVE,
  "reading-and-reception": TRANSLATION,
  "contemporary-edges": TRANSLATION,
  frontier: TRANSLATION,
};

export function literatureLabInvite(section: string, slug: string): LabInviteData {
  return BY_SLUG[slug] ?? BY_SECTION[section] ?? NARRATIVE;
}
