import type { Curiosity } from "@/lib/curiosities";

export const MEDICINE_CURIOSITIES: Curiosity[] = [
  {
    id: "semmelweis-chlorine-called-mad",
    title: "他让医生洗手救了产妇，同行却不相信",
    detail:
      "1847 年 4 月，维也纳总医院由医生接生的病房里，约 18% 的产妇死去，助产士的病房低得多。塞麦尔维斯发现，医生常常刚解剖完尸体就去接生。他要求大家先用含氯的水洗手，6 月死亡率降到约 2%。当时没人知道细菌，许多医生不接受他的解释。1865 年，他死在精神病院。",
    source:
      "Semmelweis, Die Aetiologie, der Begriff und die Prophylaxis des Kindbettfiebers (1861)",
    tags: ["塞麦尔维斯", "产褥热", "洗手"],
    url: "/medicine/events/semmelweis-1847-chlorine",
  },
  {
    id: "landsteiner-blood-types-not-roulette",
    title: "以前输血为什么常常害死人？",
    detail:
      "1901 年，兰德施泰纳把自己和同事的血液互相混合，发现有的能混匀，有的会结成一团一团。他据此把人分成三组，就是今天的 A、B、O 型，第二年别人又发现了 AB 型。血型不合时，受血者的抗体会破坏输进来的红细胞。知道这一点以后，输血才渐渐变得安全。",
    source:
      "Landsteiner, “Über Agglutinationserscheinungen normalen menschlichen Blutes”, Wiener klinische Wochenschrift (1901)",
    tags: ["血型", "输血", "兰德施泰纳"],
    url: "/medicine/events/landsteiner-1901-abo",
  },
  {
    id: "jenner-cowpox-looked-like-a-plot",
    title: "第一种疫苗，来自挤奶女工手上的水疱",
    detail:
      "英国乡下流传，得过牛痘的挤奶女工不会得天花。1796 年，医生詹纳从一位女工手上的水疱取出液体，接种给八岁的男孩菲普斯，后来再给他接触天花，他没有发病。许多人觉得这很可怕，有漫画画着接种的人身上长出小牛。1980 年，世界卫生组织宣布天花已被消灭。",
    source: "Jenner, An Inquiry into the Causes and Effects of the Variolae Vaccinae (1798)",
    tags: ["疫苗", "天花", "詹纳"],
    url: "/medicine/events/jenner-smallpox-vaccination",
  },
  {
    id: "placebo-pain-is-real",
    title: "没有药的药片，也能让一些人觉得不那么疼",
    detail:
      "1955 年，麻醉医生比彻汇总了十几项研究，认为约三分之一的病人吃了没有药效的假药也会好转。后来的研究者指出，这个数偏高，因为有些人本来就会自己好起来。但在疼痛这类感受上，期待确实有一定作用。所以检验新药时，常要与外形一样的假药比较。",
    source:
      "Beecher, “The Powerful Placebo”, JAMA (1955); Hróbjartsson & Gøtzsche, New England Journal of Medicine 344 (2001)",
    tags: ["安慰剂", "疼痛", "试验"],
    url: "/medicine/ethics/placebo-deception-and-trust",
  },
  {
    id: "framingham-risk-factor-from-a-town",
    title: "一个小镇的居民，让人知道高血压伤心脏",
    detail:
      "1948 年起，美国弗雷明汉镇的 5209 名居民定期接受检查，记录血压、胆固醇和是否吸烟，然后等着看谁会得心脏病。当时不少医生认为，人老了血压升高很正常。十几年后的数据显示，血压高、胆固醇高和吸烟的人更容易得病。“危险因素”这个说法也由此流行开来。",
    source:
      "Dawber, Meadors & Moore, “Epidemiological Approaches to Heart Disease: The Framingham Study”, American Journal of Public Health (1951)",
    tags: ["弗雷明汉", "危险因素", "心脏"],
    url: "/medicine/events/framingham-heart-study",
  },
  {
    id: "fleming-penicillin-contaminated-plate",
    title: "一个发霉的培养皿，引出了青霉素",
    detail:
      "1928 年，弗莱明度假回来，发现一个培养细菌的小盘子长了霉，霉的周围没有细菌。他研究后写成论文，把起作用的物质叫作青霉素。可是它很难提取，直到 1940 年前后，牛津大学的弗洛里、钱恩等人才把它变成药。二战末期，它已经大量用来救治伤员。",
    source:
      "Fleming, “On the Antibacterial Action of Cultures of a Penicillium”, British Journal of Experimental Pathology (1929)",
    tags: ["青霉素", "弗莱明", "抗生素"],
    url: "/medicine/events/fleming-1928-penicillin-plate",
  },
  {
    id: "salk-1954-polio-field-trial",
    title: "一百八十万名小学生，参加了一次疫苗试验",
    detail:
      "脊髓灰质炎会使孩子瘫痪，但每十万名儿童中每年只有几十人发病。人数太少，就看不出疫苗有没有用。1954 年，美国约 180 万名小学生参加试验，一部分地区随机决定打疫苗还是打盐水，连医生也不知道是哪一种。第二年公布结果，瘫痪的病例明显减少。",
    source:
      "Francis et al., “An Evaluation of the 1954 Poliomyelitis Vaccine Trials”, American Journal of Public Health (1955)",
    tags: ["脊髓灰质炎", "萨尔克", "疫苗试验"],
    url: "/medicine/events/salk-1954-polio-trial",
  },
  {
    id: "snow-broad-street-pump-not-miasma",
    title: "医生把死亡画在地图上，找到了一口有毒的井",
    detail:
      "1854 年，伦敦宽街附近十天内有 500 多人死于霍乱。多数人认为病来自臭气。医生斯诺逐户调查，在地图上标出死者的住处，发现都围着一口水泵。他说服教区拆掉了水泵把手，那时疫情已经在减退。后来查明，井边一个漏水的粪坑污染了井水。",
    source: "Snow, On the Mode of Communication of Cholera, 2nd ed. (1855)",
    tags: ["霍乱", "斯诺", "流行病学"],
    url: "/medicine/events/snow-cholera-broad-street",
  },
  {
    id: "morton-ether-dome-no-humbug",
    title: "1846 年以前，多数手术是在清醒时做的",
    detail:
      "1846 年 10 月 16 日，在波士顿的一间手术教室里，牙医莫顿让病人吸入乙醚，外科医生沃伦切下他颈部的肿瘤，病人没有喊叫。前一年，有人在同一城市用笑气演示失败，被观众嘲笑。这次成功很快传遍欧美。乡村医生朗在 1842 年就用过乙醚，只是没有及时发表。",
    source:
      "Bigelow, “Insensibility during Surgical Operations Produced by Inhalation”, Boston Medical and Surgical Journal 35 (1846)",
    tags: ["麻醉", "乙醚", "莫顿"],
    url: "/medicine/technologies/anesthesia",
  },
  {
    id: "rontgen-wifes-hand-is-a-shadow",
    title: "最早的人体 X 光片，拍的是伦琴妻子的手",
    detail:
      "1895 年 12 月 22 日，伦琴让妻子把手放在底片上，用新发现的射线照射。照片上能看见手骨和手指上的戒指。X 光片记录的是影子：骨头挡住的射线多，所以显得白；肌肉挡得少；肺里都是空气，几乎不挡，所以显得黑。几个月后，医生就用它寻找骨折和子弹。",
    source:
      "Röntgen, “Ueber eine neue Art von Strahlen”, Sitzungsberichte der Physikalisch-medicinischen Gesellschaft zu Würzburg (1895)",
    tags: ["X射线", "伦琴", "影像"],
    url: "/medicine/events/roentgen-1895-x-ray",
  },
  {
    id: "fantus-blood-bank-like-a-bank",
    title: "“血库”这个词，是从银行借来的",
    detail:
      "血离开身体很快就会凝固，所以早期输血时，献血的人要和病人待在一起。1914 年前后，几位医生发现加一点柠檬酸钠就能防止凝固，血可以先存起来。1937 年，芝加哥的范特斯医生建立了美国第一座医院血库，把它叫作 blood bank：像存钱一样存血，需要时再取。",
    source:
      "Fantus, “The Therapy of the Cook County Hospital: Blood Preservation”, JAMA 109 (1937)",
    tags: ["血库", "输血", "储存"],
    url: "/medicine/technologies/blood-transfusion",
  },
  {
    id: "kariko-pseudouridine-quiet-paper",
    title: "一篇当年很少人注意的论文，后来得了诺贝尔奖",
    detail:
      "把外来的 mRNA 送进细胞，身体会当成病毒来攻击。2005 年，卡里科和魏斯曼发现，只要把其中一种字母换成稍加修饰的样子，这种反应就大大减弱。论文发表时没有引起多少关注。十五年后，两种主要的新冠 mRNA 疫苗都用了这类方法。两人获得 2023 年诺贝尔奖。",
    source:
      "Karikó, Buckstein, Ni & Weissman, “Suppression of RNA Recognition by Toll-like Receptors: The Impact of Nucleoside Modification and the Evolutionary Origin of RNA”, Immunity 23 (2005)",
    tags: ["mRNA", "卡里科", "疫苗"],
    url: "/medicine/technologies/mrna-vaccine",
  },
  {
    id: "lister-open-fracture-eleven-cases",
    title: "十一名骨折病人，开启了外科消毒",
    detail:
      "十九世纪，骨头断裂又刺破皮肤的人，伤口多半会腐烂，常常要截肢。1865 年起，李斯特想到巴斯德说的微生物，便用石炭酸清洗和包扎这种伤口。两年后，他公布了全部十一例的结果：九人保住了腿或手臂，一人截肢，一人死亡，这在当时已经非常好。",
    source:
      "Lister, “On a New Method of Treating Compound Fracture, Abscess, etc., with Observations on the Conditions of Suppuration”, The Lancet (1867)",
    tags: ["李斯特", "石炭酸", "抗菌"],
    url: "/medicine/events/lister-carbolic-1867",
  },
  {
    id: "tonegawa-vdj-not-one-gene-each",
    title: "人只有约两万个基因，怎么造出那么多抗体？",
    detail:
      "身体要应付无数种从没见过的病菌，不可能为每一种抗体准备一个基因。1970 年代，利根川进发现，制造抗体的基因分成许多小段，每个 B 细胞发育时各挑几段拼起来，拼接处还会随机增减一些。这样能产生的种类数以亿计。他因此获得 1987 年诺贝尔奖。",
    source: "Tonegawa, “Somatic generation of antibody diversity”, Nature 302 (1983)",
    tags: ["抗体", "基因重排", "免疫"],
    url: "/medicine/concepts/immune-system",
  },
  {
    id: "nightingale-coxcomb-not-just-lamp",
    title: "南丁格尔不只照顾伤员，还是统计学家",
    detail:
      "克里米亚战争中，英军死于疾病的人远多于死于战伤的人。南丁格尔把每个月的死亡人数画成像花瓣一样的彩色图，让官员一眼就能看出，改善下水道和通风以后，死亡大大减少。1858 年，她成为伦敦统计学会的第一位女会员。",
    source:
      "Nightingale, Notes on Matters Affecting the Health, Efficiency, and Hospital Administration of the British Army (1858)",
    tags: ["南丁格尔", "统计", "护理"],
    url: "/medicine/figures/florence-nightingale",
  },
  {
    id: "kolff-sausage-casing-seventeenth-patient",
    title: "第一台成功的人工肾，用了香肠肠衣",
    detail:
      "二战期间，荷兰医生科尔夫用香肠肠衣、木条滚筒和一些旧零件拼成了人工肾。病人的血在肠衣里流动，废物透过薄膜进入外面的盐水。前面的十几位病人几乎都没能活下来。1945 年 9 月，第十七位病人在昏迷中接受了十一个半小时的透析，终于醒了过来，又活了好几年。",
    source: "Kolff, New Ways of Treating Uraemia (J. & A. Churchill, 1947)",
    tags: ["透析", "科尔夫", "人工肾"],
    url: "/medicine/technologies/dialysis",
  },
  {
    id: "laennec-first-stethoscope-was-paper",
    title: "第一个听诊器，是一卷纸",
    detail:
      "1816 年，巴黎医生拉埃内克怀疑一位年轻女病人有心脏病。当时医生要把耳朵贴在病人胸口听，他觉得不合适，就把几张纸紧紧卷成圆筒，一头放在她胸前，一头靠近耳朵，结果心跳听得更清楚。后来他改用木头制作，并在 1819 年出书，说明各种声音代表什么病。",
    source: "Laënnec, De l'auscultation médiate (Paris, 1819)",
    tags: ["听诊器", "拉埃内克", "诊断"],
    url: "/medicine/technologies/stethoscope",
  },
  {
    id: "marshall-drank-the-bacteria",
    title: "为了证明胃病由细菌引起，医生自己喝下细菌",
    detail:
      "1980 年代初，多数医生认为胃里太酸，细菌活不了，溃疡是压力和胃酸造成的。澳大利亚的马歇尔和沃伦却在病人胃里找到了弯曲的细菌。1984 年，马歇尔喝下一杯培养的细菌，几天后开始呕吐，检查发现胃发炎了。今天，许多溃疡可以用抗生素治好。两人获得 2005 年诺贝尔奖。",
    source: "Marshall et al., Medical Journal of Australia 142 (1985): 436–439",
    tags: ["幽门螺杆菌", "胃溃疡", "自体实验"],
    url: "/medicine/events/peptic-ulcer-bacterial-cause",
  },
  {
    id: "eijkman-chickens-and-white-rice",
    title: "一群走不稳的鸡，帮人们找到了维生素",
    detail:
      "十九世纪末，荷兰医生艾克曼在爪哇研究脚气病，这种病会使人手脚无力。他养的鸡忽然也走不稳路，后来又自己好了。他发现，鸡吃精白米饭时得病，改吃带米皮的米就恢复。原来米皮里有身体必需的东西，今天叫维生素 B1。他获得 1929 年诺贝尔奖。",
    source:
      "NobelPrize.org, Christiaan Eijkman, Nobel Lecture: “Antineuritic Vitamin and Beriberi” (1929)",
    tags: ["维生素", "脚气病", "艾克曼"],
    url: "/medicine/concepts/eijkman-1890-polyneuritis",
  },
  {
    id: "no-cervical-cancer-deaths-early-twenties",
    title: "五年里，英格兰没有二十出头的女性死于宫颈癌",
    detail:
      "英格兰从 2008 年起，在学校给十二三岁的女孩接种 HPV 疫苗。这种病毒会引起宫颈癌。2020 到 2024 年，20 至 24 岁的女性中没有一人死于宫颈癌，而按过去的情况推算，本来会有约 23 人。这一批人里，接近九成接种过疫苗。",
    source:
      "Sasieni & Falcaro, “Cervical cancer mortality trends following HPV vaccination in England, 2001–24”, The Lancet 408 (2026): 162–168",
    tags: ["HPV", "疫苗", "宫颈癌"],
    url: "/medicine/concepts/vaccination",
  },
  {
    id: "blame-the-wrong-dinner",
    title: "拉肚子的时候，你多半怪错了那顿饭",
    detail:
      "人们总是责怪刚吃的那一顿。可是沙门氏菌要 6 小时到 6 天才让人发病，李斯特菌甚至可以等上几个星期。真正的元凶，常常是前天切过生鸡肉又切了黄瓜的那块砧板。",
    source: "CDC, “Symptoms of Food Poisoning”",
    tags: ["食物中毒", "潜伏期", "厨房"],
    url: "/medicine/diseases/food-poisoning",
  },
  {
    id: "flushing-is-a-warning",
    title: "喝酒脸红，不是能喝，而是中毒的警报",
    detail:
      "酒精在肝脏里先变成有毒的乙醛，再变成无害的乙酸。三分之一以上的东亚人，第二步的酶效率很低，乙醛堆积起来，脸就红了。带有这种变异而仍然长期喝酒的人，得食管癌的危险要高出好几倍。",
    source: "Brooks et al., “The Alcohol Flushing Response”, PLoS Medicine 6 (2009)",
    tags: ["酒精", "乙醛", "脸红"],
    url: "/medicine/concepts/alcohol-and-the-body",
  },
  {
    id: "wrinkled-fingers-need-nerves",
    title: "手指泡皱了，不是因为吸了水",
    detail:
      "手指在水里泡久了会起皱，是神经使皮下的血管收缩，把皮肤往里拉。手指神经断了的人，泡水就不起皱。这种皱纹可能有助于抓住湿滑的东西，就像轮胎上的花纹。",
    source:
      "Kareklas, Nettle & Smulders, “Water-Induced Finger Wrinkles Improve Handling of Wet Objects”, Biology Letters 9 (2013)",
    tags: ["皮肤", "神经", "手指"],
    url: "/medicine/concepts/skin",
  },
  {
    id: "migraine-castle-walls",
    title: "眼前出现闪光的城墙，是大脑里的一道浪",
    detail:
      "约四分之一到三分之一的偏头痛患者，在头疼以前会看见闪动的锯齿慢慢扩张。1941 年，心理学家拉什利画下自己看到的图案，算出它在大脑皮层上每分钟前进约三毫米，与后来测到的一种电活动的浪潮正好相符。",
    source:
      "Lashley, “Patterns of Cerebral Integration Indicated by the Scotomas of Migraine”, Archives of Neurology & Psychiatry 46 (1941)",
    tags: ["偏头痛", "先兆", "视觉"],
    url: "/medicine/diseases/migraine",
  },
  {
    id: "bulging-discs-without-pain",
    title: "腰不疼的人，片子上也常有椎间盘膨出",
    detail:
      "研究者汇总了三千多名一点也不疼的人的影像。二十岁的人里已经有三成出现椎间盘膨出，到八十岁有八成以上。它很像皱纹和白头发，多半是年纪留下的痕迹。所以腰痛时看到这几个字，未必就找到了原因。",
    source: "Brinjikji et al., AJNR 36 (2015): 811–816",
    tags: ["腰痛", "椎间盘", "影像检查"],
    url: "/medicine/diseases/low-back-pain",
  },
];
