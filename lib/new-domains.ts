import { getDomainIdentity, type DomainId } from "./domain-identity";

/**
 * Configuration for domains driven by the generic knowledge-domain engine
 * (lib/knowledge-domain.ts). Adding a section here + dropping content +
 * generating the thin route files is all a new section needs.
 */
export interface DomainSectionConfig {
  /** URL segment and content subdirectory, e.g. "pioneers". */
  key: string;
  /** Nav + list-page label, e.g. "先驱". */
  label: string;
  /** Hex accent for this section's chips and list page. */
  accent: string;
  /** Emoji shown on the domain home card. */
  icon: string;
  /** One-line description for nav/home card. */
  description: string;
}

export const PRACTICE_SECTION = {
  key: "practice",
  label: "方法与练习",
  accent: "var(--color-accent-gold)",
  icon: "✎",
  description: "从一个具体问题开始，跟着案例练一遍，再换一组材料检验自己的判断。",
} satisfies DomainSectionConfig;

export interface DomainTool {
  /** Full route — tools are interactive pages, not content sections. */
  href: string;
  label: string;
  icon: string;
  description: string;
  accent: string;
}

interface DomainConfigBase {
  domain: DomainId;
  label: string;
  labelEn: string;
  /** Home hero subtitle. */
  tagline: string;
  accent: string;
  sections: DomainSectionConfig[];
  /** Interactive tools/labs that live outside the content sections (e.g.
   *  medicine's SIR simulator and policy labs) — surfaced as home cards and
   *  in the subject header's "更多" group. */
  tools?: DomainTool[];
}

export type FullDomainConfig = DomainConfigBase & { kind: "full" };
export type DomainExtensionConfig = DomainConfigBase & { kind: "extension" };
export type DomainConfig = FullDomainConfig | DomainExtensionConfig;

export const COMPUTER_SCIENCE: FullDomainConfig = {
  kind: "full",
  domain: "computer-science",
  label: "计算机科学",
  labelEn: "Computer Science",
  tagline:
    "从图灵机到大语言模型——计算如何成为理解世界、改造世界的新语言。算法、抽象、复杂性，以及它们正在抵达的边界。",
  accent: "#4f9cf0",
  sections: [
    {
      key: "pioneers",
      label: "先驱",
      accent: "#4f9cf0",
      icon: "👤",
      description: "图灵、冯·诺伊曼、香农、Dijkstra、Knuth 到 Hinton——奠定计算的人",
    },
    {
      key: "concepts",
      label: "核心概念",
      accent: "#56b6c2",
      icon: "💡",
      description: "抽象、递归、类型、并发、缓存、虚拟化——计算思维的基本词汇",
    },
    {
      key: "algorithms",
      label: "算法",
      accent: "#98c379",
      icon: "🔀",
      description: "排序、图搜索、动态规划、哈希、加密、机器学习——解决问题的配方",
    },
    {
      key: "theory",
      label: "计算理论",
      accent: "#c678dd",
      icon: "🧮",
      description: "可计算性、P/NP、信息论、自动机、密码学——计算的数学骨架",
    },
    {
      key: "systems",
      label: "系统剖析",
      accent: "#e5c07b",
      icon: "🔧",
      description: "Git、PostgreSQL、Redis、Kubernetes、Linux 容器——真实系统内部到底怎么运作",
    },
  ],
  tools: [
    {
      href: "/computer-science/cache-locality-lab",
      label: "缓存步长示意",
      icon: "▦",
      accent: "#4f9cf0",
      description: "改访问步长，看同一小块内存里命中怎么变。不是测速，也不是攻击",
    },
  ],
};

export const POLITICAL_SCIENCE: FullDomainConfig = {
  kind: "full",
  domain: "political-science",
  label: "政治学",
  labelEn: "Political Science",
  tagline:
    "权力如何被获得、约束与正当化？从主权与正义的古老追问，到自由主义、社会主义、现实主义的交锋，再到全球治理与地缘格局的当代重组。",
  accent: "#c25b5b",
  sections: [
    {
      key: "thinkers",
      label: "政治思想家",
      accent: "#c25b5b",
      icon: "👤",
      description: "霍布斯、洛克、卢梭、马克思、阿伦特、罗尔斯、亨廷顿——追问权力与正义的人",
    },
    {
      key: "isms",
      label: "政治主义",
      accent: "#e0a458",
      icon: "🏛",
      description: "自由主义、保守主义、社会主义、民族主义、现实主义、建构主义",
    },
    {
      key: "concepts",
      label: "核心概念",
      accent: "#d49a6a",
      icon: "💡",
      description: "主权、权力、合法性、民主、正义、国家、公民身份",
    },
    {
      key: "institutions",
      label: "制度与政体",
      accent: "#a88adf",
      icon: "⚖",
      description: "民主与威权、议会制与总统制、联邦制、选举与宪政",
    },
    {
      key: "international-relations",
      label: "国际关系",
      accent: "#6b9bd1",
      icon: "🌍",
      description: "国际秩序、地缘政治、全球治理、战争与和平、大国博弈",
    },
    {
      key: "methods",
      label: "研究方法",
      accent: "#5b9da0",
      icon: "🔎",
      description: "比较、过程追踪、案例选择、调查、实验、形式模型与政治文本分析",
    },
  ],
  tools: [
    {
      href: "/political-science/seat-threshold-lab",
      label: "席位与否决示意",
      icon: "⚖",
      accent: "#c25b5b",
      description: "改赞成票和否决者人数，看示意议案过不过。不是选举预测器，不跟踪选民",
    },
  ],
};

