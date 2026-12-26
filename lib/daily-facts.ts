// Daily-knowledge fact catalogs, split out of daily-selector.ts so the
// selection logic there stays readable. Data only — no behaviour.
import type { DailySelectedFact } from "./daily-selector";

export { DAILY_QUESTIONS } from "./daily-questions";

export const MONTHLY_FACTS: Record<string, readonly string[]> = {
  "01": [
    "地球在 1 月初离太阳最近，约 1.47 亿千米。北半球的冬天来自地轴倾斜，与距离无关",
    "1 月的英文名来自罗马的门神雅努斯，他有两张脸，一张向前，一张向后",
    "象限仪座流星雨在 1 月初出现，最密集的时间往往只有几个小时",
  ],
  "02": [
    "公历闰年的 2 月有 29 天。能被 100 整除的年份，要能被 400 整除才算闰年",
    "1930 年 2 月，汤博比较两张照片，发现了一个移动的光点，那就是冥王星",
    "2 月 29 日出生的人，四年才遇到一次真正的生日",
  ],
  "03": [
    "春分在 3 月 20 日前后，太阳直射赤道，各地的白天和黑夜差不多一样长",
    "古罗马的一年原来从 3 月开始，所以 9 月的英文名里藏着数字“七”",
    "3 月 14 日写成 3.14，被许多国家的数学爱好者当作圆周率日",
  ],
  "04": [
    "清明是二十四节气之一，按太阳的位置计算，所以总在 4 月 4 日到 6 日之间",
    "1961 年 4 月 12 日，加加林绕地球飞行一圈，成为第一个进入太空的人",
    "天琴座流星雨在 4 月下旬出现，中国古书两千多年前就有它的记录",
  ],
  "05": [
    "日本的儿童节在公历5月5日，它源自端午的节俗，但与农历端午不是同一天",
    "5 月上旬的宝瓶座 η 流星雨，来自哈雷彗星留下的尘埃",
    "1919 年 5 月 29 日的日全食，让天文学家测到星光经过太阳时发生弯曲",
  ],
  "06": [
    "夏至在 6 月 21 日前后，北半球白天最长，可是最热的日子通常要晚一个月左右",
    "北极圈以内，夏至前后太阳整天不落，午夜也能看见",
    "1908 年 6 月 30 日，西伯利亚通古斯上空发生大爆炸，两千平方千米的树林倒下",
  ],
  "07": [
    "7 月初，地球离太阳最远，约 1.52 亿千米，北半球却正是夏天",
    "1969 年 7 月 20 日，阿姆斯特朗和奥尔德林走上月球，在外面停留了两个半小时",
    "7 月的英文名来自尤利乌斯·恺撒，他改革了罗马的历法",
  ],
  "08": [
    "英仙座流星雨在 8 月中旬最密，它们是斯威夫特—塔特尔彗星留下的碎屑",
    "8 月的英文名来自罗马皇帝奥古斯都，它在古罗马原来叫“第六个月”",
    "1883 年 8 月，喀拉喀托火山爆发，声音传到四千多千米以外的岛上",
  ],
  "09": [
    "秋分在 9 月 23 日前后，此后北半球的黑夜渐渐比白天长",
    "9 月的英文名意思是“第七个月”，因为古罗马的一年从 3 月算起",
    "1928 年 9 月，弗莱明度假回来，发现一只培养皿里的霉菌杀死了周围的细菌",
  ],
  "10": [
    "10 月下旬的猎户座流星雨，与 5 月的那一场来自同一颗哈雷彗星",
    "1582 年 10 月，几个天主教国家改用新历法，4 日的第二天就是 15 日",
    "1957 年 10 月 4 日，第一颗人造卫星升空，它每 96 分钟绕地球一圈",
  ],
  "11": [
    "狮子座流星雨在 11 月中旬出现，大约每隔三十三年会特别壮观一次",
    "第一次世界大战的停战协定在 1918 年 11 月 11 日上午 11 时生效",
    "1859 年 11 月，达尔文的《物种起源》出版，首印 1250 本很快被书商订完",
  ],
  "12": [
    "冬至在 12 月 21 日前后，北半球白天最短，可是最早的日落在更早的几天就过去了",
    "双子座流星雨在 12 月中旬最密，它的来源是一颗小行星，与多数来自彗星的流星雨不同",
    "1903 年 12 月 17 日，莱特兄弟的飞机第一次离地，飞行了 12 秒",
  ],
};

export const MATH_FACTS: readonly DailySelectedFact[] = [
  {
    title: "欧拉恒等式",
    description: "e、i、π、1 和 0，五个常见的数出现在同一个等式里。沿着圆走半圈，就能看懂它。",
    url: "/mathematics/theorems/euler-identity",
  },
  {
    title: "素数的无穷性",
    description:
      "把已知的素数全部乘起来再加 1，就会得到新的素因数。欧几里得用这个想法说明素数没有尽头。",
    url: "/mathematics/mathematicians/euclid",
  },
  {
    title: "哥德尔不完备定理",
    description: "一套能做算术、又不自相矛盾的规则，总会有它自己判断不了的命题。",
    url: "/mathematics/theorems/godel-incompleteness",
  },
  {
    title: "费马大定理",
    description: "费马在书页边上说自己有证明，只是地方太小写不下。后来的人花了 358 年才补上。",
    url: "/mathematics/theorems/fermat-last-theorem",
  },
  {
    title: "黄金比例",
    description: "约等于 1.618。许多名画和建筑“符合黄金比例”的说法，其实是后来的人量出来的。",
    url: "/arts/foundations/proportion-and-harmony",
  },
  {
    title: "黎曼猜想",
    description: "1859 年提出，关系到素数怎样分布。2026 年才公布第一份经计算机逐行核对的证明。",
    url: "/mathematics/theorems/riemann-hypothesis",
  },
  {
    title: "圆周率",
    description: "一千五百年前，祖冲之算出它在 3.1415926 和 3.1415927 之间，这个纪录保持了近千年。",
    url: "/mathematics/mathematicians/zu-chongzhi",
  },
  {
    title: "莫比乌斯带",
    description: "把纸条扭半圈再粘起来，用笔沿中间一直画，能画遍“两面”，因为它只有一个面。",
    url: "/mathematics/knowledge-base/几何--拓扑学入门",
  },
  {
    title: "分形几何",
    description: "海岸线有多长？尺子越短，量出来越长。这种图形的维数可以不是整数。",
    url: "/mathematics/concepts/fractal",
  },
  {
    title: "四色定理",
    description: "给任何地图上色，四种颜色就够。1976 年的证明让计算机检查了一千多种情形。",
    url: "/mathematics/theorems/four-color-theorem",
  },
  {
    title: "无穷大的等级",
    description: "自然数和偶数一样多，小数却比自然数更多。康托尔证明了无穷也分大小。",
    url: "/mathematics/theorems/cantors-theorem",
  },
  {
    title: "博弈论",
    description: "两个人都为自己打算，结果可能对两个人都更差。囚徒困境把这件事算得很清楚。",
    url: "/mathematics/concepts/game-theory",
  },
  {
    title: "多面体公式",
    description: "数一数正方体的顶点、棱和面：8 减 12 加 6 等于 2。换成别的凸多面体，结果还是 2。",
    url: "/mathematics/theorems/euler-polyhedron-formula",
  },
  {
    title: "概率论的起源",
    description:
      "一场没有赌完的牌局，赌金怎样分才公平？帕斯卡和费马在 1654 年写信讨论，概率论由此开始。",
    url: "/mathematics/concepts/probability",
  },
  {
    title: "罗素悖论",
    description: "理发师只给不自己刮脸的人刮脸，他该不该给自己刮？这个难题动摇过集合论。",
    url: "/mathematics/paradoxes/russels-paradox",
  },
];

