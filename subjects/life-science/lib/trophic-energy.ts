import { getFoodNetwork } from "./food-web";

const CHAINS = [
  { networkId: "forest", nodes: ["oak", "mouse", "fox"] },
  { networkId: "ocean", nodes: ["ice-algae", "krill", "blue-whale"] },
] as const;

export const ENERGY_CHAINS = CHAINS.map(({ networkId, nodes }) => {
  const network = getFoodNetwork(networkId)!;
  return {
    id: networkId,
    name: network.name,
    nodes: nodes.map((id) => network.nodes.find((node) => node.id === id)!),
  };
});

export const PRIMARY_PRODUCTION = 10_000;
export const EXAMPLE_TRANSFER = [10, 15] as const;
export const EXAMPLE_DETRITUS = 50;

/** Account for one production budget without counting intermediate transfers twice. */
export function energyBudget(transfer: readonly [number, number], detritusPercent: number) {
  let production = PRIMARY_PRODUCTION;
  const stages = transfer.map((percent) => {
    const forwarded = production * (percent / 100);
    const remainder = production - forwarded;
    const detritus = remainder * (detritusPercent / 100);
    const heat = remainder - detritus;
    const stage = { production, forwarded, detritus, heat };
    production = forwarded;
    return stage;
  });

  return {
    stages,
    detritus: stages.reduce((total, stage) => total + stage.detritus, 0),
    heat: stages.reduce((total, stage) => total + stage.heat, 0),
    finalProduction: production,
  };
}
