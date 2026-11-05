import { splitMarkdownFences } from "../../lib/markdown-fences.ts";
import { countCjkChars } from "./depth.ts";
import type { Issue } from "./types.ts";

const NONSTANDARD_CITATION_HEADING = /^#{2,4}[ \t]+(references?|推荐阅读(?:书目)?)[ \t]*$/i;
const CITATION_HEADING =
  /^(参考文献|延伸阅读|进一步阅读|参考书目|参考资料|参考来源|学术文献|推荐阅读|推荐阅读书目|references?|further\s+reading)$/i;

function citationIssues(body: string): Issue[] {
  const issues: Issue[] = [];
  const offSpec = body.split("\n").find((line) => NONSTANDARD_CITATION_HEADING.test(line));
  if (offSpec)
    issues.push({
      type: "warning",
      message: `non-standard citation heading "${offSpec.replace(/^#+\s*/, "").trim()}" — use 参考文献 or 延伸阅读`,
    });
  let seenCitation = false;
  for (const line of body.split("\n").filter((line) => /^##\s+/.test(line))) {
    const heading = line
      .replace(/^##\s+/, "")
      .replace(/\s*\{#[^}]*\}\s*$/, "")
      .trim();
    if (CITATION_HEADING.test(heading)) seenCitation = true;
    else if (seenCitation) {
      issues.push({
        type: "warning",
        message: `content section "${heading}" appears after the bibliography — move 参考文献/延伸阅读 to the end`,
      });
      break;
    }
  }
  return issues;
}

function fragmentedIssue(body: string): Issue[] {
  const blocks = body
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
  const prose = blocks
    .map((block, index) => [block, index] as const)
    .filter(
      ([block]) =>
        /[一-鿿]/.test(block) &&
        !/^[#>|\-*\d`$]/.test(block) &&
        !/^\[\^/.test(block) &&
        !block.includes("|") &&
        !/^标题：/.test(block)
    );
  if (prose.length < 8) return [];
  const short = prose.filter(([block, index]) => {
    const next = blocks[index + 1];
    const leadsToBlock =
      next !== undefined && /^(?:\$\$|```|\s*\||\s*(?:[-*+]|\d+\.)\s|>)/.test(next);
    return countCjkChars(block) > 0 && countCjkChars(block) < 40 && !leadsToBlock;
  }).length;
  return short / prose.length > 0.6
    ? [
        {
          type: "warning",
          message: `fragmented prose — ${short}/${prose.length} paragraphs under 40 CJK chars (merge into flowing paragraphs)`,
        },
      ]
    : [];
}

export function checkProse(body: string): Issue[] {
  const segments = splitMarkdownFences(body);
  const unfenced = segments
    .filter((segment) => !segment.fenced)
    .map((segment) => segment.text)
    .join("\n\n");
  const issues = citationIssues(unfenced);
  // Table padding is not a sentence boundary; code examples are not prose.
  const narrative = unfenced
    .split("\n")
    .filter((line) => !/^\s*\|/.test(line))
    .join("\n");
  const runOns = narrative.match(/。[ 　]+(?=\S)/g)?.length ?? 0;
  if (runOns >= 3)
    issues.push({
      type: "warning",
      message: `${runOns} run-on sentences crammed on one line (split for readability)`,
    });
  const structure = segments
    .map((segment) => (segment.fenced ? "```\n```" : segment.text))
    .join("\n\n");
  return [...issues, ...fragmentedIssue(structure)];
}
