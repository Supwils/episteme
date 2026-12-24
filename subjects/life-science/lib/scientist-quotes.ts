import { DARWIN_NATURAL_SELECTION_PARAPHRASE } from "./scientists";

type ScientistLine = { text: string; kind: "quote" | "paraphrase" };

const LINES: Readonly<Record<string, ScientistLine>> = {
  darwin: { text: DARWIN_NATURAL_SELECTION_PARAPHRASE, kind: "paraphrase" },
  wallace: {
    text: "他比较马来群岛两侧的动物，发现相距很近的岛屿，物种却可能截然不同。",
    kind: "paraphrase",
  },
  mendel: {
    text: "他统计豌豆杂交后代的比例，推断性状由成对的因子传递。",
    kind: "paraphrase",
  },
  huxley: {
    text: "他在《人类在自然界的位置》里提出，最根本的问题是弄清人在自然界中的位置。",
    kind: "paraphrase",
  },
  lyell: {
    text: "他主张用今天仍在起作用的力量，解释地球过去的变化。",
    kind: "paraphrase",
  },
  margulis: {
    text: "她认为线粒体和叶绿体原是独立生活的细菌，后来与别的细胞共生。",
    kind: "paraphrase",
  },
  watson: {
    text: "他与克里克提出的双螺旋模型，让人看出遗传物质可以怎样复制。",
    kind: "paraphrase",
  },
  crick: {
    text: "他提出中心法则：序列信息一旦进入蛋白质，就不能再传出来。",
    kind: "paraphrase",
  },
  gould: {
    text: "他反复强调，进化没有预定的方向，不等于进步。",
    kind: "paraphrase",
  },
  dawkins: {
    text: "他在《自私的基因》里，把生物体比作基因用来保存自己的生存机器。",
    kind: "paraphrase",
  },
  woese: {
    text: "他比较核糖体 RNA，发现古菌与细菌是两类不同的生物。",
    kind: "paraphrase",
  },
  oparin: {
    text: "他提出，早期地球上的简单物质经过长期化学变化，可能逐步形成生命。",
    kind: "paraphrase",
  },
  muller: {
    text: "他用果蝇实验证明，X 射线会大幅提高突变率。",
    kind: "paraphrase",
  },
  hamilton: {
    text: "他用亲缘关系解释利他行为：帮助亲属，也能让自己的基因传下去。",
    kind: "paraphrase",
  },
};

export function getScientistLine(id: string): ScientistLine | undefined {
  return Object.hasOwn(LINES, id) ? LINES[id] : undefined;
}