export const EARTH_SCIENCE: FullDomainConfig = {
  kind: "full",
  domain: "earth-science",
  label: "地球科学",
  labelEn: "Earth Science",
  tagline:
    "从地核到大气，从板块漂移到气候临界点——地球如何运转，又如何成为已知宇宙中唯一的家园。这是宇宙物理下钻到地球之后、生命登场之前的那一章。",
  accent: "#4f9d76",
  sections: [
    {
      key: "pioneers",
      label: "先驱",
      accent: "#4f9d76",
      icon: "👤",
      description: "赫顿、莱伊尔、魏格纳、米兰科维奇、玛丽·撒普、基林——读懂地球的人",
    },
    {
      key: "concepts",
      label: "核心概念",
      accent: "#5fb3a3",
      icon: "💡",
      description: "板块边界、科里奥利效应、碳循环、水循环、地球内部、地图投影",
    },
    {
      key: "processes",
      label: "地质与气候过程",
      accent: "#d98c5f",
      icon: "🌋",
      description: "火山、地震、洋流、侵蚀沉积、冰期循环、天气系统——驱动地球的机制",
    },
    {
      key: "events",
      label: "重大事件与灾害",
      accent: "#5b9bd1",
      icon: "🌊",
      description: "坦博拉1815、里斯本1755、2004印度洋海啸、雪球地球、泛大陆裂解",
    },
    {
      key: "climate-risks",
      label: "气候风险与归因",
      accent: "#cf7656",
      icon: "⚠",
      description: "极端事件归因、复合灾害、集合预测、城市热、海平面适应与碳预算",
    },
    {
      key: "event-analyses",
      label: "事件剖析",
      accent: "#d66b45",
      icon: "🛰",
      description: "从地震波、卫星、雷达、气体与模型反演，重建真实地球事件及其不确定性",
    },
  ],
  tools: [
    {
      href: "/earth-science/water-balance-lab",
      label: "水量平衡示意",
      icon: "💧",
      accent: "#4f9d76",
      description: "改降水、蒸散发和径流，看储蓄项怎么变。不是气候预测，也不是洪水预警",
    },
  ],
};

export const MEDICINE: FullDomainConfig = {
  kind: "full",
  domain: "medicine",
  label: "医学与公共卫生",
  labelEn: "Medicine & Public Health",
  tagline:
    "人类如何认识并修复自己的身体——从体液学说到分子医学，从放血疗法到 mRNA 疫苗。这是唯一一门直接关乎每个人生死的知识，也是科学自我纠错最动人的舞台。",
  accent: "#d9544d",
  sections: [
    {
      key: "figures",
      label: "医学人物",
      accent: "#d9544d",
      icon: "👤",
      description: "希波克拉底、维萨里、哈维、詹纳、巴斯德、南丁格尔、弗莱明、屠呦呦——治病救人的人",
    },
    {
      key: "diseases",
      label: "疾病",
      accent: "#c2477a",
      icon: "🦠",
      description: "鼠疫、天花、霍乱、结核、疟疾、艾滋、COVID-19、癌症、糖尿病——人类与疾病的搏斗",
    },
    {
      key: "concepts",
      label: "核心概念",
      accent: "#5b9bd1",
      icon: "💡",
      description: "细菌致病论、免疫、炎症、循证医学、流行病学、抗生素耐药性、知情同意",
    },
    {
      key: "public-health",
      label: "公共卫生与卫生系统",
      accent: "#4f9d76",
      icon: "🌐",
      description:
        "疾病负担、卫生经济学、全民健康覆盖、疫情监测、实施科学、健康公平、环境与职业健康、妇幼健康和疫苗政策",
    },
    {
      key: "technologies",
      label: "医学技术",
      accent: "#5fb3a3",
      icon: "🔬",
      description: "听诊器、麻醉、无菌术、X 射线、CT/MRI、抗生素、器官移植、mRNA 疫苗、CRISPR",
    },
    {
      key: "events",
      label: "公共卫生里程碑",
      accent: "#e0a458",
      icon: "🌍",
      description: "牛痘接种、斯诺霍乱地图、天花根除、塔斯基吉实验、反应停事件、COVID-19 大流行",
    },
    {
      key: "traditions",
      label: "传统医学",
      accent: "#a88adf",
      icon: "🌿",
      description: "中医、阿育吠陀、尤纳尼、藏医、非洲传统医学——尊重传统，并标注循证验证状态",
    },
    {
      key: "ethics",
      label: "医学伦理",
      accent: "#6b9bd1",
      icon: "⚖️",
      description: "海拉细胞、基因编辑婴儿、安乐死、器官分配、临床试验伦理——科学与人文的交汇",
    },
    {
      key: "trial-analyses",
      label: "临床试验剖析",
      accent: "#e06c75",
      icon: "🧪",
      description: "从入组、随机化、终点和效应量读懂经典试验，也看见外推边界与证据盲点",
    },
  ],
  tools: [
    {
      href: "/medicine/simulator",
      label: "流行病模拟器",
      icon: "📈",
      accent: "#5fb3a3",
      description: "亲手调节 R₀、传染期与疫苗接种率，用 SIR 模型实时看疫情曲线如何变化",
    },
    {
      href: "/medicine/priority-setting",
      label: "预算优先排序实验室",
      icon: "⚖️",
      accent: "#e0a458",
      description: "用虚构教学情景理解成本效果、预算影响、公平权重与实施约束如何塑造卫生服务优先级",
    },
    {
      href: "/medicine/mental-health-access",
      label: "心理服务可及性实验室",
      icon: "🧠",
      accent: "#9b7dc4",
      description: "探索识别、首次接触、持续照护与公平差距如何共同决定心理健康服务的有效覆盖",
    },
    {
      href: "/medicine/adolescent-service-lab",
      label: "青少年服务方案实验室",
      icon: "🎒",
      accent: "#5b9bd1",
      description: "搭配预算、效果、服务互补与转介路径，设计青少年心理健康服务包",
    },
  ],
};