export const LIFE_SCIENCE_FACTS: readonly DailySelectedFact[] = [
  {
    title: "DNA 的双螺旋",
    description: "1953 年，沃森和克里克搭出双螺旋模型，关键线索之一是富兰克林组拍下的 X 射线照片。",
    url: "/life-science/knowledge-base/人体--DNA与遗传",
  },
  {
    title: "寒武纪大爆发",
    description: "约五亿四千万年前起，许多动物门类在几千万年里先后出现在化石中，比过去快得多。",
    url: "/life-science/knowledge-base/关键事件--寒武纪大爆发",
  },
  {
    title: "线粒体夏娃",
    description:
      "今天所有人的线粒体都能追溯到约十几万年前的一位非洲女性。当时还有许多别的女性活着。",
    url: "/human-history/knowledge/远古时期--人类起源",
  },
  {
    title: "基因编辑",
    description: "CRISPR 原来是细菌抵抗病毒的办法。科学家借用它，在选定的位置剪开 DNA。",
    url: "/life-science/knowledge-base/当代议题--基因编辑",
  },
  {
    title: "第六次大灭绝",
    description: "今天物种消失的速度比平常快得多，但离地质史上失去四分之三物种的规模还有距离。",
    url: "/life-science/knowledge-base/当代议题--第六次大灭绝",
  },
  {
    title: "光合作用",
    description: "植物长高长重，材料主要来自空气里的二氧化碳和水，泥土只提供很少一部分。",
    url: "/life-science/knowledge-base/分子生物学--photosynthesis",
  },
  {
    title: "人类的基因",
    description: "人大约有两万个制造蛋白质的基因，只占全部 DNA 的不到百分之二。",
    url: "/life-science/knowledge-base/人体--DNA与遗传",
  },
  {
    title: "内共生",
    description: "细胞里的线粒体有自己的 DNA，它的祖先是十几亿年前住进别的细胞里的细菌。",
    url: "/life-science/knowledge-base/关键事件--内共生起源",
  },
  {
    title: "表观遗传",
    description: "皮肤细胞和神经细胞的 DNA 几乎一样，差别在于哪些基因打开，哪些关上。",
    url: "/life-science/knowledge-base/分子生物学--表观遗传",
  },
  {
    title: "微生物组",
    description: "人身体里的细菌约有 38 万亿个，与人自己的细胞数量差不多。",
    url: "/life-science/knowledge-base/人体--微生物组",
  },
  {
    title: "眼睛的进化",
    description: "章鱼和人的眼睛都像照相机，却是分别演化出来的。章鱼的视网膜没有盲点。",
    url: "/life-science/knowledge-base/进化专题--眼睛的进化",
  },
  {
    title: "朊病毒",
    description: "一种折错了形状的蛋白质，能让正常的蛋白质也跟着折错，于是疾病会传播。",
    url: "/chemistry/substances/proteins-chemistry",
  },
  {
    title: "干细胞",
    description:
      "受精卵最初的细胞能长成身体的任何部分。2006 年，科学家让皮肤细胞退回到相似的状态。",
    url: "/life-science/knowledge-base/分子生物学--干细胞",
  },
  {
    title: "生命起源",
    description: "1953 年，米勒给几种气体通电，瓶子里出现了氨基酸。从氨基酸到生命，路还很长。",
    url: "/life-science/knowledge-base/当代议题--生命起源研究",
  },
  {
    title: "生物钟",
    description: "把人关在看不到日光的地方，身体仍会大约每二十四小时循环一次。",
    url: "/life-science/knowledge-base/生理学--生物钟与昼夜节律",
  },
];

