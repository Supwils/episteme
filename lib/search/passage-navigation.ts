import type { ImageLocation, TextFragment } from "./corpus";

function encodeTextDirectivePart(text: string) {
  // URL parsing UTF-8 encodes non-ASCII in the fragment. Leave those characters
  // in the JSON so compression can share them with the article excerpt.
  return text.replace(/\p{ASCII}+/gu, (ascii) => encodeURIComponent(ascii).replace(/-/g, "%2D"));
}

export function passageHref(url: string, { text, prefix, suffix }: TextFragment) {
  const separator = url.includes("#") ? ":~:" : "#:~:";
  const match = encodeTextDirectivePart(text);
  if (!prefix && !suffix) return `${url}${separator}text=${match}`;
  const before = prefix ? `${encodeTextDirectivePart(prefix)}-,` : "";
  const after = suffix ? `,-${encodeTextDirectivePart(suffix)}` : "";
  // Browsers scroll to the first matching directive. Keep a plain match when
  // a neighbouring image label or other markup changes the rendered context.
  return `${url}${separator}text=${before}${match}${after}&text=${match}`;
}

interface PassageSource {
  url: string;
  formulaSectionId?: string | null;
  imageLocation?: ImageLocation;
  fragment?: TextFragment;
}

export function passageDestination({
  url,
  formulaSectionId,
  imageLocation,
  fragment,
}: PassageSource) {
  const article = url.split("#", 1)[0];
  if (typeof formulaSectionId === "string") {
    return {
      label: "跳到公式所在章节",
      href: `${article}#${encodeURIComponent(formulaSectionId)}`,
    };
  }
  if (formulaSectionId === null) return { label: "打开公式所在文章", href: url };
  if (imageLocation) {
    const { caption, sectionId } = imageLocation;
    const href = sectionId ? `${article}#${encodeURIComponent(sectionId)}` : url;
    if (caption) return { label: "跳到图注", href: passageHref(href, { text: caption }) };
    return { label: sectionId ? "跳到图片所在章节" : "打开图片所在文章", href };
  }
  if (fragment) return { label: "跳到匹配段落", href: passageHref(url, fragment) };
  return { label: "打开文章", href: url };
}
