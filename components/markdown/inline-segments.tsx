import type { ReactNode } from "react";
import katex from "katex";
import { resolveWikiLink } from "@/lib/wiki-link-index";
import { matchMarkdownEmphasis } from "@/lib/markdown-emphasis";
import {
  MARKDOWN_LINK_AT_START,
  matchMarkdownImage,
  WIKI_LINK_AT_START,
} from "@/lib/markdown-link";
import { GLOSSARY_TERM_AT_START, INLINE_CODE_AT_START } from "@/lib/markdown-literals";
import { FOOTNOTE_REFERENCE } from "@/lib/markdown-footnotes";
import { isInlineMath } from "@/lib/search/plain-math";
import { isSafeHref } from "@/lib/urls";
import { WikiLinkPreview } from "@/components/markdown/MarkdownInteractions";
import { MarkdownImage } from "./image";
import { KATEX_OPTIONS } from "./katex-options";
import { registerFootnoteReference, type Footnotes } from "./footnotes";
import { FootnoteCitation } from "./FootnoteCitation";

const FOOTNOTE_REF = new RegExp(`^${FOOTNOTE_REFERENCE}`);
// Plain text must stop at the same DOI prefixes that the link parser accepts.
const DOI_PREFIX = /(?:[Dd][Oo][Ii](?:[:：]\s*|\s+为\s*|\s+)|https:\/\/doi\.org\/)/.source;
const DOI_NUMBER = /10\.\d{4,9}\//.source;
// ASCE identifiers can end with a parenthesized page number. A closing
// parenthesis outside such a pair belongs to the surrounding sentence.
const DOI_AT_START = new RegExp(
  String.raw`^(${DOI_PREFIX})(${DOI_NUMBER}(?:[^\s()。，；、：！？（）【】「」『』《》]|\([^()\s]+\))+)`
);
const PLAIN = new RegExp(
  String.raw`^(?:(?!${DOI_PREFIX}${DOI_NUMBER}|\{\{term:|!\[)[^*\x60_\[$])+`
);

export type InlineRender = (text: string, footnotes: Footnotes, domain: string) => ReactNode[];

type SegmentInput = {
  text: string;
  remaining: string;
  footnotes: Footnotes;
  domain: string;
  takeKey: () => number;
  renderInline: InlineRender;
};

type Segment = { nodes: ReactNode[]; consumed: number };

function displayMath(input: SegmentInput): Segment | null {
  const match = input.remaining.match(/^\$\$[\s\S]*?\$\$/);
  if (!match) return null;
  const tex = match[0].slice(2, -2).trim();
  const html = katex.renderToString(tex, { ...KATEX_OPTIONS, displayMode: true });
  return {
    consumed: match[0].length,
    nodes: [
      <span
        key={input.takeKey()}
        tabIndex={0}
        role="math"
        aria-label={tex}
        className="my-2 block overflow-x-auto"
        dangerouslySetInnerHTML={{ __html: html }}
      />,
    ],
  };
}

function inlineMath(input: SegmentInput): Segment | null {
  // Compact variables/fractions and relations also use paired dollars. Currency separated
  // by prose ("$100 万" / "$75,000") is not a compact token or a TeX formula.
  const match = input.remaining.match(/^\$([^$\n]+?)\$(?!\d)/);
  if (!match || !isInlineMath(match[1]!)) return null;
  const latex = match[1]!;
  const html = katex.renderToString(latex, { ...KATEX_OPTIONS, displayMode: false });
  return {
    consumed: match[0].length,
    nodes: [
      <span
        key={input.takeKey()}
        role="math"
        tabIndex={0}
        className="md-math-inline"
        aria-label={latex}
        dangerouslySetInnerHTML={{ __html: html }}
      />,
    ],
  };
}

function emphasis(input: SegmentInput): Segment | null {
  const previous = input.text[input.text.length - input.remaining.length - 1];
  const match = matchMarkdownEmphasis(input.remaining, previous);
  if (!match) return null;
  const children = input.renderInline(match.content, input.footnotes, input.domain);
  const key = input.takeKey();
  return {
    consumed: match.length,
    nodes: [
      match.kind === "italic" ? (
        <em key={key}>{children}</em>
      ) : (
        <strong key={key} className="md-strong">
          {match.kind === "bold-italic" ? <em>{children}</em> : children}
        </strong>
      ),
    ],
  };
}

function term(input: SegmentInput): Segment | null {
  // `{{term:术语|释义}}` — an author-kit gloss (docs/作者组件指南.md). The gloss
  // stays in the DOM so screen readers read it inline; CSS lifts it into a
  // card on hover/focus.
  const match = input.remaining.match(GLOSSARY_TERM_AT_START);
  if (!match) return null;
  return {
    consumed: match[0].length,
    nodes: [
      <dfn key={input.takeKey()} className="md-term" tabIndex={0}>
        {match[1]!.trim()}
        <span className="md-term__gloss">（{match[2]!.trim()}）</span>
      </dfn>,
    ],
  };
}