export const COSMOLOGY_FACTS: readonly DailySelectedFact[] = [
  {
    title: "宇宙微波背景",
    description: "宇宙 38 万岁时发出的光，今天还在四面八方。它现在的温度只有 2.7 开。",
    url: "/cosmology/knowledge-base/宇宙微波背景",
  },
  {
    title: "暗能量",
    description: "宇宙的膨胀在加快。科学家把造成它的原因叫作暗能量，约占宇宙总量的 68%。",
    url: "/cosmology/knowledge-base/宇宙学基础--暗能量与状态方程",
  },
  {
    title: "哈勃定律",
    description: "越远的星系，离开我们越快。把这个规律倒推回去，宇宙曾经又密又热。",
    url: "/cosmology/dialogues/hubble-lemaitre",
  },
  {
    title: "宇宙的年龄",
    description: "约 138 亿岁。最老的恒星和早期宇宙留下的光，给出了相近的答案。",
    url: "/cosmology/knowledge-base/宇宙学基础--宇宙的年龄测定",
  },
  {
    title: "宇宙大尺度结构",
    description: "星系连成细丝，围着巨大的空洞，有的空洞宽达几亿光年。",
    url: "/cosmology/knowledge-base/宇宙大尺度结构",
  },
  {
    title: "宇宙暴胀",
    description: "理论认为，宇宙最初的一瞬间曾经急速膨胀。它能解释许多现象，直接的证据还在寻找。",
    url: "/cosmology/knowledge-base/cosmic-inflation",
  },
  {
    title: "暗物质",
    description: "星系外围的恒星转得太快，看得见的物质拉不住它们。多出来的引力来自哪里，还不知道。",
    url: "/cosmology/knowledge-base/暗物质与暗能量",
  },
  {
    title: "宇宙的最终命运",
    description: "如果膨胀一直继续，恒星会先后熄灭，宇宙变得又冷又空。",
    url: "/cosmology/knowledge-base/宇宙的最终命运",
  },
  {
    title: "多重宇宙",
    description: "有些理论推出，我们的宇宙可能只是许多宇宙中的一个。怎样检验它，仍有争论。",
    url: "/cosmology/knowledge-base/多重宇宙假说",
  },
  {
    title: "中子星",
    description: "一勺中子星物质约有几亿吨重。有的中子星每秒自转几百圈。",
    url: "/cosmology/knowledge-base/中子星与脉冲星",
  },
  {
    title: "星系的形成",
    description: "银河系现在还在吞并小星系，天上能找到它们被拉长后留下的星流。",
    url: "/cosmology/knowledge-base/星系形成与演化",
  },
  {
    title: "元素从哪里来",
    description: "氢几乎都来自宇宙最初几分钟，你身体里的碳和氧则来自恒星。",
    url: "/cosmology/knowledge-base/恒星核合成",
  },
];

export const ECONOMICS_FACTS: readonly DailySelectedFact[] = [
  {
    title: "看不见的手",
    description: "亚当·斯密提出，个人追求自身利益会通过市场机制促进社会整体福利。",
    url: "/economics/economists/adam-smith",
  },
  {
    title: "边际效用递减",
    description: "消费越多同一商品，每增加一单位带来的满足感越少。",
    url: "/economics/concepts/marginal-analysis",
  },
  {
    title: "比较优势",
    description: "大卫·李嘉图证明，即使一方在所有方面都更有效率，贸易仍对双方有利。",
    url: "/economics/theories/comparative-advantage",
  },
  {
    title: "凯恩斯乘数效应",
    description: "政府支出的增加可以产生数倍于原始支出的经济效应。",
    url: "/economics/theories/keynesian-economics",
  },
  {
    title: "纳什均衡",
    description: "在非合作博弈中，每个参与者都选择了对其他参与者策略的最优反应。",
    url: "/economics/concepts/nash-equilibrium",
  },
  {
    title: "信息不对称",
    description: "交易双方拥有的信息不同，可能导致逆向选择和道德风险。",
    url: "/economics/theories/information-asymmetry",
  },
  {
    title: "外部性",
    description: "经济活动对第三方产生的未通过市场价格反映的影响。",
    url: "/economics/concepts/externalities",
  },
  {
    title: "公地悲剧",
    description: "共享资源因个体过度使用而枯竭，需要产权或制度来解决。",
    url: "/economics/concepts/tragedy-of-commons",
  },
  {
    title: "创造性破坏",
    description: "熊彼特提出，创新不断摧毁旧产业并创造新产业，是资本主义的本质。",
    url: "/economics/concepts/creative-destruction",
  },
  {
    title: "行为经济学",
    description: "卡尼曼和特沃斯基证明，人类决策并非完全理性，受到各种认知偏差影响。",
    url: "/economics/theories/behavioral-economics-theory",
  },
  {
    title: "GDP的局限",
    description: "GDP衡量经济产出但不反映收入分配、环境成本或幸福感。",
    url: "/economics/concepts/gdp",
  },
  {
    title: "基尼系数",
    description: "衡量收入不平等的指标，0表示完全平等，1表示完全不平等。",
    url: "/economics/concepts/gini-coefficient",
  },
];

export const PSYCHOLOGY_FACTS: readonly DailySelectedFact[] = [
  {
    title: "经典条件反射",
    description: "巴甫洛夫发现，通过反复配对中性刺激与自然反应，可以建立新的条件反射。",
    url: "/psychology/experiments/pavlov-classical-conditioning",
  },
  {
    title: "从众效应",
    description: "阿希实验证明，即使答案明显错误，约75%的人至少会从众一次。",
    url: "/psychology/experiments/asch-conformity",
  },
  {
    title: "认知失调",
    description: "当行为与信念矛盾时，人们倾向于改变信念而非行为。",
    url: "/psychology/phenomena/cognitive-dissonance",
  },
  {
    title: "确认偏差",
    description: "人们倾向于寻找、解释和记住支持自己已有信念的信息。",
    url: "/psychology/phenomena/confirmation-bias",
  },
  {
    title: "锚定效应",
    description: "决策时过度依赖最先获得的信息（锚点），即使该信息与决策无关。",
    url: "/psychology/phenomena/anchoring-bias",
  },
  {
    title: "旁观者效应",
    description: "在场的人越多，每个人提供帮助的可能性越小。",
    url: "/psychology/phenomena/bystander-effect",
  },
  {
    title: "邓宁-克鲁格效应",
    description: "能力不足的人倾向于高估自己的能力，而专家倾向于低估自己。",
    url: "/psychology/phenomena/dunning-kruger",
  },
  {
    title: "心流状态",
    description: "当挑战与技能完美匹配时，人会进入完全沉浸的最佳体验状态。",
    url: "/psychology/phenomena/flow-state",
  },
  {
    title: "前景理论",
    description: "卡尼曼和特沃斯基发现，人们对损失的敏感度是收益的约两倍。",
    url: "/psychology/experiments/kahneman-tversky-1979",
  },
  {
    title: "习得性无助",
    description: "塞利格曼发现，反复经历无法控制的负面事件后，个体会放弃尝试。",
    url: "/psychology/experiments/learned-helplessness",
  },
  {
    title: "虚假记忆",
    description: "洛夫特斯的研究表明，记忆可以被误导信息篡改，产生从未发生的事件记忆。",
    url: "/psychology/phenomena/false-memory",
  },
  {
    title: "峰终定律",
    description: "人们对体验的记忆主要取决于峰值时刻和结束时刻的感受。",
    url: "/psychology/phenomena/peak-end-rule",
  },
];

