import { describe, expect, it } from "vitest";
import { metadata } from "../page";

describe("knowledge graph share metadata", () => {
  it("uses the graph's title and description for both share cards", () => {
    expect(metadata).toMatchObject({
      alternates: { canonical: "/knowledge-graph" },
      openGraph: {
        type: "website",
        url: "/knowledge-graph",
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
