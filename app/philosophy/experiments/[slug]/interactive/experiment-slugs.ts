// Lives outside the "use client" component so the server page can reject
// unknown slugs with a real 404 instead of a client-side "not found" message.
export const INTERACTIVE_EXPERIMENT_SLUGS = [
  "trolley-problem",
  "platos-cave",
  "chinese-room",
  "experience-machine",
  "veil-of-ignorance",
  "ship-of-theseus",
  "buridans-ass",
] as const;

export type InteractiveExperimentSlug = (typeof INTERACTIVE_EXPERIMENT_SLUGS)[number];

export const INTERACTIVE_EXPERIMENT_TITLES: Record<
  InteractiveExperimentSlug,
  { title: string; titleEn: string }
> = {
  "trolley-problem": { title: "电车难题", titleEn: "Trolley Problem" },
  "platos-cave": { title: "洞穴比喻", titleEn: "Plato's Cave" },
  "chinese-room": { title: "中文房间", titleEn: "Chinese Room" },
  "experience-machine": { title: "体验机器", titleEn: "Experience Machine" },
  "veil-of-ignorance": { title: "无知之幕", titleEn: "Veil of Ignorance" },
  "ship-of-theseus": { title: "忒修斯之船", titleEn: "Ship of Theseus" },
  "buridans-ass": { title: "布里丹之驴", titleEn: "Buridan's Ass" },
};

export function isInteractiveExperimentSlug(slug: string): slug is InteractiveExperimentSlug {
  return (INTERACTIVE_EXPERIMENT_SLUGS as readonly string[]).includes(slug);
}
