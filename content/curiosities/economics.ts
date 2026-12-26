import type { Curiosity } from "@/lib/curiosities";

export const ECONOMICS_CURIOSITIES: Curiosity[] = [
  {
    id: "hall-consumption-cannot-be-predicted",
    title: "一个经济理论的证据是：什么都预测不了",
    detail:
      "经济学家罗伯特·霍尔想，如果人们花钱时已经考虑到将来，那么只有意外的新消息才会改变消费，而新消息是无法预料的。所以理论如果正确，消费的变化就应当预测不出来。1978 年他检验了数据，大体上真是这样。2026 年，他得到了诺贝尔经济学奖。",
    source:
      "Prize in Economic Sciences 2026: Popular information, NobelPrize.org; Hall (1978), JPE 86(6)",
    tags: ["消费", "预期"],
    url: "/economics/concepts/consumption-and-tomorrow",
  },
  {
    id: "invisible-hand-once",
    title: "《国富论》里，“看不见的手”只出现过一次",
    detail:
      "今天人们常用这句话来概括亚当·斯密的思想。可是在厚厚的《国富论》里，它只出现一次，谈的是商人为了自己的安全把钱投在国内，结果也帮助了本国。在他的全部著作里，也一共只有三次。斯密同时警告，商人聚在一起时，常常会商量怎样抬高价格。",
    source: "Smith, The Wealth of Nations (1776), Book IV, ch. 2; Book I, ch. 10",
    tags: ["亚当·斯密", "市场"],
    url: "/economics/economists/adam-smith",
  },
  {
    id: "giffen-good",
    title: "米涨价了，最穷的人反而可能多买米",
    detail:
      "一般来说，东西贵了，人们就少买。但如果一家人很穷，大部分饭钱用来买米，米涨价以后就买不起肉和菜了，只好多吃米填饱肚子。这类商品叫吉芬商品，非常少见。2006 年，研究者在湖南给低收入家庭发米的补贴，发现米变便宜以后，他们反而买得少了。",
    source: "Jensen & Miller, American Economic Review 98 (2008): 1553–1577",
    tags: ["需求", "反常"],
    url: "/economics/theories/supply-demand",
  },
  {
    id: "decoy-effect",
    title: "多放一个没人选的选项，就能改变大家的选择",
    detail:
      "一份杂志的订阅价是：电子版 59 美元，纸质版 125 美元，两种都要也是 125 美元。艾瑞里请 100 名学生选，84 人选了两种都要，没有人选纸质版。他把没人要的纸质版去掉，再请人选，这时有 68 人选了便宜的电子版。那个多余的选项，让 125 美元显得很划算。",
    source: "Ariely, Predictably Irrational (2008), ch. 1",
    tags: ["行为经济学", "诱饵效应"],
    url: "/psychology/experiments/tversky-1972-elimination-by-aspects",
  },
  {
    id: "diamond-water-paradox",
    title: "水比钻石有用得多，为什么钻石更贵？",
    detail:
      "亚当·斯密在《国富论》里写过这个问题。约一百年后，几位经济学家给出了清楚的回答：价格取决于再多一份有多大用处，而不是总共有多大用处。你已经有很多水，再多一杯几乎没有差别；钻石很少，多一颗仍然很稀罕。如果在沙漠里快要渴死，你也会愿意用钻石换水。",
    source:
      "Smith, The Wealth of Nations (1776), Book I, ch. 4; Menger, Principles of Economics (1871)",
    tags: ["亚当·斯密", "价值理论"],
    url: "/economics/concepts/marginal-analysis",
  },
  {
    id: "veblen-goods",
    title: "有些东西，正因为贵才有人买",
    detail:
      "1899 年，经济学家凡勃伦描写了美国的富人：他们买昂贵的衣服、举办豪华的宴会，是为了让别人看见自己有钱。对这样的买主来说，如果东西变便宜，人人都买得起，就没有意思了。后来，人们把越贵越有人想要的商品叫作凡勃伦商品，例如一些名牌手袋和手表。",
    source: "Veblen, The Theory of the Leisure Class (1899)",
    tags: ["消费行为", "炫耀性消费"],
    url: "/economics/theories/supply-demand",
  },
  {
    id: "keynes-stock-market-fortune",
    title: "凯恩斯炒股，起初也常常亏，后来改了办法",
    detail:
      "从 1921 年到 1946 年，经济学家凯恩斯替剑桥大学国王学院管理投资。早年他想预测经济的涨落，低买高卖，成绩并不好。1930 年代初，他改为挑选自己了解的公司，长期持有。研究者查阅学院的旧账，发现他投资的英国股票平均每年比市场多赚约 8 个百分点。",
    source:
      "Chambers & Dimson, “John Maynard Keynes, Investment Innovator”, Journal of Economic Perspectives 27 (2013); Cambridge Judge Business School (2013)",
    tags: ["凯恩斯", "投资"],
    url: "/economics/economists/john-maynard-keynes",
  },
  {
    id: "nobel-economics-not-real-nobel",
    title: "诺贝尔的遗嘱里，没有经济学奖",
    detail:
      "诺贝尔 1895 年立下遗嘱，设立物理、化学、生理学或医学、文学与和平五个奖。经济学奖是瑞典中央银行 1968 年为庆祝成立 300 周年出钱设立的，正式名称里写着“纪念阿尔弗雷德·诺贝尔”。2001 年，诺贝尔家族的四位成员公开写信，反对它使用诺贝尔的名字。",
    source:
      "NobelPrize.org, “The Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel”; The Chronicle of Higher Education, “Prize Fight” (2001)",
    tags: ["经济学史", "诺贝尔奖"],
  },
  {
    id: "sunk-cost-concorde",
    title: "一架总是亏钱的飞机，成了一种错误的名字",
    detail:
      "英国和法国合造的协和客机速度是声速的两倍，研制费用却一再超支，只有两国自己的航空公司购买。因为已经花了很多钱，谁也不愿停下来。1976 年，生物学家道金斯等人讨论动物行为时，把“已经投入很多，所以要继续”的错误推理称为协和谬误。飞机飞到 2003 年退役。",
    source:
      "Dawkins & Carlisle, “Parental investment, mate desertion and a fallacy”, Nature 262 (1976): 131–133; Arkes & Blumer, Organizational Behavior and Human Decision Processes (1985)",
    tags: ["行为经济学", "沉没成本"],
    url: "/psychology/phenomena/sunk-cost-fallacy",
  },
  {
    id: "ultimatum-game-fairness",
    title: "很多人宁可一分钱不要，也不接受不公平的分法",
    detail:
      "两个人分一笔钱，甲提出怎样分，乙只能接受或拒绝；一旦拒绝，两人都拿不到。如果只想着钱，给多少乙都该接受。但在 1982 年以来的许多实验里，乙分到的如果不到两成，常常会拒绝，宁可自己吃亏也要让对方拿不到。甲多半也料到了，所以通常会给四成到五成。",
    source:
      "Güth, Schmittberger & Schwarze, Journal of Economic Behavior & Organization 3 (1982): 367–388",
    tags: ["行为经济学", "公平"],
    url: "/economics/theories/behavioral-economics-theory",
  },
  {
    id: "anchoring-effect-roulette",
    title: "先看到的数字，会影响后来的出价",
    detail:
      "特沃斯基和卡尼曼在 1974 年的论文里报告，人们看过随机转出的数字以后，对毫不相干的问题也会往那个数字靠拢。经济学家后来让学生先写下自己证件号码的最后两位，再给巧克力和葡萄酒出价，号码大的人出价更高。不过，后来别人重做这个实验，影响要弱得多。",
    source:
      "Tversky & Kahneman, Science 185 (1974); Ariely, Loewenstein & Prelec, Quarterly Journal of Economics 118 (2003): 73–105; Fudenberg, Levine & Maniadis, American Economic Journal: Microeconomics 4 (2012)",
    tags: ["行为经济学", "锚定效应"],
    url: "/economics/concepts/loss-aversion-anchoring",
  },
  {
    id: "loss-aversion-twice",
    title: "丢掉 100 元的难受，约等于捡到 200 元的高兴",
    detail:
      "抛硬币，正面赢 100 元，反面输 100 元，多数人不愿意玩。卡尼曼和特沃斯基 1979 年提出，人对损失比对收益更敏感；1992 年他们估计，大约是两倍多。2024 年有人汇总了 607 个估计，平均约 1.96 倍，不过各项研究差别很大。卡尼曼获得 2002 年诺贝尔经济学奖。",
    source:
      "Kahneman & Tversky, Econometrica 47 (1979); Tversky & Kahneman, Journal of Risk and Uncertainty 5 (1992); Brown et al., Journal of Economic Literature (2024)",
    tags: ["行为经济学", "损失厌恶"],
    url: "/economics/theories/prospect-theory-econ",
  },
  {
    id: "malthus-wrong-prediction",
    title: "他说人会越来越多、粮食会不够，后来为什么没发生？",
    detail:
      "1798 年，马尔萨斯提出，人口会成倍增长，粮食只能一点点增加，所以多数人总是只能勉强吃饱。这很符合他以前的历史。但从十九世纪起，机器、化肥和良种让粮食产量大幅提高；人们富裕以后又愿意少生孩子。今天地球上的人口是当时的约八倍，平均却吃得更好。",
    source:
      "Malthus, An Essay on the Principle of Population (1798); Galor, Unified Growth Theory (2011)",
    tags: ["马尔萨斯", "人口经济学"],
    url: "/economics/case-studies/malthusian-trap-and-its-escape",
  },
  {
    id: "coase-theorem-transaction-costs",
    title: "邻居太吵，该由谁花钱解决？",
    detail:
      "1960 年，科斯讨论过一个旧案子：糖果店的机器太吵，影响隔壁的医生看病。他指出，如果商量不花任何代价，不管法律站在哪一边，两家都会谈出最省钱的办法，差别只是谁付钱给谁。但现实中商量往往又慢又贵，所以法律怎样规定就很重要。他获得 1991 年诺贝尔经济学奖。",
    source: "Coase, 'The Problem of Social Cost', Journal of Law and Economics (1960)",
    tags: ["科斯", "产权经济学"],
    url: "/economics/concepts/coase-theorem",
  },
  {
    id: "broken-windows-atlantic-monthly",
    title: "一扇没人修的破窗，会引来更多犯罪吗？",
    detail:
      "1982 年，威尔逊和凯林在《大西洋月刊》上提出，破窗、涂鸦没人管，会让人觉得这里可以乱来，犯罪就会增多。1990 年代，纽约警察严格处理小的违规，犯罪大幅下降。但下降在这之前已经开始，没有这样做的一些城市也下降了。2006 年重新分析数据的研究者没有找到支持它的证据。",
    source:
      "Wilson & Kelling, “Broken Windows”, The Atlantic Monthly (1982); Harcourt & Ludwig, University of Chicago Law Review 73 (2006)",
    tags: ["犯罪经济学", "城市政策"],
    url: "/sociology/institutions/urbanization",
  },
  {
    id: "nudge-opt-out-organ-donation",
    title: "一个默认选项，让登记捐器官的人从一成变成九成",
    detail:
      "2003 年，两位研究者比较了欧洲各国。在需要自己主动登记的国家，同意捐献器官的人大多很少，例如德国约 12%。在默认同意、不愿意可以退出的国家，比例大多超过九成，例如奥地利约 99.98%。不过登记同意不等于真的捐献，还要看医院怎样安排、家属是否答应。",
    source:
      "Johnson & Goldstein, 'Do Defaults Save Lives?', Science (2003); Thaler & Sunstein, Nudge (2008)",
    tags: ["行为经济学", "助推理论"],
    url: "/economics/concepts/nudge-libertarian-paternalism",
  },
  {
    id: "keynes-hayek-rival",
    title: "两位经济学家在期刊上吵架，私下却很客气",
    detail:
      "1931 年，哈耶克发表长文批评凯恩斯的货币理论，凯恩斯随即回击。前者担心政府干预会让经济更扭曲，后者认为萧条时政府应当多花钱。论战主要集中在那一两年。1944 年，凯恩斯读了哈耶克的《通往奴役之路》，写信称赞，同时追问：政府该管到哪里为止？",
    source:
      "Hayek, Economica (1931); Wapshott, Keynes Hayek: The Clash That Defined Modern Economics (2011)",
    tags: ["凯恩斯", "哈耶克"],
    url: "/economics/debates/keynes-vs-hayek",
  },
  {
    id: "marx-kapital-unfinished",
    title: "《资本论》的后两卷，是恩格斯整理出来的",
    detail:
      "马克思 1867 年出版了《资本论》第一卷。1883 年他去世时，后面的部分还是大量没有完成的手稿，字迹很难辨认。朋友恩格斯花了十一年整理，第二卷在 1885 年出版，第三卷到 1894 年才出版，第二年恩格斯也去世了。学者今天仍在比较手稿，看他改动了多少。",
    source:
      "Engels, Preface to Capital, Vol. III (1894); Marx-Engels-Gesamtausgabe (MEGA²), Section II",
    tags: ["马克思", "政治经济学"],
    url: "/economics/economists/karl-marx",
  },
  {
    id: "adam-smith-moral-sentiments",
    title: "写《国富论》的斯密，更看重自己另一本书",
    detail:
      "《国富论》出版前 17 年，斯密已经写了《道德情操论》，讨论人为什么会同情别人，为什么在意别人怎样看自己。他一生不断修改这本书，1790 年去世那年还出版了大幅扩充的第六版。他的朋友罗米利在信里说，斯密一直认为它远比《国富论》好。",
    source:
      "Smith, The Theory of Moral Sentiments (1759; 6th ed. 1790); Romilly to Dumont, 20 August 1790, in Memoirs of the Life of Sir Samuel Romilly (1840), vol. 1",
    tags: ["亚当·斯密", "道德经济学"],
    url: "/economics/economists/adam-smith",
  },
  {
    id: "negative-oil-price-2020",
    title: "2020 年有一天，卖石油的人要倒贴钱",
    detail:
      "2020 年 4 月 20 日，美国一种原油期货的价格跌到每桶负 37.63 美元。疫情使用油大减，储油罐快要装满。这份合约第二天到期，还拿着它的人必须去接收真正的石油，可是没有地方放，只好付钱请别人接手。同一天，晚一个月交货的石油价格仍然是正数。",
    source:
      "U.S. Commodity Futures Trading Commission, Interim Staff Report: Trading in NYMEX WTI Crude Oil Futures Contract (November 2020)",
    tags: ["石油", "期货", "负价格"],
    url: "/economics/case-studies/wti-2020-negative-may-settlement",
  },
  {
    id: "ireland-gdp-grew-26-percent",
    title: "爱尔兰的经济，一年“增长”了 26%",
    detail:
      "2016 年，爱尔兰统计局公布，2015 年的国内生产总值增长了 26.3%。普通人的生活并没有突然变好，主要是一些跨国公司把专利等资产转到了爱尔兰的账上，它们的产出也就算在爱尔兰。后来，统计局另外公布一个修正过的指标，更接近当地人的真实收入。",
    source:
      "Central Statistics Office (Ireland), National Income and Expenditure Annual Results 2015 (12 July 2016)",
    tags: ["GDP", "爱尔兰", "跨国公司"],
    url: "/economics/case-studies/ireland-2015-gdp-gnistar",
  },
  {
    id: "tulip-mania-less-ruinous",
    title: "郁金香狂热没有毁掉荷兰",
    detail:
      "1637 年初，荷兰最贵的郁金香球茎能换一栋不错的房子，2 月突然没人肯买了。传说许多人倾家荡产，甚至投河。历史学家戈德加查阅当时的档案，找不到因此破产的人：买卖多在少数商人和工匠之间进行，很多钱还没有真正付出。夸张的故事，多来自当时讽刺投机的小册子。",
    source:
      "Goldgar, Tulipmania: Money, Honor, and Knowledge in the Dutch Golden Age (University of Chicago Press, 2007)",
    tags: ["郁金香", "泡沫", "荷兰"],
    url: "/economics/case-studies/tulip-mania",
  },
];
