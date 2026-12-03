import { cache } from "react";
import { CUISINE_PHOTOS } from "@/content/world-cuisine/photos";
import { loadImageManifest } from "@/lib/image-rights";
import styles from "./atlas.module.css";

const getManifest = cache(loadImageManifest);
const AI_IMAGE_CAPTION = "AI 生成示意图";

export function AtlasPhoto({
  subject,
  priority = false,
  thumbnail = false,
  sizes,
}: {
  subject: string;
  priority?: boolean;
  thumbnail?: boolean;
  sizes?: string;
}) {
  const photo = CUISINE_PHOTOS[subject];
  if (!photo) return null;
  const image = getManifest()[photo.id];
  const fallback = image?.variants.at(-1);
  if (!image || !fallback) return null;
  const caption =
    thumbnail && image.title.includes(AI_IMAGE_CAPTION) ? AI_IMAGE_CAPTION : image.title;

  return (
    <figure className={thumbnail ? styles.thumbnail : styles.photo}>
      {/* Static responsive variants come from the repository's image pipeline. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={styles.photoImage}
        src={`/images/${fallback.file}`}
        srcSet={image.variants
          .map((variant) => `/images/${variant.file} ${variant.width}w`)
          .join(", ")}
        sizes={
          sizes ??
          (thumbnail
            ? "(min-width: 850px) 288px, (min-width: 520px) 45vw, 90vw"
            : priority
              ? "(min-width: 850px) 55vw, 100vw"
              : "(min-width: 850px) 45vw, 100vw")
        }
        alt={photo.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}
