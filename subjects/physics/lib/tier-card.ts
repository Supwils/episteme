// The slice of a tier's atlas content that the HUD subject card prints. Server
// layouts derive it from content/ and hand it to the shell as props, so the
// card is in the server HTML and never waits for the tier's atlas chunk. No
// React or client code here: this module is imported from server components.
import type { TierContent } from "./content";
import type { AnyTierId } from "./tier";

export type TierCard = {
  name: TierContent["name"];
  tagline: string;
  whisper?: string;
  dataCards: Array<{ label: string; value: string }>;
};

export type TierCards = Partial<Record<AnyTierId, TierCard>>;

const CARD_DATA_COUNT = 3;

export function toTierCard(content: TierContent): TierCard {
  return {
    name: content.name,
    tagline: content.tagline,
    ...(content.whisper ? { whisper: content.whisper } : {}),
    dataCards: content.dataCards
      .slice(0, CARD_DATA_COUNT)
      .map(({ label, value }) => ({ label, value })),
  };
}

export function toTierCards(contents: readonly TierContent[]): TierCards {
  return Object.fromEntries(contents.map((content) => [content.tier, toTierCard(content)]));
}
