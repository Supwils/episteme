import { DOMAIN_IDENTITIES } from "./domain-identity";
import { domainAccent } from "./design/domain-accent";

const DOMAIN_ICONS = {
  "universe-physics": (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="6" fill="#6366f1" opacity="0.3" />
      <circle cx="18" cy="18" r="3" fill="#8b5cf6" />
      <ellipse
        cx="18"
        cy="18"
        rx="16"
        ry="6"
        stroke="#6366f1"
        strokeWidth="1"
        opacity="0.5"
        transform="rotate(-30 18 18)"
      />
      <ellipse
        cx="18"
        cy="18"
        rx="16"
        ry="6"
        stroke="#8b5cf6"
        strokeWidth="1"
        opacity="0.4"
        transform="rotate(30 18 18)"
      />
      <circle cx="28" cy="10" r="1.5" fill="#a78bfa" opacity="0.6" />
      <circle cx="8" cy="26" r="1" fill="#c4b5fd" opacity="0.5" />
    </svg>
  ),
  cosmology: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="14" stroke="#3b82f6" strokeWidth="1" opacity="0.4" />
      <circle cx="18" cy="18" r="8" stroke="#6366f1" strokeWidth="1" opacity="0.5" />
      <circle cx="18" cy="18" r="3" fill="#818cf8" opacity="0.6" />
      <circle cx="10" cy="10" r="1.5" fill="#3b82f6" opacity="0.5" />
      <circle cx="26" cy="12" r="1" fill="#6366f1" opacity="0.4" />
      <circle cx="12" cy="26" r="1.2" fill="#818cf8" opacity="0.3" />
    </svg>
  ),
  "human-history": (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect
        x="8"
        y="14"
        width="20"
        height="16"
        rx="1"
        stroke="#f59e0b"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <path d="M10 14V10a8 8 0 0 1 16 0v4" stroke="#d97706" strokeWidth="1.5" opacity="0.5" />
      <rect x="14" y="20" width="8" height="6" rx="1" fill="#f59e0b" opacity="0.2" />
      <circle cx="18" cy="23" r="1.5" fill="#fbbf24" opacity="0.8" />
      <line x1="6" y1="30" x2="30" y2="30" stroke="#f59e0b" strokeWidth="1" opacity="0.3" />
    </svg>
  ),
  religion: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="11" stroke="#6b5c8a" strokeWidth="1.5" opacity="0.55" />
      <path d="M18 8v20M8 18h20" stroke="#8a7aa3" strokeWidth="1.4" opacity="0.7" />
      <circle cx="18" cy="18" r="3" fill="#6b5c8a" opacity="0.45" />
    </svg>
  ),
  anthropology: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M6 26h24" stroke="#8b5a3c" strokeWidth="1.5" opacity="0.45" />
      <path d="M8 22h20" stroke="#a07850" strokeWidth="1.4" opacity="0.55" />
      <path d="M10 18h16" stroke="#c4a07a" strokeWidth="1.3" opacity="0.65" />
      <circle cx="18" cy="12" r="3" stroke="#8b5a3c" strokeWidth="1.4" opacity="0.7" />
      <path d="M18 15v3" stroke="#8b5a3c" strokeWidth="1.3" opacity="0.6" />
    </svg>
  ),
  philosophy: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="14" r="8" stroke="#10b981" strokeWidth="1.5" opacity="0.5" />
      <path
        d="M12 22c0 4 2.5 8 6 10 3.5-2 6-6 6-10"
        stroke="#059669"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <circle cx="18" cy="14" r="3" fill="#10b981" opacity="0.3" />
      <circle cx="18" cy="14" r="1" fill="#34d399" opacity="0.8" />
      <path d="M10 10l2 2M24 10l-2 2M18 5v2" stroke="#10b981" strokeWidth="1" opacity="0.4" />
    </svg>
  ),
  arts: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path
        d="M18 5c-7.2 0-13 5.4-13 12 0 6.6 5.8 12 13 12 1.4 0 2.5-1.1 2.5-2.5 0-.6-.2-1.2-.6-1.7-.4-.5-.6-1.1-.6-1.7 0-1.4 1.1-2.5 2.5-2.5h3c4 0 6.2-2.5 6.2-6C31 9.4 25.2 5 18 5Z"
        stroke="#b0785a"
        strokeWidth="1.5"
        strokeLinejoin="round"
        opacity="0.6"
      />
      <circle cx="11.5" cy="13.5" r="1.8" fill="#d3957e" opacity="0.7" />
      <circle cx="18" cy="10.5" r="1.8" fill="#b0785a" opacity="0.75" />
      <circle cx="24.5" cy="13.5" r="1.8" fill="#845a46" opacity="0.8" />
      <circle cx="10.5" cy="20.5" r="1.8" fill="#d3957e" opacity="0.5" />
    </svg>
  ),
  literature: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path
        d="M18 8.5c-3.2-1.6-7.4-2.2-11-1.4v20.2c4-1 8.2-.4 11 1.4"
        stroke="#8b5e4a"
        strokeWidth="1.5"
        strokeLinejoin="round"
        opacity="0.7"
      />
      <path
        d="M18 8.5c3.2-1.6 7.4-2.2 11-1.4v20.2c-4-1-8.2-.4-11 1.4"
        stroke="#6e4a3a"
        strokeWidth="1.5"
        strokeLinejoin="round"
        opacity="0.75"
      />
      <path d="M18 8.5v20.2" stroke="#b07a62" strokeWidth="1.2" opacity="0.85" />
      <path d="M10 12h5M10 16h5M21 12h5M21 16h5" stroke="#8b5e4a" strokeWidth="1" opacity="0.35" />
    </svg>
  ),
  "life-science": (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M18 4C18 4 10 10 10 18s8 14 8 14" stroke="#4a9e6f" strokeWidth="1.5" opacity="0.5" />
      <path
        d="M18 4C18 4 26 10 26 18s-8 14-8 14"
        stroke="#10b981"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <circle cx="18" cy="14" r="3" fill="#4a9e6f" opacity="0.3" />
      <circle cx="18" cy="14" r="1.2" fill="#34d399" opacity="0.8" />
      <path d="M12 22h12M14 26h8" stroke="#4a9e6f" strokeWidth="1" opacity="0.3" />
    </svg>
  ),
  mathematics: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <text x="6" y="24" fontFamily="serif" fontSize="20" fill="#6366f1" opacity="0.5">
        ∑
      </text>
      <line x1="8" y1="28" x2="28" y2="28" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
      <circle cx="28" cy="12" r="3" stroke="#22d3ee" strokeWidth="1" opacity="0.5" />
      <line x1="20" y1="8" x2="28" y2="12" stroke="#6366f1" strokeWidth="1" opacity="0.3" />
    </svg>
  ),
  economics: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="8" y="18" width="4" height="14" rx="1" fill="#e8b84a" opacity="0.3" />
      <rect x="16" y="12" width="4" height="20" rx="1" fill="#d4a037" opacity="0.4" />
      <rect x="24" y="8" width="4" height="24" rx="1" fill="#f0c95d" opacity="0.5" />
      <path d="M6 28h24" stroke="#e8b84a" strokeWidth="1" opacity="0.3" />
      <circle cx="10" cy="15" r="1.5" fill="#e8b84a" opacity="0.6" />
      <circle cx="26" cy="6" r="1" fill="#f0c95d" opacity="0.5" />
    </svg>
  ),
  psychology: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="16" r="10" stroke="#d4789c" strokeWidth="1.5" opacity="0.4" />
      <path d="M12 16c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#c0608a" strokeWidth="1.5" opacity="0.5" />
      <circle cx="18" cy="16" r="3" fill="#d4789c" opacity="0.3" />
      <path d="M14 28c0-2 2-4 4-4s4 2 4 4" stroke="#e89ab5" strokeWidth="1.5" opacity="0.4" />
      <circle cx="18" cy="16" r="1" fill="#e89ab5" opacity="0.8" />
    </svg>
  ),
  "computer-science": (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect
        x="6"
        y="9"
        width="24"
        height="16"
        rx="2"
        stroke="#4f9cf0"
        strokeWidth="1.5"
        opacity="0.45"
      />
      <path d="M13 30h10" stroke="#6fb0f5" strokeWidth="1.5" opacity="0.5" />
      <path d="M18 25v5" stroke="#6fb0f5" strokeWidth="1.5" opacity="0.5" />
      <path
        d="M12 14l-3 3 3 3"
        stroke="#4f9cf0"
        strokeWidth="1.5"
        opacity="0.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 14l3 3-3 3"
        stroke="#4f9cf0"
        strokeWidth="1.5"
        opacity="0.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "political-science": (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M6 30h24" stroke="#c25b5b" strokeWidth="1.5" opacity="0.4" />
      <path
        d="M18 6l10 6H8l10-6z"
        stroke="#c25b5b"
        strokeWidth="1.5"
        opacity="0.5"
        strokeLinejoin="round"
      />
      <rect x="11" y="14" width="2.5" height="12" fill="#c25b5b" opacity="0.4" />
      <rect x="17" y="14" width="2.5" height="12" fill="#a84848" opacity="0.45" />
      <rect x="23" y="14" width="2.5" height="12" fill="#d67676" opacity="0.4" />
    </svg>
  ),
  "earth-science": (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="12" stroke="#4f9d76" strokeWidth="1.5" opacity="0.5" />
      <ellipse cx="18" cy="18" rx="5" ry="12" stroke="#6fb894" strokeWidth="1.5" opacity="0.4" />
      <path d="M6.5 14h23M6.5 22h23" stroke="#6fb894" strokeWidth="1.5" opacity="0.4" />
      <circle cx="18" cy="18" r="3.2" fill="#4f9d76" opacity="0.3" />
    </svg>
  ),
  medicine: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path
        d="M18 6 C13 6 9 10 9 15 c0 7 9 15 9 15 s9-8 9-15 c0-5-4-9-9-9z"
        stroke="#d9544d"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <path d="M18 12v8M14 16h8" stroke="#e87a72" strokeWidth="1.8" opacity="0.6" />
    </svg>
  ),
  chemistry: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path
        d="M15 5v9l-6.5 11.5A2.5 2.5 0 0 0 10.7 29h14.6a2.5 2.5 0 0 0 2.2-3.5L21 14V5"
        stroke="#e08a3c"
        strokeWidth="1.5"
        opacity="0.55"
      />
      <path d="M13 5h10" stroke="#f0a85a" strokeWidth="1.8" opacity="0.6" />
      <circle cx="16" cy="23" r="1.4" fill="#f0a85a" opacity="0.6" />
      <circle cx="21" cy="25" r="1.1" fill="#e08a3c" opacity="0.5" />
    </svg>
  ),
  sociology: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="10" r="4" stroke="#7a8f5a" strokeWidth="1.5" opacity="0.55" />
      <circle cx="10" cy="24" r="4" stroke="#5b9da0" strokeWidth="1.5" opacity="0.5" />
      <circle cx="26" cy="24" r="4" stroke="#a0a86b" strokeWidth="1.5" opacity="0.5" />
      <path
        d="M16 13.5 11.8 20.5M20 13.5l4.2 7M14 24h8"
        stroke="#7a8f5a"
        strokeWidth="1.3"
        opacity="0.45"
      />
      <circle cx="18" cy="10" r="1.4" fill="#a0a86b" opacity="0.7" />
      <circle cx="10" cy="24" r="1.2" fill="#5b9da0" opacity="0.65" />
      <circle cx="26" cy="24" r="1.2" fill="#7a8f5a" opacity="0.65" />
    </svg>
  ),
  law: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M18 6v4M18 8H7m11 0h11M18 8v18" stroke="#a8843c" strokeWidth="1.5" opacity="0.55" />
      <path
        d="M7 8l-3.5 7a3.8 3.8 0 0 0 7 0L7 8ZM29 8l-3.5 7a3.8 3.8 0 0 0 7 0L29 8Z"
        stroke="#c9a45c"
        strokeWidth="1.4"
        opacity="0.6"
      />
      <path d="M12 28h12" stroke="#a8843c" strokeWidth="1.6" opacity="0.6" />
    </svg>
  ),
  linguistics: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path
        d="M8 7h12v15H14l-5 5v-5H8V7Z"
        stroke="#3f8f8a"
        strokeWidth="1.5"
        strokeLinejoin="round"
        opacity="0.58"
      />
      <path
        d="M18 14h10v13h-2v4l-4-4h-4"
        stroke="#7086b8"
        strokeWidth="1.5"
        strokeLinejoin="round"
        opacity="0.52"
      />
      <path d="M12 12h5M12 16h4M22 19h3M22 23h2" stroke="#b0783c" opacity="0.68" />
    </svg>
  ),
  education: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect
        x="7"
        y="8"
        width="22"
        height="16"
        rx="1.5"
        stroke="#3d6b8a"
        strokeWidth="1.5"
        opacity="0.7"
      />
      <path d="M11 13h14M11 17h10M11 21h8" stroke="#6a9bb5" strokeWidth="1.2" opacity="0.65" />
      <path d="M12 26h12" stroke="#3d6b8a" strokeWidth="1.4" opacity="0.45" />
    </svg>
  ),
  engineering: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path
        d="M18 5.5v3.6M18 26.9v3.6M5.5 18h3.6M26.9 18h3.6M9.2 9.2l2.5 2.5M24.3 24.3l2.5 2.5M26.8 9.2l-2.5 2.5M11.7 24.3l-2.5 2.5"
        stroke="#8a919e"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.6"
      />
      <circle cx="18" cy="18" r="6.8" stroke="#8a919e" strokeWidth="1.5" opacity="0.65" />
      <circle cx="18" cy="18" r="2.4" stroke="#aab2bd" strokeWidth="1.4" opacity="0.75" />
      <circle cx="18" cy="18" r="0.9" fill="#5f6772" opacity="0.8" />
    </svg>
  ),
};

