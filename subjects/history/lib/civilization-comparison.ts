interface Dimension {
  key: string;
  label: string;
  icon: string;
}

interface Civilization {
  id: string;
  name: string;
  color: string;
  peak: string;
  capital: string;
  founded: string;
  ended: string;
  fact: string;
  scores: Record<string, number>;
}

export const DIMENSIONS: Dimension[] = [
  { key: "military", label: "军事力量", icon: "⚔️" },
  { key: "economy", label: "经济产出", icon: "💰" },
  { key: "culture", label: "文化影响", icon: "🏛️" },
  { key: "technology", label: "技术创新", icon: "⚙️" },
  { key: "territory", label: "疆域面积", icon: "🗺️" },
  { key: "longevity", label: "存续时长", icon: "⏳" },
];

export const CIVILIZATIONS: Civilization[] = [
  {
    id: "roman",
    name: "罗马帝国",
    color: "#c8443a",
    peak: "公元117年",
    capital: "罗马",
    founded: "公元前27年",
    ended: "公元476年",
    fact: "罗马帝国鼎盛时期疆域覆盖500万平方公里，建立了发达的法律体系、道路网络和城市基础设施，其法律思想深刻影响了整个西方文明。",
    scores: { military: 9, economy: 8, culture: 9, technology: 7, territory: 8, longevity: 7 },
  },
  {
    id: "han",
    name: "汉朝",
    color: "#c8a951",
    peak: "公元前100年",
    capital: "长安",
    founded: "公元前206年",
    ended: "公元220年",
    fact: '汉朝开辟了丝绸之路，发明了造纸术，确立了儒家思想的主导地位。"汉族"之名即源于此朝，奠定了中华文明的根基。',
    scores: { military: 8, economy: 9, culture: 9, technology: 8, territory: 8, longevity: 8 },
  },
  {
    id: "persian",
    name: "波斯帝国",
    color: "#4a148c",
    peak: "公元前480年",
    capital: "波斯波利斯",
    founded: "公元前550年",
    ended: "公元前330年",
    fact: "阿契美尼德波斯帝国是世界上第一个真正的超级帝国，建立了高效的行省制度和皇家大道，推行宗教宽容政策，治理多元文化帝国。",
    scores: { military: 8, economy: 7, culture: 8, technology: 6, territory: 9, longevity: 5 },
  },
  {
    id: "egyptian",
    name: "古埃及",
    color: "#2d6a4f",
    peak: "公元前1400年",
    capital: "孟菲斯/底比斯",
    founded: "公元前3100年",
    ended: "公元前30年",
    fact: "古埃及文明延续了三千年，建造了金字塔和狮身人面像，发明了象形文字和纸莎草纸，在医学、天文学方面成就卓著。",
    scores: { military: 6, economy: 7, culture: 9, technology: 7, territory: 5, longevity: 10 },
  },
  {
    id: "maya",
    name: "玛雅文明",
    color: "#2b4a73",
    peak: "公元600年",
    capital: "蒂卡尔等城邦",
    founded: "公元前2000年",
    ended: "公元1500年",
    fact: "玛雅人独立发明了零的概念，建立了精确的历法系统，在天文学和数学方面的成就令人惊叹。他们的文字系统是美洲最复杂的书写体系。",
    scores: { military: 4, economy: 5, culture: 8, technology: 7, territory: 3, longevity: 9 },
  },
  {
    id: "mongol",
    name: "蒙古帝国",
    color: "#6b4226",
    peak: "公元1279年",
    capital: "哈拉和林/大都",
    founded: "公元1206年",
    ended: "公元1368年",
    fact: "蒙古帝国是人类历史上最大的连续陆地帝国，疆域达2400万平方公里。蒙古人建立了横跨欧亚的驿站系统，促进了东西方贸易与文化交流。",
    scores: { military: 10, economy: 5, culture: 5, technology: 4, territory: 10, longevity: 3 },
  },
  {
    id: "ottoman",
    name: "奥斯曼帝国",
    color: "#8b1a1a",
    peak: "公元1683年",
    capital: "伊斯坦布尔",
    founded: "公元1299年",
    ended: "公元1922年",
    fact: "奥斯曼帝国存续超过六百年，控制了东西方贸易要道。其多元宗教共存的米利特制度和建筑艺术（如蓝色清真寺）影响深远。",
    scores: { military: 8, economy: 7, culture: 8, technology: 6, territory: 8, longevity: 9 },
  },
  {
    id: "british",
    name: "大英帝国",
    color: "#1e3a5f",
    peak: "公元1920年",
    capital: "伦敦",
    founded: "公元1603年",
    ended: "公元1997年",
    fact: "大英帝国鼎盛时期统治了地球四分之一的土地和人口，英语成为全球通用语言。工业革命发源于此，深刻改变了人类文明的进程。",
    scores: { military: 9, economy: 9, culture: 8, technology: 9, territory: 10, longevity: 7 },
  },
];