export const CHEMISTRY: FullDomainConfig = {
  kind: "full",
  domain: "chemistry",
  label: "化学",
  labelEn: "Chemistry",
  tagline:
    "万物由什么构成、又如何相互转化——从原子与化学键，到燃烧、合成与催化。化学是连接物理与生命的「中心科学」，也是人类改造物质世界的语言。",
  accent: "#e08a3c",
  sections: [
    {
      key: "figures",
      label: "化学家",
      accent: "#e08a3c",
      icon: "👤",
      description: "拉瓦锡、道尔顿、门捷列夫、居里夫人、鲍林、哈伯——读懂并重塑物质的人",
    },
    {
      key: "concepts",
      label: "核心概念",
      accent: "#d4a24c",
      icon: "💡",
      description: "原子结构、化学键、周期表、摩尔、酸碱、氧化还原、平衡、热化学、电化学",
    },
    {
      key: "methods",
      label: "证据与实验方法",
      accent: "#c97a55",
      icon: "🔬",
      description: "NMR、晶体学、电子显微与表面表征、逆合成、反应优化、工艺放大与过程安全",
    },
    {
      key: "substances",
      label: "物质与材料",
      accent: "#5fb3a3",
      icon: "🧪",
      description: "水、碳的同素异形体、高分子、金属合金、半导体、氨、玻璃陶瓷、烃、催化剂",
    },
    {
      key: "reactions",
      label: "反应与过程",
      accent: "#c25b5b",
      icon: "⚗️",
      description: "燃烧、酸碱中和、沉淀、聚合、催化、电解、有机合成、发酵",
    },
    {
      key: "milestones",
      label: "里程碑",
      accent: "#a88adf",
      icon: "🏆",
      description: "氧化学革命、周期律、合成氨、合成染料、塑料时代、放射性、原子论、绿色化学",
    },
  ],
  tools: [
    {
      href: "/chemistry/equilibrium-lab",
      label: "平衡方向示意",
      icon: "⇌",
      accent: "#e08a3c",
      description: "改反应商和平衡常数，看净变化朝哪一侧。不是测定，也不是操作步骤",
    },
  ],
};

