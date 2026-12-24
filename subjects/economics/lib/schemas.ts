import { z } from "zod";

const StatusEnum = z.enum(["stub", "draft", "published"]);
const updatedField = z
  .union([z.string(), z.date()])
  .transform((v) => (typeof v === "string" ? v : (v.toISOString().split("T")[0] ?? "")))
  .default("");

/**
 * Four school files store their period ("1871-至今") in `era`. Place those by
 * starting year, otherwise they match no era and drop out of era-grouped views.
 */
function schoolEra(value: string): string {
  const start = Number.parseInt(value, 10);
  if (Number.isNaN(start)) return value;
  if (start < 1870) return "古典";
  if (start < 1930) return "新古典";
  if (start < 1970) return "现代";
  return "当代";
}

export const EconomistSchema = z.object({
  summary: z.string().optional(),
  dek: z.string().optional(),
  title: z.string().default(""),
  name_en: z.string().default(""),
  years: z.string().default(""),
  era: z.string().default("当代"),
  school: z.string().default(""),
  key_contributions: z.array(z.string()).default([]),
  nobel: z.boolean().optional(),
  tags: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  status: StatusEnum.default("draft"),
  updated: updatedField,
});

export const TheorySchema = z.object({
  summary: z.string().optional(),
  dek: z.string().optional(),
  title: z.string().default(""),
  title_en: z.string().default(""),
  category: z.string().default(""),
  key_figures: z.array(z.string()).default([]),
  period: z.string().default(""),
  tags: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  relatedTheorists: z.array(z.string()).optional(),
  relatedTheories: z.array(z.string()).optional(),
  status: StatusEnum.default("draft"),
  updated: updatedField,
});

export const ConceptSchema = z.object({
  summary: z.string().optional(),
  dek: z.string().optional(),
  title: z.string().default(""),
  title_en: z.string().default(""),
  category: z.string().default(""),
  key_figures: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  relatedTheorists: z.array(z.string()).optional(),
  relatedTheories: z.array(z.string()).optional(),
  status: StatusEnum.default("draft"),
  updated: updatedField,
});

export const CaseStudySchema = z.object({
  summary: z.string().optional(),
  dek: z.string().optional(),
  title: z.string().default(""),
  title_en: z.string().default(""),
  year: z.number().default(0),
  region: z.string().default(""),
  category: z.string().default(""),
  tags: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  relatedTheorists: z.array(z.string()).optional(),
  relatedTheories: z.array(z.string()).optional(),
  keyInsight: z.string().optional(),
  status: StatusEnum.default("draft"),
  updated: updatedField,
});

export const SchoolSchema = z.object({
  summary: z.string().optional(),
  dek: z.string().optional(),
  title: z.string().default(""),
  title_en: z.string().default(""),
  era: z.string().default("当代").transform(schoolEra),
  period: z.string().default(""),
  founder: z.string().optional(),
  key_figures: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  relatedTheorists: z.array(z.string()).optional(),
  status: StatusEnum.default("draft"),
  updated: updatedField,
});

export const DebateSchema = z.object({
  summary: z.string().optional(),
  dek: z.string().optional(),
  title: z.string().default(""),
  title_en: z.string().optional().default(""),
  key_figures: z.array(z.string()).default([]),
  period: z.string().default(""),
  tags: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  relatedTheorists: z.array(z.string()).optional(),
  status: StatusEnum.default("draft"),
  updated: updatedField,
});

export const DialogueSchema = z.object({
  summary: z.string().optional(),
  dek: z.string().optional(),
  title: z.string().default(""),
  title_en: z.string().optional().default(""),
  key_figures: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  relatedTheorists: z.array(z.string()).optional(),
  status: StatusEnum.default("draft"),
  updated: updatedField,
});

export const KnowledgeBaseSchema = z.object({
  summary: z.string().optional(),
  dek: z.string().optional(),
  title: z.string().default(""),
  title_en: z.string().default(""),
  category: z.string().default(""),
  tags: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  relatedTheorists: z.array(z.string()).optional(),
  status: StatusEnum.default("draft"),
  updated: updatedField,
});