export const COMPUTER_SCIENCE_FACTS: readonly DailySelectedFact[] = [
  {
    title: "图灵机",
    description: "图灵在 1936 年设想了一台只会读写纸带的机器。今天的计算机能算的，它原则上都能算。",
    url: "/computer-science/pioneers/alan-turing",
  },
  {
    title: "停机问题",
    description:
      "没有一个程序能判断所有别的程序会不会停下来。图灵用一个自相矛盾的例子证明了这一点。",
    url: "/computer-science/theory/computability",
  },
  {
    title: "P 与 NP",
    description: "检查一个填好的数独很快，自己填出来却很慢。检查容易的问题，是不是都有快的解法？",
    url: "/computer-science/theory/computational-complexity",
  },
  {
    title: "信息论",
    description: "一次公平的抛硬币，结果正好是 1 比特。香农在 1948 年给信息定下了单位。",
    url: "/computer-science/pioneers/claude-shannon",
  },
  {
    title: "公钥密码",
    description: "把两个大素数相乘很容易，从乘积找回它们却极难。许多加密通信靠的就是这个差别。",
    url: "/computer-science/algorithms/public-key-rsa",
  },
  {
    title: "反向传播",
    description: "神经网络答错以后，把误差一层层往回算，每个连接都改一点点。",
    url: "/computer-science/algorithms/gradient-descent-backprop",
  },
  {
    title: "冯·诺伊曼架构",
    description: "把程序和数据放进同一个存储器，换一个任务就不必重新接线。",
    url: "/computer-science/pioneers/john-von-neumann",
  },
  {
    title: "大语言模型",
    description: "它从大量文字里学会预测下一个词，也因此会流畅地说出不存在的事情。",
    url: "/computer-science/frontier/large-language-models",
  },
  {
    title: "万维网",
    description: "1989 年，伯纳斯-李为了让同事找到资料写了一份建议，上司批注：“含糊，但令人兴奋。”",
    url: "/computer-science/pioneers/tim-berners-lee",
  },
  {
    title: "递归",
    description: "要数清一摞盒子，可以先拿走最上面一个，再去数剩下的。函数也能这样调用自己。",
    url: "/computer-science/concepts/recursion",
  },
  {
    title: "哈希",
    description: "任何文件都能算出一串固定长度的“指纹”，改动一个字，指纹就完全不同。",
    url: "/computer-science/algorithms/hashing",
  },
  {
    title: "零知识证明",
    description: "你可以让别人相信自己知道一个秘密，又不把秘密说出来。",
    url: "/computer-science/frontier/zero-knowledge-proofs",
  },
];

export const POLITICAL_SCIENCE_FACTS: readonly DailySelectedFact[] = [
  {
    title: "霍布斯",
    description: "没有共同的权威，人人都得防着别人。霍布斯由此说明，人们为什么愿意服从国家。",
    url: "/political-science/thinkers/thomas-hobbes",
  },
  {
    title: "三权分立",
    description: "制定法律、执行法律和审判案件，交给三批不同的人，让他们互相牵制。",
    url: "/political-science/institutions/constitutionalism-separation-of-powers",
  },
  {
    title: "主权",
    description: "在一块土地上，谁说了算？这个词在十六世纪由法学家博丹仔细解释过。",
    url: "/political-science/concepts/sovereignty",
  },
  {
    title: "自由主义",
    description: "政府的权力应当有边界，个人有一些权利连多数人也不能拿走。",
    url: "/political-science/isms/liberalism",
  },
  {
    title: "现实主义",
    description: "世界上没有管理各国的政府，所以国家首先要靠自己保证安全。",
    url: "/political-science/international-relations/realism-ir",
  },
  {
    title: "无知之幕",
    description: "如果不知道自己会生在富人家还是穷人家，你会同意怎样的规则？",
    url: "/political-science/concepts/justice",
  },
  {
    title: "平庸之恶",
    description: "阿伦特旁听艾希曼受审后写道，可怕的事情也可能由不愿思考的普通人做出来。",
    url: "/political-science/thinkers/hannah-arendt",
  },
  {
    title: "公意",
    description: "大家各自想要的东西加起来，与对共同体有好处的事，是不是一回事？卢梭认为不是。",
    url: "/political-science/thinkers/jean-jacques-rousseau",
  },
  {
    title: "民粹主义",
    description: "把社会说成善良的人民与腐败的精英两边，左派和右派都可能这样说。",
    url: "/political-science/isms/populism",
  },
  {
    title: "民主衰退",
    description: "今天的民主很少在一夜之间被推翻，更常见的是规则一条条被改掉。",
    url: "/political-science/frontier/democratic-backsliding",
  },
  {
    title: "全球治理",
    description: "没有世界政府，邮件、航班和疫情却要各国一起管，靠的是条约和国际组织。",
    url: "/political-science/international-relations/global-governance",
  },
];

