import type { AnyTierId } from "./tier";

export const EXPERIMENT_PATH = "/universe-physics/experiments";
export const EXPERIMENT_QUERY = "experiment";

export const PHYSICS_EXPERIMENTS = [
  {
    id: "miller-urey",
    title: "米勒-尤里实验",
    subtitle: "生命起源的化学基础",
    year: "1953",
    field: "化学 / 生物学",
    description:
      "1953年论文报告：甲烷、氨、氢气和水蒸气的还原性气体模型，在加热与电放电供能下可非生物合成氨基酸；实验没有制造生命。",
    reading: null,
  },
  {
    id: "double-slit",
    title: "双缝实验",
    subtitle: "从经典干涉到单粒子统计",
    year: "1801",
    field: "量子力学",
    description:
      "19世纪初杨研究经典光干涉；20世纪单粒子实验显示，相干路径可形成干涉，完全可区分的路径标记会消除两路交叉项，不依赖有人阅读记录。",
    reading: { slug: "量子物理--波粒二象性", title: "波粒二象性" },
  },
  {
    id: "galileos-ramp",
    title: "伽利略斜面实验",
    subtitle: "运动学的开端",
    year: "1638（著作叙述）",
    field: "经典力学",
    description:
      "用实心球纯滚动模型记录距离和时间，再按坡度拟合 s 对 t² 的斜率，比较各自的加速度。",
    reading: { slug: "经典物理--牛顿三大定律", title: "牛顿三大定律" },
  },
  {
    id: "rutherford",
    title: "卢瑟福散射实验",
    subtitle: "发现原子核",
    year: "1911",
    field: "原子物理",
    description:
      "改动 α 粒子的入射能量或瞄准距离，对照散射角与最近核距，理解大角度散射怎样支持原子核模型。",
    reading: { slug: "原子物理--rutherford-1911-gold-foil", title: "卢瑟福金箔实验" },
  },
  {
    id: "cavendish",
    title: "卡文迪什扭秤实验",
    subtitle: "称量地球",
    year: "1798",
    field: "引力物理",
    description:
      "改变大球质量和球心距，比较近邻引力、远端力矩抵消与平衡偏角，理解扭秤如何测量微弱引力。",
    reading: { slug: "经典物理--cavendish-1798-density", title: "卡文迪许 1798 年扭秤实验" },
  },
  {
    id: "pendulum-wave",
    title: "摆波实验",
    subtitle: "周期与同步之美",
    year: "现代演示",
    field: "波动力学",
    description:
      "跳到 15 秒或 30 秒观察十五个独立摆的相位。改变第八摆的长度，对照整数周期为何能重现队形。",
    reading: { slug: "经典物理--波动与振动", title: "波动与振动" },
  },
  {
    id: "black-hole-accretion",
    title: "黑洞吸积盘",
    subtitle: "吸积流与喷流示意",
    year: "理论示意",
    field: "天体物理",
    description:
      "旋转气体可形成吸积盘，角动量向外传递使气体持续内流。部分系统在视界外形成喷流；此处演示形态与流动方向。",
    reading: { slug: "相对论--克尔转动黑洞", title: "克尔转动黑洞" },
  },
  {
    id: "wave-interference",
    title: "波的干涉实验",
    subtitle: "相长与相消干涉",
    year: "1801",
    field: "波动光学",
    description:
      "两个相干波源的振幅在空间叠加，同相加强、反相减弱；等振幅且相差π时可完全抵消。图中的颜色表示所选物理量。",
    reading: { slug: "光学--interference-and-diffraction", title: "光的干涉与衍射" },
  },
  {
    id: "thermodynamic-cycles",
    title: "热力学循环",
    subtitle: "卡诺循环 PV 图",
    year: "1824",
    field: "热力学",
    description:
      "在 PV 图上展示卡诺循环的四个阶段：等温膨胀、绝热膨胀、等温压缩、绝热压缩。调节温度和体积比，观察热效率变化。",
    reading: { slug: "热力学--carnot-cycle-and-heat-engines", title: "卡诺循环与热机" },
  },
  {
    id: "lens-optics",
    title: "透镜光学",
    subtitle: "凸透镜与凹透镜成像",
    year: "理想薄透镜模型",
    field: "光学",
    description:
      "交互式光线图，展示凸透镜和凹透镜的成像原理。移动物体、调节焦距，观察实像与虚像的形成过程。",
    reading: { slug: "光学--geometric-optics-and-lenses", title: "几何光学与透镜成像" },
  },
  {
    id: "circuit-builder",
    title: "电路搭建",
    subtitle: "欧姆定律实验",
    year: "1827",
    field: "电学",
    description:
      "搭建简单串联电路，添加电池和电阻，用欧姆定律计算电流和电压降。可视化各元件的电压分配。",
    reading: { slug: "电磁学--电路分析与基尔霍夫定律", title: "电路分析与基尔霍夫定律" },
  },
  {
    id: "force-diagram",
    title: "力与加速度",
    subtitle: "牛顿第二定律",
    year: "理想模型",
    field: "经典力学",
    description: "选取斜面、滑轮、自由落体或弹簧，调节重力与各个力，比较合力的方向、大小与加速度。",
    reading: { slug: "经典物理--牛顿三大定律", title: "牛顿三大定律" },
  },
  {
    id: "wave-visualizer",
    title: "波动与电磁谱",
    subtitle: "单波、叠加与驻波",
    year: "理想模型",
    field: "波动力学",
    description: "调节频率、相位与振幅，核对图中的波长和周期，并比较各电磁波段的典型波长。",
    reading: { slug: "经典物理--波动与振动", title: "波动与振动" },
  },
] as const;

export type PhysicsExperiment = (typeof PHYSICS_EXPERIMENTS)[number];
export type PhysicsExperimentId = PhysicsExperiment["id"];

export function getExperimentHref(id?: PhysicsExperimentId, search = "") {
  const query = new URLSearchParams(search);
  if (id) query.set(EXPERIMENT_QUERY, id);
  else query.delete(EXPERIMENT_QUERY);
  const serialized = query.toString();
  return serialized ? `${EXPERIMENT_PATH}?${serialized}` : EXPERIMENT_PATH;
}

export function getPhysicsReadingHref(slug: string) {
  return `/universe-physics/knowledge-base/${encodeURIComponent(slug)}`;
}

const EXPERIMENT_BY_TIER: Partial<Record<AnyTierId, PhysicsExperimentId>> = {
  P0: "force-diagram",
  P1: "thermodynamic-cycles",
  P2: "wave-visualizer",
  P4: "double-slit",
};

export function getTierExperiment(tier: AnyTierId) {
  return PHYSICS_EXPERIMENTS.find(({ id }) => id === EXPERIMENT_BY_TIER[tier]);
}
