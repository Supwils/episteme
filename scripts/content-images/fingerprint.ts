import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import sharp from "sharp";
import { RESPONSIVE_WIDTHS } from "../../lib/image-rights.ts";

export const IMAGE_WEBP_OPTIONS = { quality: 80, effort: 5 } as const;

export function imageFileHash(file: string): string {
  return createHash("sha256").update(readFileSync(file)).digest("hex");
}

// Timestamps change on checkout and can be preserved by file copies. Only the
// original bytes and encoding recipe establish whether a derivative is current.
export function imageGenerationHash(file: string): string {
  return createHash("sha256")
    .update(imageFileHash(file))
    .update(
      JSON.stringify({
        widths: RESPONSIVE_WIDTHS,
        webp: IMAGE_WEBP_OPTIONS,
        sharp: sharp.versions.sharp,
      })
    )
    .digest("hex");
}
