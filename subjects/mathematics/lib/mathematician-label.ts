import { thinkerDisplayName } from "@/lib/mdx";
import { chineseNameBesideLatin } from "@/lib/reader-person-label";
import { getMathematicianBySlug } from "./mathematicians";

const HAN = /[一-鿿]/;

// People cited in frontmatter who have no mathematician page, under the name the
// articles use for them. The frontmatter slug stays the entity id.
const LABEL_WITHOUT_PAGE: Record<string, string> = {
  alexander: "亚历山大",
  alexandroff: "亚历山德罗夫",
  amari: "甘利俊一",
  appel: "阿佩尔",
  argand: "阿尔冈",
  artin: "阿廷",
  bachelier: "巴舍利耶",
  banach: "巴拿赫",
  bayes: "贝叶斯",
  bernoulli: "伯努利",
  bertrand: "贝特朗",
  birkhoff: "伯克霍夫",
  blyth: "布莱斯",
  bode: "伯德",
  boltzmann: "玻尔兹曼",
  bolyai: "鲍耶",
  bolzano: "波尔查诺",
  borel: "博雷尔",
  boyd: "博伊德",
  brouwer: "布劳威尔",
  burnside: "伯恩赛德",
  cantor: "康托尔",
  carlsson: "卡尔森",
  cartan: "嘉当",
  cauchy: "柯西",
  cayley: "凯莱",
  cheeger: "奇格",
  chentsov: "琴佐夫",
  chung: "金芳蓉",
  church: "丘奇",
  cleomedes: "克里奥梅德斯",
  cook: "库克",
  cooley: "库利",
  dalembert: "达朗贝尔",
  "daniel-bernoulli": "丹尼尔·伯努利",
  dantzig: "丹齐格",
  dedekind: "戴德金",
  derham: "德拉姆",
  descartes: "笛卡尔",
  dijkstra: "迪科斯彻",
  dirichlet: "狄利克雷",
  doob: "杜布",
  edelsbrunner: "埃德尔斯布鲁纳",
  edmonds: "埃德蒙兹",
  eilenberg: "艾伦伯格",
  eratosthenes: "埃拉托色尼",
  erdos: "埃尔德什",
  fibonacci: "斐波那契",
  fiedler: "菲德勒",
  fisher: "费希尔",
  ford: "福特",
  fourier: "傅里叶",
  fraenkel: "弗兰克尔",
  frechet: "弗雷歇",
  frege: "弗雷格",
  frobenius: "弗罗贝尼乌斯",
  fulkerson: "富尔克森",
  ghrist: "格里斯特",
  goedel: "哥德尔",
  golub: "戈卢布",
  grassmann: "格拉斯曼",
  green: "格林",
  hadamard: "阿达马",
  hamilton: "哈密顿",
  hartmanis: "哈特马尼斯",
  hausdorff: "豪斯多夫",
  hipparchus: "喜帕恰斯",
  householder: "豪斯霍尔德",
  huffman: "霍夫曼",
  ito: "伊藤清",
  jones: "琼斯",
  julia: "朱利亚",
  kalman: "卡尔曼",
  karp: "卡普",
  killing: "基灵",
  kolmogorov: "柯尔莫哥洛夫",
  kutta: "库塔",
  lagrange: "拉格朗日",
  lambert: "兰伯特",
  laplace: "拉普拉斯",
  lebesgue: "勒贝格",
  legendre: "勒让德",
  lie: "索菲斯·李",
  lobachevsky: "罗巴切夫斯基",
  lorenz: "洛伦茨",
  lyapunov: "李雅普诺夫",
  mac_lane: "麦克莱恩",
  mandelbrot: "曼德博",
  matiyasevich: "Matiyasevich",
  monty_hall: "蒙提·霍尔",
  nash: "纳什",
  navier: "纳维",
  neyman: "奈曼",
  "nicolaus-bernoulli": "尼古拉·伯努利",
  nikodym: "尼科迪姆",
  nyquist: "奈奎斯特",
  pearson: "皮尔逊",
  perelman: "佩雷尔曼",
  "philip-hall": "菲利普·霍尔",
  picard: "皮卡",
  post: "波斯特",
  pythagoras: "毕达哥拉斯",
  radon: "拉东",
  ramsey: "拉姆齐",
  rao: "拉奥",
  reidemeister: "赖德迈斯特",
  richardson: "理查森",
  runge: "龙格",
  russell: "罗素",
  saccheri: "萨凯里",
  shannon: "香农",
  simpson: "辛普森",
  sinai: "西奈",
  smale: "斯梅尔",
  spielman: "斯皮尔曼",
  steinitz: "施泰尼茨",
  stokes: "斯托克斯",
  sylow: "西洛",
  sylvester: "西尔维斯特",
  tarski: "塔斯基",
  taylor: "泰勒",
  thurston: "瑟斯顿",
  "von-neumann": "冯·诺伊曼",
  von_neumann: "冯·诺伊曼",
  von_neumann_morgenstern: "冯·诺伊曼与摩根斯特恩",
  vos_savant: "沃斯·莎凡特",
  weierstrass: "魏尔斯特拉斯",
  weil: "韦伊",
  weyl: "外尔",
  whitney: "惠特尼",
  wiener: "维纳",
  wiles: "怀尔斯",
  wilkinson: "威尔金森",
  young: "阿尔弗雷德·杨",
  zermelo: "策梅洛",
  zomorodian: "佐莫罗迪安",
};

export function mathematicianDisplayName(slug: string): string {
  const registered = getMathematicianBySlug(slug);
  if (registered?.title) return registered.title;
  return LABEL_WITHOUT_PAGE[slug] ?? slug;
}

export function mathematicianPageHref(slug: string): string | null {
  return getMathematicianBySlug(slug) ? `/mathematics/mathematicians/${slug}` : null;
}

export function mathFigureLabel(id: string, articleText: string): string {
  if (HAN.test(id)) return id;
  const mathematician = mathematicianDisplayName(id);
  if (mathematician !== id) return mathematician;
  const thinker = thinkerDisplayName(id);
  if (thinker !== id) return thinker;
  const beside = chineseNameBesideLatin(articleText, id);
  if (beside !== null) return beside;
  // Not a person. The envelope paradox names this term in frontmatter, and the
  // body never writes it as 「期望值（expected value）」, so the pass above misses it.
  if (id === "expected_value") return "期望值";
  return id;
}
