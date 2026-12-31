import type { CSSProperties } from "react";
import { loadFigure } from "@/lib/figures";

/** A registered line drawing, inlined so its strokes and labels follow the theme. */
export function FigureDrawing({
  id,
  accent,
  className,
}: {
  id: string;
  accent: string;
  className?: string;
}) {
  const figure = loadFigure(id);
  if (!figure) return null;
  return (
    <svg
      viewBox={figure.viewBox}
      role="img"
      aria-label={figure.alt}
      className={className}
      style={{ "--figure-accent": accent } as CSSProperties}
      fontFamily="var(--font-sans)"
      dangerouslySetInnerHTML={{ __html: figure.body }}
    />
  );
}
