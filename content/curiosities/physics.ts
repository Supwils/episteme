import type { Curiosity } from "@/lib/curiosities";

export const PHYSICS_CURIOSITIES: Curiosity[] = [
  {
    id: "neutron-star-teaspoon",
    title: "一茶匙中子星物质重约十亿吨",
    detail:
      "中子星把一个太阳的质量压进直径约 20 公里的球里。其密度高到一茶匙（约 5 毫升）的物质重达数十亿吨——相当于把全人类压成一块方糖。",
    source: "中子星密度约 10^17 kg/m³",
    tags: ["中子星", "密度"],
    url: "/universe-physics/knowledge-base/天体物理--致密星——白矮星与中子星",
  },
  {
    id: "we-are-stardust",
    title: "你身体里的钙和铁，几乎都来自爆炸的恒星",
    detail:
      "氢和氦诞生于大爆炸，但碳、氧、钙、铁等更重的元素是在恒星内部和超新星爆发中锻造出来的。「我们是星尘」并不是诗意的比喻，而是核合成的字面事实。",
    source: "恒星核合成（Burbidge et al., 1957）",
    tags: ["核合成", "元素起源"],
    url: "/cosmology/knowledge-base/恒星核合成",
  },
  {
    id: "quantum-tunneling-sun",
    title: "太阳核心里的质子怎样跨过电斥力这道关？",
    detail:
      "两个质子越靠近，电斥力越强。按太阳核心的温度，靠热运动越过势垒的质子太少，解释不了太阳的光度。量子隧穿让能量较低的质子也有机会靠得足够近，发生聚变。",
    source: "杜克大学物理讲义 Introductory Physics III，§3.7；斯坦福太阳中心，Qfusion",
    tags: ["量子隧穿", "核聚变"],
    url: "/universe-physics/knowledge-base/前沿物理--核聚变与恒星能源",
  },
  {
    id: "magnetar-field-strength",
    title: "磁星的磁场强到能在几百公里外撕碎你的原子",
    detail:
      "磁星是一类特殊中子星，表面磁场强度可达 10¹¹ 特斯拉，是地球磁场的百万亿倍，最强的 MRI 仪器的 1.5 亿倍。在这样的磁场中，原子会被拉成细长「针状」，任何已知物质结构都无法保持完整。",
    source: "Swift J0243.6+6124 磁场测量记录（2022）",
    tags: ["磁星", "磁场", "中子星"],
    url: "/cosmology/knowledge-base/中子星与脉冲星",
  },
  {
    id: "gps-relativity-correction",
    title: "如果不修正相对论效应，GPS 每天会累积 11 公里误差",
    detail:
      "卫星高速运行使星载时钟每天慢约 7 微秒（狭义相对论），但卫星处于较弱的引力场中又使时钟每天快约 45 微秒（广义相对论），净效应是快 38 微秒。若不补偿，定位误差将以每天约 11 公里的速率累积。爱因斯坦的理论每天都在默默保护你的导航。",
    source: "Ohio State University, GPS 相对论修正分析",
    tags: ["相对论", "GPS", "时间膨胀"],
    url: "/universe-physics/knowledge-base/相对论--广义相对论",
  },
  {
    id: "cherenkov-blue-glow",
    title: "核反应堆发出的蓝光，是粒子在水中「超速」的证据",
    detail:
      "光在水中的速度只有真空中的约 75%。核燃料释放的高能电子可以超过光在水中的速度，产生一种「光学音爆」——蓝色的切伦科夫辐射。这不违反相对论：爱因斯坦只禁止超越真空中的光速。",
    source: "Pavel Cherenkov，1934 年发现，1958 年诺贝尔物理学奖",
    tags: ["切伦科夫辐射", "核反应堆", "相对论"],
  },
  {
    id: "casimir-effect-vacuum-force",
    title: "两块金属板之间的「真空」会互相吸引，这已经被实验证实",
    detail:
      "量子力学预言真空并非空无一物，而是充满瞬息万变的虚粒子对。两块靠得很近的金属板会排除板间较长波长的虚光子，导致外侧「压力」更大，板被推向彼此——这就是卡西米尔效应，1997 年由 Lamoreaux 精确测量，与理论误差不超过 5%。",
    source: "Lamoreaux, Phys. Rev. Lett. 1997",
    tags: ["卡西米尔效应", "量子真空", "零点能"],
  },
  {
    id: "solar-energy-100000-years",
    title: "照在你脸上的阳光，其能量在太阳内部已「漂泊」了约十万年",
    detail:
      "光从太阳表面到地球只需 8 分钟，但在这之前，这份能量在太阳内部被无数次吸收和重新发射，经历了约 10 万年的随机游走才从核心「扩散」到表面。你接收到的光子，承载的是远古聚变的遗产。",
    source: "太阳内部辐射转移模型",
    tags: ["太阳", "光子", "核聚变"],
    url: "/universe-physics/knowledge-base/前沿物理--核聚变与恒星能源",
  },
  {
    id: "solar-neutrinos-fingernail",
    title: "每秒有 650 亿个太阳中微子穿过你的指甲——你毫无感觉",
    detail:
      "太阳每秒产生的中微子数量极为庞大，到达地球时每平方厘米每秒约有 650 亿个穿过。即使在午夜、整个地球挡在你和太阳之间时，它们依然毫不费力地穿过地球和你的身体，因为中微子与物质的相互作用极弱，一个人一生中只有一两个中微子会真正「停下来」。",
    source: "Fermi National Accelerator Laboratory，太阳中微子通量",
    tags: ["中微子", "太阳", "粒子物理"],
    url: "/universe-physics/knowledge-base/粒子物理--neutrino-physics",
  },
  {
    id: "oh-my-god-particle",
    title: "1991 年探测到的「我的天啊粒子」，能量相当于一颗棒球时速 100 公里",
    detail:
      "这是一个宇宙射线粒子，能量约 3.2×10²⁰ 电子伏特，是大型强子对撞机能加速质子的 4000 万倍，却被压缩进一个亚原子粒子里。它的来源至今不明，它的存在本身就挑战了粒子物理和宇宙学的极限。",
    source: "Fly's Eye 宇宙射线探测器，犹他州，1991 年",
    tags: ["宇宙射线", "高能粒子", "粒子物理"],
  },
  {
    id: "ligo-proton-sensitivity",
    title: "LIGO 探测引力波的精度，相当于测量从地球到最近恒星距离误差不超过一根头发丝",
    detail:
      "LIGO 在 2015 年探测到的引力波，让两条各 4 公里长的臂产生了不到质子直径千分之一的形变——约 10⁻¹⁹ 米。人类建造了一台能感知这种微小形变的机器，从而在 13 亿光年之外捕捉到了两个黑洞碰撞的涟漪。",
    source: "LIGO Scientific Collaboration, GW150914",
    tags: ["引力波", "LIGO", "黑洞"],
    url: "/cosmology/knowledge-base/多信使天文学--gravitational-wave-detectors-ligo-lisa",
  },
  {
    id: "spaghettification",
    title: "掉进小黑洞，你会在穿越事件视界前就被「意大利面化」",
    detail:
      "当你靠近小质量黑洞时，脚部与头部所受引力差大得惊人，会把你沿径向拉伸、横向压缩，变成一条细长的「粒子流」——物理学家称之为「意大利面化」。讽刺的是，超大质量黑洞（如 M87*）的潮汐力反而更温和，你甚至能穿越事件视界而不自知。",
    source: "广义相对论，黑洞潮汐力分析",
    tags: ["黑洞", "潮汐力", "广义相对论"],
    url: "/universe-physics/knowledge-base/相对论--黑洞",
  },
  {
    id: "hawking-radiation-temperature",
    title: "黑洞质量越小，温度越高，蒸发越快——它是宇宙中最奇异的热力学对象",
    detail:
      "霍金辐射预言黑洞会以与质量成反比的温度「蒸发」：质量越小，温度越高，蒸发越剧烈。一个太阳质量的黑洞完全蒸发需要约 10⁶⁴ 年（远超宇宙年龄），但最后一刻将以能量爆发告终。它是热力学第二定律最极端的舞台。",
    source: "Hawking, S. W. (1974). Nature, 248, 30–31",
    tags: ["霍金辐射", "黑洞蒸发", "热力学"],
    url: "/universe-physics/knowledge-base/相对论--黑洞",
  },
  {
    id: "proton-mass-mostly-gluons",
    title: "质子 99% 的质量，来自「无质量」的胶子场——而非夸克本身",
    detail:
      "质子由三个夸克组成，但三个夸克的静止质量加起来只占质子质量的约 1%。剩下的 99% 来自胶子场的能量以及夸克与胶子的动能——质量是从能量中「凝结」出来的，正如 E=mc²。你身体里几乎所有质量，都是这种量子场能量的化身。",
    source: "QCD（量子色动力学）格点计算",
    tags: ["质子", "胶子", "量子色动力学"],
  },
  {
    id: "supernova-1987a-neutrinos",
    title: "1987 年的超新星，让人类首次「听到」了来自太阳系外的中微子",
    detail:
      "1987 年 2 月，大麦哲伦云中的超新星 SN 1987A 爆发。数小时前，地球上三个不同探测器共记录到 25 个中微子——这些粒子历经 16.6 万光年的旅行，仅用 13 秒就全部到达。它们证实了核心坍缩超新星理论，并开创了「中微子天文学」。",
    source: "Kamiokande-II & IMB 探测器，1987 年 2 月 23 日",
    tags: ["超新星", "中微子", "中微子天文学"],
    url: "/cosmology/knowledge-base/恒星物理--core-collapse-supernovae",
  },
  {
    id: "bose-einstein-coldest-lab",
    title: "国际空间站上的「冷原子实验室」是已知宇宙中最冷的地方之一",
    detail:
      "NASA 在空间站运行的冷原子实验室（CAL）可将原子冷却至绝对零度以上约 100 皮开（即 0.0000000001 K）。在这个温度下，原子形成玻色-爱因斯坦凝聚态，表现得像一个巨大的「超级原子」，展示纯粹的量子行为。这比深空背景温度（2.7 K）还低了近 270 亿倍。",
    source: "NASA Cold Atom Lab (CAL)，国际空间站",
    tags: ["玻色-爱因斯坦凝聚", "绝对零度", "量子物理"],
    url: "/universe-physics/knowledge-base/凝聚态物理--bose-einstein-condensate",
  },
  {
    id: "vacuum-energy-catastrophe",
    title: "量子力学预测的真空能量，比实际观测值高了 120 个数量级——这是物理学最大的未解之谜",
    detail:
      "量子场论预言真空中充满零点能，计算值约为 10¹¹³ 焦耳/立方米；而宇宙学观测到的真空能量密度（暗能量）约为 10⁻⁹ 焦耳/立方米。两者相差 10¹²² 倍——被称为物理学史上「理论与实验最大的不一致」，至今无解。",
    source: "Weinberg 1989；Cosmological Constant Problem",
    tags: ["真空能量", "暗能量", "宇宙学常数问题"],
  },
  {
    id: "light-slows-in-matter",
    title: "光在玻璃里的速度，怎样从折射率算出来？",
    detail:
      "以折射率为 1.5 的透明玻璃为例，单色光的波峰向前传播的速度约为真空光速的三分之二。入射光的电场带动材料中的电荷振动，它们产生的电磁场与入射波叠加，改变了波的相位。把过程想成原子轮流吸收、再发射光子，会漏掉这种相位关系。",
    source: "费曼《费曼物理学讲义》第二卷第 32 章，致密材料的折射率",
    tags: ["折射率", "光速", "量子光学"],
  },
];