function code(input: SegmentInput): Segment | null {
  const match = input.remaining.match(INLINE_CODE_AT_START);
  if (!match) return null;
  return {
    consumed: match[0].length,
    nodes: [
      <code
        key={input.takeKey()}
        className="bg-bg-elevated text-accent-gold rounded px-1 font-mono text-sm"
      >
        {match[1]}
      </code>,
    ],
  };
}

function wiki(input: SegmentInput): Segment | null {
  // `[[slug]]` / `[[slug|label]]` wiki-links annotate the concept graph. When
  // the slug resolves to a routable article (lib/wiki-link-index) we make it a
  // real internal link, preferring the reader's current domain for slugs that
  // exist in several. Unresolved targets stay an emphasized non-link chip so a
  // dead reference never becomes a broken link. Checked before `[label](url)`.
  const match = input.remaining.match(WIKI_LINK_AT_START);
  if (!match) return null;
  const target = match[1]!.trim();
  const label = (match[2] ?? match[1])!.trim();
  const href = resolveWikiLink(target, input.domain);
  const key = input.takeKey();
  return {
    consumed: match[0].length,
    nodes: [
      href ? (
        <WikiLinkPreview key={key} href={href} label={label} />
      ) : (
        <span key={key} className="text-fg-primary font-medium">
          {label}
        </span>
      ),
    ],
  };
}

function link(input: SegmentInput): Segment | null {
  const match = input.remaining.match(MARKDOWN_LINK_AT_START);
  if (!match) return null;
  const href = match[2]!.trim().replace(/^<([^<>]+)>$/, "$1");
  const key = input.takeKey();
  return {
    consumed: match[0].length,
    nodes: [
      isSafeHref(href) ? (
        <a
          key={key}
          href={href}
          className="text-accent-gold underline underline-offset-2 transition-opacity hover:opacity-80"
        >
          {match[1]}
        </a>
      ) : (
        <span key={key}>{match[1]}</span>
      ),
    ],
  };
}

function footnote(input: SegmentInput): Segment | null {
  const match = input.remaining.match(FOOTNOTE_REF);
  if (!match || !input.footnotes.has(match[1]!)) return null;
  const id = match[1]!;
  const body = input.footnotes.get(id)!;
  return {
    consumed: match[0].length,
    nodes: [
      <FootnoteCitation
        key={input.takeKey()}
        reference={registerFootnoteReference(input.footnotes, id)}
        label={id}
        title={body}
      />,
      // A margin copy of the note, shown only where the article has a margin
      // (prose.css). The end-of-article list stays the accessible, clickable
      // original, so this copy is inert (not read, not focusable — it may hold
      // DOI links); nested refs are dropped.
      <span key={input.takeKey()} className="md-sidenote" inert>
        <span className="md-sidenote__id">[{id}]</span>
        {input.renderInline(body, new Map(), input.domain)}
      </span>,
    ],
  };
}

function image(input: SegmentInput): Segment | null {
  const match = matchMarkdownImage(input.remaining);
  if (!match) return null;
  return {
    consumed: match.source.length,
    nodes: [<MarkdownImage key={input.takeKey()} src={match.src} alt={match.alt} inline />],
  };
}

function doi(input: SegmentInput): Segment | null {
  // Bibliographies cite papers as plain `DOI: 10.xxxx/…` text; link the DOI
  // to doi.org. CJK punctuation can start the next phrase without a space.
  // Keep ASCII punctuation inside identifiers and trim it only at the end.
  const match = input.remaining.match(DOI_AT_START);
  if (!match) return null;
  const doiText = match[2]!.replace(/[.,;:!?"'”’]+$/, "");
  const trailing = match[2]!.slice(doiText.length);
  const nodes: ReactNode[] = [
    <a
      key={input.takeKey()}
      href={`https://doi.org/${doiText}`}
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent-gold underline underline-offset-2 transition-opacity hover:opacity-80"
    >
      {match[1]}
      {doiText}
    </a>,
  ];
  if (trailing) nodes.push(trailing);
  return { consumed: match[0].length, nodes };
}

function plain(input: SegmentInput): Segment | null {
  const match = input.remaining.match(PLAIN);
  if (!match) return null;
  return { consumed: match[0].length, nodes: [match[0]] };
}

/** First matching inline segment, in the same order the prose renderer always used. */
export function takeInlineSegment(input: SegmentInput): Segment | null {
  return (
    displayMath(input) ??
    inlineMath(input) ??
    emphasis(input) ??
    term(input) ??
    code(input) ??
    wiki(input) ??
    link(input) ??
    footnote(input) ??
    image(input) ??
    doi(input) ??
    plain(input)
  );
}
