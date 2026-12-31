import type { Curiosity } from "@/lib/curiosities";

export const MATHEMATICS_CURIOSITIES: Curiosity[] = [
  {
    id: "shuffled-deck-unique",
    title: "你刚洗好的一副牌，这个顺序很可能从未出现过",
    detail:
      "52 张牌一共有约 8×10⁶⁷ 种排法。假设有一百亿人，从宇宙诞生起每秒洗一次牌，到今天也只洗出约 4×10²⁷ 次，连总数的一小点都不到。所以，只要洗得足够乱，你手里的顺序几乎肯定是历史上的第一次。",
    source: "52! ≈ 8.07×10^67；宇宙年龄约 138 亿年",
    tags: ["排列", "大数"],
    url: "/mathematics/concepts/combinatorics",
  },
  {
    id: "birthday-paradox",
    title: "23 个人里，为什么多半有两人同一天生日？",
    detail:
      "很多人想的是“和我同一天”，其实任何两个人都算。23 个人能配成 253 对，机会就多了。计算时先算大家生日都不同的可能：第二个人要避开 1 天，第三个人要避开 2 天，一直乘下去，再用 1 减掉。23 人时约为 50.7%，70 人时超过 99.9%。",
    source: "补事件计算，n 人生日全异的概率为 365! ÷ [(365−n)! × 365ⁿ]，1 ≤ n ≤ 365",
    tags: ["概率", "悖论"],
    url: "/mathematics/concepts/probability",
  },
  {
    id: "point-nine-recurring",
    title: "0.999… 和 1 是同一个数",
    detail:
      "0.9 比 1 小 0.1，0.99 比 1 小 0.01，9 越多，差得越少。省略号的意思是 9 永远写不完，这时差距比任何正数都小，只能是零。也可以这样想：三分之一写成小数是 0.333…，乘以 3 得到 0.999…，而三个三分之一正好是 1。",
    source: "等比级数求和，首项 9/10，公比 1/10，和为 (9/10) ÷ (1−1/10)",
    tags: ["实数", "极限"],
    url: "/mathematics/concepts/convergence",
  },
  {
    id: "cantor-infinity-sizes",
    title: "无穷大也有大有小",
    detail:
      "整数有无穷多个，可以排成一队，一个一个数下去。0 到 1 之间的小数也有无穷多个，却排不成队。1891 年，康托尔给出一个巧妙的理由：不管你怎样列表，只要改动第一个数的第一位、第二个数的第二位，这样一直改下去，就能造出一个表里没有的数。",
    source:
      "Cantor, “Ueber eine elementare Frage der Mannigfaltigkeitslehre”, Jahresbericht der DMV 1 (1891): 75–78",
    tags: ["无穷", "集合论", "康托尔"],
    url: "/mathematics/theorems/cantors-theorem",
  },
  {
    id: "banach-tarski-paradox",
    title: "在数学里，一个球能拆开拼成两个同样大的球",
    detail:
      "1924 年，巴拿赫和塔斯基证明，可以把一个实心球分成有限的几块，只靠移动和转动，就重新拼成两个和原来一样大的球。秘诀在于，这些“块”复杂得无法量出体积。真的球由原子组成，切不出这样的形状，所以没有人能靠它把一个金球变成两个。",
    source: "Banach & Tarski, Fundamenta Mathematicae 6 (1924): 244–277",
    tags: ["悖论", "集合论", "选择公理"],
    url: "/mathematics/paradoxes/banach-tarski",
  },
  {
    id: "ramanujan-taxicab-1729",
    title: "一个普通的出租车号码，藏着有趣的规律",
    detail:
      "数学家哈代去医院看望拉马努金，说自己坐的出租车号码 1729 没什么意思。拉马努金马上回答，这个数很有意思：能用两种方法写成两个正整数的立方之和的数里，它是最小的。1³+12³ 等于 1729，9³+10³ 也等于 1729。人们后来把这类数叫作“出租车数”。",
    source: "Hardy, Ramanujan: Twelve Lectures on Subjects Suggested by His Life and Work (1940)",
    tags: ["数论", "拉马努金"],
    url: "/mathematics/dialogues/ramanujan-hardy",
  },
  {
    id: "four-color-theorem-computer",
    title: "给地图上色只要四种颜色，靠计算机才证明",
    detail:
      "给地图上色，让相邻的国家颜色不同，四种颜色总是够用。这个猜想提出于 1852 年，直到 1976 年，阿佩尔和哈肯才用计算机运行约 1200 小时，检查了一千多种情形，完成证明。没有人能逐步手工核对，数学家为此争论了很久。2005 年，另一位研究者用程序严格复核了整个证明。",
    source:
      "Appel & Haken, Illinois Journal of Mathematics 21 (1977); Gonthier, Notices of the AMS 55 (2008): 1382–1393",
    tags: ["图论", "四色定理", "计算机辅助"],
    url: "/mathematics/theorems/four-color-theorem",
  },
  {
    id: "euler-identity",
    title: "一个短短的等式，连起了五个重要的数",
    detail:
      "e^(iπ) + 1 = 0 里有五个数：0 和 1，圆周率 π，与增长有关的 e，还有平方等于负一的 i。它们来自算术、几何和代数，却正好组成一个等式。1988 年，一份数学杂志请读者给 24 条定理打分，1990 年公布结果，它排在“最美”的第一位。",
    source:
      "Wells, “Are these the most beautiful?”, The Mathematical Intelligencer 12 (1990): 37–41",
    tags: ["欧拉", "复数", "π"],
    url: "/mathematics/theorems/euler-identity",
  },
  {
    id: "weierstrass-function",
    title: "有一条线，处处连着，却处处都是尖角",
    detail:
      "普通的曲线放大以后，每一小段都接近直线。十九世纪的许多数学家以为，连续的曲线总归在大多数地方是这样。1872 年，魏尔斯特拉斯写出一条曲线，它没有任何断开的地方，可是无论放大多少倍，仍然全是锯齿，在哪一点都画不出切线。",
    source:
      "Weierstrass, lecture to the Königliche Akademie der Wissenschaften, Berlin (18 July 1872)",
    tags: ["实分析", "分形", "连续性"],
    url: "/mathematics/concepts/continuity",
  },
  {
    id: "hilbert-hotel-paradox",
    title: "住满客人的无穷旅馆，还能再住进新客人",
    detail:
      "设想一家旅馆有无穷多个房间，全都住满了。来了一位新客人，只要请每位客人搬到下一号房间，1 号就空了出来。来了无穷多位新客人也不怕：请原来的客人都搬到自己房号两倍的房间，所有单号房就空了。数学家希尔伯特在 1920 年代的讲课中用它说明无穷有多特别。",
    source: "Hilbert, lectures “Über das Unendliche” (Göttingen, 1924–1925)",
    tags: ["无穷", "集合论", "悖论"],
    url: "/mathematics/paradoxes/infinity-hotel",
  },
  {
    id: "gabriels-horn-painters-paradox",
    title: "有一个喇叭，装得满油漆，却刷不完表面",
    detail:
      "把曲线 y = 1/x 从 x = 1 开始绕横轴转一圈，得到一个越来越细、无限长的喇叭。算出来，它的体积正好是 π，表面积却是无穷大。似乎用一点油漆就能灌满，却永远刷不完。矛盾只是表面上的：真的油漆有厚度，喇叭细到一定程度，油漆就流不进去了。",
    source: "Torricelli, De solido hyperbolico acuto (1644)",
    tags: ["微积分", "无穷", "悖论"],
  },
  {
    id: "goldbach-conjecture-unproven",
    title: "小学生能懂的一句话，近三百年没人证明",
    detail:
      "4=2+2，8=3+5，100=3+97：大于 2 的偶数似乎总能写成两个质数之和。1742 年，哥德巴赫在给欧拉的信里谈到了这类猜想。计算机已经检查到 4×10¹⁸，没有发现例外，可是偶数有无穷多个，检查再多也不算证明。到 2026 年底，它还没有得到公认的证明。",
    source: "Oliveira e Silva, Herzog & Pardi, Mathematics of Computation 83 (2014): 2033–2060",
    tags: ["数论", "质数", "未解问题"],
    url: "/mathematics/concepts/number-theory",
  },
  {
    id: "pigeonhole-principle-power",
    title: "伦敦一定有两个人，头发的根数完全相同",
    detail:
      "一个人的头发通常只有十万根左右，不会超过一百万根，而伦敦有约九百万人。假设每种根数对应一个房间，人比房间多得多，总有两个人要进同一间。不用真的去数，就能肯定这件事。1622 年，法国人勒雷雄的书里已经写过这个关于头发的推理。",
    source:
      "Rittaud & Heeffer, “The Pigeonhole Principle, Two Centuries Before Dirichlet”, The Mathematical Intelligencer 36 (2014): 27–29",
    tags: ["组合数学", "鸽巢原理"],
    url: "/mathematics/theorems/pigeonhole-principle",
  },
  {
    id: "pi-transcendental",
    title: "古希腊的一道画图题，两千多年后证明做不到",
    detail:
      "只用圆规和没有刻度的直尺，能不能画出一个正方形，和给定的圆面积一样大？古希腊人就问过这个问题，无数人试过。1882 年，林德曼证明 π 不会是任何整数系数方程的解，而圆规和直尺只能画出这类解当中的一部分，所以这样的正方形永远画不出来。",
    source: "Lindemann, “Ueber die Zahl π”, Mathematische Annalen 20 (1882): 213–225",
    tags: ["π", "超越数", "几何"],
    url: "/mathematics/concepts/euclidean-geometry",
  },
  {
    id: "collatz-conjecture",
    title: "偶数减半，奇数乘三加一，最后总会到 1 吗？",
    detail:
      "随便选一个正整数，是偶数就除以 2，是奇数就乘 3 再加 1，一直重复。从 6 开始，得到 3、10、5、16、8、4、2、1。计算机已经检查了 2⁷¹（约 2.4×10²¹）以内的所有数，最后都回到 1。可是没人能证明永远如此，到 2026 年底仍然没有公认的证明。",
    source: "Barina, The Journal of Supercomputing 81 (2025): 810",
    tags: ["数论", "未解问题", "序列"],
    url: "/mathematics/concepts/number-theory",
  },
  {
    id: "benford-law",
    title: "真实的数据里，约三成的数以 1 开头",
    detail:
      "看看河流长度、城市人口这类数据的第一位数字，1 约占 30%，9 不到 5%，并不是人人平分。原因之一是，一个数从 1 开头变成 2 开头要增长一倍，从 9 开头变成 1 开头只要增长约一成，所以停留在 1 的时间最长。查账的人有时用它寻找可疑的数字。",
    source:
      "Newcomb (1881); Benford, Proceedings of the American Philosophical Society 78 (1938): 551–572",
    tags: ["统计", "概率", "数据科学"],
    url: "/mathematics/concepts/statistics",
  },
  {
    id: "monty-hall-problem",
    title: "三扇门选一扇，主持人开门后该不该换？",
    detail:
      "一扇门后有汽车，两扇门后是羊。你选了一扇，知道答案的主持人打开另一扇有羊的门，问你换不换。换了能赢的机会是三分之二，不换只有三分之一。因为你第一次多半选错，而主持人已经替你排除了另一个错的。1990 年杂志登出答案后，上万人写信来，多数说它错了。",
    source:
      "Selvin, The American Statistician 29 (1975); vos Savant, Parade (1990); Tierney, The New York Times (21 July 1991)",
    tags: ["概率", "悖论", "博弈论"],
    url: "/mathematics/paradoxes/monty-hall",
  },
  {
    id: "godel-incompleteness",
    title: "有些数学命题，在一套规则里永远证不出对错",
    detail:
      "二十世纪初，希尔伯特希望找到一套规则，能判断所有数学命题的对错。1930 年，24 岁的哥德尔证明这办不到。只要一套规则没有矛盾，又能处理普通的加法和乘法，而且每条公理都能一步步辨认，就一定有些命题，用它既证明不了，也推翻不了。",
    source: "Gödel, Monatshefte für Mathematik und Physik 38 (1931): 173–198",
    tags: ["逻辑", "公理系统", "哥德尔"],
    url: "/mathematics/theorems/godel-incompleteness",
  },
  {
    id: "millennium-proofs-2026",
    title: "2026 年，三道百万美元难题有了机器核对的证明",
    detail:
      "2026 年 9 月到 12 月，纳维—斯托克斯问题、黎曼猜想和 BSD 猜想先后公布了证明，每一步都由计算机按逻辑规则检查。黎曼猜想的那一份约有 1700 万行代码，还没有人完全读懂。到年底，三份都没有在学术期刊上发表，每题一百万美元的奖金也没有颁发。",
    source: "Clay Mathematics Institute, “Millennium Prize Problems Update” (23 December 2026)",
    tags: ["黎曼猜想", "形式化证明", "人工智能"],
    url: "/mathematics/frontier/machine-checked-millennium-proofs",
  },
  {
    id: "friends-have-more-friends",
    title: "平均来说，你的朋友比你有更多朋友",
    detail:
      "1991 年，社会学家费尔德指出了这个规律。朋友很多的人，会出现在许多人的朋友名单里；朋友很少的人，很少被数到。所以在大家的朋友名单里，受欢迎的人总是占得更多，平均数就被拉高了。看到别人都比自己热闹，有一部分只是计算方式造成的。",
    source:
      "Feld, “Why Your Friends Have More Friends Than You Do”, American Journal of Sociology 96 (1991): 1464–1477",
    tags: ["网络", "平均数", "社交"],
    url: "/mathematics/paradoxes/whose-friends-have-more-friends",
  },
  {
    id: "a4-paper-square-root-of-two",
    title: "A4 纸对折以后，形状还和原来一样",
    detail:
      "把 A4 纸沿长边对折，得到的 A5 纸只是变小了，长和宽的比例没有变。要做到这一点，长边必须是短边的 √2 倍，约 1.414 倍，别的比例都不行。所以复印时把 A4 缩小成 A5，四周不会多出空白。最大的 A0 纸面积是一平方米，A4 是它的十六分之一。",
    source: "ISO 216:2007, Writing paper and certain classes of printed matter",
    tags: ["根号二", "比例", "纸张"],
    url: "/mathematics/concepts/the-half-sheet-that-keeps-its-shape",
  },
  {
    id: "water-lily-day-29",
    title: "睡莲每天加倍，哪一天才盖住半个池塘？",
    detail:
      "池塘里的睡莲每天面积加倍，第 30 天盖满。盖满一半是在第 29 天。再往前推，第 25 天只盖住三十二分之一，站在岸边的人会觉得还早。指数增长的麻烦就在这里：大部分变化都挤在最后几次加倍里。",
    source:
      "Bartlett, “Forgotten Fundamentals of the Energy Crisis”, American Journal of Physics 46 (1978)",
    tags: ["指数增长", "睡莲", "倍增"],
    url: "/mathematics/concepts/exponential-growth",
  },
  {
    id: "no-average-pilot",
    title: "美国空军找不到一个“平均飞行员”",
    detail:
      "1950 年，研究员丹尼尔斯测量了 4063 名飞行员的十项身体尺寸，把“平均”放宽到中间的三成，再看有多少人十项全部合格。答案是零。空军后来要求座椅和踏板都能调节。许多项平均拼在一起，并不能得到一个真人。",
    source: "Daniels, The “Average Man”?, Technical Note WCRD 53-7 (1952)",
    tags: ["平均数", "人因工程", "统计"],
    url: "/mathematics/concepts/averages",
  },
  {
    id: "warship-stopped-by-zero",
    title: "一艘军舰，被一个 0 弄得动不了",
    detail:
      "1997 年，美国军舰“约克城”号在海上失去动力。原因是有人在数据库里误填了一个 0，计算机拿它去做除数，整个系统随之停摆，军舰漂了两个多小时。一千多年前，印度数学家婆罗摩笈多就在“除以零”这里停下了笔。",
    source:
      "Slabodkin, “Software Glitches Leave Navy Smart Ship Dead in the Water”, Government Computer News (1998)",
    tags: ["零", "除法", "软件故障"],
    url: "/mathematics/concepts/zero-and-negative-numbers",
  },
];
