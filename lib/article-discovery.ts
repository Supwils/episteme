import { extractH2Headings } from "@/lib/markdown-heading";

export type SectionKind =
  | "narrative"
  | "misconception"
  | "facts"
  | "insight"
  | "quotes"
  | "cross-domain"
  | "references"
  | "keywords";

// Exact titles keep narrative sections that mention these words from being restyled.
const KIND_BY_TITLE: Record<string, SectionKind> = {
  破除误解: "misconception",
  打破一个常见误解: "misconception",
  常见误区: "misconception",
  常见误解: "misconception",
  事实卡: "facts",
  核心事实卡: "facts",
  关键洞察: "insight",
  经典名言: "quotes",
  引用: "quotes",
  原典引文: "quotes",
  跨域连接: "cross-domain",
  参考文献: "references",
  延伸阅读: "references",
  学术文献: "references",
  关键词: "keywords",
};

export function sectionKind(title: string): SectionKind {
  const bare = title.replace(/^第\s*\d+\s*页\s*·\s*/, "").trim();
  return Object.hasOwn(KIND_BY_TITLE, bare) ? KIND_BY_TITLE[bare]! : "narrative";
}

// Scope notices ("本篇……不构成法律建议") often close the 破除误解 section; they
// are true but they are not the insight, and the body already shows them once.
export const DISCLAIMER = /不构成[^。！？]*(建议|意见)|仅供(学习|参考)|免责声明/;

function stripMd(text: string): string {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, "$1")
    .replace(/\[\[[^\]]+\]\]/g, "")
    .replace(/[*_`#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function sentences(text: string): string[] {
  return text
    .split(/(?<=[。！？])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function sectionBody(content: string, headingPrefix: string): string | null {
  const lines = content.split("\n");
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i]!.match(/^##\s+(.+)$/);
    if (!m) continue;
    const title = m[1]!.replace(/\s*\{#[A-Za-z0-9_-]+\}\s*$/, "").trim();
    if (title.startsWith(headingPrefix)) {
      start = i + 1;
      break;
    }
  }
  if (start < 0) return null;
  const body: string[] = [];
  for (let i = start; i < lines.length; i++) {
    if (/^##\s+/.test(lines[i]!)) break;
    body.push(lines[i]!);
  }
  return body.join("\n").trim() || null;
}

function pickInsightSentence(section: string): string | null {
  const paras = section
    .split(/\n\s*\n/)
    .map((p) => stripMd(p.replace(/\n/g, " ")))
    .filter((p) => p.length >= 24 && !p.startsWith("|") && !p.startsWith("-"));
  if (paras.length === 0) return null;

  const candidates = [...paras]
    .reverse()
    .flatMap((p) => sentences(p).reverse())
    .filter((s) => !DISCLAIMER.test(s));
  for (const s of candidates) {
    if (s.length >= 24 && s.length <= 110) return s;
  }
  const first = sentences(paras[0]!)[0];
  if (first && !DISCLAIMER.test(first) && first.length >= 24 && first.length <= 140) return first;
  return null;
}

/**
 * One-sentence "原来如此" for the article footer.
 * Prefers explicit frontmatter, then the 破除误解 section, else null (hide).
 */
export function deriveTakeaway(content: string, frontmatterInsight?: string): string | null {
  const explicit = frontmatterInsight?.trim();
  if (explicit && explicit.length >= 12) {
    return explicit.length > 140 ? `${explicit.slice(0, 139)}…` : explicit;
  }
  const myth = sectionBody(content, "破除误解");
  if (myth) {
    const pick = pickInsightSentence(myth);
    if (pick) return pick;
  }
  return null;
}

export interface AskPrompt {
  label: string;
  href: string;
}

/**
 * Static Socratic prompts that deep-link to real h2 anchors in the article.
 * Only returns prompts whose targets exist — never invents anchors.
 */
export function deriveAskPrompts(content: string): AskPrompt[] {
  const headings = extractH2Headings(content);
  const prompts: AskPrompt[] = [];

  const myth = headings.find((h) => h.text.startsWith("破除误解"));
  if (myth) {
    prompts.push({ label: "这篇在破除什么误解？", href: `#${myth.id}` });
  }

  const bodyHeadings = headings.filter(
    ({ text }) => sectionKind(text) === "narrative" && !/^(破除误解|跨域连接)/.test(text)
  );
  const mechanism = bodyHeadings.find(({ text }) =>
    /^(核心|增长|机制|原理|通胀|财政|认同|规范|霸权|制度|方法)/.test(text)
  );
  if (mechanism) {
    prompts.push({ label: "关键机制或规律是什么？", href: `#${mechanism.id}` });
  } else {
    const firstBody = bodyHeadings.find(({ text }) => !text.startsWith("代价"));
    if (firstBody) {
      prompts.push({ label: "往下看核心章节", href: `#${firstBody.id}` });
    }
  }

  const cross = headings.find((h) => h.text === "跨域连接" || h.text.startsWith("跨域连接"));
  if (cross) {
    prompts.push({ label: "和其他领域怎么连？", href: `#${cross.id}` });
  }

  return prompts;
}