export const SOCIOLOGY: FullDomainConfig = {
  kind: "full",
  domain: "sociology",
  label: "社会学",
  labelEn: "Sociology",
  tagline:
    "社会如何塑造个人，个人又如何改变社会——从家庭、阶层、组织、城市到文化、网络与现代性。社会学把宏大结构与日常生活接在一起，是理解现代世界的中观透镜。",
  accent: "#7a8f5a",
  sections: [
    {
      key: "thinkers",
      label: "社会学家",
      accent: "#7a8f5a",
      icon: "👤",
      description: "涂尔干、韦伯、马克思、齐美尔、杜波依斯、布迪厄、戈夫曼——解释社会秩序的人",
    },
    {
      key: "concepts",
      label: "核心概念",
      accent: "#5b9da0",
      icon: "💡",
      description: "社会结构、社会资本、阶层、规范、角色、身份、现代性、社会网络",
    },
    {
      key: "institutions",
      label: "制度与生活",
      accent: "#c08a52",
      icon: "🏙",
      description: "家庭、教育、组织、城市、媒体、宗教、劳动与消费——社会如何进入日常",
    },
    {
      key: "methods",
      label: "研究方法",
      accent: "#8a78bd",
      icon: "🔎",
      description: "民族志、访谈、调查、比较历史、内容分析、统计模型、实验与计算方法",
    },
  ],
  tools: [
    {
      href: "/sociology/mobility-lab",
      label: "代际流动示意",
      icon: "↕",
      accent: "#7a8f5a",
      description: "改开放度，看示意队列里子女去向的份额。不是调查表，也不跟踪人",
    },
  ],
};

export const LAW: FullDomainConfig = {
  kind: "full",
  domain: "law",
  label: "法学",
  labelEn: "Comparative Law & Legal Systems",
  tagline:
    "规则如何界定权利、义务与公共权力——从宪法到合同，从法庭到习惯法。比较不同法律传统如何回答同一批人类社会的老问题：什么是公平的规则，以及谁来执行它。",
  accent: "#a8843c",
  sections: [
    {
      key: "foundations",
      label: "法律基础",
      accent: "#a8843c",
      icon: "⚖️",
      description: "法律为什么存在、权利与义务、法治、法源层级、责任与裁判",
    },
    {
      key: "public-law",
      label: "公法",
      accent: "#8a78bd",
      icon: "🏛",
      description: "宪法、权力分立、违宪审查、行政法与基本权利",
    },
    {
      key: "private-law",
      label: "私法",
      accent: "#5b9da0",
      icon: "🤝",
      description: "合同、侵权、物权、家庭与继承、公司、法经济学",
    },
    {
      key: "criminal-and-procedure",
      label: "刑法与程序",
      accent: "#c25b5b",
      icon: "🔍",
      description: "犯罪与刑罚、程序正义、犯罪构成、证据与证明、司法改革",
    },
    {
      key: "legal-traditions",
      label: "比较法律传统",
      accent: "#c08a52",
      icon: "🌍",
      description: "大陆法与普通法、中华法传统、伊斯兰法、习惯法、混合法系",
    },
    {
      key: "global-and-digital",
      label: "全球与数字治理",
      accent: "#4f9cf0",
      icon: "🌐",
      description: "国际法、国际人权法、数据权利、AI 治理、气候诉讼",
    },
    {
      key: "judgment-analyses",
      label: "判决剖析",
      accent: "#c29b53",
      icon: "📜",
      description: "逐层拆解事实、争点、规则、论证与后续影响，理解判决如何生成而非只记结论",
    },
  ],
};

export const ARTS: FullDomainConfig = {
  kind: "full",
  domain: "arts",
  label: "艺术、建筑与美学",
  labelEn: "Arts, Architecture & Aesthetics",
  tagline:
    "从观看、材料与制作进入全球视觉文化——颜色如何作用于眼睛，风格如何在历史中形成，博物馆与市场又如何决定我们看见什么。",
  accent: "#b0785a",
  sections: [
    {
      key: "foundations",
      label: "视觉基础",
      accent: "#b0785a",
      icon: "👁",
      description: "观看的机制、线条、色彩、构图、透视与比例",
    },
    {
      key: "media",
      label: "媒介与材料",
      accent: "#8a78bd",
      icon: "🎨",
      description: "素描、颜料、壁画、雕塑、陶瓷、摄影与版画",
    },
    {
      key: "architecture",
      label: "建筑与空间",
      accent: "#c08a52",
      icon: "🏛",
      description: "结构、柱式与拱、神圣空间、东亚木构、现代主义与园林",
    },
    {
      key: "traditions",
      label: "全球艺术传统",
      accent: "#7a8f5a",
      icon: "🌍",
      description: "中国书画、书法、浮世绘、南亚与伊斯兰艺术、非洲、拉美与大洋洲",
    },
    {
      key: "aesthetics",
      label: "美学与视觉文化",
      accent: "#d4789c",
      icon: "💭",
      description: "美是什么、审美判断、图像审查、博物馆、艺术市场与视觉文化",
    },
    {
      key: "methods",
      label: "方法与数字前沿",
      accent: "#5b9da0",
      icon: "🔬",
      description: "形式分析、图像学、保护科学、归属研究、数字人文与生成艺术",
    },
  ],
  tools: [
    {
      href: "/arts/detail-comparator",
      label: "作品细节比较器",
      icon: "◎",
      accent: "#b0785a",
      description: "对照轮廓优先与色块优先的同一母题，移动放大窗看局部如何改判断",
    },
    {
      href: "/arts/perspective-lab",
      label: "透视与构图实验室",
      icon: "▭",
      accent: "#845a46",
      description: "拖动灭点，看一点透视箱体的正交线如何会合",
    },
    {
      href: "/arts/pigment-profile",
      label: "材料与颜料剖面",
      icon: "🎨",
      accent: "#8a78bd",
      description: "从光油到支撑体，点选一层看它在油画结构里做什么",
    },
    {
      href: "/arts/exchange-map",
      label: "全球艺术交流地图",
      icon: "🌍",
      accent: "#7a8f5a",
      description: "示意几条物质与形式的长距离移动，不是精确底图",
    },
    {
      href: "/arts/space-explorer",
      label: "建筑空间探索器",
      icon: "🏛",
      accent: "#c08a52",
      description: "在平面、剖面与轴测之间切换，比较游行路线与承重",
    },
  ],
};

