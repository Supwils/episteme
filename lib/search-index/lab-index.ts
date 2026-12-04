import { LAB_GROUPS } from "@/lib/lab-catalog";
import type { SearchDocument } from "./types";

export function indexLabs(): SearchDocument[] {
  return LAB_GROUPS.flatMap((group) => {
    // The physics and history collectors use these same records and include
    // their richer experiment and historical-context metadata.
    if (group.id === "universe-physics" || group.id === "human-history") return [];
    return group.labs.map((lab) => ({
      id: `lab:${lab.href}`,
      title: lab.title,
      subtitle: group.id === "economics" ? "经济模拟" : "互动实验",
      aliases: [lab.aliases, lab.reading?.title].filter(Boolean).join(" "),
      content: lab.description,
      preview: lab.description,
      section: group.graphId,
      url: lab.href,
      type: group.id === "economics" ? "simulation" : "experiment",
    }));
  });
}
