import type { DomainClusterId } from "./domain-clusters";

interface DomainIdentity {
  id: string;
  graphId: string;
  cluster: DomainClusterId;
  title: string;
  titleEn: string;
  description: string;
  stats: string;
  /** The landing headline: one question a newcomer would actually ask. */
  question: string;
  learningLabel: string;
}

// Shared identity stays free of JSX and content loaders for scripts and client catalogs.
export const DOMAIN_IDENTITIES = [
  {
    id: "universe-physics",
    question: "苹果落地和星球运转，为什么遵循同一套规律？",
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
    question: "宇宙有多大，从哪里来，又会走向哪里？",
    cluster: "cosmos-nature",
    title: "宇宙学",
    titleEn: "Cosmology",
    description:
      "从可见宇宙的整体结构出发，由大到小依次看：超星系团、星系群、太阳系、行星与天体。可以一层层放大，看清它们之间的位置关系。",
    stats: "从可观测宇宙到地球",
    graphId: "cosmology",
    learningLabel: "宇宙学",
  },
  {
    id: "human-history",
    question: "一万多年里，人类怎样走到了今天？",
    cluster: "history-civilization",
    title: "人类历史",
    titleEn: "Human History",
    description:
      "从公元前一万年到今天，覆盖全球六大洲。可以沿时间线、关系图和世界地图浏览，也可以读历史人物与专题文章。",
    stats: "时间线 · 事件 · 人物 · 知识库 · 地图",
    graphId: "history",
    learningLabel: "人类历史",
  },
  {
    id: "religion",
    question: "人们为什么信仰，信仰又怎样改变生活？",
    cluster: "history-civilization",
    title: "宗教学",
    titleEn: "Religion Studies",
    description:
      "仪式、神话、经典和教团是怎样形成的，不同传统之间有哪些相同与不同，现代社会里宗教又发生了什么变化。这里只作描述与比较，不评判任何信仰。",
    stats: "基础 · 历史 · 经典 · 比较 · 社会 · 世俗化",
    graphId: "religion",
    learningLabel: "宗教学",
  },
  {
    id: "anthropology",
    question: "同样是人，为什么活出了这么多不同的样子？",
    cluster: "history-civilization",
    title: "人类学与考古",
    titleEn: "Anthropology & Archaeology",
    description:
      "从家庭称呼、日常器物到地下遗址，看不同的人群怎样组织生活，考古学家又怎样从残片里读出几千年前的事。",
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
    description: "探寻存在、知识与价值的根本问题。从古希腊到当代，梳理哲学家、流派与思想的脉络。",
    stats: "哲学家 · 流派 · 主义 · 思想实验 · 大问题",
    graphId: "philosophy",
    learningLabel: "哲学",
  },
  {
    id: "arts",
    question: "一件作品为什么打动人，我们又该怎样看它？",
    cluster: "humanities-arts",
    title: "艺术、建筑与美学",
    titleEn: "Arts, Architecture & Aesthetics",
    description:
      "颜色怎样作用于眼睛，风格怎样在历史中形成，博物馆与市场又怎样影响我们看见什么。涵盖视觉基础、媒介与材料、建筑与空间、全球艺术传统、美学与视觉文化、方法与数字前沿。",
    stats: "视觉基础 · 媒介材料 · 建筑空间 · 全球传统 · 美学 · 数字前沿",
    graphId: "arts",
    learningLabel: "艺术",
  },
  {
    id: "literature",
    question: "一个好故事，究竟好在哪里？",
    cluster: "humanities-arts",
    title: "文学与叙事",
    titleEn: "Literature & Narrative",
    description:
      "故事怎样抓住人，诗为什么要分行，译本之间差在哪里。从叙事技巧读到世界各地的文学传统，也看一本书怎样成为经典。",
    stats: "叙事基础 · 诗学形式 · 世界传统 · 理论方法 · 阅读接受 · 当代边界",
    graphId: "literature",
    learningLabel: "文学与叙事",
  },
  {
    id: "life-science",
    question: "生命怎样从一个细胞，变成千百万种样子？",
    cluster: "life-mind",
    title: "生命科学与进化",
    titleEn: "Life Science & Evolution",
    description: "四十亿年的生命演化：地质时代、关键物种、几次大灭绝，以及发现这些历史的科学家。",
    stats: "地质时代 · 物种 · 大灭绝 · 科学家",
    graphId: "life-science",
    learningLabel: "生命科学",
  },
  {
    id: "mathematics",
    question: "为什么有些道理，一经证明就永远成立？",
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
      "从古典政治经济学到行为经济学，探索市场、贸易与政策的运行规律。涵盖经济学家、理论、概念、流派、案例与对话。",
    stats: "经济学家 · 理论 · 概念 · 流派 · 案例",
    graphId: "economics",
    learningLabel: "经济学",
  },
  {
    id: "psychology",
    question: "人为什么会这样想、这样做？",
    cluster: "life-mind",
    title: "心理学",
    titleEn: "Psychology",
    description:
      "从弗洛伊德到认知神经科学，看心理学家怎样研究记忆、情绪、判断和人际关系。涵盖理论家、实验、现象、流派与心理障碍。",
    stats: "理论家 · 实验 · 现象 · 流派",
    graphId: "psychology",
    learningLabel: "心理学",
  },
  {
    id: "computer-science",
    question: "只会执行指令的机器，怎样学会了这么多本领？",
    cluster: "formal-technology",
    title: "计算机科学",
    titleEn: "Computer Science",
    description:
      "从图灵机到大语言模型，了解计算机能做什么、怎样做到。涵盖先驱、核心概念、算法、计算理论与研究前沿。",
    stats: "先驱 · 概念 · 算法 · 计算理论 · 前沿",
    graphId: "computer-science",
    learningLabel: "计算机科学",
  },
  {
    id: "political-science",
    question: "权力从哪里来，又由谁来约束？",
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
    question: "大地为什么会震动，气候为什么会改变？",
    cluster: "cosmos-nature",
    title: "地球科学",
    titleEn: "Earth Science",
    description:
      "从地核到大气，从板块漂移到气候变化，看地球怎样运转，又怎样变得适合生命居住。涵盖先驱、核心概念、地质气候过程、重大事件与研究前沿。",
    stats: "先驱 · 核心概念 · 地质气候过程 · 重大事件 · 前沿",
    graphId: "earth-science",
    learningLabel: "地球科学",
  },
  {
    id: "medicine",
    question: "人为什么会生病，又怎样学会了治病？",
    cluster: "life-mind",
    title: "医学与公共卫生",
    titleEn: "Medicine & Public Health",
    description:
      "人类怎样认识并修复自己的身体：从体液学说到分子医学，从放血疗法到 mRNA 疫苗。涵盖医学人物、疾病、核心概念、医学技术、公共卫生里程碑与研究前沿。",
    stats: "医学人物 · 疾病 · 核心概念 · 医学技术 · 公共卫生里程碑 · 前沿",
    graphId: "medicine",
    learningLabel: "医学",
  },
  {
    id: "chemistry",
    question: "万物由什么组成，又怎样变成别的东西？",
    cluster: "cosmos-nature",
    title: "化学",
    titleEn: "Chemistry",
    description:
      "从原子与化学键，到燃烧、合成与催化。化学连接物理与生命，也教会人们造出自然界没有的材料。涵盖化学家、核心概念、物质与材料、反应与过程、里程碑与研究前沿。",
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
    question: "规则由谁来定，凭什么人人都要遵守？",
    cluster: "society-institutions",
    title: "法学",
    titleEn: "Comparative Law & Legal Systems",
    description:
      "从宪法到合同，从法庭到习惯法，看规则怎样划定权利与义务，也看不同的法律传统怎样回答同一个问题：什么算公平，由谁来执行。涵盖法律基础、公法、私法、刑法与程序、比较法律传统、全球与数字治理。",
    stats: "法律基础 · 公法 · 私法 · 刑法与程序 · 法律传统 · 全球治理",
    graphId: "law",
    learningLabel: "法学",
  },
  {
    id: "linguistics",
    question: "几十个声音，怎样说出无穷多的意思？",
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
    question: "怎样才算真正学会？",
    cluster: "life-mind",
    title: "教育学与学习科学",
    titleEn: "Education & Learning Sciences",
    description:
      "记忆怎样保持，考试分数说明了什么，学校为什么这样安排。用研究证据回答和学习有关的常见问题。",
    stats: "学习基础 · 认知记忆 · 课程教学 · 评估公平 · 教育技术 · 比较政策",
    graphId: "education",
    learningLabel: "教育学与学习科学",
  },
  {
    id: "engineering",
    question: "桥为什么不会塌，芯片又是怎样造出来的？",
    cluster: "formal-technology",
    title: "工程与技术",
    titleEn: "Engineering & Technology",
    description:
      "从杠杆到电网，从钢材到芯片，看工程师怎样把科学变成能用、能修、经得起意外的东西。涵盖工程基础、能源与动力、材料与制造、信息与机器、土木与建造、重大工程与伦理。",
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
