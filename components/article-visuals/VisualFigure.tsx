import type { ReactNode } from "react";
import styles from "./visual-figure.module.css";

type Source = { href: string; label: string };

export function VisualFigure({
  id,
  title,
  instruction,
  sources,
  children,
}: {
  id: string;
  title: string;
  instruction: string;
  sources: readonly Source[];
  children: ReactNode;
}) {
  return (
    <figure id={id} className={styles.figure} aria-labelledby={`${id}-title`}>
      <figcaption className={styles.heading}>
        <strong id={`${id}-title`}>{title}</strong>
        <span>{instruction}</span>
      </figcaption>
      {children}
      <div className={styles.sources}>
        {sources.map(({ href, label }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </div>
    </figure>
  );
}

export function VisualSteps({
  group,
  steps,
}: {
  group: string;
  steps: readonly {
    title: string;
    text: string;
    media: ReactNode;
    wide?: boolean;
    anchor?: string;
  }[];
}) {
  return (
    <div className={styles.steps}>
      {steps.map(({ title, text, media, wide, anchor }, index) => (
        <details key={title} name={group} open={index === 0} id={anchor}>
          <summary>
            <span>{title}</span>
          </summary>
          <div className={styles.panel} data-wide={wide || undefined}>
            {media}
            <p>{text}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
