import type { ReactNode } from "react";
import { RegisteredImage } from "@/components/RegisteredImage";
import { ARTICLE_PLATE_ANCHOR, articlePlateStepAnchor } from "@/content/visual-reading";
import type { ArticlePlate, PlateMedia } from "@/content/visual-reading/types";
import { VisualFigure, VisualSteps } from "./VisualFigure";
import { TriangleAreas } from "./TriangleAreas";

const panel =
  "border border-[var(--exhibit-rule)] bg-[var(--color-bg-raised,var(--color-bg-panel))]";
const cell = "border border-[var(--exhibit-rule)] px-[0.55rem] py-[0.45rem] text-start";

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
          className="m-0"
          sizes="(min-width: 768px) 580px, 90vw"
          openFullSize
        />
      );
    case "table":
      return (
        <div
          className="min-w-0 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2"
          role="region"
          aria-label={media.caption}
          tabIndex={0}
        >
          <table className="w-full min-w-64 border-collapse text-[0.85rem] leading-[1.55] tabular-nums">
            <caption className="text-fg-secondary mbe-[0.35rem] text-start">
              {media.caption}
            </caption>
            <thead>
              <tr>
                {media.headings.map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className={`${cell} bg-[var(--color-bg-raised,var(--color-bg-panel))]`}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {media.rows.map(([label, ...values]) => (
                <tr key={label}>
                  <th scope="row" className={cell}>
                    {label}
                  </th>
                  {values.map((value, index) => (
                    <td key={index} className={cell}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "flow":
      return (
        <ol className="grid list-none gap-[0.15rem] p-0 text-center">
          {media.items.map((item, index) => (
            <li key={`${index}-${item}`} className="grid gap-[0.15rem]">
              <span className={`${panel} px-[0.65rem] py-[0.55rem]`}>{item}</span>
              {index < media.items.length - 1 && (
                <span aria-hidden="true" className="text-fg-secondary leading-[1.05]">
                  ↓
                </span>
              )}
            </li>
          ))}
        </ol>
      );
    case "pairs":
      return (
        <dl className="grid gap-[0.4rem]">
          {media.items.map(({ label, value }) => (
            <div key={label} className={`${panel} grid gap-[0.18rem] px-[0.65rem] py-[0.55rem]`}>
              <dt className="text-fg-secondary text-[0.82rem]">{label}</dt>
              <dd className="m-0 font-[620]">{value}</dd>
            </div>
          ))}
        </dl>
      );
    case "bars":
      return (
        <div className="tabular-nums">
          <div className="text-fg-secondary flex justify-between text-xs" aria-hidden="true">
            <span>0</span>
            <span>
              {media.max}
              {media.unit}
            </span>
          </div>
          <ul className="grid list-none gap-[0.65rem] p-0">
            {media.rows.map(({ label, value }) => (
              <li
                key={label}
                className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-[0.35rem] gap-y-[0.15rem] text-[0.88rem]"
              >
                <span>{label}</span>
                <strong>
                  {value}
                  {media.unit}
                </strong>
                <span
                  className="col-span-full block h-[0.45rem] bg-[color-mix(in_oklab,var(--color-fg-secondary)_18%,var(--color-bg-panel))]"
                  aria-hidden="true"
                >
                  <span
                    className="block h-full bg-[var(--exhibit-accent)]"
                    style={{ inlineSize: `${(value / media.max) * 100}%` }}
                  />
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
