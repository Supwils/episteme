import type { Curiosity } from "@/lib/curiosities";

export const PSYCHOLOGY_CURIOSITIES: Curiosity[] = [
  {
    id: "cocktail-party-effect",
    title: "专心听别人说话时，约三分之一的人能听见自己的名字",
    detail:
      "在吵闹的聚会上，我们能只听一个人说话，忽略周围的声音。可是，如果旁边有人提到你的名字，你有时会忽然听见。实验让人用两只耳朵听不同的内容，只注意其中一边，再在另一边念出他的名字，约三分之一的人会发现。可见被忽略的声音，大脑也处理了一部分。",
    source:
      "Cherry, Journal of the Acoustical Society of America 25 (1953); Conway, Cowan & Bunting, Psychonomic Bulletin & Review 8 (2001)",
    tags: ["注意力", "听觉"],
    url: "/psychology/phenomena/perception-physiology",
  },
  {
    id: "blind-spot",
    title: "每只眼睛都有一块看不见的地方",
    detail:
      "视神经从眼球后面穿出去，那里没有感光细胞，叫作盲点。平时两只眼睛一起看，另一只眼睛能补上这一块。只用一只眼睛时，大脑会根据周围的颜色和花纹把它填满，所以看不到黑洞。闭上一只眼，慢慢移动纸上的小圆点，就能找到它消失的位置。",
    source:
      "“Illumination by short-wavelength light inside the blind spot decreases light detectability” (PMC11363485)",
    tags: ["知觉", "盲点"],
    url: "/psychology/phenomena/perception-physiology",
  },
  {
    id: "tip-of-tongue",
    title: "话到嘴边想不起来，却能猜对第一个字母",
    detail:
      "1966 年，布朗和麦克尼尔给 56 个人念少见单词的解释，请他们说出这个词。有些人觉得就在嘴边，却说不出来。研究者请他们猜开头的字母，有一半以上猜对了，不少人还说对了音节数。这说明，词还存在记忆里，只是一时没能完整地取出来。",
    source: "Brown & McNeill, Journal of Verbal Learning and Verbal Behavior 5 (1966): 325–337",
    tags: ["记忆", "提取"],
    url: "/psychology/phenomena/a-word-on-the-tip-of-the-tongue",
  },
  {
    id: "anchoring-effect",
    title: "随便转出一个数字，也会影响你的判断",
    detail:
      "1974 年，特沃斯基和卡尼曼让人转动一个写着数字的转盘，它实际上只会停在 10 或 65。然后请人估计，联合国里有多少比例是非洲国家。看到 10 的人，答案多在 25% 左右；看到 65 的人，多在 45% 左右。买东西时先看到的标价，也可能这样影响你。",
    source: "Tversky & Kahneman, Science 185 (1974): 1124–1131",
    tags: ["认知偏误", "判断", "启发式"],
    url: "/psychology/phenomena/anchoring-bias",
  },
  {
    id: "inattentional-blindness",
    title: "数传球的人，约一半没看见走过的“大猩猩”",
    detail:
      "1999 年，西蒙斯和夏布里斯请人看一段打篮球的录像，数出白队传了几次球。录像中途，一个穿大猩猩服装的人从画面中间走过。综合各种条件，约有一半的人事后说没有看到。眼睛对着某样东西，注意力却在别处，就可能完全察觉不到它。",
    source: "Simons & Chabris, Perception 28 (1999): 1059–1074",
    tags: ["注意力", "视觉感知", "非注意性盲视"],
    url: "/psychology/experiments/gorilla-invisibility",
  },
  {
    id: "mere-exposure-effect",
    title: "看得多了，就会更喜欢一点",
    detail:
      "1968 年，扎荣茨给学生看一些他们不认识、像汉字的符号，有的出现很多次，有的只出现一两次。出现越多的，学生越觉得它的意思是好的。1989 年有人汇总了 208 项实验，效应确实存在，但不算大，而且出现次数太多以后，好感不会一直增加。",
    source:
      "Zajonc, Journal of Personality and Social Psychology 9 (1968); Bornstein, Psychological Bulletin 106 (1989)",
    tags: ["态度", "偏好", "接触"],
    url: "/psychology/phenomena/mere-exposure-effect",
  },
  {
    id: "false-memory-implant",
    title: "有人会“想起”自己小时候没发生过的事",
    detail:
      "1995 年，洛夫特斯和皮克雷尔让 24 人读几则童年故事，其中“在商场走丢”是编造的，后来有 6 人说自己全部或部分记得。2023 年重做的实验有 123 人，这个比例是 35%。不过，许多人只说出很少的细节，有些讲的可能是另一次真实经历，所以数字怎样理解仍有争论。",
    source: "Loftus & Pickrell (1995); Murphy et al. (2023); Andrews & Brewin (2024)",
    tags: ["错误记忆", "记忆可塑性", "目击证词"],
    url: "/psychology/phenomena/false-memory",
  },
  {
    id: "serial-position-effect",
    title: "记一串词，开头和结尾最容易记住",
    detail:
      "给你念二十个词，马上请你写下来，通常最后几个记得最好，其次是最前面几个，中间的最差。前面的词有更多时间在心里重复，后面的词刚刚听过。1966 年的实验发现，如果念完以后先数 30 秒的数再写，结尾的优势就消失了，开头的优势还在。",
    source:
      "Murdock (1962); Glanzer & Cunitz, Journal of Verbal Learning and Verbal Behavior 5 (1966): 351–360",
    tags: ["记忆", "序列位置", "长短时记忆"],
    url: "/psychology/phenomena/serial-position-effect",
  },
  {
    id: "sunk-cost-fallacy",
    title: "票买得贵的人，去看戏的次数更多",
    detail:
      "1985 年，阿克斯和布卢默在一家剧院做实验：买季票的人，有的付全价，有的随机得到折扣，座位和演出完全一样。之后半年，付全价的人去得更勤。钱已经花了，收不回来，本不该影响今晚想不想看戏。为了“不浪费”而继续坚持，这种现象叫沉没成本谬误。",
    source: "Arkes & Blumer, Organizational Behavior & Human Decision Processes (1985)",
    tags: ["决策", "损失厌恶", "沉没成本"],
    url: "/psychology/phenomena/sunk-cost-fallacy",
  },
  {
    id: "dunning-kruger-caveat",
    title: "考得最差的人，常以为自己在中等以上",
    detail:
      "1999 年，邓宁和克鲁格请学生做逻辑题，再估计自己的名次。成绩最差的一组平均以为自己超过了 62% 的同学，实际只超过 12%。有人说这证明“越无知越自信”，但后来的研究者指出，一部分差距来自统计上的规律：分数极低的人，估计时只能往高处偏。",
    source: "Kruger & Dunning (1999); Gignac & Zajenkowski (2020); Nuhfer et al. (2016)",
    tags: ["元认知", "自我评估", "达克效应"],
    url: "/psychology/phenomena/dunning-kruger",
  },
  {
    id: "change-blindness",
    title: "问路的人中途换了一个，一半的人没发现",
    detail:
      "1998 年，西蒙斯和莱文在大学校园做了个实验。一个人向路人问路，谈到一半，两个人抬着一扇门从他们中间穿过，问路的人趁机换成了另一个。十五位路人里，有八位没有发现，继续指路。只要变化发生时视线被打断，很明显的不同也可能被漏掉。",
    source: "Simons & Levin, Psychonomic Bulletin & Review (1998)",
    tags: ["知觉", "视觉", "注意力"],
    url: "/psychology/phenomena/change-blindness",
  },
  {
    id: "verbal-overshadowing",
    title: "用话描述一张脸之后，反而更难认出它",
    detail:
      "1990 年，研究者让人看一段抢劫录像。有些人随后写下劫匪的长相，有些人做别的事。结果，写过的人从照片里认出劫匪的比例更低。2014 年，几十个实验室重做，确认有这个现象，但比原来小；如果看完后隔二十分钟再描述，认对的比例低约 16 个百分点。",
    source:
      "Schooler & Engstler-Schooler, Cognitive Psychology (1990); Alogna et al., Perspectives on Psychological Science 9 (2014)",
    tags: ["目击证词", "记忆", "言语"],
  },
  {
    id: "bystander-effect",
    title: "旁边的人越多，每个人越可能等别人先动手",
    detail:
      "1968 年的实验里，学生从耳机里听到另一个人突然发病求救。以为只有自己听见的，85% 很快去找人帮忙；以为还有另外四人听见的，只有 31%。但人多不代表没人帮忙：2019 年的研究查看了三个国家 219 场街头冲突的录像，约九成至少有一个人上前干预。",
    source:
      "Darley & Latané, Journal of Personality and Social Psychology (1968); Philpot et al., American Psychologist 75 (2020): 66–75",
    tags: ["社会影响", "旁观者效应", "责任分散"],
    url: "/psychology/experiments/darley-latane-1968",
  },
  {
    id: "peak-end-rule",
    title: "多受 30 秒的罪，人们反而更愿意再来一次",
    detail:
      "1993 年，32 人把手放进 14 度的冷水里 60 秒；另一次先放 60 秒，再多放 30 秒，水稍微变暖一点。请他们选一次重做，69% 选了时间更长的那次。人们回想一段经历时，常常更看重最难受的时候和最后的感觉，对总共持续了多久不太敏感。",
    source: "Kahneman et al., Psychological Science (1993)",
    tags: ["体验效用", "记忆", "峰末定律"],
    url: "/psychology/phenomena/peak-end-rule",
  },
  {
    id: "facial-feedback-nuance",
    title: "用牙咬着笔，漫画会变得更好笑吗？",
    detail:
      "1988 年的实验说会：咬笔时嘴角像在微笑，人会觉得漫画更有趣。2016 年，17 个实验室重做，没有得到同样的结果。2022 年，19 个国家的研究者测试了约 3900 人，发现故意做出笑脸能让心情稍微变好，而咬笔这个办法是否有用，仍然说不清。",
    source:
      "Strack et al. (1988); Wagenmakers et al. replication (2016); Coles et al., Nature Human Behaviour (2022)",
    tags: ["情绪", "具身认知", "面部反馈"],
    url: "/psychology/schools/embodied-cognition",
  },
  {
    id: "availability-heuristic",
    title: "容易想起来的事，会让人觉得更常发生",
    detail:
      "1973 年，学生听一份名单，里面 19 位很有名的女性和 20 位不太有名的男性。听完以后，多数人认为女性更多，因为她们的名字更容易想起来。生活中也一样：空难的新闻给人印象很深，所以许多人更怕坐飞机，其实按里程计算，开车的死亡风险高得多。",
    source: "Tversky & Kahneman, Cognitive Psychology (1973)",
    tags: ["启发式", "风险感知", "认知偏误"],
    url: "/psychology/phenomena/availability-heuristic",
  },
  {
    id: "embodied-number-line",
    title: "你心里的数字，是从左排到右的吗？",
    detail:
      "1993 年，德阿纳等人让法国人按键判断数字是单数还是双数。数字小的，左手按得更快；数字大的，右手更快，好像心里有一把从左到右的尺子。2009 年的研究发现，从右往左读写的巴勒斯坦人方向相反。所以，这种习惯很可能与阅读的方向有关。",
    source:
      "Dehaene, Bossini & Giraux, Journal of Experimental Psychology: General (1993); Shaki, Fischer & Petrusic, Psychonomic Bulletin & Review 16 (2009): 328–331",
    tags: ["具身认知", "数字", "空间"],
    url: "/psychology/schools/embodied-cognition",
  },
  {
    id: "illusion-of-explanatory-depth",
    title: "你真的知道拉链是怎样工作的吗？",
    detail:
      "2002 年，研究者请人给自己打分：你有多了解拉链、马桶这类日常用品？接着请他们一步一步写出原理，再重新打分，分数普遍降了下来。每天使用一样东西，很容易让人以为自己懂它。想检查自己懂了没有，可以试着讲给别人听。",
    source:
      "Rozenblit & Keil, “The misunderstood limits of folk science: an illusion of explanatory depth”, Cognitive Science 26 (2002): 521–562",
    tags: ["元认知", "知识错觉", "理解"],
    url: "/psychology/knowledge-base/metacognition-training",
  },
  {
    id: "doorway-forgetting",
    title: "为什么走进另一个房间，就忘了要拿什么？",
    detail:
      "2011 年，研究者让 55 名学生在电脑里的虚拟房间搬东西，途中询问刚才拿的是什么。走同样远的路，留在原来房间的人答错 12%，穿过一道门的人答错 19%。一种解释是，大脑把经历分成一段一段，走进新房间就开始新的一段，上一段的内容变得难以找回。",
    source:
      "Radvansky, Krawietz & Tamplin, Quarterly Journal of Experimental Psychology 64 (2011): 1632–1645",
    tags: ["记忆", "事件边界", "遗忘"],
    url: "/psychology/phenomena/what-we-forget-at-a-doorway",
  },
  {
    id: "liking-gap",
    title: "第一次聊天后，对方多半比你以为的更喜欢你",
    detail:
      "2018 年，研究者让陌生人两人一组聊五分钟，再分别回答：你有多喜欢对方？你觉得对方有多喜欢你？平均来看，人们实际给对方的好感分，高于对方猜到的分数。原因之一可能是，聊完以后我们总在想自己哪里说得不好，而对方并没有那么在意。",
    source:
      "Boothby, Cooney, Sandstrom & Clark, “The Liking Gap in Conversations”, Psychological Science 29 (2018): 1742–1756",
    tags: ["社交", "自我评价", "对话"],
    url: "/psychology/phenomena/liking-gap-after-first-conversation",
  },
  {
    id: "one-flash-two-beeps",
    title: "听到两声“嘀”，会把闪一下看成闪两下",
    detail:
      "2002 年，研究者在屏幕上让一个白色圆盘闪一下，同时放出两声很短的声音。许多人报告自己看到圆盘闪了两下。两声之间隔得很近时，这种错觉最明显，隔得久了就会减弱。眼睛和耳朵的信息在大脑里互相影响，声音也能改变我们看到的东西。",
    source:
      "Shams, Kamitani & Shimojo, “Visual illusion induced by sound”, Cognitive Brain Research 14 (2002): 147–152",
    tags: ["错觉", "听觉", "视觉"],
    url: "/psychology/phenomena/one-flash-two-beeps",
  },
  {
    id: "five-stages-were-for-the-dying",
    title: "“哀伤五阶段”研究的，原来不是失去亲人的人",
    detail:
      "否认、愤怒、讨价还价、抑郁、接受，这五个阶段出自 1969 年的《论死亡与临终》。库伯勒-罗斯访问的是自己快要去世的病人。后来的研究没有发现，失去亲人的人会依次走过它们。真实的哀伤更像海浪，会退，也会再来。",
    source: "Kübler-Ross, On Death and Dying (1969); Stroebe, Schut & Boerner, Omega 74 (2017)",
    tags: ["哀伤", "五阶段", "误解"],
    url: "/psychology/phenomena/grief",
  },
  {
    id: "sixty-six-days-not-twenty-one",
    title: "养成习惯要二十一天？那是整形医生说的",
    detail:
      "1960 年，整形医生马尔茨写道，病人大约至少要二十一天才能习惯新面孔，后来被传成二十一天养成任何习惯。2009 年的实验里，人们平均用了六十六天，最快十八天，最慢估计要二百五十四天。漏掉一天，几乎没有影响。",
    source:
      "Lally et al., European Journal of Social Psychology 40 (2010); Maltz, Psycho-Cybernetics (1960)",
    tags: ["习惯", "二十一天", "误解"],
    url: "/psychology/phenomena/habits",
  },
  {
    id: "stale-popcorn",
    title: "坐在电影院里，放了七天的爆米花也会吃完",
    detail:
      "研究者给观众发放了一个星期、像泡沫塑料一样的爆米花。平时看电影总吃爆米花的人，嘴上说不好吃，还是照样吃掉差不多的量。换到会议室，或者改用不习惯的那只手，他们就停下来了。指挥他们的是场合，不是味道。",
    source:
      "Neal et al., “The Pull of the Past”, Personality and Social Psychology Bulletin 37 (2011)",
    tags: ["习惯", "线索", "爆米花"],
    url: "/psychology/phenomena/habits",
  },
];
