import { cache, Fragment } from "react";
import { loadImageManifest } from "@/lib/image-rights";
import { isSafeHref } from "@/lib/urls";

const getManifest = cache(() => loadImageManifest());

function renderAttribution(attribution: string) {
  return attribution.split(/<(https?:\/\/[^<>\s]+)>/gi).map((part, index) => {
    if (index % 2 === 0) return part;
    if (!isSafeHref(part)) return `<${part}>`;
    return (
      <Fragment key={index}>
        {"<"}
        <a href={part} className="[overflow-wrap:anywhere] underline underline-offset-2">
          {part}
        </a>
        {">"}
      </Fragment>
    );
  });
}

/**
 * 登记图像的服务端渲染（T-IMAGE-01）：文章中 `![alt](/images/<id>)` 渲染为
 * 响应式 <figure>——webp srcset、显式宽高（防 CLS）、lazy/async、署名
 * figcaption。只读构建期 manifest，不进客户端 bundle。
 */
export function RegisteredImage({
  id,
  alt,
  inline = false,
  priority = false,
  className,
  openFullSize = false,
  sizes = "(min-width: 900px) 880px, 100vw",
}: {
  id: string;
  alt: string;
  inline?: boolean;
  priority?: boolean;
  className?: string;
  sizes?: string;
  openFullSize?: boolean;
}) {
  const entry = getManifest()[id];
  if (!entry || entry.variants.length === 0) return null;

  const srcSet = entry.variants.map((v) => `/images/${v.file} ${v.width}w`).join(", ");
  const fallback = entry.variants[entry.variants.length - 1]!;
  // Inline Markdown must stay phrasing content inside its paragraph. Preserve
  // the figure semantics and attribution without an invalid nested <figure>.
  const Frame = inline ? "span" : "figure";
  const Caption = inline ? "span" : "figcaption";

  return (
    <Frame
      className={className ?? (inline ? "my-8 block" : "my-8")}
      role={inline ? "figure" : undefined}
    >
      {/* 刻意用原生 img：变体在构建期由 gen-content-images 生成（webp srcset），
          next/image 的运行时优化与静态导出部署模型不符（同 MarkdownInteractions 的既有取舍）。 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/${fallback.file}`}
        srcSet={srcSet}
        sizes={sizes}
        width={entry.width}
        height={entry.height}
        alt={alt || entry.title}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className="border-border-faint h-auto w-full rounded-lg border"
      />
      <Caption className="text-fg-muted mt-2.5 block text-[12px] leading-relaxed">
        {entry.title}
        {openFullSize && (
          <a
            className="ms-2 underline underline-offset-2"
            href={`/images/${fallback.file}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            打开大图（新标签页）
          </a>
        )}
        {entry.attribution ? (
          <span className="text-fg-disabled">　{renderAttribution(entry.attribution)}</span>
        ) : null}
      </Caption>
    </Frame>
  );
}
