import { getReadingPath, type ReadingPath } from "./reading-paths";

interface ChapterQuestion {
  chapter: string;
  question: string;
}

interface ReadingGuide {
  question: string;
  entries: [ChapterQuestion, ChapterQuestion];
  continuation: { route: string; chapter: string; reason: string };
}

// Use canonical chapter URLs so rearranging the contents preserves editorial choices.
export const READING_GUIDES: Readonly<Record<string, ReadingGuide | undefined>> = {
  "western-philosophy": {
    question: "从泰勒斯追问万物由什么构成，到休谟追问因果凭什么成立，哲学家怎样改变了提问的方法？",
    entries: [
      {
        chapter: "/philosophy/thinkers/socrates",
        question: "苏格拉底怎样让一个自信的回答露出矛盾？",
      },
      {
        chapter: "/philosophy/thinkers/hume",
        question: "一件事总跟在另一件事后面，足以说明因果吗？",
      },
    ],
    continuation: {
      route: "great-questions",
      chapter: "/philosophy/questions/what-is-knowledge",
      reason: "沿着休谟的怀疑继续追问，一个碰巧为真的信念算不算知识。",
    },
  },
  "great-questions": {
    question: "当两个人都能为自己的答案辩护，我们还凭什么比较哪种理由更好？",
    entries: [
      {
        chapter: "/philosophy/questions/what-is-knowledge",
        question: "猜中了答案，和知道答案，差在哪里？",
      },
      {
        chapter: "/philosophy/questions/what-is-justice",
        question: "一项规则对所有人相同，它就公正吗？",
      },
    ],
    continuation: {
      route: "thought-experiments",
      chapter: "/philosophy/experiments/veil-of-ignorance",
      reason: "把正义问题放进无知之幕，试着在未知自身处境时选择规则。",
    },
  },
  "thought-experiments": {
    question: "只换掉故事里的一个条件，为什么原先确信的道德判断也会跟着变？",
    entries: [
      {
        chapter: "/philosophy/experiments/ship-of-theseus",
        question: "船板逐块换新后，哪一艘才是原来的船？",
      },
      {
        chapter: "/philosophy/experiments/marys-room",
        question: "读过所有色彩知识的人，第一次见到红色还会学到什么？",
      },
    ],
    continuation: {
      route: "great-questions",
      chapter: "/philosophy/questions/what-is-consciousness",
      reason: "从玛丽第一次见到红色的情境，转向意识体验本身能否得到解释。",
    },
  },
  "cosmos-story": {
    question: "我们怎样用今天收到的光，还原恒星出现以前的宇宙？",
    entries: [
      {
        chapter: "/cosmology/knowledge-base/宇宙微波背景",
        question: "微波背景里细小的温差留下了什么线索？",
      },
      {
        chapter: "/cosmology/knowledge-base/暗物质与暗能量",
        question: "星系的运动和宇宙的膨胀分别提示了什么？",
      },
    ],
    continuation: {
      route: "physics-grand-tour",
      chapter: "/universe-physics/knowledge-base/相对论--广义相对论",
      reason: "宇宙膨胀需要用时空的几何来描述，可以从广义相对论继续。",
    },
  },
  "physics-grand-tour": {
    question: "从落下的物体到黑洞边缘，什么时候必须换一套物理定律？",
    entries: [
      {
        chapter: "/universe-physics/knowledge-base/热力学--熵与时间之箭",
        question: "力学方程能倒着算，为什么热水却会冷下来？",
      },
      {
        chapter: "/universe-physics/knowledge-base/相对论--广义相对论",
        question: "如果引力表现为空间和时间的弯曲，自由落体该怎样理解？",
      },
    ],
    continuation: {
      route: "cosmos-story",
      chapter: "/cosmology/knowledge-base/大爆炸理论",
      reason: "把描述引力的理论用到整个宇宙，看看膨胀模型怎样接受观测检验。",
    },
  },
  "great-theorems": {
    question: "数学家怎样分清一条已经证明的定理、一个未解的问题，以及证明本身的边界？",
    entries: [
      {
        chapter: "/mathematics/theorems/fundamental-theorem-of-calculus",
        question: "求曲线下面积和求瞬时变化率为什么能互相抵消？",
      },
      {
        chapter: "/mathematics/theorems/p-vs-np",
        question: "很快核对一个答案，是否意味着也能很快找到它？",
      },
    ],
    continuation: {
      route: "computing-pioneers",
      chapter: "/computer-science/pioneers/alan-turing",
      reason: "从算法的难度转向更基本的界限，看看图灵怎样定义机器能够计算什么。",
    },
  },
  "economics-giants": {
    question: "价格能协调哪些决定，又有哪些合作要靠价格以外的规则？",
    entries: [
      {
        chapter: "/economics/economists/john-maynard-keynes",
        question: "人人都想少花钱，为什么整体经济反而可能更糟？",
      },
      {
        chapter: "/economics/economists/elinor-ostrom",
        question: "共享一片牧场的人，怎样约定并维持使用规则？",
      },
    ],
    continuation: {
      route: "how-society-holds-together",
      chapter: "/sociology/concepts/social-capital",
      reason: "从共同资源的治理转到社会资本，考察长期合作所依赖的关系。",
    },
  },
  "mind-experiments": {
    question: "换掉一句提问、一个旁观者或一个权威指令，人的判断会怎样改变？",
    entries: [
      {
        chapter: "/psychology/experiments/asch-conformity",
        question: "旁人一致给出明显错误的答案时，自己还会坚持吗？",
      },
      {
        chapter: "/psychology/experiments/loftus-car-crash-1974",
        question: "事后的一个动词，能改变对车祸的记忆吗？",
      },
    ],
    continuation: {
      route: "from-learning-to-comparison",
      chapter: "/education/assessment-and-equity/assessment-as-inference",
      reason: "把实验测量的难题带进课堂，追问一次测验究竟能推断出什么。",
    },
  },
  "computing-pioneers": {
    question: "怎样把一串符号变成机器可执行的步骤，又怎样知道机器做不到什么？",
    entries: [
      {
        chapter: "/computer-science/pioneers/alan-turing",
        question: "图灵为什么用一条纸带讨论一切可计算的步骤？",
      },
      {
        chapter: "/computer-science/pioneers/claude-shannon",
        question: "消息的内容不同，也能用同一种单位衡量信息吗？",
      },
    ],
    continuation: {
      route: "great-theorems",
      chapter: "/mathematics/theorems/p-vs-np",
      reason: "从能否计算走向计算要花多久，再看寻找答案和验证答案的差别。",
    },
  },
  "human-civilization": {
    question: "把人类历史分成几个时代时，我们选了哪些变化来划界？",
    entries: [
      {
        chapter: "/human-history/eras/classical",
        question: "古典时代的城市、国家和思想怎样组织共同生活？",
      },
      {
        chapter: "/human-history/eras/earlyModern",
        question: "从中世纪转向近代，哪些变化跨出了原有的地域边界？",
      },
    ],
    continuation: {
      route: "from-culture-to-repatriation",
      chapter: "/anthropology/prehistory-and-archaeology/stratigraphy-and-context",
      reason: "把时代叙事缩小到一次发掘，看看一层土能为年代和生活方式提供哪些证据。",
    },
  },
  "life-on-earth": {
    question: "一颗岩石行星怎样经历大气变化、复杂细胞出现和物种大规模消失？",
    entries: [
      {
        chapter: "/life-science/timeline/great-oxidation",
        question: "氧气在大气中累积，怎样改变了生命的生存条件？",
      },
      {
        chapter: "/life-science/timeline/kpg-extinction",
        question: "白垩纪末的灾变为什么同时意味着消失和新的机会？",
      },
    ],
    continuation: {
      route: "great-extinctions",
      chapter: "/life-science/extinctions/cretaceous",
      reason: "近看白垩纪末这一次灭绝，把突变的环境和化石记录对应起来。",
    },
  },
  "great-extinctions": {
    question: "五次大灭绝都留下物种骤减的记录，它们的成因和幸存者也相同吗？",
    entries: [
      {
        chapter: "/life-science/extinctions/permian",
        question: "二叠纪末的环境变化为何能波及海洋和陆地？",
      },
      {
        chapter: "/life-science/extinctions/cretaceous",
        question: "怎样从地层证据追溯白垩纪末的撞击？",
      },
    ],
    continuation: {
      route: "earth-from-rock-to-plate",
      chapter: "/earth-science/concepts/igneous-sedimentary-metamorphic-rocks",
      reason: "学会辨认不同岩石的形成过程，再看地层记录究竟保留了什么。",
    },
  },
  "early-life-fossil-evidence": {
    question: "一块岩石保留的形状、颜色和化学成分，分别能证明什么？",
    entries: [
      {
        chapter: "/life-science/species/grypania",
        question: "螺旋清楚、细胞边界模糊的化石，怎样才能确定亲缘？",
      },
      {
        chapter: "/life-science/species/haikouichthys",
        question: "眼部黑色斑点需要哪些证据才能被解释为成像结构？",
      },
    ],
    continuation: {
      route: "life-on-earth",
      chapter: "/life-science/timeline/cambrian-explosion",
      reason: "把海口鱼放回地层序列，比较埃迪卡拉纪末到寒武纪的动物群落。",
    },
  },
  "feathers-and-flight": {
    question: "化石上看得见羽毛，怎样判断它曾经参与飞行？",
    entries: [
      {
        chapter: "/life-science/species/microraptor",
        question: "把小盗龙的后腿摆到不同位置，风洞里的滑翔表现会怎么变？",
      },
      {
        chapter: "/life-science/species/confuciusornis",
        question: "紫色光源照出的软组织边界，怎样帮助重建孔子鸟的翼形？",
      },
    ],
    continuation: {
      route: "great-extinctions",
      chapter: "/life-science/extinctions/cretaceous",
      reason: "沿着鸟类谱系继续读，比较哪些恐龙在白垩纪末消失，哪些支系延续到了古近纪。",
    },
  },
  "how-medicine-learned-to-know": {
    question: "病人好转之后，我们怎样判断是哪一种干预起了作用？",
    entries: [
      { chapter: "/medicine/concepts/clinical-trials", question: "为什么要把受试者随机分组？" },
      {
        chapter: "/medicine/concepts/informed-consent",
        question: "一个试验即使能回答问题，参与者还需要知道什么？",
      },
    ],
    continuation: {
      route: "from-learning-to-comparison",
      chapter: "/education/assessment-and-equity/assessment-as-inference",
      reason: "临床结局和考试分数都需要解释，换到教育场景看看测量能支持多强的推断。",
    },
  },
  "chemistry-from-table-to-bond": {
    question: "元素周期表里一个空格，怎样变成可以拿去寻找新元素的预言？",
    entries: [
      {
        chapter: "/chemistry/milestones/mendeleev-periodic-law",
        question: "尚未发现的元素，哪些性质可以先写下来？",
      },
      {
        chapter: "/chemistry/concepts/chemical-equilibrium",
        question: "正反反应都还在进行，为什么总体组成能保持稳定？",
      },
    ],
    continuation: {
      route: "how-machines-are-made-to-work",
      chapter: "/engineering/foundations/electricity-and-motors",
      reason: "从电子转移走到电流的用途，看看电机如何把电能变成转动。",
    },
  },
  "earth-from-rock-to-plate": {
    question: "从手里的一块石头，怎样推到一整片板块的运动？",
    entries: [
      {
        chapter: "/earth-science/concepts/rock-cycle",
        question: "同一批物质怎样先后留下不同岩石的履历？",
      },
      {
        chapter: "/earth-science/concepts/plate-boundaries",
        question: "两块板块相遇，一定会挤出山脉吗？",
      },
    ],
    continuation: {
      route: "life-on-earth",
      chapter: "/life-science/timeline/great-oxidation",
      reason: "从板块留下的岩石记录，转向岩石保存的大气含氧变化。",
    },
  },
  "how-courts-learned-to-decide": {
    question: "法院怎样把一场具体纠纷写成后来案件也能使用的理由？",
    entries: [
      {
        chapter: "/law/foundations/how-courts-decide",
        question: "同一件事进入法庭，哪些事实会影响判决？",
      },
      {
        chapter: "/law/judgment-analyses/donoghue-v-stevenson-duty-of-care",
        question: "一瓶饮料怎样引出了对陌生人的注意义务？",
      },
    ],
    continuation: {
      route: "how-states-keep-order",
      chapter: "/political-science/institutions/constitutionalism-separation-of-powers",
      reason: "法院能审查其他机关的决定吗？从具体判例转向分权制度。",
    },
  },
  "how-language-is-put-together": {
    question: "听见声音到听懂言外之意，中间需要做多少层判断？",
    entries: [
      {
        chapter: "/linguistics/sounds-and-signs/phonemes-and-sound-systems",
        question: "怎样检验两个听起来不同的音是否会区分词义？",
      },
      {
        chapter: "/linguistics/words-sentences-meaning/pragmatics",
        question: "同一句话换个场合，听者为什么会读出另一层意思？",
      },
    ],
    continuation: {
      route: "from-story-to-canon",
      chapter: "/literature/theory-and-method/close-reading",
      reason: "把语境与意义的关系带进细读，看看改动一个词会怎样改变解读。",
    },
  },
  "how-society-holds-together": {
    question: "人际关系怎样影响一个人能得到的消息、资源和机会？",
    entries: [
      {
        chapter: "/sociology/concepts/social-stratification",
        question: "更多人向上流动时，出身带来的优势也一定缩小了吗？",
      },
      {
        chapter: "/sociology/concepts/social-network-analysis",
        question: "为什么一个不太熟的人有时能带来更新的消息？",
      },
    ],
    continuation: {
      route: "economics-giants",
      chapter: "/economics/economists/elinor-ostrom",
      reason: "把关系和信任放进共同资源的治理，看合作怎样变成可以执行的规则。",
    },
  },
  "how-states-keep-order": {
    question: "对外想要安全、对内想约束权力，国家分别面对什么难题？",
    entries: [
      {
        chapter: "/political-science/international-relations/security-dilemma-war-peace",
        question: "一方为自保而行动，为什么另一方反而更不安全？",
      },
      {
        chapter: "/political-science/institutions/federalism",
        question: "同一片领土上，中央与地方怎样划分决定权？",
      },
    ],
    continuation: {
      route: "how-courts-learned-to-decide",
      chapter: "/law/judgment-analyses/marbury-v-madison-judicial-review",
      reason: "沿着权力边界去看马伯里案，观察司法审查怎样从具体争议中形成。",
    },
  },
  "how-pictures-are-built": {
    question: "说一张画很稳、很深或很拥挤，能在画面上指给别人看吗？",
    entries: [
      { chapter: "/arts/foundations/composition-balance", question: "视线为什么停在画面一侧？" },
      {
        chapter: "/arts/foundations/perspective-and-space",
        question: "画上的平行线朝哪里汇合？这能告诉我们观察者站在哪里吗？",
      },
    ],
    continuation: {
      route: "from-story-to-canon",
      chapter: "/literature/theory-and-method/close-reading",
      reason: "把构图分析的习惯带进文本，试着用具体词句支撑一种解读。",
    },
  },
  "how-machines-are-made-to-work": {
    question: "机器从能够转动到可以可靠运行，设计者还要解决哪些问题？",
    entries: [
      {
        chapter: "/engineering/foundations/steam-and-engines",
        question: "热机把热变成功时，效率受什么约束？",
      },
      {
        chapter: "/engineering/foundations/control-and-feedback",
        question: "机器怎样发现自己偏离目标，并把误差纠回来？",
      },
    ],
    continuation: {
      route: "physics-grand-tour",
      chapter: "/universe-physics/knowledge-base/经典物理--能量守恒",
      reason: "回到能量守恒，给机器的输入、输出和损耗算一笔总账。",
    },
  },
  "from-story-to-canon": {
    question: "谁把一件事讲成故事，又是谁决定哪些故事值得一代代读下去？",
    entries: [
      {
        chapter: "/literature/world-traditions/epic-as-public-memory",
        question: "一首史诗怎样参与保存群体的记忆？",
      },
      {
        chapter: "/literature/theory-and-method/close-reading",
        question: "小说里一把没有收走的钥匙，能支撑几种解读？",
      },
    ],
    continuation: {
      route: "from-religion-to-secularization",
      chapter: "/religion/texts-and-canons/scripture-and-canon",
      reason: "把文学书单与宗教经典的形成并读，比较选择、传抄和解释的权力。",
    },
  },
  "from-religion-to-secularization": {
    question: "要说一个社会正在世俗化，究竟要观察信念、参与还是制度？",
    entries: [
      {
        chapter: "/religion/religion-foundations/ritual-and-practice",
        question: "一场仪式怎样改变参与者在共同体中的位置？",
      },
      {
        chapter: "/religion/texts-and-canons/scripture-and-canon",
        question: "有些文本为什么会进入经典，有些则留在外面？",
      },
    ],
    continuation: {
      route: "how-society-holds-together",
      chapter: "/sociology/thinkers/emile-durkheim",
      reason: "从集体仪式转向涂尔干，考察社会联结如何成为研究对象。",
    },
  },
  "from-culture-to-repatriation": {
    question: "一件出土器物从哪里来，谁有权解释它，又该由谁保管？",
    entries: [
      {
        chapter: "/anthropology/prehistory-and-archaeology/stratigraphy-and-context",
        question: "同一枚钱币出现在不同的土层里，能给谁的年代划界？",
      },
      {
        chapter: "/anthropology/comparison-and-ethics/fieldnotes-and-representation",
        question: "田野笔记保存了谁的观察，又遗漏了谁的声音？",
      },
    ],
    continuation: {
      route: "how-courts-learned-to-decide",
      chapter: "/law/foundations/sources-of-law",
      reason: "从遗产归还中的权利主张，转向法院用来判断效力的法律渊源。",
    },
  },
  "from-learning-to-comparison": {
    question: "怎样判断学生真的学会了，再把这种判断用于班级和国家之间的比较？",
    entries: [
      {
        chapter: "/education/cognition-and-memory/memory-spacing-and-transfer",
        question: "今天答得很熟，一周后还能在新题里用出来吗？",
      },
      {
        chapter: "/education/assessment-and-equity/assessment-as-inference",
        question: "两个学生都考了八分，为什么下一步的教学可能不同？",
      },
    ],
    continuation: {
      route: "mind-experiments",
      chapter: "/psychology/experiments/loftus-car-crash-1974",
      reason: "从测验中的回忆任务转到虚假记忆实验，看看提问方式怎样改变回答。",
    },
  },
  "how-buildings-stand": {
    question: "石头、钢和木头都有重量，也都会变形，它们搭成的房子为什么能站几百年？",
    entries: [
      {
        chapter: "/arts/architecture/gothic-cathedral-flying-buttress",
        question: "墙上开了那么多窗，屋顶的推力到哪里去了？",
      },
      {
        chapter: "/engineering/frontiers/hyatt-regency-walkway-collapse",
        question: "只改动一个接头，为什么会让整条走廊掉下来？",
      },
    ],
    continuation: {
      route: "how-machines-are-made-to-work",
      chapter: "/engineering/foundations/control-and-feedback",
      reason: "房子靠结构站稳，机器还要时时纠正自己的偏差，接着看反馈怎样工作。",
    },
  },
  "how-sound-becomes-music": {
    question: "空气只是一疏一密地振动，人为什么能从里面听出旋律、节奏和情绪？",
    entries: [
      {
        chapter: "/mathematics/concepts/why-twelve-perfect-fifths-do-not-close",
        question: "钢琴调得很准，为什么每个音仍然差一点？",
      },
      {
        chapter: "/arts/media/kunqu-peony-pavilion-singing",
        question: "一句唱词只有几个字，为什么要唱那么久？",
      },
    ],
    continuation: {
      route: "how-pictures-are-built",
      chapter: "/arts/foundations/composition-balance",
      reason: "耳朵听得出音乐的重心，眼睛也能找到一幅画的重心，接着去看构图。",
    },
  },
  "what-we-learned-in-2026": {
    question: "同一年里，哪些发现证实了大家的想法，哪些推翻了它？",
    entries: [
      {
        chapter: "/universe-physics/frontier/icecube-neutrinos-in-south-pole-ice",
        question: "几乎什么都能穿过的粒子，要用多大的网才捉得住？",
      },
      {
        chapter: "/computer-science/frontier/exponential-time-hypothesis-falls",
        question: "许多论文都从同一个假设出发，它错了以后怎么办？",
      },
    ],
    continuation: {
      route: "machines-that-check-proofs",
      chapter: "/mathematics/frontier/ai-formal-proof",
      reason: "接着看人们怎样教会机器检查证明，黎曼猜想的那份代码就从这里来。",
    },
  },
  "clever-everyday-things": {
    question: "每天都用、却很少留意的东西，设计的人替我们提前想到了哪些意外？",
    entries: [
      {
        chapter: "/engineering/machines/elevator-safety-brake",
        question: "钢丝绳断了，电梯会一直掉下去吗？",
      },
      {
        chapter: "/computer-science/algorithms/qr-code-survives-a-torn-corner",
        question: "二维码缺了一块，丢掉的内容从哪里补回来？",
      },
    ],
    continuation: {
      route: "how-buildings-stand",
      chapter: "/engineering/civil/skyscrapers",
      reason: "小东西里的巧思，放大到一座房子也用得上，接着看高楼怎样站稳。",
    },
  },
  "machines-that-check-proofs": {
    question: "如果一份证明由机器确认无误，却没有人能读懂，我们算不算知道了答案？",
    entries: [
      {
        chapter: "/mathematics/theorems/four-color-theorem",
        question: "检查一千多种地图的计算机，算不算证明了定理？",
      },
      {
        chapter: "/mathematics/frontier/machine-checked-millennium-proofs",
        question: "机器已经说它对，数学家为什么还不满足？",
      },
    ],
    continuation: {
      route: "great-questions",
      chapter: "/philosophy/questions/what-is-knowledge",
      reason: "机器说它对，和你明白它为什么对，差别在哪里？接着问什么叫知道。",
    },
  },
  "living-religions": {
    question: "几十亿人每天祷告、礼拜或者上香，他们各自相信什么，又为什么这样做？",
    entries: [
      {
        chapter: "/religion/religion-foundations/buddhism",
        question: "佛陀说自己不是神，为什么还有人向他祈求？",
      },
      {
        chapter: "/religion/religion-foundations/judaism",
        question: "没有国家和圣殿，一个宗教靠什么延续了两千年？",
      },
    ],
    continuation: {
      route: "from-religion-to-secularization",
      chapter: "/religion/secularization/secularization-debate",
      reason: "认识了几种信仰以后，再看现代社会里宗教是在消失，还是换了位置。",
    },
  },
  "a-human-life": {
    question: "从出生到告别，人人都会遇到的几件大事，研究者现在知道些什么？",
    entries: [
      {
        chapter: "/psychology/phenomena/habits",
        question: "养成一个习惯，到底需要多少天？",
      },
      {
        chapter: "/psychology/phenomena/grief",
        question: "失去亲人以后，真的要依次走过五个阶段吗？",
      },
    ],
    continuation: {
      route: "mind-experiments",
      chapter: "/psychology/experiments/marshmallow-test",
      reason: "想知道这些说法怎样得来，可以从一个让孩子独自面对棉花糖的实验看起。",
    },
  },
  "numbers-in-daily-life": {
    question: "不靠高深的数学，怎样看懂账单、震级、疫情图和理财广告里的数字？",
    entries: [
      {
        chapter: "/mathematics/concepts/averages",
        question: "首富走进酒吧，每个人就都成了富翁吗？",
      },
      {
        chapter: "/mathematics/concepts/exponential-growth",
        question: "睡莲每天加倍，第 30 天盖满池塘，哪一天盖住一半？",
      },
    ],
    continuation: {
      route: "great-theorems",
      chapter: "/mathematics/theorems/prime-number-theorem",
      reason: "会用这些数以后，再看数学家怎样证明质数越往后越稀疏。",
    },
  },
  "a-house-that-keeps-you-alive": {
    question: "人类的寿命延长了一倍多，家里哪几样不起眼的东西出了力？",
    entries: [
      {
        chapter: "/engineering/civil/flush-toilet",
        question: "马桶流行以后，伦敦的霍乱为什么一度更严重？",
      },
      {
        chapter: "/medicine/diseases/food-poisoning",
        question: "昨晚那家饭馆，真的是让你拉肚子的元凶吗？",
      },
    ],
    continuation: {
      route: "how-medicine-learned-to-know",
      chapter: "/medicine/concepts/germ-theory",
      reason: "知道了洗手有用，再看人们怎样确认，看不见的小东西真的会让人生病。",
    },
  },
  "animals-beside-us": {
    question: "动物怎样寻找食物、养育后代和互相沟通，我们又怎样改变了它们？",
    entries: [
      {
        chapter: "/life-science/species/leafcutter-ant",
        question: "蚂蚁怎样比人类早几千万年学会种地？",
      },
      {
        chapter: "/life-science/species/african-elephant",
        question: "大旱来临时，为什么老祖母最重要？",
      },
    ],
    continuation: {
      route: "life-on-earth",
      chapter: "/life-science/timeline/cambrian-explosion",
      reason: "认识了身边的动物，再回到五亿多年前，看各种身体最初怎样出现。",
    },
  },
};

export function chapterEntry(path: ReadingPath, chapter: string) {
  const index = path.steps.findIndex((step) => step.href === chapter);
  const step = path.steps[index];
  if (!step) return undefined;
  return {
    title: step.title,
    number: index + 1,
    href: `${step.href}?path=${path.slug}&step=${index + 1}`,
  };
}

export function nextReading(guide: ReadingGuide) {
  const { route, chapter, reason } = guide.continuation;
  const path = getReadingPath(route);
  if (!path) return undefined;
  const entry = chapterEntry(path, chapter);
  return entry && { path, entry, reason };
}