export const EARTH_SCIENCE_FACTS: readonly DailySelectedFact[] = [
  {
    title: "大陆漂移",
    description:
      "魏格纳在 1912 年提出大陆曾经连在一起，却说不清是什么推动它们。五十年后才找到答案。",
    url: "/earth-science/pioneers/alfred-wegener",
  },
  {
    title: "板块边界",
    description: "板块移动的速度和指甲生长差不多，几百万年就能抬起一座山脉。",
    url: "/earth-science/concepts/plate-boundaries",
  },
  {
    title: "科里奥利效应",
    description: "地球自转使台风在北半球逆时针旋转。洗手池太小，水往哪边转与它无关。",
    url: "/earth-science/concepts/coriolis-effect",
  },
  {
    title: "碳循环",
    description: "雨水慢慢溶解岩石，把空气里的二氧化碳带进海里。这个过程要几十万年才见效。",
    url: "/earth-science/concepts/carbon-cycle",
  },
  {
    title: "坦博拉火山",
    description: "1815 年的这次喷发把大量硫送上高空，第二年欧洲和北美夏天下雪，庄稼歉收。",
    url: "/earth-science/events/tambora-1815",
  },
  {
    title: "大氧化事件",
    description: "约二十四亿年前，微生物放出的氧气开始在空气中积累，海里的铁早已先被氧化。",
    url: "/earth-science/events/great-oxidation-event",
  },
  {
    title: "气候临界点",
    description: "冰盖和洋流到了某个程度，可能会自己继续变化，很难退回原来的样子。",
    url: "/earth-science/frontier/climate-tipping-points",
  },
  {
    title: "地球内部",
    description: "人钻得最深的洞只有十二千米。地球里面的样子，主要靠地震波来判断。",
    url: "/earth-science/concepts/earth-interior",
  },
  {
    title: "潮汐",
    description: "月亮的引力在地球两侧鼓起两块海水，所以多数海边一天涨潮两次。",
    url: "/earth-science/concepts/tides",
  },
  {
    title: "地图投影",
    description:
      "平面地图总会变形。常见的墨卡托地图上，格陵兰看起来与非洲差不多大，实际只有十四分之一。",
    url: "/earth-science/concepts/map-projections",
  },
  {
    title: "地震的大小",
    description: "震级说的是释放了多少能量，烈度说的是某个地方晃得多厉害。同一次地震只有一个震级。",
    url: "/earth-science/concepts/magnitude-is-not-intensity",
  },
  {
    title: "地球磁场",
    description: "指南针指向的北方，一直在慢慢移动。在地质史上，南北磁极还多次对调。",
    url: "/earth-science/concepts/earths-magnetic-field",
  },
];

export const MEDICINE_FACTS: readonly DailySelectedFact[] = [
  {
    title: "细菌致病论",
    description: "过去许多人相信疾病来自难闻的空气。巴斯德和科赫的实验，让人们看见了微生物。",
    url: "/medicine/concepts/germ-theory",
  },
  {
    title: "接种牛痘",
    description: "1796 年，詹纳把牛痘的脓液接种给一个男孩。牛痘很轻，却能让人不再得天花。",
    url: "/medicine/events/jenner-smallpox-vaccination",
  },
  {
    title: "宽街水泵",
    description: "1854 年伦敦霍乱，斯诺在地图上标出死者的住处，发现他们大多喝同一口井的水。",
    url: "/medicine/events/snow-cholera-broad-street",
  },
  {
    title: "抗生素耐药性",
    description: "药物杀死怕它的细菌，留下不怕它的。弗莱明在 1945 年就提醒过这一点。",
    url: "/medicine/concepts/antibiotic-resistance",
  },
  {
    title: "青蒿素",
    description: "屠呦呦从东晋葛洪的一句“绞取汁”想到，加热可能破坏了药效，于是改用低温提取。",
    url: "/medicine/figures/tu-youyou",
  },
  {
    title: "循证医学",
    description: "一种治疗有没有用，不能只听名医怎样说，要看公平的比较试验。",
    url: "/medicine/concepts/evidence-based-medicine",
  },
  {
    title: "mRNA 疫苗",
    description: "它送进身体的是一张制造说明，细胞照着做出病毒的一小部分，让免疫系统提前认识。",
    url: "/medicine/technologies/mrna-vaccine",
  },
  {
    title: "塔斯基吉研究",
    description: "美国研究者曾观察几百名患梅毒的黑人四十年，却没有告诉他们实情，也不给有效的药。",
    url: "/medicine/events/tuskegee-syphilis-study",
  },
  {
    title: "免疫系统",
    description: "得过一次的病常常不再得，因为身体留下了一批记得它的细胞。",
    url: "/medicine/concepts/immune-system",
  },
  {
    title: "血液",
    description: "输红细胞时，O 型血可以给别人的最多；输血浆时，规则正好反过来。",
    url: "/medicine/concepts/hematology",
  },
];

export const CHEMISTRY_FACTS: readonly DailySelectedFact[] = [
  {
    title: "门捷列夫的周期表",
    description:
      "1869 年，他在表里留下几个空格，还预言了缺少的元素是什么样子。镓和锗后来都找到了。",
    url: "/chemistry/milestones/mendeleev-periodic-law",
  },
  {
    title: "拉瓦锡与氧",
    description: "金属烧过以后变重了。拉瓦锡用天平证明，多出来的重量来自空气中的氧。",
    url: "/chemistry/milestones/lavoisier-oxygen-revolution",
  },
  {
    title: "合成氨",
    description: "用空气里的氮制造肥料，养活了将近一半的人口。同一种方法也用来制造炸药。",
    url: "/chemistry/milestones/haber-bosch-process",
  },
  {
    title: "水",
    description: "多数东西结冰会下沉，冰却浮在水上。湖面先结冰，下面的鱼才能过冬。",
    url: "/chemistry/substances/water",
  },
  {
    title: "碳的不同样子",
    description: "钻石和铅笔芯都由碳原子组成，差别只在原子怎样排列。",
    url: "/chemistry/substances/carbon-allotropes",
  },
  {
    title: "催化剂",
    description: "它帮助反应走一条更容易的路，反应结束后自己没有减少。身体里的酶就是催化剂。",
    url: "/chemistry/substances/catalysts",
  },
  {
    title: "氧化还原",
    description: "铁生锈、纸燃烧、电池放电，都是电子从一种物质转移到另一种物质。",
    url: "/chemistry/concepts/redox-reactions",
  },
  {
    title: "摩尔",
    description: "18 克水里约有 6.022×10²³ 个分子。化学家用“摩尔”来数它们，就像用“打”来数鸡蛋。",
    url: "/chemistry/concepts/the-mole",
  },
  {
    title: "周期表",
    description: "同一列的元素性质相似，因为它们最外面的电子数相同。",
    url: "/chemistry/concepts/periodic-table",
  },
];

