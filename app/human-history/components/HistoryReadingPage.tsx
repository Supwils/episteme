import "./history-reading.css";
import type { ReactNode } from "react";

export function HistoryReadingPage({
  title,
  href,
  backLabel = "返回交互视图",
  children,
}: {
  title: string;
  href: string;
  backLabel?: string;
  children: ReactNode;
}) {
  return (
    <article className="history-reading text-fg-primary leading-relaxed">
      <a href={href} className="text-fg-secondary underline">
        {backLabel}
      </a>
      <h1 className="font-display text-[2.2rem] leading-tight font-semibold tracking-tight md:text-[2.8rem]">
        {title}
      </h1>
      {children}
    </article>
  );
}
