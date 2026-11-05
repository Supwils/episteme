import type { DistributionType } from "./distribution-model";

type DistributionConfig = {
  type: DistributionType;
  label: string;
  labelEn: string;
  color: string;
  colorDim: string;
};

export const DISTRIBUTIONS: DistributionConfig[] = [
  {
    type: "normal",
    label: "正态分布",
    labelEn: "Gaussian",
    color: "var(--distribution-normal)",
    colorDim: "#4f46e5",
  },
  {
    type: "uniform",
    label: "均匀分布",
    labelEn: "Uniform",
    color: "var(--distribution-uniform)",
    colorDim: "#06b6d4",
  },
  {
    type: "exponential",
    label: "指数分布",
    labelEn: "Exponential",
    color: "var(--distribution-exponential)",
    colorDim: "#ec4899",
  },
  {
    type: "binomial",
    label: "二项分布",
    labelEn: "Binomial",
    color: "var(--distribution-binomial)",
    colorDim: "#d97706",
  },
];

export const REAL_WORLD_EXAMPLES: Record<
  DistributionType,
  { title: string; description: string; icon: string }[]
> = {
  normal: [
    {
      title: "身高分布",
      description: "成年人身高近似服从正态分布，均值约170cm，标准差约7cm",
      icon: "📏",
    },
    { title: "考试成绩", description: "大规模标准化考试分数通常呈钟形曲线分布", icon: "📝" },
    {
      title: "测量误差",
      description: "重复测量的随机误差服从正态分布（高斯误差定律）",
      icon: "🔬",
    },
  ],
  uniform: [
    { title: "掷骰子", description: "每个面出现的概率相等，均为1/6", icon: "🎲" },
    { title: "随机数生成", description: "计算机伪随机数生成器产生[0,1]均匀分布", icon: "💻" },
    { title: "公交到站", description: "若班车严格按时刻表运行，乘客到达时间间隔均匀", icon: "🚌" },
  ],
  exponential: [
    {
      title: "放射性衰变",
      description: "原子核衰变等待时间服从指数分布，参数为衰变常数λ",
      icon: "☢️",
    },
    { title: "客服等待时间", description: "电话呼叫中心两次来电之间的时间间隔", icon: "📞" },
    { title: "灯泡寿命", description: "电子元件在正常使用期间的故障间隔时间", icon: "💡" },
  ],
  binomial: [
    { title: "抛硬币", description: "抛n次硬币，正面朝上的次数服从B(n, 0.5)", icon: "🪙" },
    { title: "质量检测", description: "抽检n件产品，次品数服从二项分布", icon: "✅" },
    { title: "临床试验", description: "n名患者中有效人数服从B(n, p)，p为有效率", icon: "🏥" },
  ],
};
