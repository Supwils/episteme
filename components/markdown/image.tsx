import { isSafeHref } from "@/lib/urls";
import { registeredImageId } from "@/lib/markdown-link";
import { RegisteredImage } from "@/components/RegisteredImage";
import { MarkdownZoomableImage } from "./MarkdownInteractions";

export function MarkdownImage({
  src,
  alt,
  accentColor = "#c8a45a",
  inline = false,
}: {
  src: string;
  alt: string;
  accentColor?: string;
  inline?: boolean;
}) {
  if (!isSafeHref(src)) return null;
  const registered = registeredImageId(src);
  if (registered) return <RegisteredImage id={registered} alt={alt} inline={inline} />;
  if (!inline) return <MarkdownZoomableImage src={src} alt={alt} accentColor={accentColor} />;
  return (
    // Legacy Markdown URLs may use hosts outside the image optimizer's allowlist.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="inline max-w-full rounded"
    />
  );
}