export const LINGUISTICS_FACTS: readonly DailySelectedFact[] = [
  {
    title: "Wug 测试",
    description:
      "1958 年，研究者指着一只假想的小动物说它叫 wug。两只呢？孩子们从没听过，也会说 wugs。",
    url: "/linguistics/acquisition-and-mind/wug-test-morphology-analysis",
  },
  {
    title: "语言会不会影响思维",
    description: "语言不能决定你能想什么。在分辨颜色等任务上，它会带来一些小而可测的影响。",
    url: "/linguistics/acquisition-and-mind/language-thought-debate",
  },
  {
    title: "汉语方言",
    description: "北京人听不懂广州话。它们算方言还是语言，除了能不能听懂，还与历史和认同有关。",
    url: "/linguistics/history-typology-society/chinese-dialects",
  },
  {
    title: "让语言重新活起来",
    description: "新西兰的毛利人开办幼儿园，请老人整天用毛利语陪孩子，这个办法叫“语言巢”。",
    url: "/linguistics/history-typology-society/endangered-language-revitalization",
  },
  {
    title: "爱斯基摩人的雪",
    description: "“爱斯基摩人有几十个表示雪的词”，这个说法越传数字越大，原来的记录只有四个。",
    url: "/linguistics/history-typology-society/eskimo-snow-words-hoax",
  },
  {
    title: "语系",
    description: "英语的 father 和拉丁语的 pater 有整齐的声音对应，说明它们有共同的祖先。",
    url: "/linguistics/history-typology-society/language-families",
  },
  {
    title: "孩子怎样学说话",
    description: "孩子会说出 goed 这样的错词。没有大人这样说，可见他们在自己总结规则。",
    url: "/linguistics/acquisition-and-mind/first-language-acquisition",
  },
  {
    title: "怎样给语料做标记",
    description: "两个人给同样的句子做标记，结果可能不一样。研究者要先算出他们有多一致。",
    url: "/linguistics/methods-and-frontiers/corpus-annotation-and-agreement",
  },
  {
    title: "词的内部",
    description: "“老师们”里的“们”不能单独使用，却有固定的意思。形态学研究的就是这样的零件。",
    url: "/linguistics/words-sentences-meaning/morphology",
  },
  {
    title: "比较世界的语言",
    description: "世界上大约一半的语言，把动词放在句子最后，例如日语和土耳其语。",
    url: "/linguistics/history-typology-society/linguistic-typology",
  },
];

export const LAW_FACTS: readonly DailySelectedFact[] = [
  {
    title: "马伯里诉麦迪逊",
    description: "1803 年，一场小小的任命纠纷让美国最高法院宣布：违反宪法的法律无效。",
    url: "/law/judgment-analyses/marbury-v-madison-judicial-review",
  },
  {
    title: "布朗诉教育委员会",
    description:
      "1954 年，美国最高法院判定，按种族分开的公立学校不可能平等。真正合校又花了许多年。",
    url: "/law/judgment-analyses/brown-v-board-equal-protection",
  },
  {
    title: "瓶子里的蜗牛",
    description:
      "朋友请她喝姜汁啤酒，瓶里据说有一只蜗牛。她没有付钱，能不能告厂家？1932 年的回答是能。",
    url: "/law/judgment-analyses/donoghue-v-stevenson-duty-of-care",
  },
  {
    title: "程序正义",
    description: "即使结果正确，不让当事人知道理由、不给他说话的机会，仍然不公平。",
    url: "/law/criminal-and-procedure/procedural-justice",
  },
  {
    title: "怎样解释法律",
    description: "“公园内禁止车辆”，那么婴儿车和救护车呢？法官要决定按字面还是按目的来理解。",
    url: "/law/foundations/statutory-interpretation",
  },
  {
    title: "权利是什么",
    description: "你有权走进公园，和别人有义务让你进去，是两件事。法学家霍菲尔德把它们仔细分开。",
    url: "/law/foundations/rights-and-duties",
  },
  {
    title: "国际法",
    description: "没有世界警察，多数国家仍然遵守多数条约，因为它们也需要别人遵守。",
    url: "/law/global-and-digital/international-law",
  },
  {
    title: "数据与隐私",
    description: "2014 年，欧洲法院支持一位西班牙人，要求搜索引擎不再显示一条过时的旧闻。",
    url: "/law/global-and-digital/digital-rights-and-privacy",
  },
  {
    title: "法治",
    description: "规则要事先公布，对所有人一样适用，包括制定规则的人。",
    url: "/law/foundations/rule-of-law",
  },
  {
    title: "打官司以外的办法",
    description: "多数纠纷没有等到判决就结束了，靠的是协商、调解或者仲裁。",
    url: "/law/criminal-and-procedure/dispute-resolution",
  },
  {
    title: "抽烟球的广告",
    description:
      "1893 年，一家公司登广告说用了产品还得流感就赔 100 英镑。有人真的来要，法院判公司付钱。",
    url: "/law/judgment-analyses/carlill-v-carbolic-smoke-ball",
  },
];

export const ARTS_FACTS: readonly DailySelectedFact[] = [
  {
    title: "透视",
    description: "铁轨看起来在远处相交。十五世纪的意大利人找到规则，把这种感觉画在平面上。",
    url: "/arts/foundations/perspective-and-space",
  },
  {
    title: "美是不是各人各的看法",
    description: "说“我喜欢”，别人无法反驳；说“它很美”，就好像希望别人也同意。康德注意到这个差别。",
    url: "/arts/aesthetics/what-is-beauty",
  },
  {
    title: "帕特农神庙",
    description: "它的台阶看起来很平，其实中间比两端高出约十厘米，柱子也稍微向里倾斜。",
    url: "/arts/architecture/parthenon-curved-lines",
  },
  {
    title: "博物馆的说明牌",
    description: "同一件展品，换一段说明，观众看到的东西就变了。谁来写这段话，很重要。",
    url: "/arts/aesthetics/museums-and-display",
  },
  {
    title: "公共纪念碑",
    description: "城市里立着谁的雕像，由谁决定？几十年后，人们可能会重新争论。",
    url: "/arts/aesthetics/public-art-and-monuments",
  },
  {
    title: "东亚木构",
    description: "斗拱把沉重的屋檐一层层托住。地震时，木头的接头可以轻微活动，消耗一部分力量。",
    url: "/arts/architecture/east-asian-timber-frame",
  },
  {
    title: "颜色会互相影响",
    description: "同一块灰色，放在红底上略微发绿，放在绿底上又略微发红。",
    url: "/arts/foundations/color-and-light",
  },
  {
    title: "飞扶壁",
    description: "石头屋顶会把墙往外推。哥特式教堂在墙外架起石拱，把这股力送到地面。",
    url: "/arts/architecture/gothic-cathedral-flying-buttress",
  },
  {
    title: "推不开的门",
    description: "门上装着把手，人就想去拉。如果它其实要推，问题在设计，不在你。",
    url: "/arts/aesthetics/design-and-everyday-objects",
  },
  {
    title: "漫画的空白",
    description: "两格之间什么也没有画，读者却知道发生了什么。故事有一部分是在空白里完成的。",
    url: "/arts/media/animation-and-comics",
  },
  {
    title: "《格尔尼卡》",
    description: "毕加索画它的时候，朵拉·玛尔在旁边拍下了一次次改动，有一只举起的拳头后来消失了。",
    url: "/arts/aesthetics/guernica-from-photograph-to-mural",
  },
  {
    title: "小调的悲伤",
    description: "把《小星星》里的一个音降低半音，曲子就暗下来。这种感觉有多少是学来的？",
    url: "/arts/media/why-a-minor-key-sounds-sad",
  },
];

