import type { LabInviteData } from "@/lib/lab-invite";

const DETAIL: LabInviteData = {
  href: "/arts/detail-comparator",
  label: "作品细节比较器",
  tease: "对照轮廓优先与色块优先的同一母题，看局部怎样改判断。",
};

const PERSPECTIVE: LabInviteData = {
  href: "/arts/perspective-lab",
  label: "透视与构图实验室",
  tease: "切换一点与两点透视，移动灭点，观察箱体的边怎样会合。",
};

const PIGMENT: LabInviteData = {
  href: "/arts/pigment-profile",
  label: "材料与颜料剖面",
  tease: "从光油到支撑体，点选一层看它在油画结构里做什么。",
};

const EXCHANGE: LabInviteData = {
  href: "/arts/exchange-map",
  label: "全球艺术交流地图",
  tease: "看颜料、瓷器和版画怎样跨越大陆流传。",
};

const SPACE: LabInviteData = {
  href: "/arts/space-explorer",
  label: "建筑空间探索器",
  tease: "切换同一座三开间厅堂的平面、剖面与轴测，观察开间、屋面和空间轮廓。",
};

const TUNING: LabInviteData = {
  href: "/arts/tuning-lab",
  label: "音律实验室",
  tease: "把五度一个一个往上叠，看十二步以后差出多少，再听听那一点差别。",
};

const BY_SLUG: Record<string, LabInviteData> = {
  "perspective-and-space": PERSPECTIVE,
  "composition-balance": PERSPECTIVE,
  "line-shape-form": PERSPECTIVE,
  "painting-media": PIGMENT,
  "color-and-light": PIGMENT,
  "fresco-and-wall-painting": PIGMENT,
  "conservation-science": PIGMENT,
  "las-meninas-close-reading": DETAIL,
  "formal-analysis": DETAIL,
  "why-a-minor-key-sounds-sad": TUNING,
  "sound-and-listening": TUNING,
  "chinese-painting": EXCHANGE,
  "japanese-ukiyoe": EXCHANGE,
  "islamic-visual-culture": EXCHANGE,
  "building-as-structure": SPACE,
  "orders-and-arches": SPACE,
  "east-asian-timber-frame": SPACE,
  "sacred-spaces": SPACE,
  "landscape-and-gardens": SPACE,
  "modernism-and-international-style": SPACE,
};

const BY_SECTION: Record<string, LabInviteData> = {
  foundations: PERSPECTIVE,
  media: PIGMENT,
  architecture: SPACE,
  traditions: EXCHANGE,
  aesthetics: DETAIL,
  methods: DETAIL,
  frontier: DETAIL,
};

export function artsLabInvite(section: string, slug: string): LabInviteData {
  return BY_SLUG[slug] ?? BY_SECTION[section] ?? DETAIL;
}
