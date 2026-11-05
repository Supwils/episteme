import path from "node:path";
import type { CheckResult } from "./types.ts";

export function reportContentChecks(
  total: number,
  coverage: Record<string, number>,
  results: readonly CheckResult[]
): number {
  let errors = 0;
  let warnings = 0;
  for (const result of results)
    for (const issue of result.issues) {
      if (issue.type === "error") errors++;
      else warnings++;
      const file = path.isAbsolute(result.file)
        ? path.relative(process.cwd(), result.file)
        : result.file;
      console.log(
        `${issue.type === "error" ? "ERROR" : "WARN"} ${file}${issue.line ? `:${issue.line}` : ""}: ${issue.message}`
      );
    }
  console.log(`\nContent Quality Report\nTotal public files scanned: ${total}`);
  console.log(`Coverage policies: ${JSON.stringify(coverage)}`);
  console.log(`Errors: ${errors}\nWarnings: ${warnings}`);
  console.log(
    `Content check ${errors ? "FAILED" : "PASSED"}${warnings ? ` with ${warnings} warning(s)` : ""}.`
  );
  return errors ? 1 : 0;
}
