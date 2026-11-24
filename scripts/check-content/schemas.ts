import { z } from "zod";
import { ALL_SCHEMAS, FrontierSchema } from "../../lib/content-schemas.ts";
import {
  EconomistSchema,
  ConceptSchema as EconConceptSchema,
  CaseStudySchema as EconCaseStudySchema,
  SchoolSchema as EconSchoolSchema,
  DebateSchema as EconDebateSchema,
  DialogueSchema as EconDialogueSchema,
  KnowledgeBaseSchema as EconKnowledgeBaseSchema,
} from "../../subjects/economics/lib/schemas.ts";
import { LinguisticsArticleSchema } from "../../subjects/linguistics/lib/schema.ts";
// Optional per-domain { subType -> Zod schema } maps. economics wires the
// schemas that already drive its runtime loader; ALL_SCHEMAS covers the rest.
export const DOMAIN_SCHEMAS: Record<string, Record<string, z.ZodType>> = {
  ...ALL_SCHEMAS,
  economics: {
    economists: EconomistSchema,
    concepts: EconConceptSchema,
    "case-studies": EconCaseStudySchema,
    schools: EconSchoolSchema,
    debates: EconDebateSchema,
    dialogues: EconDialogueSchema,
    "knowledge-base": EconKnowledgeBaseSchema,
  },
  linguistics: {
    "sounds-and-signs": LinguisticsArticleSchema,
    "words-sentences-meaning": LinguisticsArticleSchema,
    "acquisition-and-mind": LinguisticsArticleSchema,
    "history-typology-society": LinguisticsArticleSchema,
    "writing-systems": LinguisticsArticleSchema,
  },
};

export const CommonArticleSchema = z.object({
  title: z.string().trim().min(1),
  status: z.enum(["published", "draft", "stub"]),
  updated: z.union([z.string().regex(/^\d{4}-\d{2}-\d{2}$/), z.date()]),
  tags: z.array(z.string()).optional(),
  related: z.array(z.string()).optional(),
});

export const PracticeArticleSchema = CommonArticleSchema.extend({
  status: z.literal("published"),
  summary: z.string().trim().min(1),
  order: z.number().int().positive(),
  related: z.array(z.string().trim().min(1)).min(1),
});

export { FrontierSchema };
