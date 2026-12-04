import {
  DISCLAIMER,
  sectionHeadings,
  sectionKind,
  splitSections,
  type Heading,
  type Section,
} from "@/lib/markdown-sections";
import { fenceOpening } from "@/lib/markdown-fences";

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

function pickInsightSentence(blocks: readonly string[]): string | null {
  const paras = blocks
    .filter((block) => !fenceOpening(block.split("\n", 1)[0]!))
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
function deriveTakeaway(sections: readonly Section[], frontmatterInsight?: string): string | null {
  const explicit = frontmatterInsight?.trim();
  if (explicit && explicit.length >= 12) {
    return explicit.length > 140 ? `${explicit.slice(0, 139)}…` : explicit;
  }
  const myth = sections.find(({ heading }) => heading?.text.startsWith("破除误解"));
  return myth ? pickInsightSentence(myth.blocks) : null;
}

export interface AskPrompt {
  label: string;
  href: string;
}

/**
 * Static Socratic prompts that deep-link to real h2 anchors in the article.
 * Only returns prompts whose targets exist — never invents anchors.
 */
function deriveAskPrompts(headings: readonly Heading[]): AskPrompt[] {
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

export function deriveArticleDiscovery(content: string, frontmatterInsight?: string) {
  const sections = splitSections(content).filter(({ articleTitle }) => !articleTitle);
  return {
    takeaway: deriveTakeaway(sections, frontmatterInsight),
    askPrompts: deriveAskPrompts(sectionHeadings(sections)),
  };
}