export const LITERATURE: FullDomainConfig = {
  kind: "full",
  domain: "literature",
  label: "文学与叙事",
  labelEn: "Literature & Narrative",
  tagline:
    "从“故事为什么有效”进入文学——叙事结构、诗学形式、世界文学与阅读方法。事实层（版本、年代、文本事件）与解释层（读法、评价）必须分开写。",
  accent: "#8b5e4a",
  sections: [
    {
      key: "narrative-basics",
      label: "叙事基础",
      accent: "#8b5e4a",
      icon: "📖",
      description: "故事是什么：情节、人物、冲突、视角、时间次序，以及口头讲述与虚构",
    },
    {
      key: "poetics-and-form",
      label: "诗学与形式",
      accent: "#a07858",
      icon: "✎",
      description: "韵律与诗行、隐喻与意象、叙述者与声音、文类约定、戏剧文本与小说形式",
    },
    {
      key: "world-traditions",
      label: "世界文学传统",
      accent: "#7a6b4a",
      icon: "🌍",
      description: "史诗、汉语叙事、阿拉伯—波斯、南亚、非洲口头文学、拉美与东亚现代文学",
    },
    {
      key: "theory-and-method",
      label: "文学理论与方法",
      accent: "#6b5a78",
      icon: "🔬",
      description: "细读、叙事学、文本考据、接受美学与比较文学的方法",
    },
    {
      key: "reading-and-reception",
      label: "阅读与接受",
      accent: "#5a7a6b",
      icon: "👁",
      description: "读者如何生产意义、翻译即改写、教材与考试、粉丝二次创作、图书馆与书市",
    },
    {
      key: "contemporary-edges",
      label: "当代边界",
      accent: "#8a4a4a",
      icon: "⚡",
      description: "正典之争、远读与数字人文、生成文本与作者身份、世界文学市场、版权与气候写作",
    },
  ],
  tools: [
    {
      href: "/literature/narrative-graph",
      label: "叙事结构图谱",
      icon: "◎",
      accent: "#8b5e4a",
      description: "用守株待兔四件情节事件，对照故事次序与讲述次序",
    },
    {
      href: "/literature/meter-lab",
      label: "格律与音步实验室",
      icon: "✎",
      accent: "#a07858",
      description: "数五言、七言与英语抑扬五音步的停顿，不是给诗打分",
    },
    {
      href: "/literature/world-map",
      label: "世界文学时空地图",
      icon: "🌍",
      accent: "#7a6b4a",
      description: "在教学分期里点选几条叙事传统。椭圆不是地球",
    },
    {
      href: "/literature/translation-comparator",
      label: "译本比较器",
      icon: "↔",
      accent: "#5a7a6b",
      description: "并置两段公有领域译文，看节奏和关键词怎样被改写",
    },
  ],
};

