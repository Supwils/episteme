export const HISTORY_SIMULATION_PATH = "/human-history/simulations";

export const HISTORY_SCENARIOS = [
  {
    id: "no-columbus",
    title: "如果哥伦布未在 1492 年启航",
    year: "1492 年",
    tagline: "一次航行的取消，会改变怎样的接触时间和条件？",
    searchAliases: "哥伦布 1492 跨大西洋 西航 加勒比",
  },
  {
    id: "greece-falls",
    title: "如果希腊联军在萨拉米斯战败",
    year: "公元前 480 年",
    tagline: "同一场海战的失利，可以造成多大的政治变化？",
    searchAliases: "希波战争 萨拉米斯海战 希腊 波斯",
  },
  {
    id: "printing-never",
    title: "如果欧洲的机械印刷晚一步普及",
    year: "15 世纪中叶",
    tagline: "手抄、雕版和活字会怎样分担书籍传播？",
    searchAliases: "印刷术 古腾堡 活字 雕版 书籍",
  },
  {
    id: "wwi-averted",
    title: "如果 1914 年七月危机没有升级",
    year: "1914 年",
    tagline: "比较外交调停、局部冲突和长期和平所需的条件。",
    searchAliases: "一战 第一次世界大战 萨拉热窝 七月危机",
  },
  {
    id: "internet-delayed",
    title: "如果万维网的开放普及推迟",
    year: "1989–1993 年",
    tagline: "互联网已有通信基础，网页与互链会怎样发展？",
    searchAliases: "互联网 万维网 Berners-Lee CERN 浏览器",
  },
] as const;

export type HistoryScenarioId = (typeof HISTORY_SCENARIOS)[number]["id"];

export function getHistorySimulationHref(id?: HistoryScenarioId, branch?: string, search = "") {
  const params = new URLSearchParams(search);
  if (id) params.set("sim", id);
  else params.delete("sim");
  if (id && branch) params.set("branch", branch);
  else params.delete("branch");
  const query = params.toString();
  return query ? `${HISTORY_SIMULATION_PATH}?${query}` : HISTORY_SIMULATION_PATH;
}
