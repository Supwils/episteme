type Pair = { label: string; value: string };

export type PlateMedia =
  | { type: "flow"; items: readonly string[] }
  | { type: "pairs"; items: readonly Pair[] }
  | { type: "bars"; max: number; unit: string; rows: readonly { label: string; value: number }[] }
  | { type: "image"; id: string; alt: string }
  | {
      type: "table";
      caption: string;
      headings: readonly string[];
      rows: readonly (readonly string[])[];
    }
  | { type: "water-density-range" }
  | { type: "sliding-puzzle" }
  | { type: "triangle-areas"; squareOnHypotenuse: boolean };

export type ArticlePlate = {
  path: `/${string}`;
  title: string;
  instruction: string;
  kind: "机制示意" | "档案读图" | "原始数据" | "数据复算" | "结构对照";
  sources: readonly { href: string; label: string }[];
  steps: readonly [
    { title: string; text: string; media: PlateMedia },
    ...{ title: string; text: string; media: PlateMedia }[],
  ];
};