export const RELIGION: FullDomainConfig = {
  kind: "full",
  domain: "religion",
  label: "宗教学",
  labelEn: "Religion Studies",
  tagline:
    "从制度、文本与比较进入宗教——神圣与凡俗、经典与正典、宗教与社会、世俗化之争。描述人类如何组织神圣，不替任何传统认信。",
  accent: "#6b5c8a",
  sections: [
    {
      key: "religion-foundations",
      label: "宗教基础",
      accent: "#6b5c8a",
      icon: "◎",
      description: "什么是宗教：神圣与凡俗、仪式、神话与宇宙论、宗教经验",
    },
    {
      key: "religious-history",
      label: "宗教史",
      accent: "#7a6a4a",
      icon: "⏳",
      description: "轴心时代、世界宗教形成、帝国与传教、改革与二十世纪",
    },
    {
      key: "texts-and-canons",
      label: "经典与文本",
      accent: "#5a6b8a",
      icon: "📜",
      description: "正典、注疏、口传与书写、翻译、伪经之争",
    },
    {
      key: "comparative-religion",
      label: "比较宗教",
      accent: "#8a6b5c",
      icon: "⇔",
      description: "比较如何可能、多神与一神、来世、宗教法、神秘主义",
    },
    {
      key: "religion-and-society",
      label: "宗教与社会",
      accent: "#5c7a6b",
      icon: "🏛",
      description: "政教、性别、暴力、朝圣与圣地、离散与改宗",
    },
    {
      key: "secularization",
      label: "世俗化",
      accent: "#4a5a7a",
      icon: "⌁",
      description: "世俗化之争、祛魅与再魅、公民宗教、无神论、宗教与科学",
    },
  ],
  tools: [
    {
      href: "/religion/ritual-lab",
      label: "仪式结构实验室",
      icon: "◎",
      accent: "#6b5c8a",
      description: "用分离—阈限—聚合三步看通过仪礼，不是操作手册",
    },
    {
      href: "/religion/world-map",
      label: "世界宗教示意地图",
      icon: "🌍",
      accent: "#7a6a4a",
      description: "示意几条传统的历史分布，不是精确人口底图",
    },
    {
      href: "/religion/canon-comparator",
      label: "经典开篇比较器",
      icon: "↔",
      accent: "#5a6b8a",
      description: "并置公有领域开篇，看宇宙论怎样被写成句子",
    },
    {
      href: "/religion/secularization-chart",
      label: "世俗化指标示意",
      icon: "⌁",
      accent: "#4a5a7a",
      description: "切换参与、认同与制度席位，看“宗教消退”其实测的是哪一项",
    },
  ],
};

export const ANTHROPOLOGY: FullDomainConfig = {
  kind: "full",
  domain: "anthropology",
  label: "人类学与考古",
  labelEn: "Anthropology & Archaeology",
  tagline:
    "从亲属、物质文化与考古记录进入人类差异——民族志方法、史前年代、交换与遗产。描述群体如何组织生活与遗存，不写田野采集手册，也不把在世人群做成标本。",
  accent: "#8b5a3c",
  sections: [
    {
      key: "culture-and-method",
      label: "文化与方法",
      accent: "#8b5a3c",
      icon: "◎",
      description: "文化不是常识：主位与客位、描述性民族志、比较与整体论、文化不是种族",
    },
    {
      key: "kinship-and-exchange",
      label: "亲属与交换",
      accent: "#a07850",
      icon: "⚭",
      description: "称谓、继嗣与联姻、礼物与互惠、家户、性别与人格、财产与人",
    },
    {
      key: "material-culture",
      label: "物质文化",
      accent: "#7a6a4a",
      icon: "▣",
      description: "物与人、技术与技艺、陶器与风格、织物与价值、博物馆收藏、景观与居住",
    },
    {
      key: "prehistory-and-archaeology",
      label: "史前与考古",
      accent: "#6a5a48",
      icon: "⌛",
      description: "地层与出土情境、测年、采集与农作、早期城市、人类扩散、崩溃与韧性",
    },
    {
      key: "comparison-and-ethics",
      label: "比较与伦理",
      accent: "#5c6a58",
      icon: "⚖",
      description: "田野笔记与再现、发掘记录、口头传统、取样与缺失、知情同意、协作考古",
    },
    {
      key: "urban-and-heritage",
      label: "都市与遗产",
      accent: "#4a5a6a",
      icon: "🏛",
      description: "都市人类学、世界遗产、归还制度、谁拥有过去、应用人类学、当代民族志",
    },
  ],
  tools: [
    {
      href: "/anthropology/kinship-diagram",
      label: "亲属称谓示意图",
      icon: "⚭",
      accent: "#8b5a3c",
      description: "切换爱斯基摩型与易洛魁型称谓，看同一套亲属词切出不同的人",
    },
    {
      href: "/anthropology/material-map",
      label: "物质文化分布示意",
      icon: "🌍",
      accent: "#a07850",
      description: "点选文化区看馆藏与风格传统。椭圆不是遗址坐标",
    },
    {
      href: "/anthropology/chronology-scale",
      label: "史前年代标尺",
      icon: "⌛",
      accent: "#6a5a48",
      description: "切换相对地层与绝对测年，看两种钟在同一条带子上如何错位",
    },
    {
      href: "/anthropology/reciprocity-lab",
      label: "交换与互惠实验室",
      icon: "⇄",
      accent: "#7a6a4a",
      description: "用概括、均衡与消极互惠看公开交换，不是交易教程",
    },
  ],
};

