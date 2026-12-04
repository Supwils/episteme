import type { DomainId } from "@/lib/domain-identity";

type ArticleInteractive = {
  id: string;
  domain: DomainId;
  section: string;
  slug: string;
  title: string;
  description: string;
  aliases?: string;
};

export function articleInteractiveAnchor(id: string): string {
  return `article-interactive-${id}`;
}

export const ARTICLE_INTERACTIVES: readonly ArticleInteractive[] = [
  {
    id: "plate-boundaries",
    domain: "earth-science",
    section: "concepts",
    slug: "plate-boundaries",
    title: "板块边界运动图",
    description: "切换板块边界类型，比较板块怎样分离、汇聚或沿边界错动。",
  },
  {
    id: "geologic-time-scale",
    domain: "earth-science",
    section: "concepts",
    slug: "geologic-time-scale",
    title: "地质年代交互时间尺",
    description: "沿地质时间逐级展开宙、代、纪与第四纪的世，读取正式年龄边界。",
    aliases: "地质年代表 宙 代 纪 世 年代 更新世 全新世",
  },
  {
    id: "epidemic-curve",
    domain: "medicine",
    section: "concepts",
    slug: "epidemiology",
    title: "SIR 流行曲线",
    description: "调节教学模型的参数，比较易感、感染、移出比例与感染高峰。",
    aliases: "流行病学 易感 感染 峰值 传播率",
  },
  {
    id: "constitutional-structure-comparator",
    domain: "law",
    section: "public-law",
    slug: "separation-of-powers",
    title: "宪法权力结构比较器",
    description: "按比较维度查看不同宪法结构怎样组织权力和制衡。",
    aliases: "权力分立 宪法 比较法",
  },
  {
    id: "legal-traditions-map",
    domain: "law",
    section: "legal-traditions",
    slug: "civil-vs-common-law",
    title: "法律传统地图",
    description: "按传统或地区查看法律来源和制度交叠，比较成文法与普通法。",
    aliases: "比较法 大陆法 普通法 法系",
  },
  {
    id: "case-procedure-path",
    domain: "law",
    section: "criminal-and-procedure",
    slug: "procedural-justice",
    title: "案件程序路径图",
    description: "切换说明案例的类型，逐步查看受理、审理和救济等程序节点。",
    aliases: "程序正义 民事 刑事 行政 救济",
  },
  {
    id: "em-spectrum",
    domain: "chemistry",
    section: "concepts",
    slug: "spectroscopy",
    title: "电磁波谱与光子能量",
    description: "选取波长或氢谱线，同时读出频率、光谱波数与光子能量。",
    aliases: "光谱学 波长 频率 紫外 伽马射线",
  },
  {
    id: "reaction-energy",
    domain: "chemistry",
    section: "concepts",
    slug: "reaction-kinetics",
    title: "反应能量曲线",
    description: "沿反应路径看活化势垒，比较有催化剂与无催化剂的示意曲线。",
    aliases: "活化能 催化 反应速率",
  },
  {
    id: "periodic-table",
    domain: "chemistry",
    section: "concepts",
    slug: "periodic-table",
    title: "元素周期表探索器",
    description: "选择元素，沿周期和族读出原子序数与基础性质。",
    aliases: "原子序数 元素周期律 周期表",
  },
  {
    id: "political-compass",
    domain: "political-science",
    section: "concepts",
    slug: "ideology",
    title: "政治光谱双轴图",
    description: "移动两条轴上的滑块，观察经济立场和社会立场如何分别定位。",
    aliases: "意识形态 政治光谱",
  },
  {
    id: "ipa-explorer",
    domain: "linguistics",
    section: "sounds-and-signs",
    slug: "phonetics-and-ipa",
    title: "发音与 IPA 探索器",
    description: "选取辅音或元音，对照音标、发声位置、口形与读音。",
    aliases: "国际音标 语音学 辅音 元音",
  },
  {
    id: "writing-timeline",
    domain: "linguistics",
    section: "writing-systems",
    slug: "unicode-and-digital-writing",
    title: "文字系统时间轴",
    description: "按地区和文字关系筛选历史实例，查看传播或独立发展的证据。",
    aliases: "文字史 Unicode 文字系统",
  },
  {
    id: "language-map",
    domain: "linguistics",
    section: "history-typology-society",
    slug: "linguistic-typology",
    title: "语言谱系与类型地图",
    description: "按语系和类型维度在地图上对照语言样本，比较不同的分类方法。",
    aliases: "语言类型学 跨语言共性 语言地图",
  },
  {
    id: "sound-change-lab",
    domain: "linguistics",
    section: "history-typology-society",
    slug: "languages-change",
    title: "音变证据实验",
    description: "对照词形和保留项，比较规则音变、借用和类推对证据的解释。",
    aliases: "音变模拟器 历史语言学 借词",
  },
  {
    id: "syntax-tree-builder",
    domain: "linguistics",
    section: "words-sentences-meaning",
    slug: "syntax",
    title: "句法树构造器",
    description: "逐步展开例句的短语结构和依存关系，比较歧义句的两种分析。",
    aliases: "句法学 依存分析 句法歧义",
  },
  {
    id: "sorting-visualizer",
    domain: "computer-science",
    section: "algorithms",
    slug: "sorting-algorithms",
    title: "排序过程可视化",
    description: "让五种算法排序同一组输入，逐步跟踪操作并比较最终次数。",
    aliases: "排序算法 冒泡 快速 插入",
  },
  {
    id: "graph-traversal",
    domain: "computer-science",
    section: "algorithms",
    slug: "graph-traversal",
    title: "图遍历实验",
    description: "用同一张图比较 BFS 最短路径、DFS 发现路径和逐步出栈。",
    aliases: "广度优先 深度优先 BFS DFS",
  },
  {
    id: "complexity-growth",
    domain: "computer-science",
    section: "theory",
    slug: "computational-complexity",
    title: "算法复杂度增长图",
    description: "改变输入规模，比较不同复杂度的增长曲线和运算数量级。",
    aliases: "计算复杂性 时间复杂度 对数 大 O",
  },
];
