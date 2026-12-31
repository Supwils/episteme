// Reading-path catalog, split out of reading-paths.ts so the accessors there
// stay readable. Data only — no behaviour.
import type { ReadingPath } from "./reading-paths";

export const READING_PATHS: ReadingPath[] = [
  {
    slug: "western-philosophy",
    title: "西方哲学之旅",
    subtitle: "从米利都的水到维特根斯坦的沉默",
    description:
      "两千六百年来，西方思想家反复追问几个问题：世界由什么构成？我们能知道什么？应当怎样生活？这条路线按时间顺序介绍十几位哲学家。你会看到，前一个人留下的难题，怎样成为后一个人的起点。",
    domain: "philosophy",
    domainLabel: "哲学思想",
    accent: "#10b981",
    steps: [
      {
        title: "泰勒斯",
        href: "/philosophy/thinkers/thales",
        blurb: "不靠神话，试着用“水”解释万物从哪里来",
      },
      {
        title: "赫拉克利特",
        href: "/philosophy/thinkers/heraclitus",
        blurb: "河水一直在流，它还是同一条河吗",
      },
      {
        title: "巴门尼德",
        href: "/philosophy/thinkers/parmenides",
        blurb: "只凭推理，他得出变化不可能发生",
      },
      {
        title: "苏格拉底",
        href: "/philosophy/thinkers/socrates",
        blurb: "在街头提问，让人发现自己并不真懂",
      },
      {
        title: "柏拉图",
        href: "/philosophy/thinkers/plato",
        blurb: "洞穴里的人把影子当成了真实",
      },
      {
        title: "亚里士多德",
        href: "/philosophy/thinkers/aristotle",
        blurb: "观察动植物，也整理推理的规则",
      },
      {
        title: "奥古斯丁",
        href: "/philosophy/thinkers/augustine",
        blurb: "时间是什么？没有人问，我倒明白",
      },
      {
        title: "托马斯·阿奎那",
        href: "/philosophy/thinkers/aquinas",
        blurb: "信仰和理性，能不能互相帮助",
      },
      {
        title: "笛卡尔",
        href: "/philosophy/thinkers/descartes",
        blurb: "先怀疑一切，再找一件无法怀疑的事",
      },
      { title: "休谟", href: "/philosophy/thinkers/hume", blurb: "经验主义的极致：因果只是习惯" },
      { title: "康德", href: "/philosophy/thinkers/kant", blurb: "调和理性与经验，划定知识的界限" },
      {
        title: "黑格尔",
        href: "/philosophy/thinkers/hegel",
        blurb: "思想和历史在冲突中往前走",
      },
      {
        title: "尼采",
        href: "/philosophy/thinkers/nietzsche",
        blurb: "旧的信仰动摇以后，价值从哪里来",
      },
      {
        title: "维特根斯坦",
        href: "/philosophy/thinkers/wittgenstein",
        blurb: "许多哲学难题，也许出在我们使用语言的方式",
      },
    ],
  },
  {
    slug: "great-questions",
    title: "哲学的大问题",
    subtitle: "没有标准答案，也值得认真想",
    description:
      "这条路线不按人物排列，直接从问题开始。什么是真实？我们能知道什么？人有没有自由意志？应当怎样生活？每一篇都摆出几种互相对立的回答，读完可以自己判断哪一种理由更好。",
    domain: "philosophy",
    domainLabel: "哲学思想",
    accent: "#34d399",
    steps: [
      { title: "什么是真实？", href: "/philosophy/questions/what-is-real" },
      { title: "我们能知道什么？", href: "/philosophy/questions/what-can-we-know" },
      { title: "什么是知识？", href: "/philosophy/questions/what-is-knowledge" },
      { title: "什么是真理？", href: "/philosophy/questions/what-is-truth" },
      { title: "什么是意识？", href: "/philosophy/questions/what-is-consciousness" },
      { title: "我们有自由意志吗？", href: "/philosophy/questions/do-we-have-free-will" },
      { title: "什么是正义？", href: "/philosophy/questions/what-is-justice" },
      { title: "我们应当如何生活？", href: "/philosophy/questions/how-should-we-live" },
      { title: "什么是美？", href: "/philosophy/questions/what-is-beauty" },
      { title: "什么是时间？", href: "/philosophy/questions/what-is-time" },
      { title: "生命有意义吗？", href: "/philosophy/questions/what-is-meaning" },
      { title: "上帝存在吗？", href: "/philosophy/questions/does-god-exist" },
    ],
  },
  {
    slug: "thought-experiments",
    title: "十二个思想实验",
    subtitle: "用想象做的哲学实验",
    description:
      "哲学家也做实验，只是在头脑里做。他们设想一个奇怪的情境，看看我们会怎样判断，再追问为什么。这条路线收了十二个著名的例子，从柏拉图的洞穴，到普特南的孪生地球。",
    domain: "philosophy",
    domainLabel: "哲学思想",
    accent: "#059669",
    steps: [
      {
        title: "洞穴寓言",
        href: "/philosophy/experiments/platos-cave",
        blurb: "我们看到的是真实，还是墙上的影子？",
      },
      {
        title: "忒修斯之船",
        href: "/philosophy/experiments/ship-of-theseus",
        blurb: "零件全部换过，它还是同一艘船吗？",
      },
      {
        title: "电车难题",
        href: "/philosophy/experiments/trolley-problem",
        blurb: "牺牲一人救五人，你拉不拉杆？",
      },
      {
        title: "小提琴家",
        href: "/philosophy/experiments/violinist",
        blurb: "身体自主权与堕胎伦理的经典类比",
      },
      {
        title: "体验机器",
        href: "/philosophy/experiments/experience-machine",
        blurb: "如果快乐可以被模拟，你愿意接入吗？",
      },
      {
        title: "无知之幕",
        href: "/philosophy/experiments/veil-of-ignorance",
        blurb: "不知自己身份时，你会如何设计社会？",
      },
      {
        title: "中文房间",
        href: "/philosophy/experiments/chinese-room",
        blurb: "会处理符号，等于真的理解吗？",
      },
      {
        title: "哲学僵尸",
        href: "/philosophy/experiments/philosophical-zombies",
        blurb: "行为完全相同却没有意识，可能吗？",
      },
      {
        title: "玛丽的房间",
        href: "/philosophy/experiments/marys-room",
        blurb: "她知道颜色的一切科学知识，第一次看见红色时，会不会学到新东西",
      },
      {
        title: "缸中之脑",
        href: "/philosophy/experiments/brain-in-vat",
        blurb: "你如何确定自己不是缸中的大脑？",
      },
      {
        title: "孪生地球",
        href: "/philosophy/experiments/twin-earth",
        blurb: "意义在头脑里，还是在世界里？",
      },
      {
        title: "葛梯尔问题",
        href: "/philosophy/experiments/gettier-problem",
        blurb: "猜对了，而且有理由，就算知道吗",
      },
    ],
  },
  {
    slug: "cosmos-story",
    title: "宇宙的故事",
    subtitle: "从大爆炸到时间的尽头",
    description:
      "一百三十八亿年的历史，可以按顺序读下来。先是炽热的早期宇宙和第一缕光，然后第一批恒星点亮，星系慢慢成形，最后讨论宇宙将来会怎样。",
    domain: "cosmology",
    domainLabel: "宇宙学",
    accent: "#3b82f6",
    steps: [
      {
        title: "大爆炸理论",
        href: "/cosmology/knowledge-base/大爆炸理论",
        blurb: "宇宙早期又热又密，此后一直在膨胀",
      },
      {
        title: "宇宙暴胀",
        href: "/cosmology/knowledge-base/cosmic-inflation",
        blurb: "最初的一瞬间，空间可能急速变大",
      },
      {
        title: "宇宙微波背景",
        href: "/cosmology/knowledge-base/宇宙微波背景",
        blurb: "宇宙 38 万岁时发出的光，今天还能收到",
      },
      {
        title: "恒星核合成",
        href: "/cosmology/knowledge-base/恒星核合成",
        blurb: "碳、氧和铁，大多在恒星里炼成",
      },
      {
        title: "第一代恒星与宇宙黎明",
        href: "/cosmology/knowledge-base/第一代恒星与宇宙黎明",
        blurb: "黑暗时代结束，第一批恒星亮起来",
      },
      {
        title: "星系形成与演化",
        href: "/cosmology/knowledge-base/星系形成与演化",
        blurb: "气体怎样聚拢，长成一个个星系",
      },
      {
        title: "宇宙大尺度结构",
        href: "/cosmology/knowledge-base/宇宙大尺度结构",
        blurb: "星系连成细丝，中间留下巨大的空洞",
      },
      {
        title: "暗物质与暗能量",
        href: "/cosmology/knowledge-base/暗物质与暗能量",
        blurb: "占宇宙约 95% 的成分，我们还不清楚是什么",
      },
      {
        title: "宇宙的最终命运",
        href: "/cosmology/knowledge-base/宇宙的最终命运",
        blurb: "热寂、大撕裂还是大坍缩？",
      },
    ],
  },
  {
    slug: "physics-grand-tour",
    title: "物理学大厦",
    subtitle: "从苹果落地到黑洞",
    description:
      "从牛顿的运动定律出发，经过能量、电磁和热，再到相对论和量子世界，最后来到黑洞。新理论往往把旧理论收进来，作为日常条件下的近似。读下来可以看清它们怎样一层层接上。",
    domain: "universe-physics",
    domainLabel: "物理学",
    accent: "#6366f1",
    steps: [
      {
        title: "牛顿三大定律",
        href: "/universe-physics/knowledge-base/经典物理--牛顿三大定律",
        blurb: "没有力推动，运动也会继续下去",
      },
      {
        title: "万有引力",
        href: "/universe-physics/knowledge-base/经典物理--万有引力",
        blurb: "苹果落地和月亮绕行，出于同一个原因",
      },
      {
        title: "能量守恒",
        href: "/universe-physics/knowledge-base/经典物理--能量守恒",
        blurb: "能量换了样子，总量没有变",
      },
      {
        title: "麦克斯韦方程组",
        href: "/universe-physics/knowledge-base/电磁学--麦克斯韦方程组",
        blurb: "四个方程把电、磁和光连在一起",
      },
      {
        title: "熵与时间之箭",
        href: "/universe-physics/knowledge-base/热力学--熵与时间之箭",
        blurb: "打碎的杯子为什么不会自己拼好",
      },
      {
        title: "狭义相对论",
        href: "/universe-physics/knowledge-base/相对论--狭义相对论",
        blurb: "光速不变，时间和长度就要改变",
      },
      {
        title: "广义相对论",
        href: "/universe-physics/knowledge-base/相对论--广义相对论",
        blurb: "引力可以看成时空的弯曲",
      },
      {
        title: "波粒二象性",
        href: "/universe-physics/knowledge-base/量子物理--波粒二象性",
        blurb: "光和电子，有时像波，有时像粒子",
      },
      {
        title: "不确定性原理",
        href: "/universe-physics/knowledge-base/量子物理--不确定性原理",
        blurb: "位置越确定，速度就越说不准",
      },
      {
        title: "黑洞",
        href: "/universe-physics/knowledge-base/相对论--黑洞",
        blurb: "引力强到连光也出不来",
      },
    ],
  },
  {
    slug: "great-theorems",
    title: "改变世界的数学定理",
    subtitle: "十个定理，十段求证的故事",
    description:
      "数学的进步常常凝结在定理里。这条路线挑出十个，从两千多年前的勾股定理，到费马大定理，再到黎曼猜想。每一篇都先讲它说了什么，再讲人们怎样证明它，或者还差哪一步。",
    domain: "mathematics",
    domainLabel: "数学与逻辑",
    accent: "#8b5cf6",
    steps: [
      {
        title: "勾股定理",
        href: "/mathematics/theorems/pythagorean-theorem",
        blurb: "直角三角形的三条边，有固定的关系",
      },
      {
        title: "欧拉恒等式",
        href: "/mathematics/theorems/euler-identity",
        blurb: "五个最常见的数，出现在同一个等式里",
      },
      {
        title: "微积分基本定理",
        href: "/mathematics/theorems/fundamental-theorem-of-calculus",
        blurb: "求面积和求变化快慢，原来是一对相反的运算",
      },
      {
        title: "代数基本定理",
        href: "/mathematics/theorems/fundamental-theorem-of-algebra",
        blurb: "有了复数，每个多项式方程都有根",
      },
      {
        title: "素数定理",
        href: "/mathematics/theorems/prime-number-theorem",
        blurb: "素数越来越稀，稀疏的速度可以算出来",
      },
      {
        title: "费马大定理",
        href: "/mathematics/theorems/fermat-last-theorem",
        blurb: "写在书页边上的一句话，等了三百多年",
      },
      {
        title: "哥德尔不完备定理",
        href: "/mathematics/theorems/godel-incompleteness",
        blurb: "一套足够强又不自相矛盾的规则，总有它判断不了的命题",
      },
      {
        title: "P 与 NP 问题",
        href: "/mathematics/theorems/p-vs-np",
        blurb: "容易检查的答案，是不是也容易找到",
      },
      {
        title: "黎曼猜想",
        href: "/mathematics/theorems/riemann-hypothesis",
        blurb: "素数的分布与一条直线上的零点",
      },
      {
        title: "庞加莱猜想",
        href: "/mathematics/theorems/poincare-conjecture",
        blurb: "怎样判断一个空间是不是球面",
      },
    ],
  },
  {
    slug: "economics-giants",
    title: "经济学的巨人",
    subtitle: "从制针工场到选择实验",
    description:
      "经济学原来是道德哲学的一部分。这条路线介绍十来位改变它的人：斯密观察制针工场，凯恩斯和哈耶克争论萧条时该怎么办，卡尼曼用实验检查人怎样做选择。",
    domain: "economics",
    domainLabel: "经济学",
    accent: "#e8b84a",
    steps: [
      {
        title: "亚当·斯密",
        href: "/economics/economists/adam-smith",
        blurb: "十个人分工做针，产量增加了多少",
      },
      {
        title: "大卫·李嘉图",
        href: "/economics/economists/david-ricardo",
        blurb: "样样都比别人差的国家，为什么也能从贸易中得利",
      },
      {
        title: "卡尔·马克思",
        href: "/economics/economists/karl-marx",
        blurb: "工人创造的价值，有多少归了自己",
      },
      {
        title: "阿尔弗雷德·马歇尔",
        href: "/economics/economists/alfred-marshall",
        blurb: "供给和需求像剪刀的两片刃",
      },
      {
        title: "约翰·梅纳德·凯恩斯",
        href: "/economics/economists/john-maynard-keynes",
        blurb: "人人都少花钱，经济会怎样",
      },
      {
        title: "弗里德里希·哈耶克",
        href: "/economics/economists/friedrich-hayek",
        blurb: "价格把分散在各人手里的信息传出去",
      },
      {
        title: "米尔顿·弗里德曼",
        href: "/economics/economists/milton-friedman",
        blurb: "货币的多少，怎样影响物价和萧条",
      },
      { title: "约翰·纳什", href: "/economics/economists/john-nash", blurb: "博弈论与纳什均衡" },
      {
        title: "罗纳德·科斯",
        href: "/economics/economists/ronald-coase",
        blurb: "既然市场能交易，为什么还要有企业",
      },
      {
        title: "丹尼尔·卡尼曼",
        href: "/economics/economists/daniel-kahneman",
        blurb: "人的判断怎样有规律地出错",
      },
      {
        title: "阿马蒂亚·森",
        href: "/economics/economists/amartya-sen",
        blurb: "发展要看人实际能做什么、能成为什么",
      },
      {
        title: "埃莉诺·奥斯特罗姆",
        href: "/economics/economists/elinor-ostrom",
        blurb: "村民自己订规矩，也能管好共用的草场和水",
      },
    ],
  },
  {
    slug: "mind-experiments",
    title: "心智的经典实验",
    subtitle: "实验说明了什么，又没有说明什么",
    description:
      "人为什么服从，为什么跟着大家走，为什么会记错？心理学家设计实验来回答。这条路线重看十二个著名的实验，也看后来的人怎样批评它们、重做它们，哪些结论留了下来，哪些没有。",
    domain: "psychology",
    domainLabel: "心理学",
    accent: "#d4789c",
    steps: [
      {
        title: "巴甫洛夫的狗",
        href: "/psychology/experiments/pavlov-classical-conditioning",
        blurb: "狗听见信号就流口水，因为它学会了预期",
      },
      {
        title: "米尔格拉姆服从实验",
        href: "/psychology/experiments/milgram-obedience",
        blurb: "有人在旁边下命令，普通人会走到哪一步",
      },
      {
        title: "阿希从众实验",
        href: "/psychology/experiments/asch-conformity",
        blurb: "别人都答错了，你还敢说出正确答案吗",
      },
      {
        title: "斯坦福监狱实验",
        href: "/psychology/experiments/stanford-prison",
        blurb: "它很有名，方法却受到严重的质疑",
      },
      {
        title: "认知失调实验",
        href: "/psychology/experiments/festinger-carlsmith-1959",
        blurb: "说了违心的话，人会慢慢改变想法",
      },
      {
        title: "波波玩偶实验",
        href: "/psychology/experiments/bobo-doll",
        blurb: "孩子看见大人打玩偶，会跟着学",
      },
      {
        title: "棉花糖实验",
        href: "/psychology/experiments/marshmallow-test",
        blurb: "能等十五分钟的孩子，长大后真的不同吗",
      },
      {
        title: "前景理论",
        href: "/psychology/experiments/kahneman-tversky-1979",
        blurb: "丢掉一百元的难过，常常大过得到一百元的高兴",
      },
      {
        title: "虚假记忆实验",
        href: "/psychology/experiments/loftus-car-crash-1974",
        blurb: "换一个动词提问，记忆就跟着改变",
      },
      {
        title: "习得性无助",
        href: "/psychology/experiments/learned-helplessness",
        blurb: "怎样都躲不开的时候，动物会停止尝试",
      },
      {
        title: "利贝特自由意志实验",
        href: "/psychology/experiments/libet-free-will",
        blurb: "大脑的准备信号，比“我决定了”更早出现",
      },
      {
        title: "旁观者效应",
        href: "/psychology/experiments/darley-latane-1968",
        blurb: "在场的人多，为什么每个人反而更犹豫",
      },
    ],
  },
  {
    slug: "computing-pioneers",
    title: "计算的奠基者",
    subtitle: "从齿轮机器到神经网络",
    description:
      "这条路线按时间顺序介绍十二位先驱。巴贝奇设计了没有造完的机器，阿达为它写下计算步骤，图灵说明了什么叫“可以计算”，辛顿让神经网络重新受到重视。",
    domain: "computer-science",
    domainLabel: "计算机科学",
    accent: "#4f9cf0",
    steps: [
      {
        title: "查尔斯·巴贝奇",
        href: "/computer-science/pioneers/charles-babbage",
        blurb: "设计了一台通用的机械计算机，却没有造完",
      },
      {
        title: "阿达·洛芙莱斯",
        href: "/computer-science/pioneers/ada-lovelace",
        blurb: "为那台机器写下一步步的计算方法",
      },
      {
        title: "乔治·布尔",
        href: "/computer-science/pioneers/george-boole",
        blurb: "把“而且”“或者”变成可以计算的符号",
      },
      {
        title: "艾伦·图灵",
        href: "/computer-science/pioneers/alan-turing",
        blurb: "设想一台简单的机器，说明什么可以计算",
      },
      {
        title: "冯·诺伊曼",
        href: "/computer-science/pioneers/john-von-neumann",
        blurb: "把程序和数据放进同一个存储器",
      },
      {
        title: "克劳德·香农",
        href: "/computer-science/pioneers/claude-shannon",
        blurb: "信息可以用比特来量",
      },
      {
        title: "格蕾丝·霍珀",
        href: "/computer-science/pioneers/grace-hopper",
        blurb: "让人用接近英语的文字写程序",
      },
      {
        title: "约翰·麦卡锡",
        href: "/computer-science/pioneers/john-mccarthy",
        blurb: "提出“人工智能”这个名称，发明了 Lisp",
      },
      {
        title: "艾兹格·迪科斯彻",
        href: "/computer-science/pioneers/edsger-dijkstra",
        blurb: "找最短路线，也教人把程序写得清楚",
      },
      {
        title: "高德纳",
        href: "/computer-science/pioneers/donald-knuth",
        blurb: "用几十年写一套书，也发明了排版软件 TeX",
      },
      {
        title: "蒂姆·伯纳斯-李",
        href: "/computer-science/pioneers/tim-berners-lee",
        blurb: "让不同电脑上的文件可以互相链接",
      },
      {
        title: "杰弗里·辛顿",
        href: "/computer-science/pioneers/geoffrey-hinton",
        blurb: "在多数人放弃的时候继续研究神经网络",
      },
    ],
  },
  {
    slug: "human-civilization",
    title: "人类文明简史",
    subtitle: "从种下第一批庄稼到今天",
    description:
      "一万多年的人类故事，分成几个时代来读。先是农业和最早的城市，然后是古典文明、中世纪的帝国与商路、科学革命和工业化，一直读到今天。",
    domain: "human-history",
    domainLabel: "人类历史",
    accent: "#f59e0b",
    steps: [
      {
        title: "远古时期",
        href: "/human-history/eras/prehistoric",
        blurb: "从直立行走，到种下第一批庄稼",
      },
      {
        title: "古典时期",
        href: "/human-history/eras/classical",
        blurb: "希腊、罗马、波斯、印度与中国的思想和帝国",
      },
      {
        title: "中世纪",
        href: "/human-history/eras/medieval",
        blurb: "信仰、帝国，还有贯穿欧亚的商路",
      },
      { title: "近代", href: "/human-history/eras/earlyModern", blurb: "大航海、科学革命与启蒙" },
      {
        title: "现代",
        href: "/human-history/eras/modern",
        blurb: "工厂、民族国家和两次世界大战",
      },
      {
        title: "当代",
        href: "/human-history/eras/contemporary",
        blurb: "冷战以后的全球化与互联网",
      },
      { title: "未来展望", href: "/human-history/eras/future", blurb: "人类文明可能走向何方" },
    ],
  },
  {
    slug: "life-on-earth",
    title: "四十亿年生命史",
    subtitle: "从第一个细胞到智人",
    description:
      "从地球形成读到早期智人化石。把古老岩层和现生生命的共祖估计放在一起，沿地层追查大气积氧、早期多细胞生物、动物辐射和陆地生态的变化。",
    domain: "life-science",
    domainLabel: "生命科学",
    accent: "#4a9e6f",
    steps: [
      {
        title: "地球的形成",
        href: "/life-science/timeline/earth-formation",
        blurb: "用陨石年龄和岩石线索约束行星形成",
      },
      {
        title: "最后共同祖先 LUCA",
        href: "/life-science/timeline/luca",
        blurb: "共祖年代来自分子钟推断，基因组规模随重建方法改变",
      },
      {
        title: "最早的生命",
        href: "/life-science/timeline/earliest-life",
        blurb: "对照古老微生物层理、有机质和岩层变形",
      },
      {
        title: "大氧化事件",
        href: "/life-science/timeline/great-oxidation",
        blurb: "同位素记录了大气开始积氧，产氧何时演化仍待追查",
      },
      {
        title: "真核细胞的出现",
        href: "/life-science/timeline/eukaryotes",
        blurb: "比较外壁化石、基因复制和细胞器的亲缘关系",
      },
      {
        title: "早期多细胞真核生物",
        href: "/life-science/timeline/first-multicellular",
        blurb: "从青山藻的隔壁辨认成列细胞",
      },
      {
        title: "寒武纪大爆发",
        href: "/life-science/timeline/cambrian-explosion",
        blurb: "小壳、掘穴和软组织分批进入化石记录",
      },
      {
        title: "植物登陆",
        href: "/life-science/timeline/plant-landing",
        blurb: "生命走出海洋，绿化大地",
      },
      {
        title: "鱼类时代",
        href: "/life-science/timeline/age-of-fish",
        blurb: "脊椎动物的繁盛与登陆前夜",
      },
      {
        title: "恐龙崛起",
        href: "/life-science/timeline/dinosaur-rise",
        blurb: "爬行动物主宰陆地一亿六千万年",
      },
      {
        title: "哺乳动物登场",
        href: "/life-science/timeline/mammals-appear",
        blurb: "在恐龙阴影下蛰伏的祖先",
      },
      {
        title: "白垩纪大灭绝",
        href: "/life-science/timeline/kpg-extinction",
        blurb: "地层记录小行星撞击与非鸟恐龙的消失",
      },
      {
        title: "灵长类的出现",
        href: "/life-science/timeline/first-primates",
        blurb: "大灭绝后哺乳动物的辐射演化",
      },
      {
        title: "杰贝尔伊罗的早期智人",
        href: "/life-science/timeline/homo-sapiens",
        blurb: "结合同层燧石测年和颅骨形态，辨认约 31.5 万年前的智人遗存",
      },
    ],
  },
  {
    slug: "great-extinctions",
    title: "五次生物大灭绝",
    subtitle: "比较海洋损失、灭绝成因与群落恢复",
    description:
      "在五组岩层里追查物种与属的损失。比较冰期、海洋缺氧、火山活动与小行星撞击留下的证据，再看幸存群落何时恢复。",
    domain: "life-science",
    domainLabel: "生命科学",
    accent: "#c0603a",
    steps: [
      {
        title: "奥陶纪-志留纪大灭绝",
        href: "/life-science/extinctions/ordovician",
        blurb: "约 4.45 亿年前：冰期与海平面骤降",
      },
      {
        title: "晚泥盆纪大灭绝",
        href: "/life-science/extinctions/devonian",
        blurb: "海洋生态系统的长期崩溃",
      },
      {
        title: "二叠纪-三叠纪大灭绝",
        href: "/life-science/extinctions/permian",
        blurb: "同组估计与背景校正给出不同的损失比例",
      },
      {
        title: "三叠纪-侏罗纪大灭绝",
        href: "/life-science/extinctions/triassic-jurassic",
        blurb: "为恐龙的统治扫清道路",
      },
      {
        title: "白垩纪-古近纪大灭绝",
        href: "/life-science/extinctions/cretaceous",
        blurb: "小行星撞击，恐龙时代终结",
      },
    ],
  },
  {
    slug: "early-life-fossil-evidence",
    title: "早期生命怎样留下化石",
    subtitle: "从叠层石到澄江海口鱼",
    description:
      "从西澳岩层的层理读到云南岩片上的眼部痕迹。每一章新增一种能用的证据，并说明为什么某种形态、化学成分或岩层年代只能回答特定的问题。",
    domain: "life-science",
    domainLabel: "生命科学",
    accent: "#4a9e6f",
    steps: [
      {
        title: "叠层石",
        href: "/life-science/species/stromatolite",
        blurb: "层理与独立的有机证据怎样互相印证",
      },
      {
        title: "格里帕尼螺旋",
        href: "/life-science/species/grypania",
        blurb: "巨大螺旋轮廓留下了什么，细胞边界还能否辨认",
      },
      {
        title: "蓝细菌",
        href: "/life-science/species/cyanobacteria",
        blurb: "在微化石里辨认类囊体，回看更古老的大气信号",
      },
      {
        title: "拟红毛菜",
        href: "/life-science/species/bangiomorpha",
        blurb: "单列和多列细胞支持怎样的生长解释",
      },
      {
        title: "狄更逊虫",
        href: "/life-science/species/dickinsonia",
        blurb: "把印痕里的甾体与周围岩石的分子分开检测",
      },
      {
        title: "斯普里格蠕虫",
        href: "/life-science/species/spriggina",
        blurb: "把软体的弯折与岩层造成的变形分开",
      },
      {
        title: "海口鱼",
        href: "/life-science/species/haikouichthys",
        blurb: "用显微形态和化学成分交叉辨认眼部",
      },
    ],
  },
  {
    slug: "feathers-and-flight",
    title: "羽毛怎样参与飞行",
    subtitle: "四类化石里的羽毛、翼膜和骨骼",
    description:
      "晚侏罗世与早白垩世的化石保存了不同的羽毛安排。沿四组标本追查飞羽、色素、带羽后肢和翼膜，理解哪些证据能帮助判断飞行、展示或保温。",
    domain: "life-science",
    domainLabel: "生命科学",
    accent: "#4a9e6f",
    steps: [
      {
        title: "始祖鸟",
        href: "/life-science/species/archaeopteryx",
        blurb: "结合上臂羽区与翼骨截面研究拍翼",
      },
      {
        title: "中华龙鸟",
        href: "/life-science/species/sinosauropteryx",
        blurb: "羽状覆盖和色素形态能约束哪些可能的功能",
      },
      {
        title: "小盗龙",
        href: "/life-science/species/microraptor",
        blurb: "用风洞对照四翼复原中的后肢姿势",
      },
      {
        title: "孔子鸟",
        href: "/life-science/species/confuciusornis",
        blurb: "用前肢荧光图追查翼膜边界",
      },
    ],
  },
  {
    slug: "how-medicine-learned-to-know",
    title: "医学如何学会知道",
    subtitle: "从发现细菌到公平的试验",
    description:
      "医生怎样知道一种治疗有效？这条路线从细菌致病的发现出发，经过疫苗和抗生素，再到临床试验。它也讲一段沉重的历史：研究者曾经不告诉病人实情，后来才有了知情同意的规则。",
    domain: "medicine",
    domainLabel: "医学与公共卫生",
    accent: "#d9544d",
    steps: [
      {
        title: "细菌致病论",
        href: "/medicine/concepts/germ-theory",
        blurb: "许多病来自看不见的微生物",
      },
      {
        title: "疫苗接种",
        href: "/medicine/concepts/vaccination",
        blurb: "让身体提前认识病原体",
      },
      {
        title: "抗生素耐药",
        href: "/medicine/concepts/antibiotic-resistance",
        blurb: "药用得越多，活下来的细菌越不怕它",
      },
      {
        title: "临床试验",
        href: "/medicine/concepts/clinical-trials",
        blurb: "用抽签分组，才能比较公平",
      },
      {
        title: "循证医学",
        href: "/medicine/concepts/evidence-based-medicine",
        blurb: "怎样把许多研究放在一起判断",
      },
      {
        title: "知情同意",
        href: "/medicine/concepts/informed-consent",
        blurb: "塔斯基吉研究以后，病人必须先知道实情",
      },
      {
        title: "公共卫生",
        href: "/medicine/concepts/public-health",
        blurb: "干净的水和疫苗，保护的是整群人",
      },
    ],
  },
  {
    slug: "chemistry-from-table-to-bond",
    title: "化学：从周期表到化学键",
    subtitle: "原子怎样连接，物质怎样变化",
    description:
      "先看一张周期表，再看电子怎样把原子连在一起。后半段讲反应会走到哪里停下，放出多少热，电池又怎样把化学变化变成电。",
    domain: "chemistry",
    domainLabel: "化学",
    accent: "#e08a3c",
    steps: [
      {
        title: "元素周期表",
        href: "/chemistry/concepts/periodic-table",
        blurb: "同一列的元素，脾气为什么相似",
      },
      {
        title: "门捷列夫周期律",
        href: "/chemistry/milestones/mendeleev-periodic-law",
        blurb: "他在表里留下空格，后来真的找到了那些元素",
      },
      {
        title: "原子结构",
        href: "/chemistry/concepts/atomic-structure",
        blurb: "电子怎样排列，决定了元素的性质",
      },
      {
        title: "化学键",
        href: "/chemistry/concepts/chemical-bond",
        blurb: "原子怎样连在一起，又怎样分开",
      },
      {
        title: "化学平衡",
        href: "/chemistry/concepts/chemical-equilibrium",
        blurb: "正反两个方向同时进行，看上去就像停住了",
      },
      {
        title: "化学热力学",
        href: "/chemistry/concepts/chemical-thermodynamics",
        blurb: "哪些变化会自己发生，哪些需要推一把",
      },
      {
        title: "电化学",
        href: "/chemistry/concepts/electrochemistry",
        blurb: "电子换了地方，电池就有了电，铁也会生锈",
      },
    ],
  },
  {
    slug: "earth-from-rock-to-plate",
    title: "地球：从岩石到板块",
    subtitle: "从手里的石头到移动的大陆",
    description:
      "从手里的一块石头开始，看它由什么组成，怎样变成另一种石头。再把目光放远，看整块大陆怎样移动，地震和火山为什么集中在某些地方。",
    domain: "earth-science",
    domainLabel: "地球科学",
    accent: "#4f9d76",
    steps: [
      {
        title: "矿物",
        href: "/earth-science/concepts/minerals",
        blurb: "原子排列整齐，才有了晶体的形状",
      },
      {
        title: "三大岩类",
        href: "/earth-science/concepts/igneous-sedimentary-metamorphic-rocks",
        blurb: "岩浆凝固、泥沙压实、高温改造，各成一类",
      },
      {
        title: "岩石循环",
        href: "/earth-science/concepts/rock-cycle",
        blurb: "今天的山，会变成明天的泥沙和新的石头",
      },
      {
        title: "板块构造",
        href: "/earth-science/processes/plate-tectonics",
        blurb: "大陆漂移的想法，怎样从遭人反对到被证实",
      },
      {
        title: "板块边界",
        href: "/earth-science/concepts/plate-boundaries",
        blurb: "张开、俯冲、擦过，留下三种不同的地形",
      },
      {
        title: "地震",
        href: "/earth-science/processes/earthquakes",
        blurb: "岩石慢慢弯曲，突然弹回",
      },
      {
        title: "火山作用",
        href: "/earth-science/processes/volcanism",
        blurb: "岩浆怎样升到地面，又怎样影响气候",
      },
    ],
  },
  {
    slug: "how-courts-learned-to-decide",
    title: "法庭如何学会裁判",
    subtitle: "从法律的来源到三个案件",
    description:
      "法官凭什么判一方赢、一方输？这条路线先讲法律从哪里来，再讲判决怎样写成，最后读三个案件：一场任命纠纷、一所隔离的学校，还有一瓶据说装着蜗牛的饮料。",
    domain: "law",
    domainLabel: "法学",
    accent: "#a8843c",
    steps: [
      {
        title: "法律为什么存在",
        href: "/law/foundations/why-law-exists",
        blurb: "人们会起争执，需要一个事先说好的办法",
      },
      {
        title: "法的渊源",
        href: "/law/foundations/sources-of-law",
        blurb: "宪法、法律、判例和习惯，谁更优先",
      },
      {
        title: "法治",
        href: "/law/foundations/rule-of-law",
        blurb: "掌权的人自己也要守法",
      },
      {
        title: "法庭如何裁判",
        href: "/law/foundations/how-courts-decide",
        blurb: "事实、规则和先例，怎样写进一份判决",
      },
      {
        title: "马伯里诉麦迪逊",
        href: "/law/judgment-analyses/marbury-v-madison-judicial-review",
        blurb: "一场任命纠纷，让法院得到了审查法律的权力",
      },
      {
        title: "布朗诉教育委员会",
        href: "/law/judgment-analyses/brown-v-board-equal-protection",
        blurb: "分开的学校，不可能真正平等",
      },
      {
        title: "多诺霍诉史蒂文森",
        href: "/law/judgment-analyses/donoghue-v-stevenson-duty-of-care",
        blurb: "瓶子里的蜗牛，让厂家要对陌生的顾客负责",
      },
    ],
  },
  {
    slug: "how-language-is-put-together",
    title: "语言是怎样拼起来的",
    subtitle: "从气流到句子，再到言外之意",
    description:
      "一句话从气流开始，经过声音、词和句子，最后变成对方听懂的意思。这条路线按这个顺序，一层层看语言怎样组成。",
    domain: "linguistics",
    domainLabel: "语言学",
    accent: "#3f8f8a",
    steps: [
      {
        title: "言语如何发出",
        href: "/linguistics/sounds-and-signs/how-speech-is-made",
        blurb: "气流经过声带和口腔，变成不同的声音",
      },
      {
        title: "音位与语音系统",
        href: "/linguistics/sounds-and-signs/phonemes-and-sound-systems",
        blurb: "哪些声音的差别，会让词变成另一个词",
      },
      {
        title: "形态学",
        href: "/linguistics/words-sentences-meaning/morphology",
        blurb: "“老师们”可以拆成几个有意义的部分",
      },
      {
        title: "句法",
        href: "/linguistics/words-sentences-meaning/syntax",
        blurb: "同样几个词，换了次序，意思就变了",
      },
      {
        title: "语义",
        href: "/linguistics/words-sentences-meaning/semantics",
        blurb: "句子说的是什么，怎样算真、怎样算假",
      },
      {
        title: "语用",
        href: "/linguistics/words-sentences-meaning/pragmatics",
        blurb: "“你冷不冷？”有时是在请人关窗",
      },
      {
        title: "语言与思维",
        href: "/linguistics/acquisition-and-mind/language-thought-debate",
        blurb: "说不同语言的人，看世界会不会不同",
      },
    ],
  },
  {
    slug: "how-society-holds-together",
    title: "社会如何把人绑在一起",
    subtitle: "陌生人怎样一起生活",
    description:
      "许多互不相识的人，怎样生活在同一个社会里？这条路线从角色和规则讲起，经过阶层、人脉和网络，最后读两位奠基者：涂尔干问人们为什么能团结，韦伯问人们为什么愿意服从。",
    domain: "sociology",
    domainLabel: "社会学",
    accent: "#7a8f5a",
    steps: [
      {
        title: "社会结构",
        href: "/sociology/concepts/social-structure",
        blurb: "换了一批人，学校和医院为什么照样运转",
      },
      {
        title: "社会化",
        href: "/sociology/concepts/socialization",
        blurb: "人怎样学会自己社会里的规矩",
      },
      {
        title: "社会分层",
        href: "/sociology/concepts/social-stratification",
        blurb: "财富、名望和权力，为什么分得不均匀",
      },
      {
        title: "社会资本",
        href: "/sociology/concepts/social-capital",
        blurb: "认识的人，有时能帮上大忙",
      },
      {
        title: "社会网络",
        href: "/sociology/concepts/social-network-analysis",
        blurb: "不太熟的朋友，常常带来新的消息",
      },
      {
        title: "涂尔干",
        href: "/sociology/thinkers/emile-durkheim",
        blurb: "社会靠什么把人连在一起",
      },
      {
        title: "韦伯",
        href: "/sociology/thinkers/max-weber-sociology",
        blurb: "人们为什么承认某些命令是正当的",
      },
    ],
  },
  {
    slug: "how-states-keep-order",
    title: "国家怎样维持秩序",
    subtitle: "国家之间的提防，国家内部的约束",
    description:
      "政治学既看国家之间，也看国家内部。前半段讲国家为什么互相提防，又怎样合作；后半段讲一个国家怎样把权力分开，让掌权的人也受约束。",
    domain: "political-science",
    domainLabel: "政治学",
    accent: "#c25b5b",
    steps: [
      {
        title: "现实主义",
        href: "/political-science/international-relations/realism-ir",
        blurb: "没有世界政府，国家首先要保护自己",
      },
      {
        title: "自由主义",
        href: "/political-science/international-relations/liberalism-ir",
        blurb: "贸易和国际组织，能不能减少战争",
      },
      {
        title: "建构主义",
        href: "/political-science/international-relations/constructivism-ir",
        blurb: "是敌是友，也取决于彼此怎样看待",
      },
      {
        title: "安全困境",
        href: "/political-science/international-relations/security-dilemma-war-peace",
        blurb: "我为了自卫造武器，邻国却觉得受到威胁",
      },
      {
        title: "分权与宪政",
        href: "/political-science/institutions/constitutionalism-separation-of-powers",
        blurb: "把权力分给几个机构，让它们互相牵制",
      },
      {
        title: "法治",
        href: "/political-science/institutions/rule-of-law",
        blurb: "规则也要管住制定规则的人",
      },
      {
        title: "联邦制",
        href: "/political-science/institutions/federalism",
        blurb: "中央和地方，各管哪些事情",
      },
    ],
  },
  {
    slug: "how-pictures-are-built",
    title: "画面是怎样搭起来的",
    subtitle: "学着说清楚一幅画好在哪里",
    description:
      "看画可以学。这条路线从眼睛怎样看东西开始，依次讲线条、颜色、构图、透视和比例，最后练习把“好看”说清楚：画面上的哪一处，让你有这种感觉。",
    domain: "arts",
    domainLabel: "艺术、建筑与美学",
    accent: "#b0785a",
    steps: [
      {
        title: "观看与知觉",
        href: "/arts/foundations/seeing-and-perception",
        blurb: "眼睛会补上没有画出来的部分",
      },
      {
        title: "线、形、体",
        href: "/arts/foundations/line-shape-form",
        blurb: "几条线怎样让平面看起来有厚度",
      },
      {
        title: "色彩与光",
        href: "/arts/foundations/color-and-light",
        blurb: "同一种灰色，换了背景就像换了颜色",
      },
      {
        title: "构图与平衡",
        href: "/arts/foundations/composition-balance",
        blurb: "画面为什么显得稳，或者像要倾倒",
      },
      {
        title: "透视与空间",
        href: "/arts/foundations/perspective-and-space",
        blurb: "平行的线汇到一点，画面就有了深度",
      },
      {
        title: "比例与和谐",
        href: "/arts/foundations/proportion-and-harmony",
        blurb: "黄金分割真的到处都是吗",
      },
      {
        title: "形式分析",
        href: "/arts/methods/formal-analysis",
        blurb: "用画面里看得见的东西，说明自己的感受",
      },
    ],
  },
  {
    slug: "how-machines-are-made-to-work",
    title: "机器怎样被做成能用的",
    subtitle: "从杠杆到反馈，从材料到失效",
    description:
      "机器要能动，还要长期可靠地动。这条路线从杠杆和蒸汽机开始，讲到电机、材料和自动控制，最后看工程师怎样从损坏的零件里找原因，把危险挡在前面。",
    domain: "engineering",
    domainLabel: "工程与技术",
    accent: "#8a919e",
    steps: [
      {
        title: "简单机械",
        href: "/engineering/foundations/simple-machines",
        blurb: "用较小的力，走较长的路",
      },
      {
        title: "蒸汽与热机",
        href: "/engineering/foundations/steam-and-engines",
        blurb: "热能变成动力，却不可能全部变成动力",
      },
      {
        title: "电与电机",
        href: "/engineering/foundations/electricity-and-motors",
        blurb: "电流在磁场里受力，轴就转了起来",
      },
      {
        title: "材料强度",
        href: "/engineering/foundations/materials-strength",
        blurb: "一根杆能承受多大的力",
      },
      {
        title: "控制与反馈",
        href: "/engineering/foundations/control-and-feedback",
        blurb: "发现偏差，再纠正它",
      },
      {
        title: "失效分析",
        href: "/engineering/frontiers/failure-analysis",
        blurb: "从断口找出零件是怎样坏的",
      },
      {
        title: "安全工程",
        href: "/engineering/frontiers/safety-engineering",
        blurb: "事先想好最坏的情况",
      },
    ],
  },
  {
    slug: "from-story-to-canon",
    title: "从一则故事到正典之争",
    subtitle: "好故事靠什么成立，经典又由谁来定",
    description:
      "一件事怎样讲成故事？这条路线从最简单的故事开始，读到诗行、史诗和细读的方法，最后来到经典之争：课程、奖项和书单怎样决定哪些书成为必读。",
    domain: "literature",
    domainLabel: "文学与叙事",
    accent: "#8b5e4a",
    steps: [
      {
        title: "故事是什么",
        href: "/literature/narrative-basics/what-is-a-story",
        blurb: "发生了几件事，怎样才算一个故事",
      },
      {
        title: "韵律与诗行",
        href: "/literature/poetics-and-form/meter-and-the-line",
        blurb: "数一数音节和重音，听出诗的节奏",
      },
      {
        title: "史诗作为公共记忆",
        href: "/literature/world-traditions/epic-as-public-memory",
        blurb: "没有文字的时候，长诗怎样记住",
      },
      {
        title: "细读",
        href: "/literature/theory-and-method/close-reading",
        blurb: "从一个词、一个句子，说出你的理解",
      },
      {
        title: "正典之争",
        href: "/literature/contemporary-edges/canon-wars",
        blurb: "哪些书该进课本，由谁来决定",
      },
    ],
  },
  {
    slug: "living-religions",
    title: "世界上的几种信仰",
    subtitle: "先认识每一种，再作比较",
    description:
      "全世界四分之三的人有某种宗教信仰。这条路线不评判谁对谁错，只依次介绍印度教、佛教、道教、犹太教、基督教和伊斯兰教：信的人每天做什么，相信什么，经书从哪里来，内部又为什么会争论。",
    domain: "religion",
    domainLabel: "宗教学",
    accent: "#6b5c8a",
    steps: [
      {
        title: "什么是宗教",
        href: "/religion/religion-foundations/what-is-religion",
        blurb: "先看这个词为什么难下定义",
      },
      {
        title: "印度教",
        href: "/religion/religion-foundations/hinduism",
        blurb: "没有创始人，也没有统一的教会",
      },
      {
        title: "佛教",
        href: "/religion/religion-foundations/buddhism",
        blurb: "从一个想不通的问题，到寺院里的香火",
      },
      {
        title: "道教",
        href: "/religion/religion-foundations/daoism",
        blurb: "从治病的互助团体，到长生的丹炉",
      },
      {
        title: "犹太教",
        href: "/religion/religion-foundations/judaism",
        blurb: "圣殿毁了，它靠书和每周的一顿晚餐传下来",
      },
      {
        title: "基督教",
        href: "/religion/religion-foundations/christianity",
        blurb: "一个被处死的木匠，怎样有了二十多亿信徒",
      },
      {
        title: "圣经是怎样来的",
        href: "/religion/texts-and-canons/how-the-bible-was-made",
        blurb: "一本由许多人写了一千年的书",
      },
      {
        title: "伊斯兰教",
        href: "/religion/religion-foundations/islam",
        blurb: "每天五次，朝着同一个方向",
      },
      {
        title: "古兰经是什么",
        href: "/religion/texts-and-canons/what-is-the-quran",
        blurb: "一本首先用来诵读的书",
      },
      {
        title: "为什么有些东西不能吃",
        href: "/religion/comparative-religion/dietary-rules-are-boundaries",
        blurb: "同一张餐桌上，几种信仰怎样划出界线",
      },
    ],
  },
  {
    slug: "from-religion-to-secularization",
    title: "从分类到世俗化之争",
    subtitle: "什么算宗教，现代人又信得更少了吗",
    description:
      "先弄清“宗教”这个词指什么，再看仪式、轴心时代的思想家和经典的形成，最后讨论一个常见的说法：现代社会里，人们真的越来越不信教了吗？",
    domain: "religion",
    domainLabel: "宗教学",
    accent: "#6b5c8a",
    steps: [
      {
        title: "什么是宗教",
        href: "/religion/religion-foundations/what-is-religion",
        blurb: "有的语言里，原来没有“宗教”这个词",
      },
      {
        title: "仪式与实践",
        href: "/religion/religion-foundations/ritual-and-practice",
        blurb: "一场仪式怎样改变一个人的身份",
      },
      {
        title: "轴心时代",
        href: "/religion/religious-history/axial-age-religions",
        blurb: "几位思想家差不多同时出现，是巧合吗",
      },
      {
        title: "经典与正典",
        href: "/religion/texts-and-canons/scripture-and-canon",
        blurb: "哪些书成为经典，经过了怎样的挑选",
      },
      {
        title: "世俗化之争",
        href: "/religion/secularization/secularization-debate",
        blurb: "去教堂的人少了，等于不信了吗",
      },
    ],
  },
  {
    slug: "from-culture-to-repatriation",
    title: "从文化分类到遗产主张",
    subtitle: "怎样理解另一群人的生活，他们的遗产又该由谁保管",
    description:
      "从“文化是什么”开始，看不同社会怎样称呼亲戚，考古学家怎样从土层判断年代，最后来到一个现实问题：博物馆里的遗物应不应该归还，由谁决定？",
    domain: "anthropology",
    domainLabel: "人类学与考古",
    accent: "#8b5a3c",
    steps: [
      {
        title: "什么是文化",
        href: "/anthropology/culture-and-method/what-is-culture",
        blurb: "同一个词，人类学家有过许多种解释",
      },
      {
        title: "亲属称谓",
        href: "/anthropology/kinship-and-exchange/kinship-terminology",
        blurb: "有的语言不区分叔叔和舅舅",
      },
      {
        title: "地层与出土情境",
        href: "/anthropology/prehistory-and-archaeology/stratigraphy-and-context",
        blurb: "东西埋在哪一层，比东西本身更说明问题",
      },
      {
        title: "田野笔记与再现",
        href: "/anthropology/comparison-and-ethics/fieldnotes-and-representation",
        blurb: "研究者写下的，和当时发生的，有什么差别",
      },
      {
        title: "NAGPRA 与归还",
        href: "/anthropology/urban-and-heritage/nagpra-and-repatriation",
        blurb: "一部法律怎样让遗骨和圣物回家",
      },
    ],
  },
  {
    slug: "from-learning-to-comparison",
    title: "从学会到国际比较",
    subtitle: "怎样判断学会了，考试和排名又能说明多少",
    description:
      "先问怎样才算学会，再看教学方法、间隔复习和课堂时间，最后学着看懂考试分数和 PISA 一类国际测评：它们测了什么，又没有测什么。",
    domain: "education",
    domainLabel: "教育学与学习科学",
    accent: "#3d6b8a",
    steps: [
      {
        title: "什么是学习",
        href: "/education/learning-foundations/what-is-learning",
        blurb: "怎样才能看出一个人真的学会了",
      },
      {
        title: "教学不是灌输",
        href: "/education/learning-foundations/teaching-is-not-pouring",
        blurb: "讲得清楚，学生就一定懂吗",
      },
      {
        title: "记忆、间隔与迁移",
        href: "/education/cognition-and-memory/memory-spacing-and-transfer",
        blurb: "今天很熟，下星期还记得多少",
      },
      {
        title: "课堂是被组织的时间",
        href: "/education/curriculum-and-teaching/classroom-as-time",
        blurb: "老师多等三秒，回答会有变化",
      },
      {
        title: "课程即选择",
        href: "/education/curriculum-and-teaching/curriculum-as-selection",
        blurb: "课表排进一门课，就要拿掉另一门",
      },
      {
        title: "评估即推断",
        href: "/education/assessment-and-equity/assessment-as-inference",
        blurb: "同样考八分，原因可能完全不同",
      },
      {
        title: "PISA 不是文明",
        href: "/education/comparison-and-policy/pisa-is-not-civilization",
        blurb: "国际排名比的是什么，没有比什么",
      },
    ],
  },
  {
    slug: "how-buildings-stand",
    title: "建筑怎样站住",
    subtitle: "从石头柱子到会摇晃的高楼",
    description:
      "一座房子要把自己的重量、人的重量和风的推力，一路送到地面。这条路线从一面墙、一根梁开始，走过神庙、教堂和大桥，再登上高楼。中间有一次真正的倒塌，也有一次险些发生的灾难，它们让人看见一个接头有多重要。",
    domain: "engineering",
    domainLabel: "工程与技术",
    accent: "#8a919e",
    steps: [
      {
        title: "墙、梁与穹顶",
        href: "/arts/architecture/building-as-structure",
        blurb: "先学会看：重量沿着哪条路走到地面",
      },
      {
        title: "帕特农神庙的弯曲台基",
        href: "/arts/architecture/parthenon-curved-lines",
        blurb: "看上去笔直的神庙，几乎没有一条真正的直线",
      },
      {
        title: "巴黎圣母院的飞扶壁",
        href: "/arts/architecture/gothic-cathedral-flying-buttress",
        blurb: "屋顶把墙往外推，墙外的石拱把它顶住",
      },
      {
        title: "材料强度",
        href: "/engineering/foundations/materials-strength",
        blurb: "压不坏、拉不断、弯不多，是三件不同的事",
      },
      {
        title: "桥梁",
        href: "/engineering/civil/bridges",
        blurb: "梁、拱和悬索，各用什么办法跨过一条河",
      },
      {
        title: "凯悦酒店走廊",
        href: "/engineering/frontiers/hyatt-regency-walkway-collapse",
        blurb: "图纸上改了一根吊杆，接头承受的力就翻了一倍",
      },
      {
        title: "摩天楼",
        href: "/engineering/civil/skyscrapers",
        blurb: "楼越高，要对付的越是风，而不是重量",
      },
      {
        title: "花旗中心",
        href: "/engineering/frontiers/citicorp-center-lemessurier",
        blurb: "楼里住满了人，设计者却发现自己可能算错了",
      },
      {
        title: "伦敦千年桥",
        href: "/engineering/frontiers/millennium-bridge-2000",
        blurb: "桥没有坏，走在上面的人却让它晃了起来",
      },
      {
        title: "十层木楼",
        href: "/engineering/civil/tallwood-building-returns-after-sway",
        blurb: "地震过后，楼还要能回到原来的位置",
      },
    ],
  },
  {
    slug: "how-sound-becomes-music",
    title: "声音怎样变成音乐",
    subtitle: "从空气的振动到一支曲子",
    description:
      "音乐从空气的振动开始。这条路线先弄清声音是什么、怎样拆成许多个单纯的音，再看人们怎样挑选音高、安排节奏。后半段去听几种很不一样的音乐：贝多芬的交响曲、西非的鼓、古琴、昆曲，还有四十只扬声器里的合唱。",
    domain: "arts",
    domainLabel: "艺术、建筑与美学",
    accent: "#b0785a",
    steps: [
      {
        title: "波与声学",
        href: "/universe-physics/knowledge-base/经典物理--waves-and-acoustics",
        blurb: "声音是空气一疏一密地传过来",
      },
      {
        title: "傅里叶分析",
        href: "/mathematics/concepts/fourier-analysis",
        blurb: "再复杂的声音，也能拆成许多个单纯的音",
      },
      {
        title: "五度循环为什么合不上",
        href: "/mathematics/concepts/why-twelve-perfect-fifths-do-not-close",
        blurb: "钢琴上的每个音，其实都差了一点点",
      },
      {
        title: "小调为什么听起来悲伤",
        href: "/arts/media/why-a-minor-key-sounds-sad",
        blurb: "这种感觉有多少来自声音，又有多少来自习惯",
      },
      {
        title: "贝多芬的四个音",
        href: "/arts/media/beethoven-fifth-four-notes",
        blurb: "三短一长，怎样撑起整个乐章",
      },
      {
        title: "两种节奏一起走",
        href: "/arts/traditions/two-rhythms-at-once-in-ewe-drumming",
        blurb: "西非的鼓手把三拍和两拍叠在一起",
      },
      {
        title: "古琴谱不写音名",
        href: "/arts/media/guqin-tablature-tells-fingers-not-notes",
        blurb: "谱上只告诉你手指放在哪里、怎样拨弦",
      },
      {
        title: "昆曲《牡丹亭》",
        href: "/arts/media/kunqu-peony-pavilion-singing",
        blurb: "一个字可以唱很久，旋律跟着声调走",
      },
      {
        title: "《四十声部经文歌》",
        href: "/arts/media/cardiff-forty-part-motet",
        blurb: "在四十只扬声器之间走动，听见每个人的呼吸",
      },
    ],
  },
  {
    slug: "what-we-learned-in-2026",
    title: "2026 年，我们知道了什么",
    subtitle: "五项诺贝尔奖、一份判决和几件大事",
    description:
      "这一年，有人因为南极冰里的蓝光得奖，有人因为一种会游泳的绿藻得奖；一颗卫星找到了离我们最近的黑洞，一条人人相信的假设被推翻，国际法院第一次认定一个国家实施了种族灭绝。每一篇都从头讲起，不需要先读过新闻。",
    domain: "cosmology",
    domainLabel: "跨领域",
    accent: "#4f7cac",
    steps: [
      {
        title: "看恒星画圈",
        href: "/cosmology/frontier/gaia-dr4-wobbling-stars",
        blurb: "二十多亿颗星的位置，藏着行星和黑洞",
      },
      {
        title: "南极冰里的中微子",
        href: "/universe-physics/frontier/icecube-neutrinos-in-south-pole-ice",
        blurb: "物理学奖：一立方千米的冰，等一道蓝光",
      },
      {
        title: "分子选定一只手",
        href: "/chemistry/frontier/how-chemistry-chose-one-hand",
        blurb: "化学奖：碰巧多出一点，最后占了全部",
      },
      {
        title: "用光打开神经细胞",
        href: "/life-science/frontier/optogenetics-switching-neurons-with-light",
        blurb: "生理学或医学奖：一种绿藻的蛋白质",
      },
      {
        title: "消费与明天",
        href: "/economics/concepts/consumption-and-tomorrow",
        blurb: "经济学奖：花钱时，人们已经在看将来",
      },
      {
        title: "安妮·卡森",
        href: "/literature/poetics-and-form/anne-carson-red-monster-and-a-box",
        blurb: "文学奖：替神话里的怪物写一本自传",
      },
      {
        title: "阿卡耶苏案",
        href: "/law/judgment-analyses/akayesu-1998-the-mayor-of-taba",
        blurb: "和平奖得主皮莱参与审判的一位镇长",
      },
      {
        title: "冈比亚诉缅甸",
        href: "/law/judgment-analyses/gambia-v-myanmar-2026-genocide",
        blurb: "九比六，国际法院第一次作出这样的认定",
      },
      {
        title: "指数时间假设被推翻",
        href: "/computer-science/frontier/exponential-time-hypothesis-falls",
        blurb: "两家公司的人工智能，在同一天给出答案",
      },
      {
        title: "机器核对过的证明",
        href: "/mathematics/frontier/machine-checked-millennium-proofs",
        blurb: "知道它对，和知道它为什么对，是两件事",
      },
    ],
  },
  {
    slug: "clever-everyday-things",
    title: "平常东西里的巧思",
    subtitle: "电梯、电池、二维码和一只铁箱子",
    description:
      "电梯的钢丝绳断了会怎样？二维码撕掉一角，为什么还能扫？这些东西每天都在身边，坏了才会引起注意。这条路线一件一件拆开来看，每篇都从一个问题开始，再用简单的计算找到答案。",
    domain: "engineering",
    domainLabel: "工程与技术",
    accent: "#c2703d",
    steps: [
      {
        title: "简单机械",
        href: "/engineering/foundations/simple-machines",
        blurb: "省下的力气，要用更长的距离来换",
      },
      {
        title: "电梯怎样防止坠落",
        href: "/engineering/machines/elevator-safety-brake",
        blurb: "轿厢用自己下落的力量夹紧导轨",
      },
      {
        title: "会来回搬家的锂",
        href: "/engineering/materials/lithium-ion-battery-rocking-chair",
        blurb: "充电和放电，是同一批离子往返两边",
      },
      {
        title: "撕掉一角的二维码",
        href: "/computer-science/algorithms/qr-code-survives-a-torn-corner",
        blurb: "多写一些数字，就能把丢掉的找回来",
      },
      {
        title: "四颗卫星和一只钟",
        href: "/engineering/machines/gps-four-satellites-and-a-clock",
        blurb: "手机里的钟不准，所以需要第四颗卫星",
      },
      {
        title: "一只铁箱子改变港口",
        href: "/engineering/machines/shipping-container-changes-the-port",
        blurb: "码头工人每小时装卸的货，从不到两吨变成三十吨",
      },
      {
        title: "伦敦的下水道",
        href: "/engineering/civil/london-sewers-after-the-great-stink",
        blurb: "臭得开不了会的夏天，逼出一项大工程",
      },
      {
        title: "都江堰",
        href: "/engineering/civil/dujiangyan-divides-the-river",
        blurb: "没有拦河大坝，怎样把水和沙石分开",
      },
    ],
  },
  {
    slug: "machines-that-check-proofs",
    title: "机器怎样参与证明",
    subtitle: "从四种颜色到黎曼猜想",
    description:
      "1976 年，两位数学家请计算机检查了一千多种地图，证明四种颜色就够。五十年后，一份没有人读完的证明，由机器逐行确认没有漏洞。这条路线讲人们怎样把证明交给机器，又为什么仍然想弄懂它。",
    domain: "mathematics",
    domainLabel: "数学与逻辑",
    accent: "#8b5cf6",
    steps: [
      {
        title: "什么是数学",
        href: "/mathematics/knowledge-base/数学基础--什么是数学",
        blurb: "先弄清证明和举例有什么不同",
      },
      {
        title: "四色定理",
        href: "/mathematics/theorems/four-color-theorem",
        blurb: "第一次有大定理靠计算机完成关键的检查",
      },
      {
        title: "哥德尔不完备定理",
        href: "/mathematics/theorems/godel-incompleteness",
        blurb: "把数学全部交给一套规则，会遇到一道边界",
      },
      {
        title: "图灵 1936",
        href: "/computer-science/theory/turing-1936-halting",
        blurb: "没有程序能判断所有程序会不会停下来",
      },
      {
        title: "证明助手",
        href: "/mathematics/frontier/ai-formal-proof",
        blurb: "把每一步写得足够细，机器就能替人检查",
      },
      {
        title: "形式化验证",
        href: "/computer-science/frontier/formal-verification",
        blurb: "同样的办法，也用来检查编译器和芯片",
      },
      {
        title: "流体会不会算出无穷大",
        href: "/mathematics/frontier/euler-singularity",
        blurb: "用严格的计算，把屏幕上的迹象变成定理",
      },
      {
        title: "黎曼猜想",
        href: "/mathematics/theorems/riemann-hypothesis",
        blurb: "素数的分布，藏在一条直线上",
      },
      {
        title: "机器核对过的证明",
        href: "/mathematics/frontier/machine-checked-millennium-proofs",
        blurb: "2026 年：证明是对的，可是人还没有读懂",
      },
    ],
  },
  {
    slug: "a-human-life",
    title: "一个人的一生",
    subtitle: "从出生到告别，几件人人会遇到的事",
    description:
      "这条路线按年龄排列。先看一个孩子怎样出生、学会说话，再看青少年和成年人怎样相爱、发怒、拖延和养成习惯，最后谈到养老、失忆和失去亲人。它不提供万能的答案，只说明研究者现在知道多少。",
    domain: "psychology",
    domainLabel: "心理学",
    accent: "#d4789c",
    steps: [
      {
        title: "怀孕与分娩",
        href: "/medicine/concepts/pregnancy-and-birth",
        blurb: "一个细胞怎样在九个月里变成婴儿",
      },
      {
        title: "第一语言习得",
        href: "/linguistics/acquisition-and-mind/first-language-acquisition",
        blurb: "没有人上课，孩子却都学会了说话",
      },
      {
        title: "蒙台梭利",
        href: "/education/learning-foundations/montessori",
        blurb: "不讲课的老师，能教会孩子什么",
      },
      {
        title: "内向",
        href: "/psychology/phenomena/introversion",
        blurb: "喜欢安静，与害怕别人是两回事",
      },
      {
        title: "爱上一个人",
        href: "/psychology/phenomena/falling-in-love",
        blurb: "热恋为什么会过去，过去以后又靠什么",
      },
      {
        title: "愤怒",
        href: "/psychology/phenomena/anger",
        blurb: "发泄出来，真的会好一些吗",
      },
      {
        title: "拖延",
        href: "/psychology/phenomena/procrastination",
        blurb: "它更像是在躲开一种难受的感觉",
      },
      {
        title: "习惯",
        href: "/psychology/phenomena/habits",
        blurb: "不是二十一天，也不全靠意志力",
      },
      {
        title: "养老金",
        href: "/economics/concepts/pensions",
        blurb: "年轻时的一部分工资，怎样留给年老的自己",
      },
      {
        title: "阿尔茨海默病",
        href: "/medicine/diseases/alzheimers-disease",
        blurb: "当记忆一点一点离开",
      },
      {
        title: "失去亲人以后",
        href: "/psychology/phenomena/grief",
        blurb: "哀伤像海浪，没有固定的五个阶段",
      },
    ],
  },
  {
    slug: "numbers-in-daily-life",
    title: "每天都用得上的数",
    subtitle: "从零开始，走到指数增长",
    description:
      "账单、震级、疫情图和理财广告里，都藏着几个最基本的数学想法。这条路线不需要高中以上的数学，每篇从一个生活里的问题开始，最后你会知道怎样识破一种最古老的骗局。",
    domain: "mathematics",
    domainLabel: "数学与逻辑",
    accent: "#8b5cf6",
    steps: [
      {
        title: "零和负数",
        href: "/mathematics/concepts/zero-and-negative-numbers",
        blurb: "人们为什么花了两千年才肯接受它们",
      },
      {
        title: "质数",
        href: "/mathematics/concepts/prime-numbers",
        blurb: "不能再拆的数，守着你的银行账户",
      },
      {
        title: "圆周率",
        href: "/mathematics/concepts/pi",
        blurb: "一个写不完的数，怎样算到小数点后很远",
      },
      {
        title: "黄金比例",
        href: "/mathematics/concepts/golden-ratio",
        blurb: "它真的藏在帕台农神庙里吗",
      },
      {
        title: "平均数、中位数和众数",
        href: "/mathematics/concepts/averages",
        blurb: "同一组数字，为什么有三个“平均”",
      },
      {
        title: "对数",
        href: "/mathematics/concepts/logarithms",
        blurb: "把乘法变成加法，也用来量地震和声音",
      },
      {
        title: "指数增长",
        href: "/mathematics/concepts/exponential-growth",
        blurb: "第 29 天，睡莲才盖住半个池塘",
      },
      {
        title: "复利与七十二法则",
        href: "/economics/concepts/compound-interest-and-the-rule-of-72",
        blurb: "时间怎样替你赚钱，也怎样替你欠债",
      },
      {
        title: "庞氏骗局",
        href: "/economics/case-studies/ponzi-schemes",
        blurb: "用后来者的钱付给先来者，为什么一定会倒",
      },
    ],
  },
  {
    slug: "a-house-that-keeps-you-alive",
    title: "一座房子怎样让人活得更久",
    subtitle: "马桶、肥皂、冰箱和电灯",
    description:
      "两百年来，人的寿命延长了一倍多，功劳不全在医院。这条路线走进一座普通的房子，看看家里几件不起眼的东西怎样挡住疾病，又带来了哪些新的麻烦。",
    domain: "engineering",
    domainLabel: "工程与技术",
    accent: "#c2703d",
    steps: [
      {
        title: "宽街的水泵",
        href: "/medicine/events/snow-cholera-broad-street",
        blurb: "一位医生怎样发现，霍乱是喝进去的",
      },
      {
        title: "抽水马桶",
        href: "/engineering/civil/flush-toilet",
        blurb: "一段弯管，先害了人，后来又救了人",
      },
      {
        title: "伦敦的下水道",
        href: "/engineering/civil/london-sewers-after-the-great-stink",
        blurb: "臭气逼着议会拿出了钱",
      },
      {
        title: "肥皂",
        href: "/chemistry/substances/soap",
        blurb: "一头爱水、一头爱油的分子",
      },
      {
        title: "冰箱与空调",
        href: "/engineering/machines/refrigerators-and-air-conditioners",
        blurb: "把热从里面搬到外面",
      },
      {
        title: "食物中毒",
        href: "/medicine/diseases/food-poisoning",
        blurb: "多半不是你刚吃的那一顿",
      },
      {
        title: "电灯",
        href: "/engineering/machines/electric-light",
        blurb: "人类怎样赶走黑夜，又失去了星空",
      },
      {
        title: "疫苗",
        href: "/medicine/concepts/vaccination",
        blurb: "让身体提前认识敌人",
      },
    ],
  },
  {
    slug: "animals-beside-us",
    title: "和我们同在的动物",
    subtitle: "从营火边的狗，到深海里的鲸",
    description:
      "地球上的动物早在人类出现以前就各有各的本领。这条路线从最熟悉的狗和猫出发，经过蜂巢、草原和海洋，看它们怎样寻找食物、养育后代和互相沟通，也看我们怎样改变了它们的命运。",
    domain: "life-science",
    domainLabel: "生命科学",
    accent: "#4a9e6f",
    steps: [
      {
        title: "狗",
        href: "/life-science/species/domestic-dog",
        blurb: "冰河时期走进营火的狼",
      },
      {
        title: "猫",
        href: "/life-science/species/domestic-cat",
        blurb: "它为了老鼠，自己搬进了我们家",
      },
      {
        title: "蜜蜂",
        href: "/life-science/species/honeybee",
        blurb: "用跳舞告诉同伴花在哪里",
      },
      {
        title: "切叶蚁",
        href: "/life-science/species/leafcutter-ant",
        blurb: "比人类更早的农民",
      },
      {
        title: "章鱼",
        href: "/life-science/species/octopus",
        blurb: "三颗心脏，一身聪明的手臂",
      },
      {
        title: "非洲象",
        href: "/life-science/species/african-elephant",
        blurb: "由老祖母带队的巨兽",
      },
      {
        title: "大白鲨",
        href: "/life-science/species/great-white-shark",
        blurb: "它怕我们，远比我们怕它更有道理",
      },
      {
        title: "蓝鲸",
        href: "/life-science/species/blue-whale",
        blurb: "地球上有过的最大的动物",
      },
    ],
  },
];
