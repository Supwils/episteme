import fs from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ImageRightsSchema, loadImageManifest, loadImageRights } from "@/lib/image-rights";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("image rights loaders", () => {
  it.each(["cc-by", "cc-by-sa", "cc-by-nd"])(
    "requires a non-blank attribution for %s",
    (license) => {
      const rights = {
        title: "示意图",
        author: "作者",
        sourceUrl: "https://example.org/image",
        provenance: "原图",
        license,
      };
      for (const attribution of [undefined, "", "   "]) {
        expect(ImageRightsSchema.safeParse({ ...rights, attribution }).success).toBe(false);
      }
      expect(ImageRightsSchema.safeParse({ ...rights, attribution: "作者 · CC BY" }).success).toBe(
        true
      );
    }
  );

  it("returns null for an unknown image id", () => {
    expect(loadImageRights("does-not-exist-image-id")).toBeNull();
  });

  it("returns null instead of throwing when a rights file is not JSON", () => {
    vi.spyOn(fs, "existsSync").mockReturnValue(true);
    vi.spyOn(fs, "readFileSync").mockReturnValue("not-json");
    expect(loadImageRights("broken")).toBeNull();
  });

  it("returns an empty manifest instead of throwing when the file is corrupt", () => {
    vi.spyOn(fs, "existsSync").mockReturnValue(true);
    vi.spyOn(fs, "readFileSync").mockReturnValue("{");
    expect(loadImageManifest()).toEqual({});
  });
});
