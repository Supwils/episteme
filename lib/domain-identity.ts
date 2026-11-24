import type { DomainClusterId } from "./domain-clusters";

interface DomainIdentity {
  id: string;
  graphId: string;
  cluster: DomainClusterId;
  title: string;
  titleEn: string;
  description: string;
  stats: string;
  question?: string;
  learningLabel: string;
}

// Shared identity stays free of JSX and content loaders for scripts and client catalogs.
export const DOMAIN_IDENTITIES = [
  {
    id: "universe-physics",
    cluster: "cosmos-nature",
    title: "物理学",
    titleEn: "Physics",
    description:
      "从经典力学到量子场论，探索支配宇宙的基本定律。涵盖力学、电磁学、热力学、相对论与量子力学。",
    stats: "力学 · 电磁 · 热学 · 相对论 · 量子",
    graphId: "physics",
    learningLabel: "物理学",
  },
  {
    id: "cosmology",
    cluster: "cosmos-nature",
    title: "宇宙学",
    titleEn: "Cosmology",
    description:
      "从可见宇宙的整体结构出发，沿尺度由大到小展开：超星系团、星系群、太阳系、行星与天体。跨尺度的平滑动画下钻与科学准确的位置关系。",
    stats: "从可观测宇宙到地球",
    graphId: "cosmology",
    learningLabel: "宇宙学",
  },
  {
    id: "human-history",
    cluster: "history-civilization",
    title: "人类历史",
    titleEn: "Human History",
    description:
      "从公元前10000年到公元2025年，覆盖全球六大洲。时间线、知识图谱、关系图谱、世界地图，以及历史人物与知识库文章。",
    stats: "时间线 · 事件 · 人物 · 知识库 · 地图",
    graphId: "history",
    learningLabel: "人类历史",
  },
  {
    id: "religion",
    cluster: "history-civilization",
    title: "宗教学",
    titleEn: "Religion Studies",
    description:
      "从制度、文本与比较进入宗教——神圣与凡俗、经典与正典、宗教与社会、世俗化之争。描述人类如何组织神圣，不替任何传统认信。",
    stats: "基础 · 历史 · 经典 · 比较 · 社会 · 世俗化",
    graphId: "religion",
    learningLabel: "宗教学",
  },
  {
    id: "anthropology",
    cluster: "history-civilization",
    title: "人类学与考古",
    titleEn: "Anthropology & Archaeology",
    description:
      "从亲属、物质文化与考古记录进入人类差异——民族志方法、史前年代、交换与遗产。描述群体如何组织生活与遗存，不写田野采集手册。",
    stats: "文化 · 亲属 · 物质 · 史前 · 伦理 · 遗产",
    graphId: "anthropology",
    learningLabel: "人类学与考古",
  },
  {
    id: "philosophy",
    question: "世界是什么，我们如何认识它，又该怎样生活？",
    cluster: "humanities-arts",
    title: "哲学思想",
    titleEn: "Philosophy",
    description:
      "探寻存在、知识与价值的根本问题。从古希腊到当代，梳理哲学家、流派与思想的脉络。文字驱动的知识图谱。",
    stats: "哲学家 · 流派 · 主义 · 思想实验 · 大问题",
    graphId: "philosophy",
    learningLabel: "哲学",
  },
  {
    id: "arts",
    cluster: "humanities-arts",
    title: "艺术、建筑与美学",
    titleEn: "Arts, Architecture & Aesthetics",
    description:
      "从观看、材料与制作进入全球视觉文化——颜色如何作用于眼睛，风格如何在历史中形成，博物馆与市场又如何决定我们看见什么。涵盖视觉基础、媒介与材料、建筑与空间、全球艺术传统、美学与视觉文化、方法与数字前沿。",
    stats: "视觉基础 · 媒介材料 · 建筑空间 · 全球传统 · 美学 · 数字前沿",
    graphId: "arts",
    learningLabel: "艺术",
  },
  {
    id: "literature",
    cluster: "humanities-arts",
    title: "文学与叙事",
    titleEn: "Literature & Narrative",
    description:
      "从“故事为什么有效”进入文学——叙事结构、诗学形式、世界文学与阅读方法。事实层（版本、年代、文本事件）与解释层（读法、评价）必须分开写。",
    stats: "叙事基础 · 诗学形式 · 世界传统 · 理论方法 · 阅读接受 · 当代边界",
    graphId: "literature",
    learningLabel: "文学与叙事",
  },
  {
    id: "life-science",
    cluster: "life-mind",
    title: "生命科学与进化",
    titleEn: "Life Science & Evolution",
    description:
      "从第一个有机分子到人类意识，探索40亿年生命演化的壮阔历程。覆盖地质时代、关键物种、大灭绝与关键科学家。",
    stats: "地质时代 · 物种 · 大灭绝 · 科学家",
    graphId: "life-science",
    learningLabel: "生命科学",
  },
  {
    id: "mathematics",
    cluster: "formal-technology",
    title: "数学与逻辑",
    titleEn: "Mathematics & Logic",
    description: "从计数到范畴论，探索人类思维最纯粹、最有力的形式。数学家、定理、概念与对话。",
    stats: "数学时代 · 定理 · 概念 · 对话",
    graphId: "mathematics",
    learningLabel: "数学",
  },
  {
    id: "economics",
    question: "资源有限时，人们如何选择，市场与制度又怎样改变结果？",
    cluster: "society-institutions",
    title: "经济学",
    titleEn: "Economics",
    description:
      "从古典政治学到行为经济学，探索市场、贸易与政策的运行规律。涵盖经济学家、理论、概念、流派、案例与对话。",
    stats: "经济学家 · 理论 · 概念 · 流派 · 案例",
    graphId: "economics",
    learningLabel: "经济学",
  },
  {
    id: "psychology",
    cluster: "life-mind",
    title: "心理学",
    titleEn: "Psychology",
    description:
      "从弗洛伊德到认知神经科学，探索心智、行为与认知的深层机制。涵盖理论家、实验、现象、流派、障碍与对话。",
    stats: "理论家 · 实验 · 现象 · 流派",
    graphId: "psychology",
    learningLabel: "心理学",
  },
  {
    id: "computer-science",
    cluster: "formal-technology",
    title: "计算机科学",
    titleEn: "Computer Science",
    description:
      "从图灵机到大语言模型，探索计算这门新语言。涵盖先驱、核心概念、算法、计算理论与研究前沿。",
    stats: "先驱 · 概念 · 算法 · 计算理论 · 前沿",
    graphId: "computer-science",
    learningLabel: "计算机科学",
  },
  {
    id: "political-science",
    cluster: "society-institutions",
    title: "政治学",
    titleEn: "Political Science",
    description:
      "权力如何被获得、约束与正当化。涵盖政治思想家、主义、核心概念、制度与政体、国际关系与研究前沿。",
    stats: "思想家 · 主义 · 概念 · 制度 · 国关 · 前沿",
    graphId: "political-science",
    learningLabel: "政治学",
  },
  {
    id: "earth-science",
    cluster: "cosmos-nature",
    title: "地球科学",
    titleEn: "Earth Science",
    description:
      "从地核到大气，从板块漂移到气候临界点——地球如何运转，又如何成为唯一的家园。涵盖先驱、核心概念、地质气候过程、重大事件与研究前沿。",
    stats: "先驱 · 核心概念 · 地质气候过程 · 重大事件 · 前沿",
    graphId: "earth-science",
    learningLabel: "地球科学",
  },
  {
    id: "medicine",
    cluster: "life-mind",
    title: "医学与公共卫生",
    titleEn: "Medicine & Public Health",
    description:
      "人类如何认识并修复自己的身体——从体液学说到分子医学，从放血疗法到 mRNA 疫苗。唯一直接关乎每个人生死的知识，科学自我纠错最动人的舞台。涵盖医学人物、疾病、核心概念、医学技术、公共卫生里程碑与研究前沿。",
    stats: "医学人物 · 疾病 · 核心概念 · 医学技术 · 公共卫生里程碑 · 前沿",
    graphId: "medicine",
    learningLabel: "医学",
  },
  {
    id: "chemistry",
    cluster: "cosmos-nature",
    title: "化学",
    titleEn: "Chemistry",
    description:
      "万物由什么构成、又如何相互转化——从原子与化学键到燃烧、合成与催化。连接物理与生命的「中心科学」，也是人类改造物质世界的语言。涵盖化学家、核心概念、物质与材料、反应与过程、里程碑与研究前沿。",
    stats: "化学家 · 核心概念 · 物质与材料 · 反应与过程 · 里程碑 · 前沿",
    graphId: "chemistry",
    learningLabel: "化学",
  },
  {
    id: "sociology",
    question: "社会如何组织我们的生活，个人又怎样参与和改变它？",
    cluster: "society-institutions",
    title: "社会学",
    titleEn: "Sociology",
    description:
      "社会如何塑造个人，个人又如何改变社会。涵盖社会学家、核心概念、制度与生活、研究方法与研究前沿。",
    stats: "社会学家 · 核心概念 · 制度与生活 · 方法",
    graphId: "sociology",
    learningLabel: "社会学",
  },
  {
    id: "law",
    cluster: "society-institutions",
    title: "法学",
    titleEn: "Comparative Law & Legal Systems",
    description:
      "规则如何界定权利、义务与公共权力——从宪法到合同，从法庭到习惯法。比较不同法律传统如何回答同一批人类社会的老问题：什么是公平的规则，以及谁来执行它。涵盖法律基础、公法、私法、刑法与程序、比较法律传统、全球与数字治理。",
    stats: "法律基础 · 公法 · 私法 · 刑法与程序 · 法律传统 · 全球治理",
    graphId: "law",
    learningLabel: "法学",
  },
  {
    id: "linguistics",
    cluster: "life-mind",
    title: "语言学",
    titleEn: "Linguistics",
    description:
      "人类如何用声音、手势与文字组织意义。探索语音、词句、语言习得、历史变化、社会身份、文字系统与计算语言学。",
    stats: "声音与手势 · 词句与意义 · 习得 · 社会 · 文字 · 方法",
    graphId: "linguistics",
    learningLabel: "语言学",
  },
  {
    id: "education",
    cluster: "life-mind",
    title: "教育学与学习科学",
    titleEn: "Education & Learning Sciences",
    description:
      "从可观察的学会、记忆与评估进入教育——教学、课程、测验与公平。描述学校和学习如何被组织，不写应试刷题手册，也不把学习风格写成已证实的神经事实。",
    stats: "学习基础 · 认知记忆 · 课程教学 · 评估公平 · 教育技术 · 比较政策",
    graphId: "education",
    learningLabel: "教育学与学习科学",
  },
  {
    id: "engineering",
    cluster: "formal-technology",
    title: "工程与技术",
    titleEn: "Engineering & Technology",
    description:
      "人造物如何被可靠地造出来——从杠杆到电网，从钢材到芯片。工程是把科学变成能运转、能维护、能承受最坏情况的系统的手艺。涵盖工程基础、能源与动力、材料与制造、信息与机器、土木与建造、重大工程与伦理。",
    stats: "工程基础 · 能源动力 · 材料制造 · 机器 · 土木建造 · 前沿伦理",
    graphId: "engineering",
    learningLabel: "工程与技术",
  },
] as const satisfies readonly DomainIdentity[];
export type DomainId = (typeof DOMAIN_IDENTITIES)[number]["id"];
export type GraphDomainId = (typeof DOMAIN_IDENTITIES)[number]["graphId"];
export const DOMAIN_BY_ID = Object.fromEntries(
  DOMAIN_IDENTITIES.map((domain) => [domain.id, domain])
) as Record<DomainId, (typeof DOMAIN_IDENTITIES)[number]>;

const identityByRoute = new Map<string, (typeof DOMAIN_IDENTITIES)[number]>(
  DOMAIN_IDENTITIES.map((domain) => [domain.id, domain])
);
const routeByGraph = new Map<string, string>(
  DOMAIN_IDENTITIES.map((domain) => [domain.graphId, domain.id])
);

export function getDomainIdentity(routeId: string) {
  return identityByRoute.get(routeId);
}

export function routeDomainForGraphId(graphId: string): string {
  return routeByGraph.get(graphId) ?? graphId;
}

export function nodePrefixForDomain(routeId: string): string {
  // Historical life-science node ids use a prefix distinct from their domain field.
  if (routeId === "life-science") return "lifescience";
  return identityByRoute.get(routeId)?.graphId ?? routeId;
}
