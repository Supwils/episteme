import type { Curiosity } from "@/lib/curiosities";

export const CHEMISTRY_CURIOSITIES: Curiosity[] = [
  {
    id: "soai-reaction-picks-a-hand",
    title: "有一种化学反应，会自己选定左手或右手",
    detail:
      "许多分子像手一样分左右，普通反应得到的总是各一半。日本化学家硤合宪三做出了一种反应：产物会帮助制造更多的自己，开始时碰巧多出的几个分子，最后能占到 99.99%。重做一次，也许轮到另一只手获胜。它得到了 2026 年的诺贝尔化学奖。",
    source: "Nobel Prize in Chemistry 2026: Popular information, NobelPrize.org",
    tags: ["手性", "自催化"],
    url: "/chemistry/frontier/how-chemistry-chose-one-hand",
  },
  {
    id: "kekule-benzene-not-a-snake-dream",
    title: "梦见蛇咬尾巴的故事，比苯环论文晚了 25 年",
    detail:
      "据说凯库勒梦见一条蛇咬住自己的尾巴，于是想到苯分子是一个环。他 1865 年发表论文时没有提到梦，到 1890 年的纪念会上才讲出来。论文里的理由很实在：六个碳连成一圈，就能解释为什么换掉苯上一个氢只得到一种产物，换掉两个氢正好得到三种。",
    source:
      "Kekulé, “Sur la constitution des substances aromatiques”, Bulletin de la Société Chimique de Paris (1865)",
    tags: ["凯库勒", "苯", "结构"],
    url: "/chemistry/milestones/kekule-1865-benzene",
  },
  {
    id: "mendeleev-corrected-gallium-density",
    title: "门捷列夫没见过镓，却说发现者量错了密度",
    detail:
      "门捷列夫排元素周期表时，在铝的下面留了一个空位，预言那里有一种未知元素，密度约 5.9。1875 年，法国人布瓦博德朗发现了镓，量得密度约 4.7。门捷列夫写信说，应该接近 5.9，请再量一次。布瓦博德朗提纯后重新测量，结果果然是约 5.9。",
    source:
      "Mendeleev, Journal of the Russian Chemical Society (1869); Lecoq de Boisbaudran, Comptes Rendus (1875)",
    tags: ["门捷列夫", "镓", "周期律"],
    url: "/chemistry/milestones/mendeleev-periodic-law",
  },
  {
    id: "noble-gases-not-absolutely-inert",
    title: "“惰性气体”也会发生化学反应",
    detail:
      "氦、氖、氩、氪、氙、氡曾被认为不会和任何东西反应，所以叫惰性气体。1962 年，巴特利特让氙与一种极强的氧化剂相遇，得到了黄色固体。后来人们又做出许多氙和氪的化合物。它们也叫稀有气体，但氩并不稀有，占干燥空气的约 0.93%，是二氧化碳的二十多倍。",
    source: "Bartlett, “Xenon hexafluoroplatinate(V)”, Proceedings of the Chemical Society (1962)",
    tags: ["稀有气体", "氙", "化学键"],
    url: "/chemistry/substances/noble-gases",
  },
  {
    id: "cfc-ozone-industrial-accident-not-cabal",
    title: "太稳定的制冷剂，反而破坏了臭氧层",
    detail:
      "氟利昂无毒、不易燃，在地面附近几乎不反应，冰箱和喷雾罐曾大量使用。正因为稳定，它能一直飘到十几公里以上的平流层。1974 年，莫利纳和罗兰指出，那里的紫外线会把它打碎，放出氯原子；一个氯原子可以破坏成千上万个臭氧分子。1987 年起，各国开始共同限制它。",
    source: "Molina & Rowland, Nature 249: 810–812 (1974)",
    tags: ["臭氧层", "氟利昂", "催化"],
    url: "/chemistry/milestones/rowland-molina-ozone-cfcs",
  },
  {
    id: "pasteur-tweezers-1848-tartaric",
    title: "25 岁的巴斯德，用镊子分出了左右两种晶体",
    detail:
      "有一种酒石酸盐，溶液不会让偏振光转动。巴斯德在放大镜下发现，它的晶体有两种，形状像左手和右手，互为镜像。1848 年，他用镊子一粒一粒分成两堆，分别溶进水里：一份让偏振光向右转，另一份向左转。混在一起时，两种作用正好抵消。",
    source: "Pasteur, Comptes Rendus de l’Académie des Sciences (1848)",
    tags: ["巴斯德", "手性", "酒石酸"],
    url: "/chemistry/milestones/pasteur-1848-tartaric",
  },
  {
    id: "chirality-thalidomide-not-a-simple-left-right",
    title: "只留下“好”的一半分子，也救不了反应停",
    detail:
      "二十世纪五六十年代，孕妇服用反应停后，许多婴儿出生时四肢残缺。这种药的分子有左手型和右手型两种，常有人说只要去掉有害的一种就安全了。1995 年的研究发现，在人的血液里，两种会在几小时内互相转变，单独服用一种也会变出另一种。",
    source: "Eriksson et al., Chirality 7 (1995): 44–52",
    tags: ["手性", "沙利度胺", "药物"],
    url: "/chemistry/concepts/chirality",
  },
  {
    id: "diels-alder-molecules-keep-a-date",
    title: "两个分子碰一下，就能拼成一个六边形的环",
    detail:
      "1928 年，狄尔斯和他的学生阿尔德发现，一种含四个碳的分子与另一种含双键的分子相遇，会同时长出两个新的键，一步围成六元环。许多药物和香料的分子都有这样的环，所以这个反应用处很大。两人因此获得 1950 年诺贝尔化学奖。它为什么这样顺利，1965 年才有理论解释。",
    source:
      "Diels & Alder, “Synthesen in der hydroaromatischen Reihe”, Justus Liebigs Annalen der Chemie 460 (1928)",
    tags: ["狄尔斯–阿尔德", "六元环", "合成"],
    url: "/chemistry/milestones/diels-alder-1928",
  },
  {
    id: "water-densest-at-four-celsius",
    title: "湖水为什么从上面开始结冰？",
    detail:
      "多数液体越冷越重，水却在约 4℃ 时最重。湖水变冷时，4℃ 的水沉到湖底，更冷的水反而留在上面，先结成冰。冰比水轻，浮在水面，像被子一样挡住寒气，所以鱼能在下面过冬。1805 年，苏格兰人霍普用一筒水和两支温度计证明了这件事。",
    source:
      "Hope, “Experiments and Observations upon the Contraction of Water by Heat at Low Temperatures”, Transactions of the Royal Society of Edinburgh (1805)",
    tags: ["水", "氢键", "密度"],
    url: "/chemistry/substances/water",
  },
  {
    id: "haber-ammonia-half-the-nitrogen",
    title: "世界上约一半人的食物，靠合成氨养出来",
    detail:
      "空气里约 78% 是氮气，但多数植物不能直接使用它。二十世纪初，哈伯找到在高温高压下把氮气和氢气变成氨的方法，博施把它放大成工厂，氨再制成肥料。2008 年的一项估计认为，约 48% 的人口靠这些肥料生产的粮食生活。你身体里的一些氮原子，很可能经过氨厂。",
    source:
      "Erisman et al., “How a century of ammonia synthesis changed the world”, Nature Geoscience 1 (2008)",
    tags: ["合成氨", "哈伯", "固氮"],
    url: "/chemistry/substances/ammonia",
  },
  {
    id: "xray-not-a-snapshot-of-atoms",
    title: "原子的位置，是从一堆斑点里算出来的",
    detail:
      "X 射线照在晶体上，会朝特定方向散开，在底片上留下许多斑点。1913 年，布拉格父子找到了斑点方向与原子层间距的关系。但是 X 射线很难用透镜聚成图像，斑点也只记录了强弱，丢掉了波的先后信息。科学家要把这部分信息补回来，才能算出每个原子在哪里。",
    source:
      "Bragg & Bragg, “The reflection of X-rays by crystals”, Proceedings of the Royal Society A 88 (1913)",
    tags: ["晶体学", "衍射", "相位"],
    url: "/chemistry/methods/x-ray-crystallography",
  },
  {
    id: "diamond-metastable-graphite-is-stable",
    title: "在常温常压下，石墨比钻石更稳定",
    detail:
      "钻石和铅笔芯里的石墨都由碳原子组成，只是排列不同。钻石要在很高的压力下才最稳定。到了地面，石墨才是更稳定的样子，所以从道理上说，钻石会慢慢变成石墨。不过，原子要重新排列非常困难，常温下这个过程慢得完全看不出来，钻戒可以放心戴。",
    source:
      "Berman & Simon, “On the graphite-diamond equilibrium”, Zeitschrift für Elektrochemie 59 (1955)",
    tags: ["金刚石", "石墨", "同素异形体"],
    url: "/chemistry/substances/carbon-allotropes",
  },
  {
    id: "polymer-not-one-molecular-weight",
    title: "同一块塑料里，每个分子的长度都不一样",
    detail:
      "聚乙烯由许多小分子一个接一个连成长链。连接过程有早有晚，所以有的链很短，有的长得多，厂家只能给出平均值和分散的程度。链太短，塑料容易脆；链太长，熔化后又太黏，很难加工。做塑料袋和做水管用的聚乙烯，链长和分支就不相同。",
    source: "Flory, Principles of Polymer Chemistry (1953)",
    tags: ["聚合物", "分子量", "塑料"],
    url: "/chemistry/substances/polymers",
  },
  {
    id: "wohler-urea-kidney-not-required",
    title: "化学家写信报喜：我不用肾脏也能造出尿素",
    detail:
      "尿素是人和动物尿液里的物质。1828 年，维勒想制造另一种盐，蒸干以后却得到了尿素。他写信告诉老师贝采利乌斯，自己不需要肾脏，也不需要人或狗，就能造出它。课本常说这件事立刻推翻了“生命力”学说，实际上，相信这种学说的人又坚持了很多年。",
    source:
      "Wöhler, “Ueber künstliche Bildung des Harnstoffs”, Annalen der Physik und Chemie 88 (1828)",
    tags: ["维勒", "尿素", "异构"],
    url: "/chemistry/milestones/wohler-urea-synthesis",
  },
  {
    id: "perkin-failed-quinine-sold-purple",
    title: "18 岁学生没做成药，却发明了紫色染料",
    detail:
      "1856 年复活节假期，珀金在家里想用煤焦油里的原料合成治疟疾的奎宁，只得到一团黑渣。他用酒精清洗时，溶液变成漂亮的紫色，染在丝绸上水洗日晒都不易褪色。他当年就申请了专利，接着办厂。以前紫色染料很贵，从此普通人也穿得起紫色衣服了。",
    source: "Perkin, British Patent 1984 (26 August 1856)",
    tags: ["珀金", "苯胺紫", "染料"],
    url: "/chemistry/milestones/perkin-1856-mauveine",
  },
  {
    id: "curie-seven-tonnes-tenth-gram",
    title: "处理了几吨矿渣，只得到 0.1 克镭盐",
    detail:
      "玛丽·居里发现，沥青铀矿的放射性比纯铀还强，说明里面藏着未知的元素。镭在矿里极少，性质又与钡非常相似，只能靠溶解度的一点点差别，反复溶解、结晶。她在漏风的棚屋里搅拌一锅锅矿渣，忙了三年多，1902 年得到约 0.1 克纯净的氯化镭。",
    source:
      "Curie, Recherches sur les substances radioactives (1903); Nobel Lecture in Chemistry (1911)",
    tags: ["居里", "镭", "分离"],
    url: "/chemistry/figures/marie-curie",
  },
  {
    id: "urey-deuterium-one-millimetre",
    title: "照片上差了一毫米，说明氢有两种",
    detail:
      "普通氢的原子核只有一个质子。1931 年，尤里猜测还有一种两倍重的氢，并算出它发出的光颜色会略有不同。那年感恩节，他在光谱照片上看到，普通氢的谱线旁约一毫米处，果然有一条淡淡的线。这种氢叫氘，在天然的氢里，大约六千多个原子中才有一个。",
    source: "Urey, Brickwedde & Murphy, “A Hydrogen Isotope of Mass 2”, Physical Review 39 (1932)",
    tags: ["氘", "尤里", "同位素"],
    url: "/chemistry/milestones/urey-1931-deuterium",
  },
  {
    id: "hydrangea-blue-needs-aluminium",
    title: "绣球花变蓝，靠的是土里的铝",
    detail:
      "同一株绣球，种在酸性土里常开蓝花，种在碱性土里常开粉花。酸性土里的铝更容易溶进水中，被根吸收，送到花里，和红色的色素结合以后就显出蓝色。所以花店用含铝的药剂给绣球调色。2003 年的测量还发现，蓝色细胞里面并不比粉色细胞更酸。",
    source: "Yoshida et al., Plant and Cell Physiology 44 (2003): 262–268",
    tags: ["绣球花", "铝", "色素"],
    url: "/chemistry/concepts/why-bigleaf-hydrangeas-turn-blue",
  },
  {
    id: "egyptian-blue-glows-in-infrared",
    title: "古埃及的蓝颜料，会发出人眼看不见的光",
    detail:
      "埃及蓝是四千多年前就有的人造颜料。用普通灯光照它，它会放出近红外光，人眼看不见，相机却能拍到。研究者用这个办法检查帕特农神庙的雕像，在今天看来雪白的大理石上，找到了衣服曾经涂成蓝色的地方。哪怕只剩很少几粒颜料，也会在照片上发亮。",
    source: "Accorsi et al., Chemical Communications (2009): 3392–3394",
    tags: ["埃及蓝", "红外", "颜料"],
    url: "/chemistry/methods/egyptian-blue-on-the-parthenon",
  },
  {
    id: "caesium-from-forty-tonnes-of-water",
    title: "两条蓝线，让人在矿泉水里找到了新元素",
    detail:
      "1860 年，本生和基尔霍夫把矿泉水蒸剩的盐放进火焰，用棱镜分开火光，看到两条从没见过的蓝线。每种元素都有自己固定的谱线，所以他们断定这是一种新元素，取名为铯，意思是天蓝色。为了得到够用的铯盐，本生请工厂蒸干了约四十吨矿泉水，最后得到的还不到二十克。",
    source:
      "Kirchhoff & Bunsen, “Chemische Analyse durch Spectralbeobachtungen”, Annalen der Physik 189 (1861): 337–381",
    tags: ["铯", "光谱", "本生"],
    url: "/chemistry/milestones/bunsen-kirchhoff-1860-cesium",
  },
  {
    id: "pepper-runs-from-soap",
    title: "在胡椒水里点一滴洗洁精，胡椒会四散逃开",
    detail:
      "把胡椒粉撒在水面上，用蘸了洗洁精的手指轻碰中央，胡椒粉立刻退到盘边。水面本来像一张绷紧的皮，洗洁精的分子挤进去，使那里松了下来，周围仍然绷紧的水面就把胡椒粉拉走了。",
    source: "Israelachvili, Intermolecular and Surface Forces (2011)",
    tags: ["肥皂", "表面张力", "厨房实验"],
    url: "/chemistry/substances/soap",
  },
];
