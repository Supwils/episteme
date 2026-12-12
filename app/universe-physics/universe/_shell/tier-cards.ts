// Imported by the server layout only: a client module importing this would put
// every universe tier's atlas text back into its bundle.
import T0 from "@/content/universe-physics/cosmos/T0";
import T1 from "@/content/universe-physics/cosmos/T1";
import T2 from "@/content/universe-physics/cosmos/T2";
import T3 from "@/content/universe-physics/cosmos/T3";
import T4 from "@/content/universe-physics/cosmos/T4";
import T5 from "@/content/universe-physics/cosmos/T5";
import T6 from "@/content/universe-physics/cosmos/T6";
import T7 from "@/content/universe-physics/cosmos/T7";
import { toTierCards } from "@/subjects/physics/lib/tier-card";
import { toTierExcerpts } from "@/app/universe-physics/_components/tier-excerpts";

const tiers = [T0, T1, T2, T3, T4, T5, T6, T7];

export const UNIVERSE_TIER_CARDS = toTierCards(tiers);
export const UNIVERSE_TIER_EXCERPTS = toTierExcerpts(tiers);