export const DOMAINS = DOMAIN_IDENTITIES.map((domain) => ({
  id: domain.id,
  cluster: domain.cluster,
  title: domain.title,
  titleEn: domain.titleEn,
  description: domain.description,
  stats: domain.stats,
  question: "question" in domain ? domain.question : undefined,
  icon: DOMAIN_ICONS[domain.id],
  ...domainAccent(domain.cluster),
}));

export const LATEST_UPDATES = [
  {
    id: "lu-15",
    domain: "奇趣知识",
    domainColor: "#e8b84a",
    title: "四百余张奇趣卡，跨学科巧合加到四十条",
    description:
      "二十二个学科每域至少十六张冷知识，外加四十条「看起来像串通、其实是同一套机制」的跨学科巧合。搜索能直接打到这些钩子。",
    date: "2026-09",
    href: "/curiosities",
  },
  {
    id: "lu-9",
    domain: "研究前沿",
    domainColor: "#6366f1",
    title: "研究前沿覆盖扩至 18 域",
    description:
      "艺术、工程、法学、语言学四域接入前沿板块，新增 24 篇 2020s 证据驱动的前沿文章，全平台前沿覆盖达 18 域。",
    date: "2026-08",
    href: "/arts/frontier/generative-art-authorship-provenance",
  },
  {
    id: "lu-10",
    domain: "工程与技术",
    domainColor: "#8a919e",
    title: "工程与技术板块上线",
    description:
      "36 篇文章覆盖工程基础、能源与动力、材料与制造、信息与机器、土木与建造、重大工程与伦理六大板块。",
    date: "2026-08",
    href: "/engineering/foundations/simple-machines",
  },
  {
    id: "lu-11",
    domain: "艺术",
    domainColor: "#b0785a",
    title: "艺术、建筑与美学板块上线",
    description:
      "40 篇文章从观看、材料与制作进入全球视觉文化，40 张主图全部经 Wikimedia Commons 许可证核实。",
    date: "2026-08",
    href: "/arts/foundations/seeing-and-perception",
  },
  {
    id: "lu-12",
    domain: "法学",
    domainColor: "#a8843c",
    title: "法学板块上线",
    description:
      "34 篇文章覆盖法律基础、公法、私法、刑法与程序、比较法律传统、全球与数字治理六大板块。",
    date: "2026-08",
    href: "/law/foundations/why-law-exists",
  },
  {
    id: "lu-13",
    domain: "经济学",
    domainColor: "#e8b84a",
    title: "「被推翻的理论」系列",
    description:
      "跨 8–10 域的系列写作：从燃素说到剑桥资本争论——理论如何被证伪，以及为什么有些被证伪的理论仍在运转。",
    date: "2026-08",
    href: "/economics/case-studies/cambridge-capital-controversy",
  },
  {
    id: "lu-14",
    domain: "语言学",
    domainColor: "#3f8f8a",
    title: "语言学板块上线",
    description: "从声音与手势、词句与意义到语言习得与文字系统，探索人类如何用语言组织意义。",
    date: "2026-07",
    href: "/linguistics/sounds-and-signs/language-speech-and-sign",
  },
  {
    id: "lu-1",
    domain: "宇宙学",
    domainColor: "#3b82f6",
    title: "超星系团尺度结构更新",
    description: "新增拉尼亚凯亚超星系团的 3D 可视化，包含室女座星系团与半人马座星系团的引力关系。",
    date: "2026-05",
    href: "/cosmology/universe/laniakea",
  },
  {
    id: "lu-2",
    domain: "人类历史",
    domainColor: "#f59e0b",
    title: "丝绸之路专题上线",
    description: "从长安到罗马的完整路线，覆盖 42 个关键节点城市与 15 位代表性历史人物。",
    date: "2026-05",
    href: "/human-history/knowledge/事件--丝绸之路",
  },
  {
    id: "lu-3",
    domain: "哲学思想",
    domainColor: "#10b981",
    title: "存在主义流派深度解析",
    description: "新增海德格尔、萨特、加缪等 12 位存在主义哲学家的核心思想梳理与知识图谱。",
    date: "2026-04",
    href: "/philosophy/schools/existentialism",
  },
  {
    id: "lu-4",
    domain: "生命科学",
    domainColor: "#4a9e6f",
    title: "寒武纪大爆发可视化",
    description: "5.4 亿年前的生命大爆发场景重建，覆盖 23 个标志性物种的 3D 模型与生态关系。",
    date: "2026-04",
    href: "/life-science/knowledge-base/关键事件--寒武纪大爆发",
  },
  {
    id: "lu-5",
    domain: "数学与逻辑",
    domainColor: "#6366f1",
    title: "数学与逻辑板块启动",
    description: "全新知识领域上线，覆盖从古代数学到当代范畴论的完整数学发展史。",
    date: "2026-06",
    href: "/mathematics/mathematicians/euclid",
  },
  {
    id: "lu-6",
    domain: "经济学",
    domainColor: "#e8b84a",
    title: "经济学板块上线",
    description:
      "覆盖 29 位经济学家、12 理论、10 概念、9 流派，从古典政治学到行为经济学的完整知识体系。",
    date: "2026-06",
    href: "/economics/economists/adam-smith",
  },
  {
    id: "lu-7",
    domain: "心理学",
    domainColor: "#d4789c",
    title: "心理学板块上线",
    description: "覆盖 36 位理论家、26 经典实验、16 心理现象，从精神分析到认知神经科学的全面探索。",
    date: "2026-06",
    href: "/psychology/experiments/stanford-prison",
  },
  {
    id: "lu-8",
    domain: "奇趣知识",
    domainColor: "#e8b84a",
    title: "「奇趣知识」上线",
    description:
      "横跨十个学科、少有人知却真实而迷人的冷知识——从章鱼的三颗心脏到克娄巴特拉的时间错觉，每条都有出处。",
    date: "2026-06",
    href: "/curiosities",
  },
];
