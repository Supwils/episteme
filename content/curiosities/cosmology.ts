import type { Curiosity } from "@/lib/curiosities";

export const COSMOLOGY_CURIOSITIES: Curiosity[] = [
  {
    id: "stars-vs-sand",
    title: "天上的恒星，可能比全世界沙滩的沙粒还多",
    detail:
      "欧洲空间局粗略估计，宇宙里能观测到的范围内约有 10²² 到 10²⁴ 颗恒星，也就是 1 后面跟 22 到 24 个零。沙滩上的沙粒没人数过，各种估算从 10¹⁸ 到 10²¹ 多都有。两个数都很粗糙，但多数算法得到的恒星更多。",
    source: "European Space Agency, “How many stars are there in the Universe?”",
    tags: ["恒星", "尺度"],
  },
  {
    id: "tv-static-big-bang",
    title: "老电视的雪花点里，有一点点来自大爆炸",
    detail:
      "以前的电视调到没有节目的频道，屏幕上会出现跳动的雪花。它主要是电路和周围环境的杂音，其中大约百分之一或更少，来自宇宙大爆炸留下的微波。1964 年，彭齐亚斯和威尔逊用天线也收到了这种怎样都去不掉的杂音，后来因此获得诺贝尔奖。",
    source: "Penzias & Wilson, Astrophysical Journal 142 (1965): 419–421",
    tags: ["CMB", "大爆炸"],
    url: "/cosmology/knowledge-base/宇宙学观测--霍尔姆德尔喇叭天线",
  },
  {
    id: "nearest-black-hole-gaia-bh21",
    title: "离我们最近的黑洞，2026 年 12 月换了一个",
    detail:
      "盖亚卫星发现，一颗白矮星在绕着看不见的东西转圈，那里藏着一个约十倍太阳质量的黑洞，离我们约 650 光年。它叫 Gaia BH21，比从前的纪录更近。它很安静，不吞吃气体，也不发光，只能从伙伴的移动看出来。同一批数据里一共有 23 个新黑洞。",
    source: "ESA, Gaia DR4: Black holes (December 2026); Gaia Collaboration, Mazeh et al. (2026)",
    tags: ["黑洞", "盖亚卫星"],
    url: "/cosmology/frontier/gaia-dr4-wobbling-stars",
  },
  {
    id: "bepicolombo-eight-years-to-mercury",
    title: "水星离得不远，飞船却走了八年",
    detail:
      "贝皮科伦坡号 2018 年出发，2026 年 11 月 21 日才进入环绕水星的轨道。难处不在距离，在于刹车：朝太阳落下去时，飞船会越来越快。它先后借助地球、金星和水星的引力减速，才慢到能被水星留住。12 月，它分成了两个探测器，各绕各的圈。",
    source: "ESA, Latest updates: BepiColombo's arrival at Mercury (23 December 2026)",
    tags: ["水星", "太空探测"],
    url: "/cosmology/knowledge-base/太阳系--terrestrial-planets",
  },
  {
    id: "andromeda-collision",
    title: "银河系会不会撞上仙女座星系？算出来的机会从一半到九成",
    detail:
      "仙女座星系正以每秒约 110 公里靠近我们。2012 年的研究认为，约 40 亿年后两者几乎一定相撞。2025 年，另一组研究者把附近两个较小星系也算进去，结果是一百亿年内只有约一半的机会合并。2026 年又有一组用校正过的速度重新计算，得到约九成。关键在仙女座向旁边移动的速度，它极难测准。即使相撞，恒星之间非常空旷，也很少会直接碰上。",
    source:
      "Sawala et al., “No certainty of a Milky Way–Andromeda collision”, Nature Astronomy (2025); Wu et al., arXiv:2603.22863 (2026); van der Marel et al., Astrophysical Journal 753 (2012): 9",
    tags: ["仙女座", "星系并合"],
    url: "/cosmology/knowledge-base/星系天文学--milky-way-structure",
  },
  {
    id: "observable-universe-larger-than-age",
    title: "宇宙 138 亿岁，为什么能看到 465 亿光年远？",
    detail:
      "光走了 138 亿年，照理最远只能来自 138 亿光年外。可是在光赶路的时候，宇宙一直在膨胀，当初发光的地方已经被带到更远处，今天离我们约 465 亿光年。向四面八方都能看这么远，所以我们能观测的范围，直径约 930 亿光年。",
    source:
      "Davis & Lineweaver, Publications of the Astronomical Society of Australia 21 (2004): 97–109",
    tags: ["可观测宇宙", "宇宙膨胀", "共动距离"],
    url: "/cosmology/knowledge-base/宇宙学基础--宇宙学原理与可观测宇宙",
  },
  {
    id: "distant-galaxies-faster-than-light",
    title: "有些星系远离我们的速度超过光速，却仍能看见",
    detail:
      "空间在膨胀，离得越远的星系，远离得越快。红移大于约 1.5 的星系，远离我们的速度已经超过光速。相对论限制的是物体穿过空间的速度，这里是空间本身在变大，所以并不冲突。望远镜已经拍到许多这样的星系，因为它们很久以前发出的光，后来慢慢进入了我们能收到的范围。",
    source:
      "Davis & Lineweaver, Publications of the Astronomical Society of Australia 21 (2004): 97–109",
    tags: ["宇宙膨胀", "超光速退行", "哈勃定律"],
    url: "/cosmology/knowledge-base/宇宙学基础--共动距离与宇宙学红移",
  },
  {
    id: "dark-energy-dominates",
    title: "恒星、行星和你，只占宇宙的约百分之五",
    detail:
      "普朗克卫星的测量表明，由原子构成的普通物质只占今天宇宙总能量的约 5%。约 27% 是暗物质，它有引力，却不发光。剩下约 68% 叫暗能量，它使宇宙膨胀得越来越快。后两种究竟是什么，科学家还不知道，只能从它们对星系和光的影响来推断。",
    source: "Planck Collaboration, Astronomy & Astrophysics 641 (2020): A6",
    tags: ["暗能量", "暗物质", "宇宙组成"],
    url: "/cosmology/knowledge-base/宇宙学基础--暗能量与状态方程",
  },
  {
    id: "hubble-tension-crisis",
    title: "宇宙膨胀得多快？两把尺子给出两个答案",
    detail:
      "从大爆炸留下的微波推算，膨胀速度约为 67；从附近的恒星和超新星一级一级量过去，约为 73，单位都是千米每秒每百万秒差距。两边标出的误差都只有 1 左右，所以这个差别很难说是碰巧。是哪一步测量有问题，还是理论少了什么，目前没有定论。",
    source:
      "Riess et al., Astrophysical Journal Letters 934 (2022): L7; Planck Collaboration, Astronomy & Astrophysics 641 (2020): A6",
    tags: ["哈勃常数", "哈勃张力", "暗能量"],
    url: "/cosmology/knowledge-base/宇宙学基础--哈勃张力",
  },
  {
    id: "universe-flat",
    title: "在最大的尺度上，宇宙几乎是平的",
    detail:
      "在地球表面画一个很大的三角形，三个角加起来会超过 180 度，因为地面是弯的。空间也可能这样弯曲。天文学家用宇宙最早的光来检查，发现大尺度上的空间非常接近平直，与完全平直相差不超过千分之几。为什么这么平，常见的解释是宇宙早期有过一次极快的膨胀。",
    source: "Planck Collaboration, Astronomy & Astrophysics 641 (2020): A6",
    tags: ["宇宙几何", "平直宇宙", "精细调节"],
    url: "/cosmology/knowledge-base/宇宙学基础--临界密度与宇宙几何",
  },
  {
    id: "boomerang-nebula-coldest",
    title: "自然界已知最冷的地方，是一团喷出的气体",
    detail:
      "宇宙空间到处有大爆炸留下的余热，温度约 2.7 开。约 5000 光年外的回力棒星云却只有约 1 开。它中间有一颗快要死去的恒星，正在高速喷出气体。气体迅速膨胀时会变冷，就像喷雾罐用久了会发凉，于是比周围的太空还要冷。",
    source: "Sahai & Nyman, Astrophysical Journal 487 (1997): L155–L159; NASA/JPL (2013)",
    tags: ["回力棒星云", "极低温", "行星状星云"],
  },
  {
    id: "quasar-water-reservoir",
    title: "一片遥远的水汽，相当于 140 万亿个地球海洋",
    detail:
      "2011 年，两组天文学家在一个类星体周围找到大量水蒸气。类星体的中心是一个正在吞食气体的巨大黑洞。水汽分布在几百光年的范围里，总量约为地球海水的 140 万亿倍。它的光走了 120 亿年才到地球，说明宇宙还很年轻时就已经有许多水了。",
    source: "Bradford et al., Astrophysical Journal Letters 741 (2011): L37; NASA/JPL (2011)",
    tags: ["类星体", "水分子", "星际介质"],
  },
  {
    id: "voyager-one-light-day",
    title: "旅行者 1 号离我们已有一光天远",
    detail:
      "旅行者 1 号 1977 年发射。2026 年 11 月 18 日，它离地球约 259 亿公里，成为第一个到达一光天之外的人造物体。地面发一条指令，24 小时后它才收到，再过 24 小时才能等来回答。即使这样，按它现在的速度，走完到最近恒星的路程仍要七万多年。",
    source:
      "NASA/JPL, “NASA's Voyager 1 Makes History Reaching One Light-Day From Earth” (19 November 2026)",
    tags: ["旅行者号", "星际探测", "太空探索"],
  },
  {
    id: "largest-structure-universe",
    title: "宇宙里最大的结构，可能根本不存在",
    detail:
      "2013 年前后，研究者发现许多伽马射线暴集中在天空的一片区域，推测那里有一道长约 100 亿光年的星系长城。这么大的结构很难用现有理论解释。但伽马射线暴的数量很少，2020 年有人重新计算，认为它们可能只是碰巧聚在一起。双方还在争论，需要更多数据。",
    source:
      "Horváth, Hakkila & Bagoly, Astronomy & Astrophysics 561 (2014): L12; Christian, Monthly Notices of the Royal Astronomical Society 495 (2020)",
    tags: ["宇宙大尺度结构", "超星系团", "宇宙学"],
    url: "/cosmology/knowledge-base/宇宙学基础--宇宙网与纤维状结构",
  },
  {
    id: "gravitational-wave-black-holes-1-3-billion",
    title: "两个黑洞相撞，把三个太阳的质量变成了波动",
    detail:
      "2015 年 9 月 14 日，LIGO 收到一个只有约 0.2 秒的信号。它来自十几亿光年外，两个约 36 倍和 29 倍太阳质量的黑洞合并成了一个。合并前后相差约 3 个太阳质量，全部变成了引力波的能量。最强的一刻，功率比可观测宇宙中所有恒星发光加起来还大。",
    source: "LIGO Scientific Collaboration, Physical Review Letters 116 (2016): 061102",
    tags: ["引力波", "黑洞并合", "LIGO"],
    url: "/cosmology/knowledge-base/多信使天文学--gw150914",
  },
  {
    id: "cmb-everywhere-ancient",
    title: "最古老的光，是宇宙 38 万岁时发出的",
    detail:
      "宇宙刚诞生时又热又密，光不断撞上电子，走不远，像在浓雾里一样。大约 38 万年后，温度降到约 3000 度，电子和原子核结合成原子，光终于能自由前进。这些光走了约 138 亿年，波长随宇宙膨胀拉长了一千多倍，今天在天空的每个方向都能收到，是一种微波。",
    source: "Fixsen, Astrophysical Journal 707 (2009): 916–920; Planck Collaboration (2020)",
    tags: ["CMB", "宇宙微波背景", "复合时期"],
    url: "/cosmology/knowledge-base/宇宙微波背景",
  },
  {
    id: "dark-matter-invisible-but-real",
    title: "星系转得太快，说明里面有看不见的东西",
    detail:
      "1970 年，鲁宾和福特测量仙女座星系，发现外围的气体转得和里面差不多快。按看得见的恒星计算，那里的引力拉不住它们。许多星系都是这样。多数天文学家因此认为，还有一种不发光的暗物质，总量约为普通物质的五倍。它由什么构成，至今没有找到。",
    source: "Rubin & Ford, Astrophysical Journal 159 (1970): 379–403; Planck Collaboration (2020)",
    tags: ["暗物质", "星系旋转曲线", "宇宙学"],
    url: "/universe-physics/knowledge-base/前沿物理--暗物质",
  },
  {
    id: "universe-oldest-star",
    title: "有颗恒星一度被算得比宇宙还老",
    detail:
      "HD 140283 离我们约 200 光年，外号“玛土撒拉星”。2013 年，天文学家算出它约 145 亿岁，误差 8 亿年，看起来超过了 138 亿岁的宇宙。后来有了更准的距离和成分数据，2021 年和 2024 年的计算都降到约 120 亿岁。它仍是已知最古老的恒星之一。",
    source:
      "Bond et al., Astrophysical Journal Letters 765 (2013): L12; Tang & Joyce, Research Notes of the AAS 5 (2021): 117",
    tags: ["古老恒星", "宇宙年龄", "恒星演化"],
    url: "/cosmology/knowledge-base/宇宙学基础--宇宙的年龄测定",
  },
  {
    id: "universe-mostly-unreachable",
    title: "就算现在以光速出发，多数星系也永远到不了",
    detail:
      "宇宙膨胀得越来越快。今天离我们超过约 160 亿光年的星系，我们现在发出的光永远追不上；它们现在发出的光，也永远到不了这里。我们能看到的范围半径约 465 亿光年，按体积算，还能到达的部分不到百分之五。我们看见的，是它们很久以前的样子。",
    source:
      "Lineweaver & Davis, “Misconceptions about the Big Bang”, Scientific American (March 2005)",
    tags: ["宇宙地平线", "宇宙膨胀", "可达性"],
    url: "/cosmology/knowledge-base/宇宙学基础--宇宙学原理与可观测宇宙",
  },
  {
    id: "earth-water-older-than-sun",
    title: "你喝的水，有一部分可能比太阳还老",
    detail:
      "猎户座里有一颗年轻恒星 V883 Ori，周围的气体和尘埃正在形成行星。2023 年，研究者测量了那里的水，发现较重的氢所占的比例，与孕育恒星的冰冷云团相近，也与彗星相近。这说明水可以在恒星出生以前形成，再原样传给行星。地球上的一部分水很可能也是这样来的。",
    source: "Tobin et al., Nature 615 (2023): 227–230",
    tags: ["地球水", "星际介质", "太阳系起源"],
    url: "/cosmology/knowledge-base/太阳系--comets",
  },
  {
    id: "refsdal-supernova-seen-again",
    title: "同一颗恒星的爆炸，天文学家等来了第二次",
    detail:
      "2014 年 11 月，哈勃望远镜拍到一颗遥远的超新星，光线被前面星系团的引力弯折，出现了四个像。天文学家算出，还有一束光走的路更长，会在另一个位置再次出现。2015 年底，它果然在预报的地方亮了起来，比第一次晚了约 376 天。",
    source:
      "Kelly et al., Astrophysical Journal Letters 819 (2016): L8; Kelly et al., Astrophysical Journal 948 (2023): 93",
    tags: ["引力透镜", "超新星", "预报"],
    url: "/cosmology/knowledge-base/宇宙学观测--refsdal-supernova-and-two-discovery-dates",
  },
  {
    id: "chariklo-small-body-with-rings",
    title: "直径两百多公里的小天体，也有光环",
    detail:
      "2013 年 6 月，天文学家等着小天体 Chariklo 从一颗恒星前面经过，想测出它的大小。星光在它挡住恒星之前和之后，都多闪了两下。原来它有两道很细的环，离中心约 391 公里和 405 公里。这是人们第一次在行星以外的天体上发现光环。",
    source:
      "Braga-Ribas et al., “A ring system detected around the Centaur (10199) Chariklo”, Nature 508 (2014): 72–75",
    tags: ["太阳系", "光环", "掩星"],
    url: "/cosmology/knowledge-base/太阳系--chariklo-rings-in-two-dips",
  },
  {
    id: "51-pegasi-b-four-day-year",
    title: "有一颗行星，一年只有四天多",
    detail:
      "1995 年，梅厄和奎洛兹发现飞马座 51 这颗恒星在轻轻摇晃，每 4.23 天重复一次。原因是有一颗大小接近木星的行星在贴近它转动。太阳系里，水星最快也要 88 天才转一圈，当时的理论没有想到大行星会离恒星这么近。两人因此获得 2019 年诺贝尔物理学奖。",
    source:
      "Mayor & Queloz, “A Jupiter-mass companion to a solar-type star”, Nature 378 (1995): 355–359",
    tags: ["系外行星", "热木星", "视向速度"],
    url: "/cosmology/knowledge-base/系外行星--51-pegasi-b-1995",
  },
  {
    id: "artemis-ii-farthest-humans",
    title: "离地球最远的人，2026 年换成了这四位",
    detail:
      "2026 年 4 月 6 日，阿耳忒弥斯 2 号的四名航天员绕到月球背后，离地球约 40.7 万公里。上一个纪录是 1970 年留下的：阿波罗 13 号途中出了故障，只好绕过月球回家，却因此飞到约 40.0 万公里。阿耳忒弥斯 2 号没有登月，它的任务是检验飞船能不能让人安全往返。",
    source:
      "NASA, “Artemis II Astronauts Back in Houston” (11 April 2026); Al Jazeera (6 April 2026)",
    tags: ["载人航天", "月球"],
    url: "/cosmology/knowledge-base/太空探索--moon-to-mars-architecture",
  },
  {
    id: "tianwen-2-quasi-moon-sample",
    title: "一颗陪着地球绕太阳的小石头，被取走了一点",
    detail:
      "小行星 2016 HO3 只有二十米左右，绕着太阳转，却总在地球附近徘徊。2026 年 12 月 5 日，天问二号碰到它的表面，取走了第一份样本。有人猜它是从月球背面撞出来的碎块，也有人认为它来自小行星带。样本预计 2027 年底以前送回地球，到时就能查一查它的身世。",
    source: "The Planetary Society (8 December 2026); Scientific American (11 June 2026)",
    tags: ["小行星", "天问二号", "采样返回"],
    url: "/cosmology/knowledge-base/太阳系--asteroid-belt",
  },
  {
    id: "ed138-hidden-in-1954-plates",
    title: "它在 1954 年就被拍到了，七十二年后才有人认出来",
    detail:
      "2026 年 10 月，鲁宾天文台公布了一颗可能的矮行星 2026 ED138，直径估计在 635 到 1590 公里之间，比冥王星的平均位置还远。研究者回头翻查旧照片，在 1954 年的底片上就找到了它。它一直混在银河密集的恒星中间，看上去只是又一个小光点。",
    source: "Murtagh et al., arXiv:2611.02371 (2026)",
    tags: ["矮行星", "海王星外天体", "鲁宾天文台"],
    url: "/cosmology/knowledge-base/太阳系--kuiper-belt-oort-cloud",
  },
  {
    id: "s301-fastest-star",
    title: "有颗恒星每秒跑两万五千公里",
    detail:
      "恒星 S301 绕着银河系中心的黑洞转，8.7 年一圈。最近的时候，它离黑洞只有日地距离的 12 倍，速度超过光速的 8%，是银河系里已知最快的恒星。黑洞自转会拖着周围的空间一起转，使它的轨道慢慢偏移。天文学家正等它 2031 年再次靠近，想借它测出黑洞转得多快。",
    source: "ESO press release eso2612 (19 August 2026); Nature, doi:10.1038/s41586-026-10894-w",
    tags: ["黑洞", "银河系中心", "恒星"],
    url: "/cosmology/knowledge-base/致密天体--s2-extra-redshift-near-the-galactic-black-hole",
  },
  {
    id: "first-sugar-between-the-stars",
    title: "银河系中心附近的云里，找到了一种糖",
    detail:
      "2026 年，天文学家用两台射电望远镜观测银河系中心附近的一团气体尘埃，认出了赤藓酮糖的 12 条谱线。这是第一次在恒星之间的空间直接找到糖。地球上的树莓里也有它，有些美黑产品也用它。它可能是在尘埃表面的冰里慢慢形成的。",
    source:
      "Jiménez-Serra et al., “Detection of a four-carbon sugar in interstellar space”, Nature Astronomy 10 (2026): 1353–1363",
    tags: ["星际分子", "糖", "射电望远镜"],
    url: "/life-science/knowledge-base/当代议题--生命起源研究",
  },
];
