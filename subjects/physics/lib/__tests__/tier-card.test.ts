import { describe, expect, it } from "vitest";
import type { TierContent } from "../content";
import { toTierCard, toTierCards } from "../tier-card";

const content: TierContent = {
  tier: "P1",
  name: { primary: "热力学", latin: "Thermodynamics" },
  tagline: "能量与熵",
  dataCards: [
    { label: "a", value: "1", hint: "not printed on the card" },
    { label: "b", value: "2", latinLabel: "B" },
    { label: "c", value: "3" },
    { label: "d", value: "4" },
  ],
  narrative: [{ heading: "h", body: ["long atlas text"] }],
  sources: [{ label: "s", url: "https://example.org", kind: "paper" }],
};

describe("tier card", () => {
  it("keeps only what the subject card prints", () => {
    expect(toTierCard(content)).toEqual({
      name: { primary: "热力学", latin: "Thermodynamics" },
      tagline: "能量与熵",
      dataCards: [
        { label: "a", value: "1" },
        { label: "b", value: "2" },
        { label: "c", value: "3" },
      ],
    });
    expect(toTierCard({ ...content, whisper: "w" }).whisper).toBe("w");
  });

  it("keys the cards by tier", () => {
    expect(Object.keys(toTierCards([content, { ...content, tier: "P2" }]))).toEqual(["P1", "P2"]);
  });
});
