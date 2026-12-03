import type { ReactNode } from "react";
import { RegisteredImage } from "@/components/RegisteredImage";
import { ARTICLE_PLATE_ANCHOR, articlePlateStepAnchor } from "@/content/visual-reading";
import type { ArticlePlate, PlateMedia } from "@/content/visual-reading/types";
import { VisualFigure, VisualSteps } from "./VisualFigure";
import { TriangleAreas } from "./TriangleAreas";
import styles from "./article-plate.module.css";

function PlateGraphic({ media, experiment }: { media: PlateMedia; experiment?: ReactNode }) {
  switch (media.type) {
    case "sliding-puzzle":
    case "water-density-range":
      return experiment;
    case "triangle-areas":
      return <TriangleAreas squareOnHypotenuse={media.squareOnHypotenuse} />;
    case "image":
      return (
        <RegisteredImage
          id={media.id}
          alt={media.alt}
          className={styles.image}
          sizes="(min-width: 768px) 580px, 90vw"
          openFullSize
        />
      );
    case "table":
      return (
        <div className={styles.tableFrame} role="region" aria-label={media.caption} tabIndex={0}>
          <table className={styles.table}>
            <caption>{media.caption}</caption>
            <thead>
              <tr>
                {media.headings.map((heading) => (
                  <th key={heading} scope="col">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {media.rows.map(([label, ...values]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {values.map((value, index) => (
                    <td key={index}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "flow":
      return (
        <ol className={styles.flow}>
          {media.items.map((item, index) => (
            <li key={`${index}-${item}`}>
              <span>{item}</span>
              {index < media.items.length - 1 && <span aria-hidden="true">↓</span>}
            </li>
          ))}
        </ol>
      );
    case "pairs":
      return (
        <dl className={styles.pairs}>
          {media.items.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      );
    case "bars":
      return (
        <div className={styles.chart}>
          <div className={styles.axis} aria-hidden="true">
            <span>0</span>
            <span>
              {media.max}
              {media.unit}
            </span>
          </div>
          <ul>
            {media.rows.map(({ label, value }) => (
              <li key={label}>
                <span>{label}</span>
                <strong>
                  {value}
                  {media.unit}
                </strong>
                <span className={styles.track} aria-hidden="true">
                  <span style={{ inlineSize: `${(value / media.max) * 100}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      );
  }
}

export function ArticlePlateView({
  plate,
  experiment,
}: {
  plate: ArticlePlate;
  experiment?: ReactNode;
}) {
  return (
    <VisualFigure
      id={ARTICLE_PLATE_ANCHOR}
      title={plate.title}
      instruction={plate.instruction}
      sources={plate.sources}
    >
      <VisualSteps
        group={ARTICLE_PLATE_ANCHOR}
        steps={plate.steps.map(({ title, text, media }, index) => ({
          title,
          text,
          media: <PlateGraphic media={media} experiment={experiment} />,
          wide: media.type === "image" || media.type === "table",
          anchor: articlePlateStepAnchor(index),
        }))}
      />
    </VisualFigure>
  );
}
