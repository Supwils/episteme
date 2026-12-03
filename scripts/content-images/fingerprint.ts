import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import sharp from "sharp";
import { COMPACT_WIDTHS, RESPONSIVE_WIDTHS, type ImageProfile } from "../../lib/image-rights.ts";

export const IMAGE_WEBP_OPTIONS = { quality: 80, effort: 5 } as const;

export function imageEncoding(profile: ImageProfile) {
  return profile === "compact"
    ? { widths: COMPACT_WIDTHS, webp: { quality: 70, effort: 4 } }
    : { widths: RESPONSIVE_WIDTHS, webp: IMAGE_WEBP_OPTIONS };
}

export function imageFileHash(file: string): string {
  return createHash("sha256").update(readFileSync(file)).digest("hex");
}

// Timestamps change on checkout and can be preserved by file copies. Only the
// original bytes and encoding recipe establish whether a derivative is current.
export function imageGenerationHash(file: string, profile?: ImageProfile): string {
  return createHash("sha256")
    .update(imageFileHash(file))
    .update(
      JSON.stringify({
        ...imageEncoding(profile),
        sharp: sharp.versions.sharp,
      })
    )
    .digest("hex");
}