export const LITERATURE_FACTS: readonly DailySelectedFact[] = [
  {
    title: "故事是什么",
    description: "“国王死了，王后也死了”是两件事。“国王死了，王后伤心而死”，就成了故事。",
    url: "/literature/narrative-basics/what-is-a-story",
  },
  {
    title: "诗行",
    description: "读诗时在哪里停顿，会改变意思。换行是诗人手里的一件工具。",
    url: "/literature/poetics-and-form/meter-and-the-line",
  },
  {
    title: "史诗怎样记住",
    description: "几万行的长诗没有文字也能流传，因为歌手记住的是固定的说法和场面，每次重新组合。",
    url: "/literature/world-traditions/epic-as-public-memory",
  },
  {
    title: "细读",
    description: "不急着说主题，先问作者为什么用这个词，换一个词会失去什么。",
    url: "/literature/theory-and-method/close-reading",
  },
  {
    title: "读者怎样参与",
    description: "同一本小说，十六岁读和四十岁读，常常像两本书。",
    url: "/literature/reading-and-reception/how-readers-make-meaning",
  },
  {
    title: "必读书单",
    description: "今天的名著，有些在出版时没有人注意。进入课本和考试，才让它们变成必读。",
    url: "/literature/contemporary-edges/canon-wars",
  },
  {
    title: "《红楼梦》的版本",
    description: "林黛玉的眼睛是“含露目”还是“含情目”？不同的旧抄本，写法并不一样。",
    url: "/literature/world-traditions/dream-of-red-chamber-two-texts",
  },
  {
    title: "松尾芭蕉的青蛙",
    description: "古池、青蛙、水声，一共十七个音。它被翻译成英文一百多次，每次都不一样。",
    url: "/literature/poetics-and-form/basho-frog-seventeen-sounds",
  },
  {
    title: "《弗兰肯斯坦》",
    description: "怪物的故事藏在科学家的话里，科学家的话藏在船长写给姐姐的信里。",
    url: "/literature/narrative-basics/frankenstein-stories-inside-letters",
  },
  {
    title: "堂吉诃德的客栈",
    description: "他把客栈当成城堡，老板只好陪他演下去。谁在骗谁，读着读着就分不清了。",
    url: "/literature/narrative-basics/don-quixote-inn-as-castle",
  },
];

export const RELIGION_FACTS: readonly DailySelectedFact[] = [
  {
    title: "什么是宗教",
    description: "许多语言原来没有“宗教”这个词。日本在十九世纪翻译条约时，才固定了现在的译法。",
    url: "/religion/religion-foundations/what-is-religion",
  },
  {
    title: "仪式",
    description: "婚礼前后，两个人没有变，别人对待他们的方式却变了。",
    url: "/religion/religion-foundations/ritual-and-practice",
  },
  {
    title: "经典怎样形成",
    description: "哪些书算经典，常常经过几百年的争论，落选的书有的至今还能读到。",
    url: "/religion/texts-and-canons/scripture-and-canon",
  },
  {
    title: "怎样比较宗教",
    description: "用自己熟悉的词去问别的传统，得到的答案常常会走样。",
    url: "/religion/comparative-religion/comparing-religions",
  },
  {
    title: "世俗化",
    description: "去教堂的人减少，不等于相信的人同样减少，也不等于宗教退出公共生活。",
    url: "/religion/secularization/secularization-debate",
  },
  {
    title: "逊尼派与什叶派",
    description: "分歧始于一个问题：先知去世以后，应当由谁来领导？形成两套传统又用了几百年。",
    url: "/religion/religious-history/sunni-and-shia-a-succession-dispute",
  },
  {
    title: "饮食的规矩",
    description: "吃什么、不吃什么，每天都在提醒一个人自己属于哪里。",
    url: "/religion/comparative-religion/dietary-rules-are-boundaries",
  },
  {
    title: "一场打醮",
    description: "1990 年，香港粉岭的村民请道士写下三百六十户人家的姓名，一起送给神看。",
    url: "/religion/religion-foundations/daoist-jiao-ritual-altar",
  },
  {
    title: "伊势神宫",
    description: "它每二十年在旁边的空地上重新建造一次，所以既很古老，又总是新的。",
    url: "/religion/religion-and-society/ise-two-sites-one-sanctuary",
  },
];