export const EDUCATION: FullDomainConfig = {
  kind: "full",
  domain: "education",
  label: "教育学与学习科学",
  labelEn: "Education & Learning Sciences",
  tagline:
    "从可观察的学会、记忆与评估进入教育——教学、课程、测验与公平。描述学校和学习如何被组织，不写应试刷题手册，也不把学习风格写成已证实的神经事实。",
  accent: "#3d6b8a",
  sections: [
    {
      key: "learning-foundations",
      label: "学习基础",
      accent: "#3d6b8a",
      icon: "◎",
      description: "把“学会了”写成可观察的改变：学习、教学、课程与评估，而不是灌输隐喻",
    },
    {
      key: "cognition-and-memory",
      label: "认知与记忆",
      accent: "#4a7c9b",
      icon: "◌",
      description: "遗忘曲线、间隔练习、工作记忆与迁移能证明什么，不能证明什么",
    },
    {
      key: "curriculum-and-teaching",
      label: "课程与教学",
      accent: "#2c5270",
      icon: "▤",
      description: "课程是选择与排序，课堂是被组织的时间，不是中立的知识管道",
    },
    {
      key: "assessment-and-equity",
      label: "评估与公平",
      accent: "#5a8aaa",
      icon: "⊞",
      description: "测验分数是推断，分班与经费分配谁被当成可教",
    },
    {
      key: "education-technology",
      label: "教育技术",
      accent: "#6a9bb5",
      icon: "⌘",
      description: "系统记录了哪些行为、谁有权看数据；不写如何监视学生",
    },
    {
      key: "comparison-and-policy",
      label: "比较与政策",
      accent: "#3a5a72",
      icon: "⇄",
      description: "国际测评与学制比较是测量选择，不是文明本质",
    },
  ],
  tools: [
    {
      href: "/education/spacing-lab",
      label: "遗忘与间隔练习示意",
      icon: "◌",
      accent: "#4a7c9b",
      description: "对照集中与间隔。即时更熟不是延迟还在，示意不是背词器",
    },
    {
      href: "/education/classroom-talk-lab",
      label: "课堂互动结构图",
      icon: "◎",
      accent: "#2c5270",
      description: "IRE 与长等待。点一个话轮，不是课堂管理话术",
    },
    {
      href: "/education/score-decomposer",
      label: "测验分数分解器",
      icon: "⊞",
      accent: "#5a8aaa",
      description: "把示意分数拆成机会、介质与构念。不是真实测量工具",
    },
    {
      href: "/education/adaptive-path-lab",
      label: "自适应路径示意",
      icon: "⌘",
      accent: "#6a9bb5",
      description: "像家教，还是系统记录了什么。绿灯是模型推断",
    },
  ],
};

export const ENGINEERING: FullDomainConfig = {
  kind: "full",
  domain: "engineering",
  label: "工程与技术",
  labelEn: "Engineering & Technology",
  tagline:
    "人造物如何被可靠地造出来——从杠杆到电网，从钢材到芯片。工程是把科学变成能运转、能维护、能承受最坏情况的系统的手艺。",
  accent: "#8a919e",
  sections: [
    {
      key: "foundations",
      label: "工程基础",
      accent: "#8a919e",
      icon: "⚙️",
      description: "简单机械、热机、电动机、测量公差、材料强度与控制反馈",
    },
    {
      key: "energy",
      label: "能源与动力",
      accent: "#e08a3c",
      icon: "⚡",
      description: "电网、火电、水电、核电、风光与储能",
    },
    {
      key: "materials",
      label: "材料与制造",
      accent: "#5b9da0",
      icon: "🏭",
      description: "钢铁、混凝土、芯片制造、增材制造与供应链",
    },
    {
      key: "machines",
      label: "信息与机器",
      accent: "#4f9cf0",
      icon: "🤖",
      description: "内燃机、航空、机器人、自动化与航天工程",
    },
    {
      key: "civil",
      label: "土木与建造",
      accent: "#c08a52",
      icon: "🌉",
      description: "桥梁、摩天楼、隧道地铁、供排水与韧性基础设施",
    },
    {
      key: "frontiers",
      label: "重大工程与伦理",
      accent: "#c25b5b",
      icon: "🛰",
      description: "失效分析、安全工程、工程伦理、能源转型与超级工程",
    },
  ],
  tools: [
    {
      href: "/engineering/grid-flow",
      label: "电网潮流模拟器",
      icon: "⚡",
      accent: "#e08a3c",
      description: "在五节点教学电网上调节火电、风电与负荷，看功率怎样挤进走廊",
    },
    {
      href: "/engineering/structure-lab",
      label: "结构受力实验室",
      icon: "🌉",
      accent: "#c08a52",
      description: "移动简支梁上的集中力，观察反力与弯矩图",
    },
    {
      href: "/engineering/materials-profile",
      label: "材料性能剖面",
      icon: "🏭",
      accent: "#5b9da0",
      description: "比较钢、混凝土、铝与木材的强度、密度与刚度",
    },
    {
      href: "/engineering/chip-process",
      label: "芯片制造流程图",
      icon: "◇",
      accent: "#4f9cf0",
      description: "按公开教科书顺序走一遍平面工艺，不含可操作配方",
    },
  ],
};

