import type { DistributionType } from "./distribution-model";

type DistributionConfig = { type: DistributionType; label: string; color: string };

export const DISTRIBUTIONS: readonly DistributionConfig[] = [
  { type: "normal", label: "正态分布", color: "var(--distribution-normal)" },
  { type: "uniform", label: "均匀分布", color: "var(--distribution-uniform)" },
  { type: "exponential", label: "指数分布", color: "var(--distribution-exponential)" },
  { type: "binomial", label: "二项分布", color: "var(--distribution-binomial)" },
];

export const REAL_WORLD_EXAMPLES: Record<
  DistributionType,
  { title: string; description: string }[]
> = {
  normal: [
    {
      title: "成组测量的平均值",
      description:
        "许多独立、同分布且方差有限的观测取平均，样本量越大，标准化后的平均值通常越接近正态。",
    },
    {
      title: "读数误差",
      description: "可用正态模型近似许多小扰动叠加后的误差，再用重复读数检查模型是否合适。",
    },
    {
      title: "模拟尺寸偏差",
      description: "从目标值附近的钟形分布抽样，可以练习计算超出上下公差的概率。",
    },
  ],
  uniform: [
    {
      title: "线段上的随机点",
      description: "在同一条尺子上等机会取位置，等长的两个区间被命中的概率相同。",
    },
    {
      title: "均匀伪随机数",
      description: "模拟程序常将 [0, 1) 内的均匀伪随机数缩放到需要抽样的区间。",
    },
    {
      title: "等候班车",
      description: "若发车间隔固定，且到达时刻在相邻两班之间均匀分布，等候时间也服从均匀分布。",
    },
  ],
  exponential: [
    {
      title: "原子核的衰变时间",
      description: "对衰变率恒定的单个原子核，从现在到衰变的等待时间可用指数分布描述。",
    },
    {
      title: "相邻来电的间距",
      description: "若某时段的来电可用到达率恒定的泊松过程描述，相邻来电的时间间隔服从指数分布。",
    },
    {
      title: "恒定故障率下的寿命",
      description: "在故障率可视为恒定的阶段，可以用指数分布估计设备仍能工作的时间。",
    },
  ],
  binomial: [
    {
      title: "抛硬币",
      description: "独立抛同一枚硬币 n 次。每次正面概率相同，正面总数服从二项分布。",
    },
    {
      title: "重复抽检",
      description: "从同一批产品独立、有放回地抽检，次品概率固定时，次品总数服从二项分布。",
    },
    {
      title: "通信误码",
      description:
        "假设每个比特独立出错，且误码概率相同，一段固定长度的数据中出错的比特数服从二项分布。",
    },
  ],
};
