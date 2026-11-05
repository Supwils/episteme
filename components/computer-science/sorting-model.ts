// A single rendered frame: the array state plus which indices are being
// touched (compared/swapped) and which are confirmed in their final place.
export type Step = {
  arr: number[];
  active: [number, number] | null;
  sorted: boolean[];
  comps: number;
  swaps: number;
};

export type Algo = {
  key: string;
  label: string;
  best: string;
  avg: string;
  worst: string;
  space: string;
  note: string;
  run: (input: number[]) => Step[];
};

// Each instrumented sort records a snapshot on every comparison and swap, so the
// player can step through the exact decisions the algorithm makes. N is small,
// so copying the array per frame is cheap and keeps the frames immutable.
function snapshot(
  arr: number[],
  active: [number, number] | null,
  sorted: boolean[],
  comps: number,
  swaps: number
): Step {
  return { arr: [...arr], active, sorted: [...sorted], comps, swaps };
}

function bubble(input: number[]): Step[] {
  const a = [...input];
  const n = a.length;
  const sorted = new Array(n).fill(false);
  const steps: Step[] = [];
  let comps = 0;
  let swaps = 0;
  for (let i = 0; i < n - 1; i++) {
    let changed = false;
    for (let j = 0; j < n - 1 - i; j++) {
      comps++;
      steps.push(snapshot(a, [j, j + 1], sorted, comps, swaps));
      if (a[j]! > a[j + 1]!) {
        [a[j], a[j + 1]] = [a[j + 1]!, a[j]!];
        swaps++;
        changed = true;
        steps.push(snapshot(a, [j, j + 1], sorted, comps, swaps));
      }
    }
    sorted[n - 1 - i] = true;
    if (!changed) break;
  }
  sorted.fill(true);
  steps.push(snapshot(a, null, sorted, comps, swaps));
  return steps;
}

function selection(input: number[]): Step[] {
  const a = [...input];
  const n = a.length;
  const sorted = new Array(n).fill(false);
  const steps: Step[] = [];
  let comps = 0;
  let swaps = 0;
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      comps++;
      steps.push(snapshot(a, [min, j], sorted, comps, swaps));
      if (a[j]! < a[min]!) min = j;
    }
    if (min !== i) {
      [a[i], a[min]] = [a[min]!, a[i]!];
      swaps++;
    }
    sorted[i] = true;
    steps.push(snapshot(a, [i, min], sorted, comps, swaps));
  }
  sorted[n - 1] = true;
  steps.push(snapshot(a, null, sorted, comps, swaps));
  return steps;
}

function insertion(input: number[]): Step[] {
  const a = [...input];
  const n = a.length;
  const sorted = new Array(n).fill(false);
  const steps: Step[] = [];
  let comps = 0;
  let swaps = 0;
  sorted[0] = true;
  for (let i = 1; i < n; i++) {
    let j = i;
    while (j > 0) {
      comps++;
      steps.push(snapshot(a, [j - 1, j], sorted, comps, swaps));
      if (a[j - 1]! <= a[j]!) break;
      [a[j - 1], a[j]] = [a[j]!, a[j - 1]!];
      swaps++;
      steps.push(snapshot(a, [j - 1, j], sorted, comps, swaps));
      j--;
    }
    for (let k = 0; k <= i; k++) sorted[k] = true;
  }
  steps.push(snapshot(a, null, sorted, comps, swaps));
  return steps;
}

function quick(input: number[]): Step[] {
  const a = [...input];
  const n = a.length;
  const sorted = new Array(n).fill(false);
  const steps: Step[] = [];
  let comps = 0;
  let swaps = 0;
  const sort = (lo: number, hi: number) => {
    if (lo >= hi) {
      if (lo === hi) sorted[lo] = true;
      return;
    }
    const pivot = a[hi]!;
    let i = lo;
    for (let j = lo; j < hi; j++) {
      comps++;
      steps.push(snapshot(a, [j, hi], sorted, comps, swaps));
      if (a[j]! < pivot) {
        if (i !== j) {
          [a[i], a[j]] = [a[j]!, a[i]!];
          swaps++;
          steps.push(snapshot(a, [i, j], sorted, comps, swaps));
        }
        i++;
      }
    }
    [a[i], a[hi]] = [a[hi]!, a[i]!];
    swaps++;
    sorted[i] = true;
    steps.push(snapshot(a, [i, hi], sorted, comps, swaps));
    sort(lo, i - 1);
    sort(i + 1, hi);
  };
  sort(0, n - 1);
  sorted.fill(true);
  steps.push(snapshot(a, null, sorted, comps, swaps));
  return steps;
}

function merge(input: number[]): Step[] {
  const a = [...input];
  const n = a.length;
  const sorted = new Array(n).fill(false);
  const steps: Step[] = [];
  let comps = 0;
  let swaps = 0;
  const buf = new Array(n).fill(0);
  const run = (lo: number, hi: number) => {
    if (hi - lo < 1) return;
    const mid = (lo + hi) >> 1;
    run(lo, mid);
    run(mid + 1, hi);
    let i = lo;
    let j = mid + 1;
    let k = lo;
    while (i <= mid && j <= hi) {
      comps++;
      steps.push(snapshot(a, [i, j], sorted, comps, swaps));
      if (a[i]! <= a[j]!) buf[k++] = a[i++]!;
      else buf[k++] = a[j++]!;
    }
    while (i <= mid) buf[k++] = a[i++]!;
    while (j <= hi) buf[k++] = a[j++]!;
    for (let t = lo; t <= hi; t++) {
      a[t] = buf[t]!;
      swaps++;
      steps.push(snapshot(a, [t, t], sorted, comps, swaps));
    }
  };
  run(0, n - 1);
  sorted.fill(true);
  steps.push(snapshot(a, null, sorted, comps, swaps));
  return steps;
}

export const ALGOS: Algo[] = [
  {
    key: "bubble",
    label: "冒泡排序",
    best: "O(n)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    note: "相邻两两比较、逆序就交换，每一趟把最大的「冒」到末尾。直观但最慢。",
    run: bubble,
  },
  {
    key: "insertion",
    label: "插入排序",
    best: "O(n)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    note: "像理扑克：把每张新牌插入左边已排好的序列。对近乎有序的数据极快。",
    run: insertion,
  },
  {
    key: "selection",
    label: "选择排序",
    best: "O(n²)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    note: "每趟从未排序区里选出最小值放到前面。交换次数少，但比较恒为 O(n²)。",
    run: selection,
  },
  {
    key: "quick",
    label: "快速排序",
    best: "O(n log n)",
    avg: "O(n log n)",
    worst: "O(n²)",
    space: "O(log n)",
    note: "选一个基准把数组分成「小于」「大于」两半再递归。平均最快，最坏退化。",
    run: quick,
  },
  {
    key: "merge",
    label: "归并排序",
    best: "O(n log n)",
    avg: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)",
    note: "不断对半拆分再有序合并。最坏也稳定 O(n log n)，代价是额外空间。",
    run: merge,
  },
];

export const N = 22;

export function shuffledHeights(random: () => number): number[] {
  // Heights 8..100, shuffled — distinct-ish so bars read clearly.
  const a = Array.from({ length: N }, (_, i) => 8 + Math.round((92 * i) / (N - 1)));
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

// mulberry32: a tiny deterministic PRNG so server and client agree on the
// first array; Math.random() there would bake mismatched bar heights into
// the hydrated markup, which React does not patch.
function seededRandom(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export const INITIAL_HEIGHTS: readonly number[] = shuffledHeights(seededRandom(20260101));

export function randomArray(): number[] {
  return shuffledHeights(Math.random);
}
