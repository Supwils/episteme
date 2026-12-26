import type { CuratedLearningPath } from "./curated-learning-paths";

export const FORMAL_SCIENCE_DOMAIN_SPINE_PATHS: readonly CuratedLearningPath[] = [
  {
    id: "physics-unification-spine",
    scope: "domain-spine",
    title: "从测量运动到量子引力",
    question: "从测量日常运动出发，怎样走到相对论与量子力学的难题？",
    steps: [
      {
        nodeId: "physics:measurement-motion-energy",
        level: 1,
        evidenceMode: "observation",
        transition: "先学会测量长度、时间和速度，才能谈规律。",
      },
      {
        nodeId: "physics:P0",
        level: 2,
        evidenceMode: "formal",
        transition: "牛顿用力和运动定律，算出了苹果和行星的轨迹。",
      },
      {
        nodeId: "physics:P3",
        level: 3,
        evidenceMode: "formal",
        transition: "爱因斯坦发现，时间会变慢，空间会弯曲。",
      },
      {
        nodeId: "physics:P7",
        level: 4,
        evidenceMode: "experimental",
        transition: "微观世界的粒子，以及它们之间的相互作用。",
      },
      {
        nodeId: "physics:前沿物理--弦理论",
        level: 5,
        evidenceMode: "synthesis",
        transition: "怎样把引力和量子理论合成一套，目前还没有答案。",
      },
    ],
  },
  {
    id: "mathematics-prime-frontier-spine",
    scope: "domain-spine",
    title: "从数轴到黎曼猜想",
    question: "从数轴上的数出发，怎样走到悬置了一百六十多年的黎曼猜想？",
    steps: [
      {
        nodeId: "mathematics:number-line",
        level: 1,
        evidenceMode: "formal",
        transition: "把数放在一条线上，看清大小和距离。",
      },
      {
        nodeId: "mathematics:number-theory",
        level: 2,
        evidenceMode: "formal",
        transition: "整除和素数里，藏着可以严格证明的规律。",
      },
      {
        nodeId: "mathematics:complex-number",
        level: 3,
        evidenceMode: "formal",
        prerequisiteIds: ["mathematics:number-line"],
        transition: "给数轴添上一个方向，−1 也能开平方。",
      },
      {
        nodeId: "mathematics:numerical-methods",
        level: 4,
        evidenceMode: "experimental",
        prerequisiteIds: ["mathematics:derivative"],
        transition: "用计算机逐个检查，能验证很多，却不能代替证明。",
      },
      {
        nodeId: "mathematics:riemann-hypothesis",
        level: 5,
        evidenceMode: "synthesis",
        prerequisiteIds: ["mathematics:complex-analysis"],
        transition: "一个关于素数分布的猜想，一百六十多年无人证明。",
      },
    ],
  },
  {
    id: "computer-science-learning-systems-spine",
    scope: "domain-spine",
    title: "从程序构想到基础模型",
    question: "从写下一条条指令，到让机器自己从数据里学习，中间经过了什么？",
    steps: [
      {
        nodeId: "computer-science:ada-lovelace",
        level: 1,
        evidenceMode: "interpretation",
        transition: "一百八十多年前，她已想到机器不只会算数。",
      },
      {
        nodeId: "computer-science:data-structures",
        level: 2,
        evidenceMode: "formal",
        transition: "资料摆放的方式，决定查找有多快。",
      },
      {
        nodeId: "computer-science:gradient-descent-backprop",
        level: 3,
        evidenceMode: "formal",
        transition: "让机器一点点减少错误，这就是“学习”。",
      },
      {
        nodeId: "computer-science:attention-and-transformers",
        level: 4,
        evidenceMode: "experimental",
        transition: "让模型知道一句话里哪些词彼此有关。",
      },
      {
        nodeId: "computer-science:large-language-models",
        level: 5,
        evidenceMode: "synthesis",
        transition: "聊天机器人是怎样训练的，能做什么，又会在哪里出错。",
      },
    ],
  },
];
