// A frame shows current values and touched indices; green marks final positions
// except in insertion sort, where it marks a currently ordered prefix.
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
      sorted[j - 1] = false;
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
    if (i !== hi) {
      [a[i], a[hi]] = [a[hi]!, a[i]!];
      swaps++;
    }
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
    note: "相邻元素逆序就交换，每趟把剩下的最大值移到末尾。整趟没有交换时提前结束。",
    run: bubble,
  },
  {
    key: "insertion",
    label: "插入排序",
    best: "O(n)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    note: "把下一个元素插入左边已经有序的前缀。序列接近有序时，只需少量相邻交换。",
    run: insertion,
  },
  {
    key: "selection",
    label: "选择排序",
    best: "O(n²)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    note: "每趟从未排序区选最小值并移到前端。每趟至多交换一次，比较次数取决于元素个数。",
    run: selection,
  },
  {
    key: "quick",
    label: "快速排序",
    best: "O(n log n)",
    avg: "O(n log n)",
    worst: "O(n²)",
    space: "平均 O(log n)，最坏 O(n)",
    note: "以当前区间的末元素为基准，小于基准的值放左侧，其余放右侧。顺序或大量重复的数据可能持续划出不均等的区间。",
    run: quick,
  },
  {
    key: "merge",
    label: "归并排序",
    best: "O(n log n)",
    avg: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)",
    note: "将区间对半拆开，再用缓冲区合并。图上只计写回原数组的次数。",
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

export const INPUT_PATTERNS = [
  { id: "random", label: "随机" },
  { id: "ascending", label: "已排序" },
  { id: "descending", label: "逆序" },
  { id: "duplicates", label: "重复值" },
] as const;
export type InputPattern = (typeof INPUT_PATTERNS)[number]["id"];

export function sortingInput(pattern: InputPattern, base: readonly number[]): number[] {
  switch (pattern) {
    case "random":
      return [...base];
    case "ascending":
      return [...base].sort((a, b) => a - b);
    case "descending":
      return [...base].sort((a, b) => b - a);
    case "duplicates":
      return base.map((value) => 20 * Math.ceil(value / 20));
  }
}