export const ENGINEERING_FACTS: readonly DailySelectedFact[] = [
  {
    title: "电网",
    description: "电很难大量储存，所以发电和用电每时每刻都要几乎相等。",
    url: "/engineering/energy/power-grid",
  },
  {
    title: "挑战者号",
    description: "发射前一天，工程师警告说低温会使橡胶圈变硬。会议仍然决定发射。",
    url: "/engineering/frontiers/challenger-o-ring-organizational-failure",
  },
  {
    title: "反馈",
    description: "空调量一量室温，再决定开还是关。发现偏差再纠正，机器就能自己稳定下来。",
    url: "/engineering/foundations/control-and-feedback",
  },
  {
    title: "核电安全",
    description: "停止反应以后，燃料还会继续发热，所以冷却不能停。",
    url: "/engineering/energy/nuclear-power",
  },
  {
    title: "桥",
    description: "梁桥靠弯曲，拱桥靠挤压，悬索桥靠拉紧，三种桥用不同的办法把重量送到地面。",
    url: "/engineering/civil/bridges",
  },
  {
    title: "公差",
    description: "没有两个零件完全一样大。工程师事先规定允许相差多少，零件才能互换。",
    url: "/engineering/foundations/measurement-and-tolerance",
  },
  {
    title: "失效分析",
    description: "断口上一圈圈的细纹，能告诉工程师裂缝是怎样慢慢长大的。",
    url: "/engineering/frontiers/failure-analysis",
  },
  {
    title: "太阳能与风能",
    description: "晴天的中午电太多，傍晚又不够。难处常常在储存和输送。",
    url: "/engineering/energy/solar-and-wind",
  },
  {
    title: "摩天楼",
    description: "高楼在大风里会轻轻摇晃。有的楼顶挂着几百吨重的大球，用来减小摆动。",
    url: "/engineering/civil/skyscrapers",
  },
  {
    title: "简单机械",
    description: "用斜坡推重物省力，可是要走更远的路。省下的力，总要用距离来换。",
    url: "/engineering/foundations/simple-machines",
  },
  {
    title: "凯悦酒店的走廊",
    description: "图纸上把一根长吊杆改成两根短的，接头承受的力翻了一倍，1981 年走廊掉了下来。",
    url: "/engineering/frontiers/hyatt-regency-walkway-collapse",
  },
  {
    title: "花旗中心",
    description: "楼已经住满了人，设计者才发现接头可能抵不住强风。工人在夜里悄悄焊上钢板。",
    url: "/engineering/frontiers/citicorp-center-lemessurier",
  },
];

export const EDUCATION_FACTS: readonly DailySelectedFact[] = [
  {
    title: "什么是学会",
    description: "当堂听懂了，不一定学会了。过几天换一道题还能做，才比较可靠。",
    url: "/education/learning-foundations/what-is-learning",
  },
  {
    title: "分开复习",
    description: "同样复习四次，分在四天比挤在一个晚上记得更久。",
    url: "/education/cognition-and-memory/memory-spacing-and-transfer",
  },
  {
    title: "课程表",
    description: "一天只有那么多课时，加进一门课，就要拿掉另一门的一部分。",
    url: "/education/curriculum-and-teaching/curriculum-as-selection",
  },
  {
    title: "分数",
    description: "两个学生都考了八分，错的地方可能完全不同，需要的帮助也不同。",
    url: "/education/assessment-and-equity/assessment-as-inference",
  },
  {
    title: "自适应练习",
    description: "软件根据对错挑选下一题，却不一定知道你为什么做错。",
    url: "/education/education-technology/adaptive-systems-are-not-tutors",
  },
  {
    title: "PISA",
    description: "它只抽查还在上学的十五岁学生。没有上学的孩子，不会出现在平均分里。",
    url: "/education/comparison-and-policy/pisa-is-not-civilization",
  },
  {
    title: "匆忙的读者",
    description: "2018 到 2025 年，读得很快却常常答错的十五岁学生，从约 7% 增加到 11%。",
    url: "/education/comparison-and-policy/pisa-2025-hasty-readers",
  },
  {
    title: "学习风格",
    description: "“视觉型学生要用图来教”听起来有理，按这个办法做的实验却很少支持它。",
    url: "/education/cognition-and-memory/learning-styles-the-matching-test",
  },
  {
    title: "等三秒钟",
    description: "老师提问后多等几秒，回答的人会增多，回答也会变长。",
    url: "/education/curriculum-and-teaching/wait-time-is-a-pause",
  },
  {
    title: "讲得流畅的课",
    description: "讲得越顺，学生越觉得自己学会了，考出来的成绩却未必更好。",
    url: "/education/cognition-and-memory/why-a-smooth-lecture-can-feel-like-learning",
  },
];

export const ANTHROPOLOGY_FACTS: readonly DailySelectedFact[] = [
  {
    title: "文化",
    description: "见面握手、鞠躬还是贴脸，没有哪一种更自然，都是从小学会的。",
    url: "/anthropology/culture-and-method/what-is-culture",
  },
  {
    title: "礼物",
    description: "收下礼物以后，总觉得应该回点什么。莫斯发现，许多社会靠这种感觉联系起来。",
    url: "/anthropology/kinship-and-exchange/gift-and-reciprocity",
  },
  {
    title: "怎样知道年代",
    description: "一件东西埋在哪一层土里，常常比东西本身更能说明它的年代。",
    url: "/anthropology/prehistory-and-archaeology/archaeological-dating",
  },
  {
    title: "物与人",
    description: "一把用了三代的椅子，搬走以后，家里人会觉得少了一个人。",
    url: "/anthropology/material-culture/things-and-persons",
  },
  {
    title: "先征得同意",
    description: "研究者写的是活着的人。能不能公开，要先问过他们。",
    url: "/anthropology/comparison-and-ethics/informed-consent-in-ethnography",
  },
  {
    title: "过去属于谁",
    description: "遗骨在博物馆的抽屉里放了一百年，后代要求带回去安葬，应该由谁决定？",
    url: "/anthropology/urban-and-heritage/who-owns-the-past",
  },
  {
    title: "哥贝克力石阵",
    description: "一万一千多年前，还没有农田，土耳其东南部的人已经竖起了几米高的石柱。",
    url: "/anthropology/prehistory-and-archaeology/gobekli-tepe-before-farming",
  },
  {
    title: "良渚的水坝",
    description: "五千年前的人用草包着泥，一包包垒成水坝。有些草包至今还看得见。",
    url: "/anthropology/prehistory-and-archaeology/liangzhu-jade-and-dams",
  },
  {
    title: "阿赞德人的粮仓",
    description: "大家都知道白蚁蛀坏了粮仓。他们还要问：为什么偏偏在这几个人坐在下面时倒下？",
    url: "/anthropology/culture-and-method/azande-granary-and-witchcraft",
  },
  {
    title: "雅浦岛的石币",
    description: "有的石币重得搬不动，换了主人也留在原地，大家记得它属于谁就行。",
    url: "/anthropology/kinship-and-exchange/yap-rai-stones-change-owners",
  },
  {
    title: "打孔的陶罐",
    description: "罐壁上布满小孔，像个筛子。残留的脂肪说明，七千多年前有人用它做奶酪。",
    url: "/anthropology/prehistory-and-archaeology/cheese-in-a-perforated-pot",
  },
];
