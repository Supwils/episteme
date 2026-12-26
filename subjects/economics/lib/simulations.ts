type ReadingPath = `/economics/${"concepts" | "theories"}/${string}`;
type Simulation = {
  id: string;
  label: string;
  summary: string;
  reading: { title: string; path: ReadingPath };
};

const SIMULATION_PATH = "/economics/simulations";
export const SIMULATION_QUERY = "sim";

export const ECONOMICS_SIMULATIONS = [
  {
    id: "supply-demand",
    label: "供需模拟",
    summary: "移动供给和需求曲线，读出均衡价格和数量。",
    reading: { title: "供需理论", path: "/economics/theories/supply-demand" },
  },
  {
    id: "circular-flow",
    label: "经济循环",
    summary: "沿产品、要素和资金路线追踪家庭、企业、政府与金融部门。",
    reading: { title: "GDP 的三种核算", path: "/economics/concepts/gdp" },
  },
  {
    id: "inflation-calculator",
    label: "通胀计算器",
    summary: "用美国年度 CPI 换算不同时点的购买力。",
    reading: { title: "通货膨胀", path: "/economics/concepts/inflation" },
  },
  {
    id: "game-theory",
    label: "博弈矩阵",
    summary: "比较双方的策略与支付，找出彼此的最佳回应。",
    reading: { title: "博弈论基础", path: "/economics/theories/game-theory-basics" },
  },
  {
    id: "prisoners-dilemma",
    label: "囚徒困境",
    summary: "在多轮对局中选择合作或背叛，观察不同策略的长期结果。",
    reading: { title: "博弈论基础", path: "/economics/theories/game-theory-basics" },
  },
  {
    id: "nash-equilibrium",
    label: "纳什均衡",
    summary: "填写 2×2 支付矩阵，寻找纯策略和混合策略均衡。",
    reading: { title: "纳什均衡", path: "/economics/concepts/nash-equilibrium" },
  },
  {
    id: "public-goods",
    label: "公共品博弈",
    summary: "和三个习惯不同的对手一起往公共箱投筹码，看搭便车怎样让投入一轮轮减少。",
    reading: {
      title: "公共品与市场失灵",
      path: "/economics/concepts/market-failure-public-goods",
    },
  },
  {
    id: "lorenz-gini",
    label: "洛伦兹曲线",
    summary: "改变收入分布，比较曲线面积、基尼系数与收入份额。",
    reading: { title: "基尼系数", path: "/economics/concepts/gini-coefficient" },
  },
  {
    id: "auction",
    label: "拍卖模拟",
    summary: "切换英式、荷兰式或密封竞价模式，查看成交过程。",
    reading: { title: "拍卖理论", path: "/economics/concepts/auction-theory" },
  },
  {
    id: "yield-curve",
    label: "收益率曲线",
    summary: "比较三种示意收益率曲线，并对照美国国债 10 年期与 2 年期利差的历史案例。",
    reading: { title: "债券市场", path: "/economics/concepts/bond-market" },
  },
  {
    id: "phillips-curve",
    label: "菲利普斯曲线",
    summary: "改变预期通胀，观察短期曲线与自然失业率的关系。",
    reading: { title: "菲利普斯曲线", path: "/economics/concepts/phillips-curve" },
  },
] as const satisfies readonly Simulation[];

export type EconomicsSimulationId = (typeof ECONOMICS_SIMULATIONS)[number]["id"];
export const DEFAULT_SIMULATION = ECONOMICS_SIMULATIONS[0].id;

export function getSimulationHref(id: EconomicsSimulationId, search = "") {
  const params = new URLSearchParams(search);
  if (id === DEFAULT_SIMULATION) params.delete(SIMULATION_QUERY);
  else params.set(SIMULATION_QUERY, id);
  const query = params.toString();
  return query ? `${SIMULATION_PATH}?${query}` : SIMULATION_PATH;
}
