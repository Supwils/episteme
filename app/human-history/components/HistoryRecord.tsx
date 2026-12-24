import "@/components/markdown/prose.css";
import type { ReactNode } from "react";
import { formatYear } from "@/subjects/history/lib/format-year";

/**
 * Body parts of the pages assembled from history records (events, figures,
 * eras). They reuse the article prose styles, so a record reads like an article.
 */

/** Records keep their long texts as blank-line separated paragraphs. */
export function RecordParagraphs({ text }: { text: string }) {
  return text.split("\n\n").map((paragraph, index) => (
    <p key={index} className="md-p">
      {paragraph}
    </p>
  ));
}

/** The id puts the section into the table of contents. */
export function RecordSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <div className="md-heading md-heading--h2">
        <h2 id={id} className="md-h2 text-fg-primary">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

export function RecordQuote({ text, author }: { text: string; author?: string }) {
  return (
    <blockquote className="md-quote">
      <p>{text}</p>
      {author && (
        <footer className="text-fg-muted mt-2 text-sm">
          <cite className="not-italic">——{author}</cite>
        </footer>
      )}
    </blockquote>
  );
}

export function RecordList({ items }: { items: readonly string[] }) {
  return (
    <ul className="md-list">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

/** Dated rows: the date in a narrow column, what happened beside it. */
export function RecordChronology({
  rows,
}: {
  rows: readonly { date: string; content: ReactNode }[];
}) {
  return (
    <ol role="list" className="border-border-faint m-0 mt-4 list-none border-t p-0">
      {rows.map((row, index) => (
        <li
          key={index}
          className="border-border-faint grid gap-x-5 gap-y-1 border-b py-3 sm:grid-cols-[8rem_minmax(0,1fr)]"
        >
          <span className="text-fg-muted text-sm leading-7 tabular-nums">{row.date}</span>
          <div className="text-fg-primary leading-7">{row.content}</div>
        </li>
      ))}
    </ol>
  );
}

export type RecordReference = {
  author: string;
  title: string;
  titleEn?: string;
  url?: string;
  year: number;
  note?: string;
};

export function RecordReferences({ references }: { references: readonly RecordReference[] }) {
  return (
    <ol className="md-list" data-ordered>
      {references.map((reference, index) => (
        <li key={index} className="text-[0.9375rem] leading-7">
          {reference.url?.startsWith("https://") ? (
            <a className="underline underline-offset-4" href={reference.url}>
              {reference.title}
            </a>
          ) : (
            reference.title
          )}
          {reference.titleEn && (
            <span lang="en" className="text-fg-muted">
              {" "}
              · {reference.titleEn}
            </span>
          )}
          <span className="text-fg-muted">
            {" "}
            · {reference.author}
            {reference.year !== 0 &&
              ` · ${reference.year > 0 ? reference.year : formatYear(reference.year)}`}
          </span>
          {reference.note && (
            <p className="text-fg-secondary m-0 text-sm leading-6">{reference.note}</p>
          )}
        </li>
      ))}
    </ol>
  );
}
