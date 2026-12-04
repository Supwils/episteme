export const PROBABILITY_EXPERIMENT_ID = "probability-sampling";

export const EXPERIMENTS = {
  coin: { label: "抛硬币", outcomes: ["正面", "反面"] },
  dice: { label: "掷骰子", outcomes: ["1 点", "2 点", "3 点", "4 点", "5 点", "6 点"] },
  card: { label: "抽牌", outcomes: ["红心", "黑桃", "方块", "梅花"] },
} as const;

export type Experiment = keyof typeof EXPERIMENTS;

type Observation = { total: number; counts: number[] };
export type Run = Observation & { samples: Observation[]; stride: number };

export function emptyRun(type: Experiment): Run {
  return { total: 0, counts: EXPERIMENTS[type].outcomes.map(() => 0), samples: [], stride: 1 };
}

export function draw(type: Experiment, heads: number, random: number) {
  if (type === "coin") return random < heads / 100 ? 0 : 1;
  return Math.floor(random * EXPERIMENTS[type].outcomes.length);
}

// Keep the first observation and evenly spaced snapshots. The live endpoint
// always uses the exact totals, including between snapshots during a long run.
export function appendDraws(run: Run, draws: number[]): Run {
  const counts = [...run.counts];
  let { total, stride } = run;
  let samples = [...run.samples];
  for (const outcome of draws) {
    counts[outcome] = counts[outcome]! + 1;
    total += 1;
    if (total % stride !== 0) continue;
    samples.push({ total, counts: [...counts] });
    if (samples.length > 128) {
      stride *= 2;
      samples = samples.filter((sample) => sample.total === 1 || sample.total % stride === 0);
    }
  }
  return { counts, total, stride, samples };
}
