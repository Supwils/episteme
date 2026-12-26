import type { CuriosityWithSubject } from "@/lib/curiosities";

export const CROSS_DOMAIN_CURIOSITIES: CuriosityWithSubject[] = [
  {
    id: "gchq-classified-public-key",
    title: "公钥密码公开发表前，英国情报机构已经发明过一次",
    detail:
      "1973 年，英国政府通信总部的数学家科克斯写出一种加密方法，原理与四年后美国公开的 RSA 相同。同事威廉森随后又得到类似迪菲—赫尔曼的密钥交换。因为保密，外界毫不知情，美国学者靠自己重新发明了它们。1997 年 12 月，这段历史才公开，最早提出设想的埃利斯已在一个月前去世。",
    source: "Cocks, A Note on 'Non-Secret Encryption' (CESG/GCHQ, 1973; declassified 1997)",
    subject: "computer-science",
    tags: ["cross-domain", "密码学", "多重发现"],
    url: "/computer-science/concepts/encryption-basics",
  },
  {
    id: "darwin-wallace-same-mechanism",
    title: "达尔文还没发表，华莱士就寄来了同样的理论",
    detail:
      "1858 年 6 月，达尔文收到华莱士从马来群岛寄来的文稿，里面写的正是他研究了二十年的自然选择。两人都读过马尔萨斯的《人口论》，都由“生得多、活下来的少”想到了生存竞争。7 月 1 日，两人的文章在伦敦林奈学会一起宣读。第二年，《物种起源》出版。",
    source: "Darwin & Wallace, Journal of the Proceedings of the Linnean Society 3 (1858): 45–62",
    subject: "life-science",
    tags: ["cross-domain", "自然选择", "科学史"],
    url: "/life-science/dialogues/darwin-wallace",
  },
  {
    id: "newton-leibniz-multiple-discovery",
    title: "牛顿当会长的学会，裁定莱布尼茨抄了牛顿",
    detail:
      "两人为谁先发明微积分争了多年。1712 年，英国皇家学会出具报告支持牛顿，而会长正是牛顿本人。今天的数学史家认为，牛顿在 1660 年代先想到，莱布尼茨在 1670 年代独立想到，并且先发表。社会学家默顿用这类争吵说明：科学只奖励第一名，所以人人都要争先。",
    source: 'Merton, "Priorities in Scientific Discovery", American Sociological Review (1957)',
    subject: "mathematics",
    tags: ["cross-domain", "微积分", "优先权"],
    url: "/mathematics/dialogues/newton-leibniz",
  },
  {
    id: "zipf-words-and-cities",
    title: "常用词的排名和大城市的排名，符合同一个规律",
    detail:
      "把一种语言的词按使用次数排队，第 2 名大约是第 1 名的一半，第 3 名大约是三分之一。把一个国家的城市按人口排队，常常也接近这个比例。语言学家齐普夫 1949 年把两件事写进同一本书。两边为什么会相似，研究者提出过好几种解释，至今没有统一意见。",
    source: "Zipf, Human Behavior and the Principle of Least Effort (1949); Gabaix, QJE (1999)",
    subject: "linguistics",
    tags: ["cross-domain", "幂律", "城市"],
    url: "/linguistics/methods-and-frontiers/corpus-linguistics",
  },
  {
    id: "boltzmann-shannon-entropy-cousins",
    title: "计算热量的公式，后来也用来计算信息",
    detail:
      "十九世纪，玻尔兹曼用“微观上有多少种排法”来计算气体的熵。1948 年，工程师香农研究电话和电报，想算出一条消息有多难猜，得到的公式几乎一样，他也把它叫作熵。两个公式都在回答同一个问题：还有多少种可能。1957 年，杰恩斯又用信息的观点重新推导了统计力学。",
    source:
      "Shannon, Bell System Technical Journal (1948); Boltzmann (1877); Jaynes, Physical Review (1957)",
    subject: "physics",
    tags: ["cross-domain", "熵", "信息论"],
    url: "/universe-physics/knowledge-base/热力学--熵与时间之箭",
  },
  {
    id: "octopus-vertebrate-camera-eyes",
    title: "章鱼的眼睛和人眼很像，却是分别演化出来的",
    detail:
      "两种眼睛都有晶状体、虹膜和视网膜，像照相机一样成像。可是章鱼和人的共同祖先生活在约六亿年前，大概只有简单的感光细胞。人眼的神经铺在视网膜前面，穿出眼球的地方成了盲点；章鱼的神经从后面接出，没有盲点。2004 年的比较又发现，两种眼睛用到了许多相同的古老基因。",
    source: "Ogura, Ikeo & Gojobori, Genome Research 14 (2004): 1555–1561",
    subject: "life-science",
    tags: ["cross-domain", "趋同进化", "眼睛"],
    url: "/life-science/species/octopus",
  },
  {
    id: "stiglers-law-wrong-names",
    title: "科学发现，常常没有用最早发现者的名字命名",
    detail:
      "阿拉伯数字来自印度；画出“高斯分布”那条曲线的公式，棣莫弗在高斯之前就写过。1980 年，统计学家斯蒂芬·斯蒂格勒把这个现象称为“斯蒂格勒定律”。他同时声明，这个想法应当归功于社会学家默顿。于是这条定律自己也用错了名字，正好成了自己的例子。",
    source:
      'Stigler, "Stigler\'s Law of Eponymy", Transactions of the New York Academy of Sciences (1980)',
    subject: "sociology",
    tags: ["cross-domain", "科学社会学", "命名"],
    url: "/sociology/thinkers/robert-merton",
  },
  {
    id: "clever-hans-unconscious-cues",
    title: "会算术的马，其实在观察提问的人",
    detail:
      "二十世纪初，柏林有一匹叫汉斯的马，会用蹄子敲出算术题的答案。心理学家普丰斯特检查后发现，提问者自己不知道答案时，汉斯就答不对。原来马敲到正确的次数时，提问者会不自觉地微微抬头，汉斯看到就停下来。今天许多实验不让测试者知道答案，就是为了避免这种暗示。",
    source: "Pfungst, Das Pferd des Herrn von Osten (1907)",
    subject: "psychology",
    tags: ["cross-domain", "实验者效应", "动物认知"],
  },
  {
    id: "n-rays-field-that-wasnt-there",
    title: "许多科学家“看见”过一种并不存在的射线",
    detail:
      "1903 年，法国物理学家布隆德洛宣布发现“N 射线”，不少同行说自己也看到了。第二年，美国物理学家伍德到他的实验室参观，在黑暗中悄悄拿走仪器里关键的棱镜，对方却照样报出测量结果。他们靠肉眼判断极暗的亮光，心里期待什么，就容易看见什么。",
    source:
      'Wood, "The n-Rays", Nature 70 (1904): 530–531; Langmuir, "Pathological Science" (1953)',
    subject: "chemistry",
    tags: ["cross-domain", "病态科学", "可重复性"],
    url: "/chemistry/milestones/polywater-and-pathological-science",
  },
  {
    id: "piltdown-fraud-not-coverup",
    title: "一块猩猩下颌，骗了人类学家四十年",
    detail:
      "1912 年，英国宣布在皮尔当村发现了远古人类的化石，头骨像人，下颌像猿。1953 年，研究者用化学方法检查，发现骨头被染过颜色，牙齿被锉过，下颌来自现代的猿。2016 年的 DNA 分析进一步确认，下颌和牙齿属于红毛猩猩，造假者很可能就是当年报告发现的道森。",
    source:
      "Weiner, Oakley & Le Gros Clark, Bulletin of the British Museum (Natural History) (1953); De Groote et al., Royal Society Open Science (2016)",
    subject: "anthropology",
    tags: ["cross-domain", "科学造假", "化石"],
  },
  {
    id: "oxygen-three-rooms-one-gas",
    title: "三个国家的三个人，先后得到了氧气",
    detail:
      "瑞典的舍勒最早制出氧气，但到 1777 年才出书。英国的普利斯特利 1774 年独立制出，次年发表。两人都用当时流行的燃素理论解释它。法国的拉瓦锡重做实验，仔细称量，断定燃烧就是物质与这种气体结合，并给它取名为氧。同一种气体，到他手里才改变了化学。",
    source:
      "Lavoisier, Traité élémentaire de chimie (1789); Priestley, Experiments and Observations on Different Kinds of Air (1775)",
    subject: "chemistry",
    tags: ["cross-domain", "氧气", "多重发现"],
    url: "/chemistry/milestones/lavoisier-oxygen-revolution",
  },
  {
    id: "iridium-worldwide-not-salted",
    title: "一层薄黏土，记下了恐龙灭绝时的撞击",
    detail:
      "铱在地壳里很少，在许多陨石里较多。1980 年，物理学家阿尔瓦雷茨和他的地质学家儿子等人报告，意大利约 6600 万年前的一层黏土里，铱是上下岩层的约 30 倍，丹麦和新西兰也有。他们推断有一颗小行星撞击了地球。后来，人们在墨西哥找到了埋在地下的撞击坑。",
    source: "Alvarez, Alvarez, Asaro & Michel, Science 208 (1980): 1095–1108",
    subject: "earth-science",
    tags: ["cross-domain", "铱异常", "大灭绝"],
    url: "/earth-science/events/chicxulub-impact",
  },
  {
    id: "agriculture-invented-in-several-rooms",
    title: "互不往来的几块大陆，各自发明了农业",
    detail:
      "西亚的人种小麦，中国的人种水稻和粟，墨西哥的人种玉米，安第斯山区的人种土豆。这些地方相隔很远，作物也完全不同，开始种植的时间却都在最近一万多年里。那时冰期结束，气候变得温暖稳定。许多研究者认为这是重要的条件，不过气候无法单独解释各地为什么这样选择。",
    source: "Larson et al., Proceedings of the National Academy of Sciences 111 (2014): 6139–6146",
    subject: "anthropology",
    tags: ["cross-domain", "驯化", "趋同"],
    url: "/anthropology/prehistory-and-archaeology/foragers-and-farmers",
  },
  {
    id: "arrow-voting-not-a-rigged-room",
    title: "数学证明：没有一种投票规则能满足所有合理要求",
    detail:
      "经济学家阿罗证明，只要有三个以上的选项，用选民的排序得出集体排序时，几条看起来很合理的要求就无法同时满足。例如三个人投票，可能多数人觉得甲比乙好、乙比丙好、丙又比甲好，绕成一个圈。所以每一种选举制度都要有所取舍，结果奇怪也未必有人作弊。",
    source: "Arrow, Social Choice and Individual Values (1951)",
    subject: "political-science",
    tags: ["cross-domain", "社会选择", "投票"],
    url: "/economics/concepts/social-choice-theory",
  },
  {
    id: "birthday-paradox-not-a-plot",
    title: "惊人的巧合，为什么几乎天天发生？",
    detail:
      "一个房间只要有 23 个人，就有一半以上的机会出现两人同一天生日，因为 23 个人能配成 253 对。生活里的巧合也是这样：每天有无数的人、时间和事情可以互相配对，总有一些会对上。两位统计学家 1989 年据此说明，样本足够大时，再离奇的事也很可能发生。",
    source: 'Diaconis & Mosteller, "Methods for Studying Coincidences", JASA (1989)',
    subject: "mathematics",
    tags: ["cross-domain", "概率", "巧合"],
    url: "/mathematics/concepts/probability",
  },
  {
    id: "small-world-not-elite-cabal",
    title: "人际网、电网和虫子的神经，有相同的结构",
    detail:
      "1967 年，米尔格拉姆请人托熟人把信转给一位陌生人，送到的信平均只经过五六个人，不过大多数信没有送到。1998 年，瓦茨和斯特罗加茨发现，演员合作网、美国西部电网和线虫的神经网络都是这样：多数连接很近，再加上少数长距离的连接，任意两点之间就只隔几步。",
    source: "Watts & Strogatz, Nature 393 (1998): 440–442; Milgram, Psychology Today (1967)",
    subject: "sociology",
    tags: ["cross-domain", "小世界", "网络"],
    url: "/mathematics/concepts/network-science",
  },
  {
    id: "language-trees-not-ur-language-cabal",
    title: "语言和生物一样，也能画出家谱",
    detail:
      "1786 年，在印度当法官的琼斯指出，梵语、希腊语和拉丁语相似得不像偶然，应当有共同的来源。后来的语言学家比较大量词语，寻找有规律的读音对应，例如拉丁语开头的 p，在英语里常常是 f。根据这些对应，可以推断哪些语言是近亲，这与生物学家画演化树的思路相同。",
    source: "Jones, Third Anniversary Discourse, Asiatic Society of Bengal (1786)",
    subject: "linguistics",
    tags: ["cross-domain", "比较方法", "谱系"],
    url: "/linguistics/history-typology-society/language-families",
  },
  {
    id: "hubble-lemaitre-wrong-name",
    title: "勒梅特比哈勃早两年，却亲手删掉了证据",
    detail:
      "1927 年，比利时神父勒梅特用法语发表论文，算出了宇宙膨胀的速度，读到的人很少。1929 年，哈勃发表了更有名的结果。1931 年论文译成英语时，这一段不见了，有人怀疑被别人删去。2011 年找到的信件表明，是勒梅特自己删的，他觉得旧数据已经过时。2018 年，这条定律改称哈勃—勒梅特定律。",
    source:
      "Livio, “Mystery of the missing text solved”, Nature 479 (2011): 171–173; IAU Resolution B4 (2018)",
    subject: "cosmology",
    tags: ["cross-domain", "优先权", "膨胀"],
    url: "/cosmology/dialogues/hubble-lemaitre",
  },
  {
    id: "face-on-mars-pareidolia",
    title: "火星上的“人脸”，换个光线就不见了",
    detail:
      "1976 年，维京 1 号拍到火星上一座小山，阴影恰好像眼睛、鼻子和嘴。许多人相信那是外星人的雕像。1998 年和 2001 年，另一艘探测器用清楚得多的相机重拍，照片上只是一座普通的平顶山。人脑特别善于辨认人脸，所以在云朵、插座和岩石上也常常看见脸。",
    source: "NASA / Malin Space Science Systems, Mars Global Surveyor Cydonia images (1998, 2001)",
    subject: "cosmology",
    tags: ["cross-domain", "帕雷多利亚", "火星"],
  },
  {
    id: "frequency-illusion-not-coordination",
    title: "刚学会一个新词，为什么到处都能碰到它？",
    detail:
      "这个词出现的次数没有变，变的是你的注意力。以前它从眼前经过，你没有留意；现在每次碰到都会认出来，还觉得果然很多。语言学家兹维基把这种感觉叫作频率错觉。容易想起的事情会让人觉得更常见，心理学家称为可得性启发，两者常常一起起作用。",
    source:
      "Zwicky, Why are we so illuded? (2006); Tversky & Kahneman, Cognitive Psychology (1973)",
    subject: "psychology",
    tags: ["cross-domain", "频率错觉", "可得性启发"],
    url: "/psychology/phenomena/availability-heuristic",
  },
  {
    id: "gps-icd-not-a-relativity-hoax",
    title: "手机能定位，要用到爱因斯坦的两个理论",
    detail:
      "卫星飞得快，按狭义相对论，上面的钟每天慢约 7 微秒。卫星离地面远，引力较弱，按广义相对论，钟每天又快约 45 微秒。合起来每天快约 38 微秒。光在这段时间里能走约 11 公里，所以工程师在设计卫星钟和接收机时，都把这两项算了进去，计算方法写在公开的技术文件里。",
    source: "Ashby, Living Reviews in Relativity 6 (2003): 1; IS-GPS-200 (public ICD)",
    subject: "physics",
    tags: ["cross-domain", "GPS", "相对论"],
    url: "/universe-physics/knowledge-base/相对论--引力红移与引力时间膨胀",
  },
  {
    id: "phyllotaxis-not-golden-ratio-cult",
    title: "向日葵里有黄金角，神庙里的黄金比却多半是传说",
    detail:
      "向日葵花盘上，新长出的小花挤进空隙最大的地方，前后两朵大约相差 137.5 度，这就是黄金角。1992 年，物理学家用互相排斥的磁性液滴也得到了同样的排列。至于帕特农神庙，数学家马科夫斯基检查后指出，选哪两个点来量可以随意调整，想凑出 1.618 并不难。",
    source:
      'Markowsky, "Misconceptions about the Golden Ratio", College Mathematics Journal 23 (1992); Douady & Couder, Physical Review Letters (1992)',
    subject: "arts",
    tags: ["cross-domain", "叶序", "黄金比"],
    url: "/arts/foundations/proportion-and-harmony",
  },
  {
    id: "pyramids-egypt-mesoamerica-not-one-cult",
    title: "埃及和墨西哥的金字塔，相差两千多年",
    detail:
      "胡夫金字塔和特奥蒂瓦坎的太阳金字塔，底边都有二百二十多米。但前者建于公元前 26 世纪，是国王的陵墓，四面是平整的斜坡；后者建于公元后最初几个世纪，一层一层像台阶，顶上曾有神庙。没有证据表明两地有过来往。用石头和土堆得很高，底部自然要比顶部宽。",
    source: "Cowgill, Ancient Teotihuacan (Cambridge, 2015); Lehner, The Complete Pyramids (1997)",
    subject: "human-history",
    tags: ["cross-domain", "金字塔", "趋同"],
    url: "/human-history/knowledge/古典时期--美洲--特奥蒂瓦坎",
  },
  {
    id: "logistic-map-not-a-hidden-rng",
    title: "一条计算虫子数量的公式，会算出混乱的结果",
    detail:
      "生态学家梅用一条很短的公式计算昆虫每年的数量：今年的数，决定明年的数。增长率较低时，数量会稳定下来；再高一些，就在两个值、四个值之间来回跳；更高时，数字看起来毫无规律。公式里没有任何随机成分，但起点只差一点点，后面的结果就完全不同。",
    source:
      'May, "Simple mathematical models with very complicated dynamics", Nature 261 (1976); Feigenbaum, Journal of Statistical Physics (1978)',
    subject: "mathematics",
    tags: ["cross-domain", "混沌", "逻辑斯蒂映射"],
    url: "/mathematics/concepts/chaos-theory",
  },
  {
    id: "mendel-ratios-too-clean",
    title: "孟德尔的豌豆数据，好得让统计学家起疑",
    detail:
      "1936 年，统计学家费希尔检查孟德尔的豌豆实验，发现结果与 3:1 之类的理论比例太接近了。按他的计算，纯靠运气得到这么好的数据，机会只有约十万分之七。原因至今还在争论：可能是助手帮了忙，也可能是分类时有偏向。不过，孟德尔的遗传规律后来被无数实验证实。",
    source: 'Fisher, "Has Mendel\'s work been rediscovered?", Annals of Science 1 (1936): 115–137',
    subject: "life-science",
    tags: ["cross-domain", "孟德尔", "数据"],
    url: "/life-science/scientists/mendel",
  },
  {
    id: "photo-51-credit-not-a-heist",
    title: "一张 X 射线照片，帮助人们看清了 DNA 的形状",
    detail:
      "照片编号 51，由富兰克林的学生高斯林拍摄，中间的 X 形说明分子是螺旋。1953 年 1 月，威尔金斯把它拿给沃森看，事先没有告诉富兰克林。4 月，《自然》同一期登出三篇论文，其中一篇就是富兰克林和高斯林的。她的数据对双螺旋有多重要，当时的论文没有说清楚。",
    source:
      "Franklin & Gosling, Nature 171 (1953): 740–741; Watson & Crick, Nature 171 (1953): 737–738",
    subject: "life-science",
    tags: ["cross-domain", "Photo 51", "科学信用"],
    url: "/life-science/scientists/franklin",
  },
  {
    id: "pangaea-fit-not-a-jigsaw-plot",
    title: "南美洲和非洲能拼在一起，但要在水下拼",
    detail:
      "看地图时，人们会用海岸线比较两块大陆。1965 年，布拉德等人改用水下约 900 米深的等深线，请计算机寻找最合适的位置，南美洲和非洲的平均误差只有一百多公里。海岸线会随海平面和泥沙移动，大陆边缘的陡坡更接近当初裂开的地方。",
    source:
      "Bullard, Everett & Smith, Philosophical Transactions of the Royal Society A 258 (1965): 41–51",
    subject: "earth-science",
    tags: ["cross-domain", "泛大陆", "拼合"],
    url: "/earth-science/events/pangaea-breakup",
  },
  {
    id: "zero-india-and-maya",
    title: "印度人和玛雅人，各自想到了零",
    detail:
      "628 年，印度数学家婆罗摩笈多写下了零怎样参加加减乘。隔着大洋，中美洲人用以二十为主的方法记录很长的日期，也需要一个符号表示“这一位没有数”，玛雅人常把它画成贝壳的样子。只要用位置表示大小，空着的位置就得有个记号，所以两地没有来往也会想到它。",
    source:
      "Brahmagupta, Brāhmasphuṭasiddhānta (628); Ifrah, The Universal History of Numbers (1998)",
    subject: "human-history",
    tags: ["cross-domain", "零", "独立发明"],
    url: "/human-history/knowledge/美洲--玛雅文明",
  },
  {
    id: "hamming-codes-and-dna-repair",
    title: "电脑会改正抄错的数据，细胞也会",
    detail:
      "1950 年，汉明在数据里加进几位校验码，机器就能找出哪一位错了，自动改正。细胞复制 DNA 时也会出错：酶第一次放对的错误率约为几万分之一，再经过校对和修复，最后每抄十亿个碱基，出错不到一个。两者都多留了一份信息，电脑留的是校验码，细胞留的是另一条链。",
    source:
      "Hamming, Bell System Technical Journal 29 (1950): 147–160; McCulloch & Kunkel, Cell Research 18 (2008): 148–161",
    subject: "computer-science",
    tags: ["cross-domain", "纠错码", "DNA"],
    url: "/computer-science/theory/error-correcting-codes",
  },
  {
    id: "axelrod-tit-for-tat-not-invisible-hand",
    title: "计算机比赛里，最简单的策略赢了合作游戏",
    detail:
      "1980 年前后，政治学家阿克塞尔罗德请各国学者编写程序，让它们反复玩一种可以合作、也可以背叛的游戏。得分最高的程序只有几行，叫“以牙还牙”：第一次合作，以后重复对方上一次的做法。生物学家后来也用它解释，动物之间没有合同，为什么还会互相帮忙。",
    source:
      "Axelrod & Hamilton, Science 211 (1981): 1390–1396; Axelrod, The Evolution of Cooperation (1984)",
    subject: "economics",
    tags: ["cross-domain", "以牙还牙", "合作"],
    url: "/economics/theories/game-theory-basics",
  },
  {
    id: "antikythera-not-out-of-place",
    title: "两千年前的希腊人，造出了预测日食的齿轮机",
    detail:
      "1901 年，潜水员从安提基特拉岛附近的沉船里捞出一块锈蚀的青铜。X 光显示，里面至少有 30 个齿轮。摇动手柄，它就能显示太阳和月亮的位置，还能预告日食和月食。月亮在天上走得时快时慢，机器用一根插在槽里的小销子模仿了这种变化。它大约造于公元前二世纪末。",
    source:
      "Freeth et al., Nature 444 (2006): 587–591; de Solla Price, Gears from the Greeks (1974)",
    subject: "engineering",
    tags: ["cross-domain", "安提基特拉", "机械"],
  },
  {
    id: "goe-oxygen-not-pumped-in",
    title: "地球上的氧气，最初是微生物排出的废气",
    detail:
      "地球大气起初几乎没有氧气。蓝细菌靠阳光分解水，把氧气当废物排出。最早产生的氧气很快被海水里的铁和火山气体消耗掉。大约 24 亿年前，产生的终于多过消耗的，空气里才开始积累氧气。地质学家从岩石的硫同位素里读出了这次变化，称它为大氧化事件。",
    source:
      "Holland, Philosophical Transactions of the Royal Society B 361 (2006): 903–915; Lyons, Reinhard & Planavsky, Nature 506 (2014): 307–315",
    subject: "earth-science",
    tags: ["cross-domain", "大氧化", "大气"],
    url: "/earth-science/events/great-oxidation-event",
  },
  {
    id: "writing-invented-in-several-rooms",
    title: "文字至少被人类发明了三次",
    detail:
      "1952 年，学者盖尔布主张文字只在两河流域发明过一次，别处都是受了启发。今天多数学者认为，两河流域、中国和中美洲各自发明了文字。中美洲与亚欧大陆没有往来，证据尤其清楚。最早的用途也不同：两河流域多用来记账，中国现存最早的成批文字是商代占卜的记录。",
    source: "Gelb, A Study of Writing (1952); Houston (ed.), The First Writing (Cambridge, 2004)",
    subject: "linguistics",
    tags: ["cross-domain", "文字起源", "独立发明"],
    url: "/linguistics/writing-systems/origin-of-writing",
  },
  {
    id: "lactase-persistence-convergent",
    title: "成年人能喝牛奶，是几个地方分别演化出来的",
    detail:
      "多数哺乳动物断奶后就不再大量制造分解乳糖的酶，许多成年人喝牛奶因此会肚子不舒服。北欧人和东非牧民的后代却大多能消化。2007 年，研究者发现两地起作用的基因变化位置不同。人们养牛挤奶以后，能消化牛奶的人更容易留下后代，同样的能力就在两地分别出现。",
    source:
      "Tishkoff et al., Nature Genetics 39 (2007): 31–40; Enattah et al., Nature Genetics 30 (2002): 233–237",
    subject: "anthropology",
    tags: ["cross-domain", "乳糖酶", "趋同进化"],
  },
  {
    id: "maxwells-demon-pays-to-forget",
    title: "删除一条信息，至少要放出一点热",
    detail:
      "1867 年，麦克斯韦设想一个小妖守着小门，只放快的分子过去，不花力气就能让一边变热、一边变冷。这似乎违反热力学。1961 年，兰道尔指出，小妖记住的东西总要清除，而每清除一位信息，至少要放出一份很小的热。把这笔账算进去，热力学定律仍然成立。",
    source:
      "Szilard, Zeitschrift für Physik 53 (1929); Landauer, IBM Journal of Research and Development 5 (1961): 183–191",
    subject: "physics",
    tags: ["cross-domain", "麦克斯韦妖", "信息"],
    url: "/universe-physics/knowledge-base/热力学--麦克斯韦妖",
  },
  {
    id: "hubble-tension-not-fake-data",
    title: "同一个宇宙，量出了两种膨胀速度",
    detail:
      "一种方法研究宇宙最早的光，推算出每 326 万光年的距离，每秒大约拉开 67 公里。另一种方法逐级测量附近的恒星和超新星，得到的是约 73 公里。两边的误差都很小，却对不上。原因可能是某种还没发现的测量偏差，也可能是早期宇宙里有我们不知道的物理。",
    source:
      "Riess et al., Astrophysical Journal Letters 934 (2022); Planck Collaboration, Astronomy & Astrophysics 641 (2020): A6",
    subject: "cosmology",
    tags: ["cross-domain", "哈勃张力", "测量"],
    url: "/cosmology/knowledge-base/宇宙学基础--哈勃张力",
  },
  {
    id: "regression-to-mean-not-miracle-cures",
    title: "为什么批评好像总比表扬有效？",
    detail:
      "飞行教官发现，学员降落得特别好，受到表扬后，下次往往变差；降落得很糟，挨了批评后，下次往往变好。其实不管教官说什么，特别好或特别差的一次之后，表现通常都会回到平常水平。高尔顿研究父母和子女的身高时也见过这个规律。人在病得最重时吃药，也容易误以为药很灵。",
    source:
      "Tversky & Kahneman, Science 185 (1974): 1124–1131; Galton, Journal of the Anthropological Institute (1886)",
    subject: "psychology",
    tags: ["cross-domain", "回归均值", "因果"],
    url: "/psychology/experiments/tversky-kahneman-1974",
  },
  {
    id: "homeopathy-past-avogadro",
    title: "有一种药稀释到连一个药物分子都不剩",
    detail:
      "顺势疗法常见的 30C 制剂，每次稀释 100 倍，一共稀释 30 次。大约到第 12 次，平均就剩不到一个原来的分子，后面稀释的几乎都是水。澳大利亚国家健康与医学研究委员会 2015 年审查了大量研究，结论是没有可靠证据表明它对任何一种疾病有效。",
    source:
      "Shang et al., The Lancet 366 (2005): 726–732; NHMRC, Evidence on the effectiveness of homeopathy (2015)",
    subject: "medicine",
    tags: ["cross-domain", "顺势疗法", "阿伏伽德罗"],
    url: "/medicine/traditions/homeopathy-evidence",
  },
  {
    id: "matthew-effect-not-a-credit-committee",
    title: "同样的研究，名气大的人得到更多功劳",
    detail:
      "1968 年，社会学家默顿注意到，几个人合作的成果，大家往往只记得最有名的那一位。名气带来经费、学生和关注，这些又带来更多成果和名气。他借用《圣经·马太福音》里“凡有的，还要加给他”一句，把它叫作马太效应。后来，经济学和教育学也用这个词描述强者越强。",
    source: 'Merton, "The Matthew Effect in Science", Science 159 (1968): 56–63',
    subject: "sociology",
    tags: ["cross-domain", "马太效应", "科学奖励"],
    url: "/sociology/concepts/science-and-technology-studies",
  },
  {
    id: "echolocation-bats-and-toothed-whales",
    title: "蝙蝠和海豚都会用回声寻找猎物",
    detail:
      "蝙蝠用喉咙发出超声波，海豚用鼻道附近的器官发声，再用头前部的脂肪把声音聚拢。两者都听回声判断猎物在哪里。它们的祖先并没有这种本领，是分别演化出来的。2010 年，研究者还发现，两者内耳里一种与高音听力有关的蛋白质，出现了一些相同的变化。",
    source: "Liu et al., Current Biology 20 (2010): R53–R54",
    subject: "life-science",
    tags: ["cross-domain", "回声定位", "趋同进化"],
    url: "/universe-physics/knowledge-base/经典物理--声学与多普勒效应",
  },
  {
    id: "stock-prices-and-pollen-grains",
    title: "股票价格和水里的花粉，用同一种数学描述",
    detail:
      "1900 年，法国人巴舍利耶在博士论文里研究股票价格，把它看成一步一步随机上下的运动。五年后，爱因斯坦研究水中微粒的抖动，也推出了同样类型的扩散方程，他似乎不知道巴舍利耶的论文。前者后来成为金融数学的起点，后者帮助证明了分子真的存在。",
    source:
      "Bachelier, Théorie de la spéculation, Annales scientifiques de l'École Normale Supérieure (1900); Einstein, Annalen der Physik 17 (1905)",
    subject: "economics",
    tags: ["cross-domain", "布朗运动", "金融"],
    url: "/mathematics/concepts/stochastic-process",
  },
  {
    id: "heat-equation-inside-jpeg",
    title: "你手机里的照片，用到了两百年前研究热的方法",
    detail:
      "1822 年，傅里叶为了计算热怎样在金属里传播，把复杂的变化拆成许多简单的波。今天的 JPEG 照片用的是相近的办法：把画面切成 8×8 的小块，每块拆成变化快慢不同的波纹，再舍去人眼不容易察觉的细节。所以一张照片能缩小很多，看起来仍差不多。",
    source:
      "Fourier, Théorie analytique de la chaleur (1822); Wallace, “The JPEG still picture compression standard”, Communications of the ACM 34 (1991)",
    subject: "computer-science",
    tags: ["cross-domain", "傅里叶", "图像压缩"],
    url: "/mathematics/concepts/fourier-analysis",
  },
  {
    id: "house-swapping-maths-and-kidneys",
    title: "研究换房子的数学，后来帮病人换到了肾",
    detail:
      "1974 年，沙普利和斯卡夫研究过一个假想的问题：每人有一套房子，不用钱，怎样互换才能让大家都满意？三十年后，罗思等经济学家把它用在肾脏移植上。有人愿意捐肾给家人，血型却不合；几个这样的家庭按规则互换，每位病人都能得到合适的肾。2012 年，罗思和沙普利一起获得诺贝尔经济学奖。",
    source:
      "Shapley & Scarf, Journal of Mathematical Economics 1 (1974): 23–37; Roth, Sönmez & Ünver, “Kidney Exchange”, Quarterly Journal of Economics 119 (2004): 457–488",
    subject: "medicine",
    tags: ["cross-domain", "肾脏交换", "市场设计"],
    url: "/economics/concepts/mechanism-design",
  },
];
