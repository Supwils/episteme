import Link from "next/link";
import { loadImageManifest } from "@/lib/image-rights";

/**
 * A primary source from the registered image library, linked to the article that
 * reads it. Loads lazily: the hero cover stays the page's largest first paint.
 */
export function SourceFigure({
  image,
  alt,
  caption,
  href,
  sizes = "(min-width: 1024px) 24rem, 100vw",
}: {
  /** Id in `content-assets/images`. */
  image: string;
  alt: string;
  caption: string;
  href: string;
  sizes?: string;
}) {
  const entry = loadImageManifest()[image];
  const smallest = entry?.variants[0];
  // The page still reads without its picture, like the hero cover beside it.
  if (!entry || !smallest) return null;
  return (
    <figure className="source-figure">
      {/* The registered WebP variants are generated at build time. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/${smallest.file}`}
        srcSet={entry.variants.map(({ file, width }) => `/images/${file} ${width}w`).join(", ")}
        sizes={sizes}
        width={entry.width}
        height={entry.height}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
      <figcaption>
        <Link href={href} prefetch={false}>
          {caption}
        </Link>
        {entry.attribution ? <small>{entry.attribution}</small> : null}
      </figcaption>
    </figure>
  );
}
