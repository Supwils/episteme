import { describe, expect, it } from "vitest";
import { metadata as chipProcess } from "../chip-process/page";
import { metadata as gridFlow } from "../grid-flow/page";
import { metadata as materialsProfile } from "../materials-profile/page";
import { metadata as structureLab } from "../structure-lab/page";

describe("engineering toolbox share metadata", () => {
  it.each([
    ["chip-process", chipProcess],
    ["grid-flow", gridFlow],
    ["materials-profile", materialsProfile],
    ["structure-lab", structureLab],
  ])("uses the /engineering/%s title and summary in both share cards", (slug, metadata) => {
    const url = `/engineering/${slug}`;
    expect(metadata).toMatchObject({
      alternates: { canonical: url },
      openGraph: {
        type: "website",
        url,
        title: metadata.title,
        description: metadata.description,
      },
      twitter: {
        card: "summary_large_image",
        title: metadata.title,
        description: metadata.description,
      },
    });
  });
});
