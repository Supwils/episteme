export const WORD_COUNT = 16;
export const LINE_WORDS = 4;
export const LINE_COUNT = WORD_COUNT / LINE_WORDS;
export const CACHE_STRIDES = [1, 2, 4, 8] as const;
export const CACHE_WAYS = [1, 2, 4] as const;

export type CacheStride = (typeof CACHE_STRIDES)[number];
export type CacheWays = (typeof CACHE_WAYS)[number];
export type CacheOutcome = "hit" | "compulsory" | "conflict" | "capacity";

export type CacheStep = {
  address: number;
  line: number;
  hit: boolean;
};

export type CacheStrideResult = {
  accesses: number;
  hits: number;
  misses: number;
  stride: CacheStride;
  steps: readonly CacheStep[];
};

type CacheTraceStep = CacheStep & {
  set: number;
  outcome: CacheOutcome;
  evicted: number | null;
  sets: readonly (readonly number[])[];
};

const ALLOWED_STRIDES = new Set<number>(CACHE_STRIDES);

export function clampStride(stride: number): CacheStride {
  return ALLOWED_STRIDES.has(stride) ? (stride as CacheStride) : 1;
}

export function lineOf(address: number): number {
  return Math.floor(address / LINE_WORDS);
}

export function strideAccesses(stride: CacheStride): number[] {
  return Array.from({ length: Math.ceil(WORD_COUNT / stride) }, (_, index) => index * stride);
}

function touch(queue: number[], line: number, size: number) {
  const originalIndex = queue.indexOf(line);
  if (originalIndex >= 0) queue.splice(originalIndex, 1);
  const evicted = originalIndex < 0 && queue.length === size ? queue.shift()! : null;
  queue.push(line);
  return { hit: originalIndex >= 0, evicted };
}

export function simulateCacheTrace(addresses: readonly number[], ways: CacheWays) {
  const setCount = LINE_COUNT / ways;
  const sets = Array.from({ length: setCount }, () => [] as number[]);
  const seen = new Set<number>();
  const fullyAssociative: number[] = [];
  const totals: Record<CacheOutcome, number> = { hit: 0, compulsory: 0, conflict: 0, capacity: 0 };

  const steps = addresses.map((address): CacheTraceStep => {
    const line = lineOf(address);
    const set = line % setCount;
    const { hit, evicted } = touch(sets[set]!, line, ways);
    const reference = touch(fullyAssociative, line, LINE_COUNT);
    // The 3C rule compares a miss to the same trace in an LRU cache with one set.
    const outcome = hit
      ? "hit"
      : !seen.has(line)
        ? "compulsory"
        : reference.hit
          ? "conflict"
          : "capacity";
    totals[outcome]++;
    seen.add(line);

    return { address, line, hit, set, outcome, evicted, sets: sets.map((queue) => [...queue]) };
  });

  return { steps, totals };
}

export function simulateCacheStride(stride: number): CacheStrideResult {
  const step = clampStride(stride);
  const result = simulateCacheTrace(strideAccesses(step), 1);
  return {
    accesses: result.steps.length,
    hits: result.totals.hit,
    misses: result.steps.length - result.totals.hit,
    stride: step,
    steps: result.steps.map(({ address, line, hit }) => ({ address, line, hit })),
  };
}
