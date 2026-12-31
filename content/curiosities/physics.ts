import type { Curiosity } from "@/lib/curiosities";

export const PHYSICS_CURIOSITIES: Curiosity[] = [
  {
    id: "icecube-one-in-billions",
    title: "南极冰下有五千多个探头，在等蓝色的闪光",
    detail:
      "冰立方装在南极冰层一千多米以下，86 根电缆挂着 5160 个探头。中微子偶尔撞上冰里的原子核，会发出一道蓝光。它每天看到一亿多次闪光，几乎都是宇宙射线打在大气上产生的，真正来自遥远星系的极少。2026 年的诺贝尔物理学奖给了提出这个主意的弗朗西斯·哈尔岑。",
    source: "Nobel Prize in Physics 2026: Popular information, NobelPrize.org",
    tags: ["中微子", "南极"],
    url: "/universe-physics/frontier/icecube-neutrinos-in-south-pole-ice",
  },
  {
    id: "neutron-star-teaspoon",
    title: "一茶匙中子星物质，重达几十亿吨",
    detail:
      "中子星是大质量恒星爆炸后留下的核心，质量比太阳还大一些，直径却只有约 20 公里。恒星的物质被压得极紧，大部分变成了中子。一块方糖大小的中子星物质，在地球上约重十亿吨，相当于一座山；一茶匙有好几块方糖那么多，就有几十亿吨。",
    source: "NASA Goddard, Imagine the Universe: Neutron Stars",
    tags: ["中子星", "密度"],
    url: "/universe-physics/knowledge-base/天体物理--致密星——白矮星与中子星",
  },
  {
    id: "we-are-stardust",
    title: "你血液里的铁，来自爆炸的恒星",
    detail:
      "宇宙最初只有氢、氦和一点点锂。碳和氧后来在恒星内部生成，钙和铁大多来自恒星爆炸。这些元素散到太空里，又聚成新的恒星和行星，其中一颗就是地球。人体里的铁、骨头里的钙，年龄都比地球还要大。",
    source: "Burbidge, Burbidge, Fowler & Hoyle, Reviews of Modern Physics 29 (1957): 547–650",
    tags: ["核合成", "元素起源"],
    url: "/cosmology/knowledge-base/恒星核合成",
  },
  {
    id: "quantum-tunneling-sun",
    title: "没有量子隧穿，太阳就不会这样发光",
    detail:
      "太阳靠质子互相结合来发光，但质子都带正电，会互相推开。按太阳中心约 1500 万度的温度，几乎没有质子跑得够快，能硬撞到一起。量子力学允许质子以很小的机会直接“穿过”这道阻碍，叫作隧穿。太阳里的质子极多，机会虽小，加起来也足够让它发光几十亿年。",
    source: "杜克大学物理讲义 Introductory Physics III，§3.7；斯坦福太阳中心，Qfusion",
    tags: ["量子隧穿", "核聚变"],
    url: "/universe-physics/knowledge-base/前沿物理--核聚变与恒星能源",
  },
  {
    id: "magnetar-field-strength",
    title: "磁星的磁场，能把原子拉成细长的针",
    detail:
      "磁星是磁场特别强的中子星。表面的磁场通常有一百亿到一千亿特斯拉，而医院的核磁共振仪一般是 1.5 到 3 特斯拉。在这样强的磁场里，电子很难横着运动，只能沿磁场方向来回，所以原子不再是圆球，会变成细长的形状。",
    source: "Harding & Lai, Reports on Progress in Physics 69 (2006): 2631–2708",
    tags: ["磁星", "磁场", "中子星"],
    url: "/cosmology/knowledge-base/致密天体--magnetars",
  },
  {
    id: "gps-relativity-correction",
    title: "GPS 卫星的钟，在地面上就故意调慢了一点",
    detail:
      "卫星上的钟到了太空，会比地面的钟每天快约 38 微秒，这是相对论预言的。工程师因此把钟的频率从 10.23 兆赫预先调低约百亿分之四点五，让它上天以后正好合拍。如果不管这件事，光走的距离每天会算错约 11 公里。",
    source:
      "Ashby, “Relativity in the Global Positioning System”, Living Reviews in Relativity 6 (2003): 1",
    tags: ["相对论", "GPS", "时间膨胀"],
    url: "/universe-physics/knowledge-base/相对论--引力红移与引力时间膨胀",
  },
  {
    id: "cherenkov-blue-glow",
    title: "核反应堆的水池为什么会发蓝光？",
    detail:
      "光在水里只有真空中约四分之三的速度。反应堆放出的电子非常快，在水里能跑得比光还快，于是激起一圈蓝光，就像超音速飞机激起音爆。相对论说的是没有东西能超过真空中的光速，所以这并不违反它。发现它的切伦科夫等三人获得 1958 年诺贝尔物理学奖。",
    source: "NobelPrize.org, The Nobel Prize in Physics 1958 (Cherenkov, Frank & Tamm)",
    tags: ["切伦科夫辐射", "核反应堆", "相对论"],
    url: "/cosmology/knowledge-base/宇宙学观测--中微子探测器",
  },
  {
    id: "casimir-effect-vacuum-force",
    title: "真空里两块不带电的金属，也会互相吸引",
    detail:
      "1948 年，荷兰物理学家卡西米尔算出，两块靠得极近的金属板之间会出现微小的吸引力，来源是量子理论里电磁场无法完全消除的起伏。1997 年，拉莫罗用一块平板和一个镀金球面测到了这种力，距离不到千分之几毫米，结果与理论相差约 5%。",
    source: "Lamoreaux, Physical Review Letters 78 (1997): 5–8",
    tags: ["卡西米尔效应", "量子真空", "零点能"],
    url: "/universe-physics/knowledge-base/量子物理--卡西米尔效应与真空能",
  },
  {
    id: "solar-energy-100000-years",
    title: "今天的阳光，能量是太阳中心很久以前产生的",
    detail:
      "光从太阳表面到地球只要约 8 分钟。可是在太阳内部，物质非常密，光走不到一毫米就会被挡住，再朝随便一个方向出发。能量要这样一步步挪到外层。1992 年的一项计算认为，大约需要 17 万年。中途光被反复吸收和重新放出，所以最后出来的光，和中心产生的早已不同。",
    source:
      "Mitalas & Sills, “On the Photon Diffusion Time Scale for the Sun”, Astrophysical Journal 401 (1992): 759",
    tags: ["太阳", "光子", "核聚变"],
    url: "/universe-physics/knowledge-base/前沿物理--核聚变与恒星能源",
  },
  {
    id: "solar-neutrinos-fingernail",
    title: "每秒有六百多亿个太阳中微子穿过你的指甲",
    detail:
      "太阳中心的核反应会放出中微子，这种粒子几乎不和别的东西发生作用。到了地球，每平方厘米每秒仍有六百多亿个穿过。晚上也一样，它们从地球另一面进来，穿过整个地球，再穿过你的身体。科学家要用几万吨水的探测器，一天才能抓到十几个。",
    source: "Bahcall & Pinsonneault, Physical Review Letters 92 (2004): 121301",
    tags: ["中微子", "太阳", "粒子物理"],
    url: "/universe-physics/knowledge-base/粒子物理--neutrino-physics",
  },
  {
    id: "oh-my-god-particle",
    title: "一个微小的粒子，带着一颗快速棒球的能量",
    detail:
      "1991 年 10 月，美国犹他州的“蝇眼”探测器记录到一个宇宙射线粒子，能量约 51 焦耳，相当于时速约 100 公里的棒球。棒球由无数原子组成，它却只是一个原子核或质子。研究者惊讶地叫它“我的天啊粒子”。它从哪里来，至今没有答案。",
    source: "Bird et al., Astrophysical Journal 441 (1995): 144–150",
    tags: ["宇宙射线", "高能粒子", "粒子物理"],
    url: "/cosmology/knowledge-base/宇宙射线",
  },
  {
    id: "ligo-proton-sensitivity",
    title: "引力波经过时，四公里长的管子只变了一点点",
    detail:
      "2015 年，LIGO 第一次探测到引力波。它有两条各 4 公里长的臂，引力波让臂长变化约 4×10⁻¹⁸ 米，只有一个质子直径的几百分之一。仪器让激光在两条臂里来回反射，再比较两束光，才看出了差别。引起这次波动的，是十几亿光年外两个黑洞的合并。",
    source: "LIGO Scientific Collaboration, Physical Review Letters 116 (2016): 061102",
    tags: ["引力波", "LIGO", "黑洞"],
    url: "/cosmology/knowledge-base/多信使天文学--gravitational-wave-detectors-ligo-lisa",
  },
  {
    id: "spaghettification",
    title: "掉进小黑洞，人会先被拉成面条",
    detail:
      "离黑洞越近，引力越强。如果脚朝下掉进几倍太阳质量的黑洞，脚受到的引力会比头大得多，身体还没到边界就被拉长，物理学家管这叫“意大利面化”。几十亿倍太阳质量的黑洞反而温和，因为边界离中心很远，人穿过边界时，身体两端的差别很小。",
    source: "Misner, Thorne & Wheeler, Gravitation (W. H. Freeman, 1973), §32.6",
    tags: ["黑洞", "潮汐力", "广义相对论"],
    url: "/universe-physics/knowledge-base/相对论--黑洞",
  },
  {
    id: "hawking-radiation-temperature",
    title: "黑洞越小，温度反而越高",
    detail:
      "1974 年，霍金从理论上推出，黑洞会发出微弱的热辐射，慢慢失去质量。质量越小，温度越高，消失得越快。太阳那么重的黑洞只有约 0.00000006 开，要约 2×10⁶⁷ 年才会消失，而宇宙到现在才约 1.4×10¹⁰ 年。这种辐射太弱，还没有人从天上的黑洞测到过。",
    source: "Hawking, Nature 248 (1974): 30–31; Page, Physical Review D 13 (1976): 198–206",
    tags: ["霍金辐射", "黑洞蒸发", "热力学"],
    url: "/cosmology/knowledge-base/黑洞热力学与霍金辐射",
  },
  {
    id: "proton-mass-mostly-gluons",
    title: "三个夸克的质量，只占质子的百分之一左右",
    detail:
      "质子里有三个夸克，把它们本身的质量加起来，只有质子的约 1%。其余的来自夸克高速运动的能量，以及把夸克粘在一起的胶子场的能量。按照 E=mc²，能量也表现为质量。所以，你体重的绝大部分，都是这些微小粒子内部的能量。",
    source: "Yang et al., Physical Review Letters 121 (2018): 212001",
    tags: ["质子", "胶子", "量子色动力学"],
    url: "/universe-physics/knowledge-base/粒子物理--quantum-chromodynamics",
  },
  {
    id: "supernova-1987a-neutrinos",
    title: "超新星还没变亮，地下的探测器先收到了消息",
    detail:
      "1987 年 2 月 23 日，日本和美国地下的探测器在十几秒内，分别记录到 11 个和 8 个中微子。几小时后，天文学家才看到大麦哲伦云里一颗恒星爆炸变亮。中微子从恒星中心直接穿出来，光却要等爆炸的冲击波到达表面。这是人类第一次收到太阳系外某个天体发来的中微子。",
    source:
      "Hirata et al., Physical Review Letters 58 (1987): 1490–1493; Bionta et al., Physical Review Letters 58 (1987): 1494–1496",
    tags: ["超新星", "中微子", "中微子天文学"],
    url: "/cosmology/knowledge-base/多信使天文学--sn1987a-neutrinos-before-visible-light",
  },
  {
    id: "bose-einstein-coldest-lab",
    title: "人类造出的最低温度，出现在空间站里",
    detail:
      "2026 年 11 月，中国研究者报告，天宫空间站里的约两万个铷原子，等效温度降到了约 9.7 皮开，也就是比绝对零度只高千亿分之一度左右。这时原子会挤进同一个量子状态，像一个整体那样行动。空间站里没有明显的重力，原子不会很快掉落，可以观察得更久。",
    source: "“Quantum gases below 10 picokelvin in space”, Science (November 2026)",
    tags: ["玻色-爱因斯坦凝聚", "绝对零度", "量子物理"],
    url: "/universe-physics/knowledge-base/凝聚态物理--bose-einstein-condensate",
  },
  {
    id: "vacuum-energy-catastrophe",
    title: "真空能量的估算值，可能大了约 10¹²⁰ 倍",
    detail:
      "量子理论认为，真空里仍有能量。用一种简单的办法估算，把一直到极小尺度的起伏都加起来，得到的数比天文观测允许的大约 120 个数量级，也就是 1 后面跟 120 个零。估算的方法本身也有争论，但为什么实际的值这么小，物理学家还说不清楚。",
    source:
      "Weinberg, “The cosmological constant problem”, Reviews of Modern Physics 61 (1989): 1–23",
    tags: ["真空能量", "暗能量", "宇宙学常数问题"],
    url: "/cosmology/knowledge-base/宇宙学基础--宇宙学常数问题",
  },
  {
    id: "light-slows-in-matter",
    title: "光在玻璃里为什么会变慢？",
    detail:
      "普通玻璃的折射率约为 1.5，光波在里面前进的速度约为真空中的三分之二。常见的说法是原子把光吸收后再放出，耽误了时间，这样讲不准确。实际情况是，光让玻璃里的电子跟着振动，电子又发出新的光波。新波和原来的波叠加起来，合成的波就走得慢了。",
    source: "费曼《费曼物理学讲义》第二卷第 32 章，致密材料的折射率",
    tags: ["折射率", "光速", "量子光学"],
    url: "/universe-physics/knowledge-base/光学--geometric-optics-and-lenses",
  },
  {
    id: "hourglass-steady-flow",
    title: "沙漏上面的沙越来越少，流速却几乎不变",
    detail:
      "水桶底下开个洞，水越浅，流得越慢。沙子却不同：沙粒互相挤压，把一部分重量传给了侧壁，孔口附近的沙粒几乎“感觉不到”上面还剩多少。所以流速主要由孔的大小和沙粒的大小决定。正因为这样，沙漏才能用来计时。1961 年，贝弗洛等人给出了估算流量的公式。",
    source: "Beverloo, Leniger & van de Velde, Chemical Engineering Science 15 (1961): 260–269",
    tags: ["沙漏", "颗粒物质", "计时"],
    url: "/universe-physics/knowledge-base/经典物理--why-an-hourglass-runs-at-a-steady-rate",
  },
  {
    id: "riderless-bicycle-self-stable",
    title: "没人骑的自行车，跑起来也能自己不倒",
    detail:
      "把自行车推出去，只要速度合适，它能自己走好一段。人们常说这是因为车轮像陀螺，或者前轮接地点在转向轴后面。2011 年，研究者造了一辆小车，把这两种作用都去掉，它在约每秒 2.3 米以上仍能自己扶正。可见重量怎样分布也很重要：车往哪边倒，车把就往哪边转。",
    source: "Kooijman et al., Science 332 (2011): 339–342",
    tags: ["自行车", "稳定性", "力学"],
    url: "/universe-physics/knowledge-base/经典物理--how-a-riderless-bicycle-can-right-itself",
  },
  {
    id: "stone-skipping-twenty-degrees",
    title: "打水漂的最佳角度，大约是 20 度",
    detail:
      "2004 年，三位法国研究者用机器把旋转的铝盘射向水面，再用高速摄影机观察。他们发现，圆盘与水面夹角约为 20 度时，最容易弹起来，需要的速度也最低。圆盘压开水面，水把它往上推；旋转则让圆盘保持姿势，不会翻倒。",
    source:
      "Clanet, Hersen & Bocquet, “Secrets of successful stone-skipping”, Nature 427 (2004): 29",
    tags: ["打水漂", "流体", "实验"],
    url: "/universe-physics/knowledge-base/经典物理--why-a-flat-stone-bounces-off-water",
  },
  {
    id: "party-for-time-travellers",
    title: "霍金为时间旅行者办了一场酒会，没有人来",
    detail:
      "2009 年 6 月 28 日，霍金准备好香槟和点心，坐着等了一晚。酒会结束以后，他才寄出请柬。如果将来有人能回到过去，看到请柬就可以赶来。没有人出现，他开玩笑说，这是实验证据。去未来却不违反物理，宇航员每次回来都年轻了一点点。",
    source: "Hawking, Into the Universe with Stephen Hawking (Discovery Channel, 2010)",
    tags: ["时间旅行", "霍金", "相对论"],
    url: "/universe-physics/knowledge-base/相对论--时间旅行",
  },
  {
    id: "wing-air-does-not-meet-again",
    title: "机翼上下的空气，并不会同时到达后沿",
    detail:
      "许多书说，机翼上面的路比较长，空气要赶上下面的，所以走得快。在风洞里放进一阵阵的烟，就会发现上面的空气不但赶上了，还远远跑到了前面，再也没有会合。飞机能飞，是因为机翼把空气推向下方，空气便把机翼托起来。",
    source: "Babinsky, “How do wings work?”, Physics Education 38 (2003): 497–503",
    tags: ["飞机", "升力", "误传"],
    url: "/universe-physics/knowledge-base/经典物理--why-airplanes-fly",
  },
];
