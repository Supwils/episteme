import type { Curiosity } from "@/lib/curiosities";

export const EDUCATION_CURIOSITIES: Curiosity[] = [
  {
    id: "star-small-class-not-aide",
    title: "缩小班级有用，给大班加一名助教却几乎没用",
    detail:
      "1985 年，美国田纳西州把刚上学的孩子抽签分到三种班：十几个人的小班，二十多人的普通班，还有配一名全职助教的普通班。几年下来，小班孩子的阅读和数学成绩平均更好，配了助教的大班和普通班却差不多。因为是抽签分班，差别不太可能来自孩子的家庭背景。",
    source:
      "Mosteller, The Future of Children (1995); Krueger, Quarterly Journal of Economics (1999)",
    tags: ["班额", "随机试验"],
    url: "/education/cognition-and-memory/project-star-class-size",
  },
  {
    id: "perry-iq-faded-adult-table",
    title: "上过一所幼儿园的孩子，四十年后仍有差别",
    detail:
      "二十世纪六十年代，美国密歇根州的研究者把 123 名贫困家庭的孩子分成两组，一组上高质量的学前班，老师每周还去家访。智商的优势上小学后几年就消失了。可是到了四十岁，上过学前班的一组高中毕业的更多，收入更高，被捕的更少。样本很小，具体差多少并不确定。",
    source:
      "Schweinhart et al., Lifetime Effects (2005); Heckman et al., Journal of Public Economics (2010)",
    tags: ["学前教育", "纵向研究"],
    url: "/education/learning-foundations/perry-preschool-study",
  },
  {
    id: "desirable-difficulty-hurts-now",
    title: "从没练过那个距离，投得反而比专门练的人准",
    detail:
      "1978 年，研究者教八岁孩子把东西投向目标。一组只练三英尺，另一组只练两英尺和四英尺。十二周后都考三英尺，没练过这个距离的孩子平均投得更准。变着花样练，当时更难，却能学会怎样调整力气。心理学家比约克后来把这类情况叫作“必要的困难”。",
    source:
      "Kerr & Booth, Perceptual and Motor Skills 46 (1978): 395–401; Bjork, in Metcalfe & Shimamura, Metacognition (1994)",
    tags: ["必要难度", "记忆"],
    url: "/education/cognition-and-memory/desirable-difficulty-is-a-condition",
  },
  {
    id: "pisa-is-not-civilization",
    title: "PISA 排名，没有算上已经离开学校的孩子",
    detail:
      "PISA 每隔几年请各国的十五岁学生参加同一套测验，比较阅读、数学和科学。它只抽查还在上学的人。2022 年，哥伦比亚的考生只代表当地约 73% 的十五岁孩子，其余的多数已经辍学，或者还在读更低的年级。所以看名次以前，先要看每个国家有多少孩子算在里面。",
    source: "OECD, PISA 2022 Results (Volume I) (2023)",
    tags: ["PISA", "比较教育"],
    url: "/education/comparison-and-policy/pisa-is-not-civilization",
  },
  {
    id: "spacing-beats-cramming",
    title: "他背了多年没有意义的音节，画出遗忘的曲线",
    detail:
      "十九世纪八十年代，艾宾浩斯拿自己做实验，背诵一串串没有意思的音节，隔一段时间再重新背，看能省下多少工夫。一小时后，省下的已经不到一半，后来忘得越来越慢。后人汇总几百项实验，发现同样的学习时间，分几天用，通常比一次用完记得更久。",
    source: "Ebbinghaus, Über das Gedächtnis (1885); Cepeda et al., Psychological Bulletin (2006)",
    tags: ["间隔效应", "记忆"],
    url: "/education/cognition-and-memory/memory-spacing-and-transfer",
  },
  {
    id: "homework-allocates-evening",
    title: "小学生作业做得多，成绩不一定更好",
    detail:
      "2006 年，研究者汇总了美国的多项调查，比较学生花在作业上的时间和成绩。在中学，两者有一点关联；在小学，几乎看不出关联。这种调查不能证明作业没用，因为成绩差的孩子可能本来就要做得更久。家里有没有安静的桌子、有没有人能讲题，也会影响结果。",
    source: "Cooper, Robinson & Patall, Review of Educational Research (2006)",
    tags: ["作业", "家庭时间"],
    url: "/education/learning-foundations/homework-allocates-family-time",
  },
  {
    id: "worked-examples-before-struggle",
    title: "刚学新题型时，看例题可能比自己硬做更有效",
    detail:
      "1985 年，研究者让九年级学生学代数。一组每两题里有一题给出完整解法，另一组全部自己做。看例题的一组学得更快，做后来的同类题时错误也更少。新手自己摸索时，脑子忙着找路，剩不下多少力气去记方法。等到熟练以后，例题的帮助会变小，就该多自己做了。",
    source:
      "Sweller & Cooper, Cognition and Instruction (1985); Chi et al., Cognitive Science (1989)",
    tags: ["样例", "认知负荷"],
    url: "/education/cognition-and-memory/worked-examples-and-self-explanation",
  },
  {
    id: "learning-styles-lack-evidence",
    title: "近九成老师相信的“学习风格”，缺少证据",
    detail:
      "许多人认为，有人适合用眼睛学，有人适合用耳朵学。要证明它，就得让两类人各用两种方法学，看“对上了”的人是否考得更好。2008 年，四位心理学家检查了已有研究，几乎找不到这样的证据。2020 年的一篇综述却发现，十八个国家的教育工作者里约 89% 相信它。",
    source:
      "Pashler, McDaniel, Rohrer & Bjork, Psychological Science in the Public Interest 9 (2008); Newton & Salvi, Frontiers in Education 5 (2020)",
    tags: ["学习风格", "教学"],
    url: "/education/cognition-and-memory/learning-styles-the-matching-test",
  },
  {
    id: "generative-models-break-homework-evidence",
    title: "用聊天机器人练数学，练习更好，考试更差",
    detail:
      "2023 年，土耳其一所高中的近千名学生参加实验。能随便问聊天机器人的一组，练习题成绩比别人高 48%；可是收走机器人以后考试，他们比从来没用过的同学低 17%。另一组用的机器人只给提示，不直接说答案，考试成绩就没有明显下降。",
    source:
      "Bastani et al., “Generative AI without guardrails can harm learning”, PNAS 122 (2025): e2422633122",
    tags: ["生成式模型", "作业", "证据"],
    url: "/education/education-technology/generative-models-change-conditions",
  },
  {
    id: "shadow-education-follows-the-blueprint",
    title: "学校教什么、考什么，补习班就跟着卖什么",
    detail:
      "研究者把围绕学校课程的收费补习叫作“影子教育”，因为它跟着学校变：学校加一门考试，外面就多一种班。韩国政府每年做调查，2025 年约四分之三的中小学生参加课外付费学习。每月收入最高的家庭里，参加的约有 85%；收入最低的家庭里，只有约 53%。",
    source:
      "韩国 2025 年中小学生私教育费调查；Bray, The Shadow Education System (UNESCO IIEP, 1999)",
    tags: ["影子教育", "补习"],
    url: "/education/comparison-and-policy/shadow-education-is-a-market",
  },
  {
    id: "lau-english-only-is-not-equal",
    title: "课本一样、教室一样，听不懂就不算平等",
    detail:
      "二十世纪七十年代初，旧金山约有 1800 名不会英语的华裔学生，和别人坐在同一间教室，却没有得到语言帮助。学区认为大家条件一样，已经很公平。1974 年，美国最高法院一致判定这不行，因为听不懂课的孩子实际上被挡在教育之外。怎样帮助他们，判决留给学区决定。",
    source:
      "Lau v. Nichols, 414 U.S. 563 (1974); Cummins, Bilingualism and Special Education (1984)",
    tags: ["双语教育", "教学语言"],
    url: "/education/curriculum-and-teaching/bilingual-education-is-a-design",
  },
  {
    id: "miller-seven-was-never-a-brain-spec",
    title: "“人一次只能记住七样东西”，作者本人并没当真",
    detail:
      "1956 年，心理学家米勒发现，许多实验的结果都落在七附近，便写了一篇有趣的论文。他在结尾说，这也许只是巧合。他更看重“组块”：把 1949 当作一个年份，四个数字就只占一个位置。后来的实验在防止人们组块以后，测出的数量大约只有四个。",
    source:
      "Miller, Psychological Review 63 (1956): 81–97; Cowan, Behavioral and Brain Sciences 24 (2001): 87–114",
    tags: ["工作记忆", "认知负荷"],
    url: "/education/cognition-and-memory/working-memory-and-load",
  },
  {
    id: "campbell-law-washes-the-curriculum",
    title: "分数关系到饭碗时，有些老师开始替学生改答案",
    detail:
      "美国亚特兰大曾经用考试成绩决定校长和教师的奖惩，分数年年上升。2011 年，州里的调查报告说，在受查的 56 所学校中，44 所有人作弊，有的老师聚在一起擦掉错误答案。心理学家坎贝尔早在七十年代就提醒：一个数字越被用来做重大决定，就越容易被人扭曲。",
    source:
      "Campbell, Evaluation and Program Planning 2 (1979): 67–90；佐治亚州州长特别调查组报告（2011）",
    tags: ["高利害", "洗刷效应"],
    url: "/education/assessment-and-equity/high-stakes-exams-are-institutions",
  },
  {
    id: "oakes-tracking-moves-curriculum",
    title: "快班和慢班的差别，不只在上课的速度",
    detail:
      "二十世纪八十年代，奥克斯研究了美国二十多所中学。快班的课更多讨论和思考，慢班的课更强调基本技能和遵守规矩。许多人进入慢班后很难再换出来，因为没有学过的内容越积越多。贫困家庭和少数族裔的孩子，被分到慢班的也更多。她认为，分班除了反映原来的差距，还会让差距继续扩大。",
    source: "Oakes, Keeping Track (1985); Gamoran, American Sociological Review (1992)",
    tags: ["分流", "机会"],
    url: "/education/curriculum-and-teaching/tracking-and-grouping",
  },
  {
    id: "progresa-cash-buys-attendance",
    title: "墨西哥给穷人发钱，条件是孩子要去上学",
    detail:
      "1997 年，墨西哥开始给农村贫困家庭发补助，孩子必须上学，家人要去体检。研究者趁各村分批加入，比较了先后两组村庄。小学入学率本来就有 94%，几乎没有变化；容易辍学的初中阶段，入学率明显上升，女孩升得更多。不过，去上学和学会知识是两件事。",
    source:
      "Schultz, Economic Development and Cultural Change (2004); Levy, Progress against Poverty (2006)",
    tags: ["条件现金", "就学"],
    url: "/education/comparison-and-policy/conditional-cash-and-enrollment",
  },
  {
    id: "validity-is-not-reliability",
    title: "每次称出来都一样的秤，也可能是错的",
    detail:
      "一台秤每次都多出两公斤，结果很稳定，却不准确。考试也会这样。一份阅读试卷如果时间很紧，反复考都是读得快的人分数高，它测出的也许是速度，未必是理解。所以，教育测量的学者不只问分数稳不稳定，还要问：根据这个分数作出的判断，有没有道理。",
    source:
      "Cronbach & Meehl, Psychological Bulletin (1955); Messick, in Linn, Educational Measurement (1989)",
    tags: ["效度", "构念"],
    url: "/education/assessment-and-equity/validity-is-an-argument",
  },
  {
    id: "pisa-2025-hasty-readers",
    title: "“飞机是用狗做成的”，为什么有人答错？",
    detail:
      "PISA 阅读测验里有一类简短的句子，学生只要判断它说得通还是说不通。2018 年，约 7% 的十五岁学生答得很快，却常常答错；2025 年，这个比例升到 11%。报告把他们叫作“匆忙的读者”。他们为什么变多，是因为手机、考试态度还是别的原因，目前还说不清。",
    source: "OECD, PISA 2025 Results (Volume I) (2026)",
    tags: ["PISA", "阅读", "注意"],
    url: "/education/comparison-and-policy/pisa-2025-hasty-readers",
  },
  {
    id: "market-kids-mental-arithmetic",
    title: "会在菜场算账的孩子，不一定会做课本上的除法",
    detail:
      "研究者到印度的菜场买菜，故意要零散的斤两。摆摊的孩子不用纸笔，九成以上能算对钱数。可是换成学校的三位数除法，加尔各答的这些孩子只有约三分之一会做。德里的学生正好相反，更会做书面题，遇到复杂的买卖，第一次几乎没有人答对。两边的本领都没有自动搬到另一边。",
    source:
      "Banerjee et al., “Children's arithmetic skills do not transfer between applied and academic mathematics”, Nature 639 (2025): 673–681",
    tags: ["数学学习", "迁移", "印度"],
    url: "/education/cognition-and-memory/market-arithmetic-and-school-maths",
  },
  {
    id: "mixed-paintings-learned-better",
    title: "混着看画学得更好，多数人却觉得没有",
    detail:
      "2008 年，120 名大学生学习辨认十二位画家的风格。有些画家的画连着看，有些和别人的穿插着看。测验时换成没见过的画，穿插着看的认对 61%，连着看的只认对 35%。可是考完以后，近八成的人仍然觉得连着看更有帮助，或者两种差不多。",
    source:
      "Kornell & Bjork, “Learning Concepts and Categories”, Psychological Science 19 (2008): 585–592",
    tags: ["交错学习", "归纳学习", "绘画"],
    url: "/education/cognition-and-memory/learning-to-tell-painters-apart",
  },
  {
    id: "casa-dei-bambini-quiet-room",
    title: "别人把她连椅子抬起来，三岁女孩也没有停下",
    detail:
      "1907 年，蒙台梭利在罗马的贫民区照管五十来个孩子。她看见一个三岁左右的女孩把圆柱插进木孔，周围的人唱歌、把她连椅子抬起来，她也不停下，一共重复了四十多次。蒙台梭利由此认为，幼儿并非天生不能专心。",
    source: "Montessori, Il metodo della pedagogia scientifica (1909)",
    tags: ["蒙台梭利", "专注", "幼儿园"],
    url: "/education/learning-foundations/montessori",
  },
];
