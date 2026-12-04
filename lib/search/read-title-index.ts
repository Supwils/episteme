import { readFileSync } from "node:fs";
import { join } from "node:path";
import { validateSearchIndexArtifact } from "./validate-artifact";

export function readTitleIndexArtifact() {
  const text = readFileSync(join(process.cwd(), "public", "search-index.json"), "utf-8");
  return validateSearchIndexArtifact(JSON.parse(text));
}
