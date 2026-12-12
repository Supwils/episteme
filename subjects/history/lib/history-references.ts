import { REFERENCES } from "@/content/human-history/data/references.js";

export function resolveHistoryReferences(keys: readonly string[]) {
  return keys
    .flatMap((key) => (REFERENCES[key] ? [REFERENCES[key]] : []))
    .sort((a, b) => a.year - b.year);
}
