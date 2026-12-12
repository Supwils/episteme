// Imported by the server layout only: a client module importing this would put
// every physics tier's atlas text back into its bundle.
import P0 from "@/content/universe-physics/physics/P0-classical-mechanics";
import P1 from "@/content/universe-physics/physics/P1-thermodynamics";
import P2 from "@/content/universe-physics/physics/P2-electromagnetism";
import P3 from "@/content/universe-physics/physics/P3-relativity";
import P4 from "@/content/universe-physics/physics/P4-quantum-mechanics";
import P5 from "@/content/universe-physics/physics/P5-atomic-molecular";
import P6 from "@/content/universe-physics/physics/P6-nuclear-particle";
import P7 from "@/content/universe-physics/physics/P7-standard-model";
import P8 from "@/content/universe-physics/physics/P8-frontier";
import { toTierCards } from "@/subjects/physics/lib/tier-card";
import { toTierExcerpts } from "@/app/universe-physics/_components/tier-excerpts";

const tiers = [P0, P1, P2, P3, P4, P5, P6, P7, P8];

export const PHYSICS_TIER_CARDS = toTierCards(tiers);
export const PHYSICS_TIER_EXCERPTS = toTierExcerpts(tiers);
