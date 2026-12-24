import type { LabInviteData } from "@/lib/lab-invite";

const RITUAL: LabInviteData = {
  href: "/religion/ritual-lab",
  label: "仪式结构实验室",
  tease: "看毕业典礼、婚礼和朝圣怎样遵循相同的三步。",
};

const MAP: LabInviteData = {
  href: "/religion/world-map",
  label: "世界宗教示意地图",
  tease: "选一个时期，看各地有哪些宗教传统。",
};

const CANON: LabInviteData = {
  href: "/religion/canon-comparator",
  label: "经典开篇比较器",
  tease: "并排读三部经典的开头，看它们怎样讲述世界。",
};

const SECULAR: LabInviteData = {
  href: "/religion/secularization-chart",
  label: "世俗化指标示意",
  tease: "参加活动、自称信教、制度地位，三项指标常常不同步。",
};

const BY_SLUG: Record<string, LabInviteData> = {
  "ritual-and-practice": RITUAL,
  "pilgrimage-and-sacred-space": RITUAL,
  "sacred-and-profane": RITUAL,
  "religious-experience": RITUAL,
  "scripture-and-canon": CANON,
  "translation-of-sacred-texts": CANON,
  "commentary-and-interpretation": CANON,
  "oral-and-written-transmission": CANON,
  "apocrypha-and-canon-contests": CANON,
  "myth-and-cosmos": CANON,
  "what-is-religion": MAP,
  "formation-of-world-religions": MAP,
  "empire-and-mission": MAP,
  "axial-age-religions": MAP,
  "comparing-religions": MAP,
  "religion-in-the-twentieth-century": MAP,
  "reform-and-revival": MAP,
  "secularization-debate": SECULAR,
  "atheism-and-nonreligion": SECULAR,
  "disenchantment-and-reenchantment": SECULAR,
  "civil-religion": SECULAR,
  "religion-and-science": SECULAR,
  "nones-plateau-after-rls": SECULAR,
  "global-religious-demography-switching": SECULAR,
  "climate-faith-publics": SECULAR,
  "christian-nationalism-measurement": SECULAR,
  "digital-religion-ai-authority": CANON,
  "cognitive-science-religion-replication": RITUAL,
  "religion-and-politics": MAP,
  "religion-and-violence": MAP,
  "religion-and-gender": MAP,
  "diaspora-and-conversion": MAP,
};

const BY_SECTION: Record<string, LabInviteData> = {
  "religion-foundations": RITUAL,
  "texts-and-canons": CANON,
  "religious-history": MAP,
  "comparative-religion": MAP,
  "religion-and-society": MAP,
  secularization: SECULAR,
  frontier: SECULAR,
};

export function religionLabInvite(section: string, slug: string): LabInviteData {
  return BY_SLUG[slug] ?? BY_SECTION[section] ?? MAP;
}
