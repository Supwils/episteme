import { authorSummary } from "@/lib/content-utils";
import { loadAllContent, loadContentBySlug } from "@/lib/content-article";
import { listContentSlugs } from "@/lib/content-paths";
import type { MathDialogue } from "./types";
import { DIALOGUES_DIR } from "./content-paths";

const dialogueBySlugCache = new Map<string, MathDialogue | null>();
let cachedDialogues: MathDialogue[] | null = null;

function toDialogue(data: Record<string, unknown>, content: string, slug: string): MathDialogue {
  return {
    summary: authorSummary(data),
    title: data.title as string,
    title_en: (data.title_en as string) ?? "",
    participants: (data.participants as string[]) ?? [],
    field: (data.field as string) ?? "其他",
    tags: (data.tags as string[]) ?? [],
    related: (data.related as string[]) ?? [],
    status: (data.status as "stub" | "draft" | "published") ?? "draft",
    updated: (data.updated as string) ?? "",
    slug,
    content,
  };
}

export function getMathDialogueSlugs(): string[] {
  return listContentSlugs(DIALOGUES_DIR);
}

export function getMathDialogueBySlug(slug: string): MathDialogue | null {
  return loadContentBySlug(DIALOGUES_DIR, slug, dialogueBySlugCache, toDialogue);
}

export function getAllMathDialogues(): MathDialogue[] {
  if (cachedDialogues) return cachedDialogues;
  cachedDialogues = loadAllContent(DIALOGUES_DIR, dialogueBySlugCache, toDialogue);
  return cachedDialogues;
}
