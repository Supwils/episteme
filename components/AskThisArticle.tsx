import type { AskPrompt } from "@/lib/article-discovery";

/**
 * Static Socratic prompts that scroll to in-article h2 anchors, set as the
 * index tabs of a notebook: each question is a tab standing on the page edge.
 */
export function AskThisArticle({ prompts, accent }: { prompts: AskPrompt[]; accent: string }) {
  if (prompts.length < 2) return null;

  return (
    <nav aria-label="问问这篇" className="print-hidden mb-10">
      <p className="font-display text-fg-muted mb-2 text-[0.8125rem]">问问这篇</p>
      <ul
        className="border-border-subtle m-0 flex list-none flex-wrap gap-1.5 border-b p-0"
        style={{ ["--tab-accent" as string]: accent }}
      >
        {prompts.map((p) => (
          <li key={p.href}>
            <a
              href={p.href}
              className="border-border-subtle bg-bg-panel text-fg-secondary hover:text-fg-primary focus-visible:text-fg-primary -mb-px block rounded-t-[5px] border border-t-2 border-t-[color-mix(in_oklab,var(--tab-accent,var(--brass))_60%,transparent)] border-b-transparent px-[0.9rem] pt-[0.45rem] pb-[0.4rem] text-[0.8125rem] leading-[1.4] transition-colors duration-(--duration-fast) ease-(--ease-paper)"
            >
              {p.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