export const PSYCHOLOGY_METHODS: DomainExtensionConfig = {
  kind: "extension",
  domain: "psychology",
  label: "心理学",
  labelEn: "Psychology",
  tagline:
    "如何把不可直接观察的心智变成可信证据——从测量、追踪与层级结构，到贝叶斯推断、证据综合和开放科学。",
  accent: "#9b7dc4",
  sections: [
    {
      key: "methods",
      label: "现代研究方法",
      accent: "#8a78bd",
      icon: "🔎",
      description: "测量等值性、纵向与多层模型、贝叶斯建模、元分析、预注册和数字表型伦理",
    },
  ],
};

export const LINGUISTICS: FullDomainConfig = {
  kind: "full",
  domain: "linguistics",
  label: "语言学",
  labelEn: "Linguistics",
  tagline:
    "人类如何用声音、手势与文字组织意义——从发音和词句的基本结构，到语言习得、历史变化与全球文字系统。语言既是心智能力，也是社会关系和数字基础设施。",
  accent: "#3f8f8a",
  sections: [
    {
      key: "sounds-and-signs",
      label: "声音与手势",
      accent: "#3f8f8a",
      icon: "◉",
      description: "语言、言语与手语，发音机制、语音学、国际音标、音位和音系系统",
    },
    {
      key: "words-sentences-meaning",
      label: "词句与意义",
      accent: "#b0783c",
      icon: "文",
      description: "词怎样形成、句子怎样组织、表达怎样获得意义——形态、句法与语义",
    },
    {
      key: "acquisition-and-mind",
      label: "习得与心智",
      accent: "#7086b8",
      icon: "⌁",
      description: "儿童如何从互动中建立声音、词义和语法，并逐步成为语言共同体成员",
    },
    {
      key: "history-typology-society",
      label: "历史、类型与社会",
      accent: "var(--linguistics-history-accent)",
      icon: "↝",
      description: "语言为什么变化、分化和接触，以及变体如何记录迁移、身份与社会关系",
    },
    {
      key: "writing-systems",
      label: "文字系统",
      accent: "#7f7862",
      icon: "字",
      description: "语言与文字的区别，以及字母、辅音音素、元音附标、音节和语素音节文字",
    },
    {
      key: "methods-and-frontiers",
      label: "方法与前沿",
      accent: "var(--linguistics-methods-accent)",
      icon: "※",
      description: "从社区协作、录音和转写建立可复核语料，理解语言证据如何被产生与保存",
    },
  ],
};

export const KNOWLEDGE_DOMAINS: Record<string, DomainConfig> = {
  "computer-science": COMPUTER_SCIENCE,
  "political-science": POLITICAL_SCIENCE,
  "earth-science": EARTH_SCIENCE,
  medicine: MEDICINE,
  chemistry: CHEMISTRY,
  sociology: SOCIOLOGY,
  psychology: PSYCHOLOGY_METHODS,
  linguistics: LINGUISTICS,
  law: LAW,
  arts: ARTS,
  literature: LITERATURE,
  religion: RELIGION,
  anthropology: ANTHROPOLOGY,
  education: EDUCATION,
  engineering: ENGINEERING,
};

// Economics and human-history retain their bespoke home pages and data engines,
// but their analysis sections use the same article/list primitives as the newer
// domains. Keep them out of KNOWLEDGE_DOMAINS to avoid replacing those homes.
export const EXTENSION_DOMAINS: Record<string, DomainConfig> = {
  economics: {
    kind: "extension",
    domain: "economics",
    label: "经济学",
    labelEn: "Economics",
    tagline: "用反事实、机制与分配效应理解政策，而不是把前后变化误当因果。",
    accent: "#d6a85f",
    sections: [
      {
        key: "policy-analyses",
        label: "政策剖析",
        accent: "#d6a85f",
        icon: "📈",
        description: "把通胀、就业、转移支付与城市治理放回识别策略、执行摩擦和分配后果中检验",
      },
    ],
  },
  "human-history": {
    kind: "extension",
    domain: "human-history",
    label: "人类历史",
    labelEn: "Human History",
    tagline: "史料不是过去本身，而是被制度、材料、语言与权力保存下来的有限痕迹。",
    accent: "#b98a5a",
    sections: [
      {
        key: "source-analyses",
        label: "史料剖析",
        accent: "#b98a5a",
        icon: "🗃",
        description: "追问史料由谁、为谁、在何种制度中生产，并以互证读出记录中的声音与沉默",
      },
    ],
  },
};

export function getDomainConfig(domain: string): DomainConfig | null {
  return KNOWLEDGE_DOMAINS[domain] ?? EXTENSION_DOMAINS[domain] ?? null;
}

export function getSectionConfig(domain: string, section: string): DomainSectionConfig | null {
  if (section === PRACTICE_SECTION.key && getDomainIdentity(domain)) return PRACTICE_SECTION;
  return getDomainConfig(domain)?.sections.find((s) => s.key === section) ?? null;
}
