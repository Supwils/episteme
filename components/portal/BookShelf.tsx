"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";

export type ShelfBook = {
  slug: string;
  title: string;
  question: string;
  domainLabel: string;
  pigment: string;
  chapterCount: number;
  preview: [title: string, href: string][];
};

function BookPreview({ book, id }: { book: ShelfBook; id: string }) {
  return (
    <div
      id={id}
      className="book-shelf__preview"
      style={{ ["--spine-color" as string]: book.pigment }}
    >
      <div>
        <p className="book-shelf__meta">
          {book.domainLabel} · {book.chapterCount} 章
        </p>
        <h3 className="book-shelf__title">{book.title}</h3>
        <p className="book-shelf__subtitle">{book.question}</p>
        <Link href={`/read/${book.slug}`} className="book-shelf__toc">
          看完整目录
        </Link>
      </div>
      <ol className="book-shelf__chapters" aria-label={`《${book.title}》开篇章节`}>
        {book.preview.map(([title, href], index) => (
          <li key={href}>
            <Link href={`${href}?path=${book.slug}&step=${index + 1}`} prefetch={false}>
              <span className="book-shelf__number">第 {index + 1} 章</span>
              {title}
              <span className="book-shelf__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function BookShelf({ books }: { books: ShelfBook[] }) {
  const [open, setOpen] = useState(books[0]?.slug);
  const previewId = useId();
  useEffect(() => {
    const restore = () =>
      setOpen(new URL(window.location.href).searchParams.get("book") ?? undefined);
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  function choose(slug: string) {
    setOpen(slug);
    const url = new URL(window.location.href);
    url.searchParams.set("book", slug);
    url.hash = "shelf-title";
    window.history.replaceState(null, "", url);
  }
  const book = books.find((entry) => entry.slug === open) ?? books[0];
  if (!book) return null;
  const domains = [...new Set(books.map((entry) => entry.domainLabel))];

  return (
    <div className="book-shelf">
      <label className="book-shelf__picker">
        按学科选书
        <select
          value={book.slug}
          onChange={(event) => choose(event.target.value)}
          aria-controls={previewId}
        >
          {domains.map((domain) => (
            <optgroup label={domain} key={domain}>
              {books
                .filter((entry) => entry.domainLabel === domain)
                .map((entry) => (
                  <option key={entry.slug} value={entry.slug}>
                    {entry.title}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </label>
      <fieldset className="book-shelf__row">
        <legend className="sr-only">阅读路线书架</legend>
        {books.map((entry) => (
          <label
            key={entry.slug}
            className="book-shelf__spine"
            style={{
              ["--spine-color" as string]: entry.pigment,
              ["--spine-height" as string]: `${Math.min(100, 62 + entry.chapterCount * 2.4)}%`,
            }}
          >
            <input
              type="radio"
              className="sr-only"
              name={previewId}
              value={entry.slug}
              checked={entry.slug === book.slug}
              onChange={() => choose(entry.slug)}
              aria-controls={previewId}
            />
            <span className="book-shelf__spine-title">{entry.title}</span>
            <span className="book-shelf__count">{entry.chapterCount} 章</span>
          </label>
        ))}
      </fieldset>
      <BookPreview book={book} id={previewId} />
    </div>
  );
}
