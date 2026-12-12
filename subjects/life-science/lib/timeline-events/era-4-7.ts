import { homoSapiensReading, humanOriginsSources } from "../human-origins";
import type { TimelineEvent } from "./types";

export const ERA_4_7_EVENTS: TimelineEvent[] = [
  {
    id: "permian-extinction",
    era: "2.52 亿年前",
    event: "二叠纪大灭绝",
    detail: "海洋物种大规模消失，西伯利亚岩浆侵入的测年与灭绝高峰接近。",
    accent: "#d85a5a",
    category: "animals",
    significance: "二叠纪大灭绝重塑了地球生态系统，为恐龙的崛起创造了条件。",
    keyFigures: [],
    context: {
      before: "二叠纪晚期，盘古大陆形成，内陆干旱加剧，海洋生态系统高度特化。",
      after: "三叠纪早期，生态系统恢复缓慢，幸存物种逐渐辐射演化，恐龙开始出现。",
    },
    connections: ["石炭纪森林", "恐龙崛起", "K-Pg 大灭绝"],
    openQuestions: [
      "西伯利亚暗色岩火山活动与大灭绝之间的时间关系是否精确吻合？",
      "海洋酸化和缺氧事件在灭绝过程中各自扮演了什么角色？",
    ],
    deepReading: {
      introduction:
        "二叠纪末发生了显生宙最大规模的灭绝。Barnosky 等（2011）的汇编列出约 96% 的海洋物种损失，Stanley（2016）按不同方法重新估计为约 81%。属级计数有另外的分母，详见灭绝事件的专题对照。",
      sections: [
        {
          title: "灭绝原因",
          content: [
            "西伯利亚大火成岩省持续活动很久。铀铅测年将早期大规模岩床侵入与海洋生物急剧消失的时间放在一起。岩浆加热富含有机质的沉积物，有可能快速释放大量温室气体。",
            "海水变暖会降低溶氧，同时让许多动物需要更多氧气。模型将温度与供氧条件一同纳入，能解释部分生物地理上的损失分布。酸化和硫化还可能对不同地方及类群造成额外压力。",
          ],
        },
        {
          title: "生态恢复与演化后果",
          content: [
            "部分群落的化石数量较快回升，持续性的造礁环境和复杂食物网则可能需要数百万年重组。物种数和功能群的恢复时间，各受群落所在地区与当时水体条件影响。",
            "灭绝重组了三叠纪早期的陆地群落。最早广为接受的恐龙化石来自更晚的三叠纪，两段记录之间还有长时间的陆地生态变化。",
          ],
        },
      ],
      citations: [
        {
          id: "erwin-2002",
          authors: "Erwin, D.H.",
          year: 2002,
          title: "The Permian Mass Extinction",
          journal: "Annual Review of Ecology and Systematics",
          doi: "10.1146/annurev.ecolsys.33.1.1",
        },
        {
          id: "burgess-2017",
          authors: "Burgess, S.D. et al.",
          year: 2017,
          title:
            "Initial pulse of Siberian Traps sills as the trigger of the end-Permian mass extinction",
          journal: "Nature Communications",
          doi: "10.1038/s41467-017-00083-9",
        },
        {
          id: "stanley-2016",
          authors: "Stanley, S. M.",
          year: 2016,
          title: "Estimates of the magnitudes of major marine mass extinctions in earth history",
          journal: "Proceedings of the National Academy of Sciences",
          doi: "10.1073/pnas.1613094113",
        },
        {
          id: "penn-2018",
          authors: "Penn, J. L. et al.",
          year: 2018,
          title:
            "Temperature-dependent hypoxia explains biogeography and severity of end-Permian marine mass extinction",
          journal: "Science",
          doi: "10.1126/science.aat1327",
        },
      ],
    },
  },
  {
    id: "dinosaur-rise",
    era: "2.3 亿年前",
    event: "恐龙崛起",
    detail: "三叠纪晚期，最早的恐龙在南美洲出现，体型小巧但迅速辐射演化。",
    accent: "#98c379",
    category: "animals",
    significance: "恐龙开启了长达1.65亿年的统治时代，是中生代陆地生态系统的绝对主导者。",
    keyFigures: [],
    context: {
      before: "二叠纪大灭绝后，生态系统缓慢恢复，盘古大陆开始分裂，气候温暖干燥。",
      after: "侏罗纪和白垩纪，恐龙多样化为数千种，占据了几乎所有陆地生态位。",
    },
    connections: ["二叠纪大灭绝", "哺乳动物出现", "K-Pg 大灭绝"],
    openQuestions: [
      "恐龙相比同时代的其他爬行动物有什么竞争优势？",
      "恐龙的温血特性是在何时演化出来的？",
    ],
    deepReading: {
      introduction:
        "恐龙最初出现在约2.3亿年前的三叠纪晚期，当时它们只是众多爬行动物类群中的一个小型分支。然而，凭借一系列关键的解剖学创新，恐龙迅速崛起为中生代陆地生态系统的统治者。",
      sections: [
        {
          title: "早期恐龙的特征",
          content: [
            "最早的恐龙（如始盗龙和艾雷拉龙）体型较小，体长约1-3米，双足行走。它们的关键优势包括：直立的四肢姿态（相比其他爬行动物的匍匐姿态，更有利于高效运动）、轻质的骨骼结构和高效的呼吸系统。这些特征使恐龙在竞争中占据了优势。",
            "三叠纪末期的大灭绝事件（约2.01亿年前）消灭了许多恐龙的竞争者，为恐龙的辐射演化扫清了障碍。进入侏罗纪后，恐龙迅速多样化为蜥脚类（巨型长颈植食性恐龙）、兽脚类（掠食性恐龙）和鸟臀类（植食性恐龙）等多个类群。",
          ],
        },
        {
          title: "统治中生代",
          content: [
            "恐龙在中生代（约2.52-0.66亿年前）占据了几乎所有陆地生态位。最大的恐龙（如阿根廷龙）体长超过30米，体重超过70吨，是地球历史上最大的陆地动物。最小的恐龙（如小盗龙）体长不到1米，与现代鸟类亲缘关系密切。",
            "恐龙的统治不仅体现在体型和多样性上，还体现在它们对生态系统的影响。恐龙改变了植被的组成（通过选择性取食）、营养循环（通过排泄和迁徙）以及种子传播。它们的灭绝为哺乳动物的崛起创造了前所未有的机会。",
          ],
        },
      ],
      citations: [
        {
          id: "brusatte-2010",
          authors: "Brusatte, S.L. et al.",
          year: 2010,
          title: "The origin and early radiation of dinosaurs",
          journal: "Earth-Science Reviews",
          doi: "10.1016/j.earscirev.2009.11.001",
        },
        {
          id: "langer-2010",
          authors: "Langer, M.C. et al.",
          year: 2010,
          title: "The dinosaurian radiation and the origin of major dinosaurian clades",
          journal: "Arquivos do Museu Nacional",
        },
      ],
    },
  },
  {
    id: "mammals-appear",
    era: "2 亿年前",
    event: "哺乳动物出现",
    detail: "在恐龙的阴影下，最早的哺乳动物出现——体型如鼠，夜间活动。",
    accent: "#c8a45a",
    category: "animals",
    significance: "哺乳动物在恐龙时代积累的适应性创新，为恐龙灭绝后的快速辐射演化奠定了基础。",
    keyFigures: [],
    context: {
      before: "合弓纲（“似哺乳爬行动物”）在二叠纪曾是陆地优势脊椎动物，但在二叠纪大灭绝后衰落。",
      after: "K-Pg大灭绝后，哺乳动物迅速辐射演化为数千种，占据了恐龙留下的生态位。",
    },
    connections: ["恐龙崛起", "K-Pg 大灭绝", "人类与黑猩猩分化"],
    openQuestions: [
      "哺乳动物的关键特征（温血、毛发、乳腺）是在何时以何种顺序演化出来的？",
      "恐龙时代的小型哺乳动物到底有多大的多样性？",
    ],
    deepReading: {
      introduction:
        "最早的哺乳动物出现在约2亿年前的三叠纪晚期，与恐龙几乎同时出现。但在恐龙统治的1.65亿年中，哺乳动物一直保持着小型、夜行的生活方式，直到K-Pg大灭绝为它们创造了机会。",
      sections: [
        {
          title: "恐龙阴影下的生存策略",
          content: [
            "中生代的哺乳动物体型大多如鼠或鼩鼱，体重不超过几公斤。它们采取了与恐龙不同的生存策略：夜间活动以避开恐龙的捕食压力、挖掘洞穴以获得保护、以及发展出更高效的听觉和嗅觉系统来在黑暗中导航。",
            "尽管体型受到限制，中生代的哺乳动物在生态多样性上并不逊色。化石证据表明，它们包括食虫型、食草型、食鱼型甚至滑翔型。最近在中国发现的贼兽类化石显示，某些中生代哺乳动物已经具备了类似现代飞鼠的滑翔膜。",
          ],
        },
        {
          title: "哺乳动物的关键创新",
          content: [
            "在恐龙的“阴影”下，哺乳动物演化出了一系列关键创新：温血代谢（维持恒定的体温）、毛发（保温）、乳腺（为幼崽提供营养）、三块听小骨（提高听觉灵敏度）以及高度发达的大脑皮层（增强学习和记忆能力）。",
            "这些创新在当时看起来并没有给哺乳动物带来显著的竞争优势，但在K-Pg大灭绝之后，它们成为了哺乳动物快速辐射演化的关键。温血代谢使哺乳动物能够在各种气候条件下活动，发达的大脑则支持了更复杂的社会行为和学习能力。",
          ],
        },
      ],
      citations: [
        {
          id: "luo-2007",
          authors: "Luo, Z.X.",
          year: 2007,
          title: "Transformation and diversification in early mammal evolution",
          journal: "Nature",
          doi: "10.1038/nature06277",
        },
        {
          id: "kemp-2005",
          authors: "Kemp, T.S.",
          year: 2005,
          title: "The Origin and Evolution of Mammals",
          journal: "Oxford University Press",
        },
      ],
    },
  },
  {
    id: "archaeopteryx",
    era: "1.5 亿年前",
    event: "始祖鸟",
    detail:
      "晚侏罗世的始祖鸟保留长骨尾、带牙齿的颌和排列成翼面的羽毛。不同标本给出了飞行构造的独立证据。",
    accent: "#98c379",
    category: "animals",
    significance: "翼骨的截面、内翼羽毛与关节所在位置可以分别检验对早期鸟翼类飞行能力的解释。",
    keyFigures: [],
    context: {
      before: "鸟翼类早期历史的部分枝条在侏罗纪已有化石。羽毛具有多种形态和用途。",
      after: "早白垩世多条支系留下不同翼形和羽毛排列。白垩纪末，现生鸟类所属支系中有成员延续。",
    },
    connections: ["恐龙崛起", "K-Pg 大灭绝"],
    openQuestions: [
      "哪些翼骨和关节特征能区分短时拍翼与持续飞行？",
      "内翼和外翼的羽毛搭接，会如何改变气流与起飞条件？",
    ],
    deepReading: {
      introduction:
        "约 1.5 亿年前的始祖鸟把长骨尾、牙齿和长翼羽保存在同一副身体上。这些构造的化石记录分布于多个近缘支系，适合比较各部件出现的顺序。",
      sections: [
        {
          title: "从羽区复原翼面",
          content: [
            "芝加哥标本的翼内侧保留上臂附近的长羽。发现这些羽毛后，翼面模型可以进一步估计原先容易留在图上的近身体缺口。",
            "鸟类和近缘支系的带羽化石能互为参照。比较外翼、内翼、腿与尾的羽毛时，先确认羽毛生长于哪个位置，再推断可能的护温、展示和飞行功能。",
          ],
        },
        {
          title: "翼骨与运动范围",
          content: [
            "始祖鸟的肱骨与尺骨截面可与现生鸟类比较。断层研究支持主动拍翼的解释，肩部构造还需要纳入复原，才能讨论它采用的动作幅度和起飞条件。",
            "始祖鸟、小盗龙与孔子鸟留下的身体材料不同，已知的化石年代也不同。把它们视为早期鸟类附近的几个分支，有助于分别追踪不同飞行构造。",
          ],
        },
      ],
      citations: [
        {
          id: "oconnor-2025",
          authors: "O’Connor, J. et al.",
          year: 2025,
          title: "Chicago Archaeopteryx informs on the early evolution of the avian bauplan",
          journal: "Nature",
          doi: "10.1038/s41586-025-08912-4",
        },
        {
          id: "voeten-2018",
          authors: "Voeten, D. F. A. E. et al.",
          year: 2018,
          title: "Wing bone geometry reveals active flight in Archaeopteryx",
          journal: "Nature Communications",
          doi: "10.1038/s41467-018-03296-8",
        },
      ],
    },
  },
  {
    id: "angiosperms",
    era: "1.3 亿年前",
    event: "被子植物绽放",
    detail: "开花植物出现，迅速改变了陆地生态系统，与传粉昆虫共同演化。",
    accent: "#4a9e6f",
    category: "plants",
    significance:
      "被子植物的出现是陆地生态系统的一次革命，它们与传粉者的协同演化创造了地球上最多样化的生物群落。",
    keyFigures: [],
    context: {
      before: "中生代的陆地植被以裸子植物（松柏类、苏铁类）为主，风力是主要的传粉方式。",
      after:
        "白垩纪晚期，被子植物成为陆地植被的优势类群，与昆虫、鸟类和哺乳动物建立了复杂的相互作用网络。",
    },
    connections: ["植物登陆", "K-Pg 大灭绝"],
    openQuestions: [
      "被子植物的起源地点和时间是否如分子钟研究所示？",
      "为什么被子植物能够在竞争中击败裸子植物？",
    ],
    deepReading: {
      introduction:
        "被子植物（开花植物）的出现是陆地生态系统演化中最重大的事件之一。约1.3亿年前，最早的被子植物出现，它们迅速多样化并改变了陆地景观，成为地球上最多样化的植物类群。",
      sections: [
        {
          title: "花的演化与传粉协同",
          content: [
            "花是被子植物最显著的创新。花朵的颜色、形状、气味和花蜜都是为了吸引传粉者而演化出来的。这种植物与传粉者之间的协同演化关系，极大地提高了繁殖效率，也促进了物种多样性的快速增加。",
            "不同类型的传粉者（蜜蜂、蝴蝶、蜂鸟、蝙蝠）驱动了花朵形态的多样化。例如，兰花与特定传粉者之间的专一性关系，导致了兰花科成为被子植物中物种最丰富的科之一。这种协同演化也反过来塑造了传粉者的感觉系统和行为模式。",
          ],
        },
        {
          title: "果实与种子传播",
          content: [
            "果实是被子植物的另一关键创新。果实包裹和保护种子，并通过颜色、味道和营养吸引动物来传播种子。这种“以食物换传播”的策略极大地扩展了被子植物的地理分布范围，使它们能够快速占领新的栖息地。",
            "被子植物的成功还归功于高效的维管组织（导管分子）、宽阔的叶片（增加光合作用面积）和落叶习性（在不利季节保存资源）。这些特征使被子植物能够在多种气候条件下繁盛，从热带雨林到温带草原再到高寒草甸。",
          ],
        },
      ],
      citations: [
        {
          id: "friis-2011",
          authors: "Friis, E.M. et al.",
          year: 2011,
          title: "Early Flowers and Angiosperm Evolution",
          journal: "Columbia University Press",
        },
        {
          id: "sun-2002",
          authors: "Sun, G. et al.",
          year: 2002,
          title: "Archaefructaceae, a new basal angiosperm family",
          journal: "Science",
          doi: "10.1126/science.1069439",
        },
      ],
    },
  },
  {
    id: "kpg-extinction",
    era: "6600 万年前",
    event: "K-Pg 大灭绝",
    detail: "小行星撞击尤卡坦半岛，恐龙（非鸟类）灭绝。哺乳动物的时代开始了。",
    accent: "#d85a5a",
    category: "animals",
    significance:
      "K-Pg大灭绝终结了恐龙的统治，为哺乳动物和鸟类的辐射演化创造了条件，间接导致了人类的出现。",
    keyFigures: [],
    context: {
      before:
        "白垩纪晚期，恐龙仍然是陆地生态系统的统治者，但火山活动和海平面变化已经给生态系统带来了压力。",
      after:
        "新生代早期，哺乳动物迅速辐射演化为鲸鱼、蝙蝠、灵长类等多个类群，占据了恐龙留下的生态位。",
    },
    connections: ["恐龙崛起", "哺乳动物出现", "鲸鱼回到海洋", "人类与黑猩猩分化"],
    openQuestions: [
      "如果小行星没有撞击地球，恐龙是否会自行灭绝？",
      "非鸟类恐龙的灭绝是撞击的直接后果还是多种因素的叠加？",
    ],
    deepReading: {
      introduction:
        "K-Pg（白垩纪-古近纪）大灭绝发生在约6600万年前，是地球历史上最著名的灭绝事件之一。一颗直径约10公里的小行星撞击了墨西哥尤卡坦半岛，引发了全球性的环境灾难，终结了非鸟类恐龙长达1.65亿年的统治。",
      sections: [
        {
          title: "撞击事件",
          content: [
            "希克苏鲁伯小行星以约20公里/秒的速度撞击地球，释放的能量相当于100亿颗广岛原子弹。撞击产生的巨大海啸、全球性野火和尘埃云在数小时内席卷全球。尘埃和烟雾遮蔽了阳光，导致全球温度骤降，光合作用中断长达数月甚至数年。",
            "撞击还引发了大规模的火山活动和酸雨。硫化物气溶胶导致的酸雨使海洋表层酸化，对海洋生态系统造成了毁灭性打击。撞击点附近的生物几乎瞬间灭绝，而远离撞击点的生物则在随后的数月至数年内逐渐消亡。",
          ],
        },
        {
          title: "灭绝与新生",
          content: [
            "K-Pg大灭绝消灭了约75%的物种，包括所有非鸟类恐龙、翼龙、沧龙和菊石。幸存者包括哺乳动物、鸟类、鳄鱼、海龟和硬骨鱼类。这些幸存者体型较小、食性广泛、能够在地下或水中躲避灾难。",
            "灭绝后的世界为幸存者提供了前所未有的机会。在恐龙消失后的数百万年内，哺乳动物从鼠大的小型动物迅速演化为鲸鱼、大象、马等多样化的类群。灵长类也在这一时期开始出现，最终演化出了人类。从这个意义上说，没有K-Pg大灭绝，就不会有人类的出现。",
          ],
        },
      ],
      citations: [
        {
          id: "schulte-2010",
          authors: "Schulte, P. et al.",
          year: 2010,
          title:
            "The Chicxulub asteroid impact and mass extinction at the Cretaceous-Paleogene boundary",
          journal: "Science",
          doi: "10.1126/science.1177265",
        },
        {
          id: "longrich-2011",
          authors: "Longrich, N.R. et al.",
          year: 2011,
          title: "Mass extinction of birds at the Cretaceous-Paleogene (K-Pg) boundary",
          journal: "Proceedings of the National Academy of Sciences",
          doi: "10.1073/pnas.1110395108",
        },
      ],
    },
  },
  {
    id: "whale-return",
    era: "5500 万年前",
    event: "鲸鱼回到海洋",
    detail: "始新世早期鲸类留下耳区、四肢和牙齿记录。由浅水到开阔海域的变化发生在不同支系与时期。",
    accent: "#5a9ad8",
    category: "animals",
    significance:
      "鲸类亲缘可以从多种耳区特征辨认，栖地和游泳方式还需要分别与牙齿化学及肢体证据核对。",
    keyFigures: [],
    context: {
      before: "古近纪的偶蹄类哺乳动物已出现多种形态和生活方式。",
      after: "后续鲸类中有完全水生的支系，现生鲸再分成齿鲸和须鲸等不同取食类群。",
    },
    connections: ["K-Pg 大灭绝", "人类与黑猩猩分化"],
    openQuestions: [
      "水中推进什么时候更多由躯干和尾部承担？",
      "回声定位能力是在鲸鱼演化的哪个阶段出现的？",
    ],
    deepReading: {
      introduction:
        "早期鲸类化石在始新世的南亚及随后更多海域留下记录。耳区、踝骨、牙齿与脊椎可以回答不同的问题。与岸边和浅水有关的物种可能使用多种游泳动作。",
      sections: [
        {
          title: "耳区亲缘与游泳推进",
          content: [
            "巴基鲸的耳区有早期鲸类特征，距骨与四肢保留陆地承重线索。游走鲸有大的后足，可以探讨划水时后足和躯干怎样一起发力。",
            "更晚的鲸类化石可用于追踪四肢、椎骨与鼻孔位置的变化。比较这些构造得到的是支系上发生的多项改变。复原每种动物的动作，还要保留软组织缺失造成的不确定性。",
          ],
        },
        {
          title: "化石牙齿怎样保留水源信号",
          content: [
            "牙齿矿化时保留的氧同位素比例，与动物水分来源和代谢条件有关。游走鲸样本允许淡水摄入的解释，围岩又为近岸埋藏提供了独立线索。",
            "一些早期鲸可以接触多种水体。一条化学记录能限制哪些生活环境更可能，需要与岩层、骨骼及牙齿保存状况同读。",
          ],
        },
      ],
      citations: [
        {
          id: "thewissen-2007",
          authors: "Thewissen, J. G. M. et al.",
          year: 2007,
          title: "Whales originated from aquatic artiodactyls in the Eocene epoch of India",
          journal: "Nature",
          doi: "10.1038/nature06343",
        },
        {
          id: "thewissen-1994",
          authors: "Thewissen, J. G. M., Hussain, S. T. & Arif, M.",
          year: 1994,
          title: "Fossil evidence for the origin of aquatic locomotion in archaeocete whales",
          journal: "Science",
          doi: "10.1126/science.263.5144.210",
        },
        {
          id: "thewissen-1996",
          authors: "Thewissen, J. G. M. et al.",
          year: 1996,
          title: "Evolution of cetacean osmoregulation",
          journal: "Nature",
          doi: "10.1038/381379b0",
        },
      ],
    },
  },
  {
    id: "human-chimp-split",
    era: "700 万年前",
    event: "人类与黑猩猩分化",
    detail: "在非洲，人类祖先与黑猩猩祖先走上不同的演化道路。",
    accent: "#a88adf",
    category: "animals",
    significance: "人猿分化开启了人类演化的独特历程，最终导致了智人和人类文明的出现。",
    keyFigures: [],
    context: {
      before: "灵长类在新生代多样化发展，大型类人猿在非洲和亚洲繁盛。",
      after: "人类祖先经历了直立行走、脑容量增大、工具使用等关键创新，最终演化为智人。",
    },
    connections: ["哺乳动物出现", "杰贝尔伊罗的早期智人"],
    openQuestions: [
      "人猿分化的确切时间和地点是否已经确定？",
      "气候变化（非洲干旱化）在人猿分化中扮演了什么角色？",
    ],
    deepReading: {
      introduction:
        "人类与黑猩猩的共同祖先约在700-600万年前分化为两个不同的谱系。这一分化事件开启了人类独特的演化历程，最终导致了能够思考自身存在的物种的出现。",
      sections: [
        {
          title: "分化的时间与原因",
          content: [
            "分子钟研究表明，人类和黑猩猩的共同祖先生活在约700-600万年前。最早的可能属于人科的化石——撒海尔人（Sahelanthropus）和地猿（Ardipithecus）——也来自这一时期。这些早期人科动物已经开始显示出与黑猩猩不同的特征，如更垂直的面部和更小的犬齿。",
            "人猿分化的原因可能与非洲东部的气候变化有关。约700万年前，东非大裂谷的形成改变了区域气候，森林逐渐被稀树草原取代。这种环境变化可能促使人类祖先演化出直立行走的能力，以便在开阔的环境中更高效地移动和觅食。",
          ],
        },
        {
          title: "直立行走——关键的第一步",
          content: [
            "直立行走被认为是人类演化中最早的关键创新之一。露西（Australopithecus afarensis，约320万年前）的骨骼化石显示，她已经完全适应了两足行走，但脑容量仍与黑猩猩相当。这表明直立行走的出现早于脑容量的显著增大。",
            "直立行走的演化优势可能包括：更高效的长距离移动、解放双手以携带食物和使用工具、以及减少阳光直射面积以在热带草原上保持体温。这些优势共同促进了人类祖先在新环境中的生存和繁衍。",
          ],
        },
      ],
      citations: [
        {
          id: "brunet-2002",
          authors: "Brunet, M. et al.",
          year: 2002,
          title: "A new hominid from the Upper Miocene of Chad, Central Africa",
          journal: "Nature",
          doi: "10.1038/nature00879",
        },
        {
          id: "white-2009",
          authors: "White, T.D. et al.",
          year: 2009,
          title: "Ardipithecus ramidus and the paleobiology of early hominids",
          journal: "Science",
          doi: "10.1126/science.1175802",
        },
      ],
    },
  },
  {
    id: "homo-sapiens",
    era: "约 31.5 万年前",
    event: "杰贝尔伊罗的早期智人",
    detail: "摩洛哥杰贝尔伊罗的早期智人已经具有接近现生人类的面部，脑颅轮廓仍较长。",
    accent: "#4a9e6f",
    category: "animals",
    significance:
      "把骨骼形态和伴生石器的测年结合起来，研究者得以确定智人部分性状在更新世中期已经出现。",
    keyFigures: [],
    context: {
      before: "非洲不同地点留下了多种人属化石，反映当时人群的多样性。",
      after: "西亚出现早期智人化石。远为晚近的基因组记录保存了智人与其他古人类相遇的信号。",
    },
    connections: ["人类与黑猩猩分化", "走出非洲", "全新世开始"],
    openQuestions: [
      "非洲不同地点的化石各保留了哪些性状？它们之间的关系可以怎样检验？",
      "石器和化石出现在同一层时，还有哪些线索可以验证它们的年代是否一致？",
    ],
    deepReading: homoSapiensReading,
  },
  {
    id: "holocene",
    era: "1.17 万年前",
    event: "全新世开始",
    detail: "格陵兰冰芯保存了新仙女木冷期结束时的气候突变，成为界定全新世起点的标志。",
    accent: "#4a9e6f",
    category: "earth",
    significance:
      "冰芯的年层为更新世与全新世划出可比较的时间基准。各地区的气候变化、定居及食物生产有各自的节奏。",
    keyFigures: [],
    context: {
      before:
        "晚更新世高纬度经历冰盖退缩与新仙女木冷期。部分西亚人群已维持较稳定的聚落并利用野生谷物。",
      after: "早全新世不同地区继续发展植物栽培与动物管理，稳定的驯化性状在更晚的遗存中逐步增多。",
    },
    connections: ["杰贝尔伊罗的早期智人", "农业革命"],
    openQuestions: [
      "格陵兰冰芯的年层有哪些独立指标可以互相校对？",
      "把花粉、湖泊沉积和聚落遗存对齐后，各地变化相隔多久？",
    ],
    deepReading: {
      introduction:
        "全新世的正式起点依据格陵兰北部 NGRIP 冰芯中的一个层位。计数年层得到距公元 2000 年 11,700 年，最大计数误差为 99 年。这个日期可以作为比较世界各地环境变化的参照。",
      sections: [
        {
          title: "冰芯时间与农业时间",
          content: [
            "冰芯里氘盈余的跃变，以及尘埃、氧同位素和年层厚度的变化，记录了格陵兰气候的一次转折。其他地区的气候响应需要用当地的沉积和年代衡量。",
            "西亚从采集野生谷物到栽培，再到出现可辨认的驯化性状，前后跨越很长时间。考古时间线把早期转变约记在 1.2 万年前，与全新世边界接近。驯化过程在后来的不同地点以不同速度延续。",
          ],
        },
        {
          title: "人类影响与地质年代",
          content: [
            "土地利用、工业生产与农业扩大在花粉、沉积和大气记录中留下了变化。研究者用“人类世”讨论这些变化的尺度以及人类活动在地球系统中的作用。",
            "国际地层委员会和国际地质科学联合会在 2024 年确认，增设正式人类世的提案未获通过。现行国际地质年代表继续使用全新世，“人类世”仍可用作描述人类环境影响的概念。",
          ],
        },
      ],
      citations: [
        {
          id: "walker-2009",
          authors: "Walker, M. et al.",
          year: 2009,
          title:
            "Formal definition and dating of the GSSP for the base of the Holocene using the Greenland NGRIP ice core",
          journal: "Journal of Quaternary Science",
          doi: "10.1002/jqs.1227",
        },
        {
          id: "arranz-otaegui-2016",
          authors: "Arranz-Otaegui, A. et al.",
          year: 2016,
          title:
            "Regional diversity on the timing for the initial appearance of cereal cultivation and domestication in southwest Asia",
          journal: "Proceedings of the National Academy of Sciences",
          doi: "10.1073/pnas.1612797113",
        },
        {
          id: "iugs-ics-2024",
          authors:
            "International Union of Geological Sciences and International Commission on Stratigraphy",
          year: 2024,
          title:
            "Joint statement by the IUGS and ICS on the vote by the ICS Subcommission on Quaternary Stratigraphy",
          journal: "Subcommission on Quaternary Stratigraphy",
        },
      ],
    },
  },
  {
    id: "first-primates",
    era: "5500 万年前",
    event: "灵长类出现",
    detail: "最早的灵长类动物在热带森林中出现，拥有对握的手和立体视觉。",
    accent: "#c8a45a",
    category: "animals",
    significance: "灵长类的演化最终导致了人类的出现，是地球生命史上最重大的事件之一。",
    keyFigures: [],
    context: {
      before: "K-Pg大灭绝后，哺乳动物迅速辐射演化，多种类群争夺空出的生态位。",
      after: "灵长类在新生代多样化为原猴类和类人猿，最终演化出了人类。",
    },
    connections: ["K-Pg 大灭绝", "人类与黑猩猩分化"],
    openQuestions: [
      "灵长类的关键特征（立体视觉、对握手指、大拇指）是在树冠环境中还是在地面环境中演化出来的？",
      "灵长类的起源地点是亚洲还是非洲？",
    ],
    deepReading: {
      introduction:
        "灵长类是哺乳动物中最多样化的目之一，包括狐猴、猴、猿和人类。最早的灵长类出现在约5500万年前的始新世早期，当时全球气候温暖，热带森林广泛分布。",
      sections: [
        {
          title: "灵长类的关键特征",
          content: [
            "灵长类区别于其他哺乳动物的关键特征包括：对握的手和脚（能够抓握树枝和操纵物体）、面向前方的眼睛（提供立体视觉，有利于在树冠中判断距离）、相对较大的大脑（支持更复杂的认知和社会行为）以及扁平的指甲（取代了爪子，便于精细操作）。",
            "这些特征最初可能是为了适应树栖生活而演化出来的。立体视觉帮助灵长类在树枝间跳跃时判断距离，对握的手和脚使它们能够在树冠中灵活移动，较大的大脑则支持了复杂的空间记忆和社会互动。",
          ],
        },
        {
          title: "灵长类的多样化",
          content: [
            "灵长类在新生代经历了多次辐射演化。始新世时期，灵长类广泛分布于北美、欧洲和亚洲。随着全球气候变冷和热带森林退缩，灵长类在北半球大部分地区灭绝，但在热带地区（非洲、南亚和南美）继续繁盛。",
            "约2500万年前，类人猿从旧世界猴中分化出来，在非洲和亚洲多样化。约700万年前，人类祖先从类人猿中分化，开启了独特的演化历程。今天，灵长类面临严重的生存危机——超过60%的灵长类物种被列为受威胁物种。",
          ],
        },
      ],
      citations: [
        {
          id: "bloch-2007",
          authors: "Bloch, J.I. et al.",
          year: 2007,
          title:
            "New Paleocene skeletons and the relationship of plesiadapiforms to crown-clade primates",
          journal: "Proceedings of the National Academy of Sciences",
          doi: "10.1073/pnas.0704611104",
        },
      ],
    },
  },
  {
    id: "first-grasses",
    era: "3500 万年前",
    event: "草原扩张",
    detail: "草地开始扩展，改变了陆地生态系统，与食草动物共同演化。",
    accent: "#98c379",
    category: "plants",
    significance:
      "草原的兴起重塑了全球生态系统，推动了食草哺乳动物的多样化，最终为人类祖先提供了栖息地。",
    keyFigures: [],
    context: {
      before: "新生代早期的陆地植被以森林为主，气候温暖湿润。",
      after: "草原在中新世大幅扩展，马、象、牛等食草动物随之多样化，人类祖先也最终在草原上演化。",
    },
    connections: ["被子植物绽放", "人类与黑猩猩分化"],
    openQuestions: [
      "禾本科的起源地点和具体时间仍有争议——化石花粉记录与分子钟估算存在差异。",
      "草原的扩展是由气候变化驱动还是由食草动物的取食压力驱动？",
    ],
    deepReading: {
      introduction:
        "禾本科（禾草）是被子植物中最重要的科之一，包括小麦、水稻、玉米等粮食作物的野生祖先。禾本科的出现和草原的扩展深刻改变了陆地生态系统的面貌，是新生代最重大的植被变化之一。",
      sections: [
        {
          title: "禾草的适应性",
          content: [
            "禾本科植物演化出了一系列独特的适应性特征：叶片基部的分生组织使叶片可以持续生长而不被食草动物彻底破坏；硅化的细胞壁增强了叶片的耐磨性；密集的根系网络能够耐受干旱和火灾；地下茎使植物能够从火灾中迅速恢复。",
            "这些特征使禾草能够在干旱、频繁火灾和食草压力等恶劣条件下繁盛。禾草的C4光合作用途径（约3000万年前演化出来）使它们在高温和低二氧化碳条件下比大多数树木更具竞争优势，加速了草原在热带地区的扩展。",
          ],
        },
        {
          title: "草原与动物的协同演化",
          content: [
            "草原的兴起催生了一批新型食草动物。马从森林中的小型多趾动物演化为草原上的大型单蹄动物，牙齿变得更长更耐磨以咀嚼含硅的禾草。牛科动物（包括羚羊、野牛）演化出了反刍消化系统，能够更高效地从禾草中提取营养。",
            "草原也塑造了人类演化的环境。约700万年前，非洲东部的气候变化导致森林退缩、草原扩展，人类祖先被迫适应开阔的草原环境。直立行走可能是为了在草原上更高效地移动和觅食而演化出来的。从这个意义上说，没有草原就不会有人类。",
          ],
        },
      ],
      citations: [
        {
          id: "stebbins-1981",
          authors: "Stebbins, G.L.",
          year: 1981,
          title: "Coevolution of grasses and herbivores",
          journal: "Annals of the Missouri Botanical Garden",
          doi: "10.2307/2398862",
        },
      ],
    },
  },
  {
    id: "first-stone-tools",
    era: "330 万年前",
    event: "石器出现",
    detail: "最早的人族成员开始制造石器，标志着技术文化的诞生。",
    accent: "#c8a45a",
    category: "animals",
    significance: "工具制造是人类认知能力的外在表现，开启了技术积累和文化传承的进程。",
    keyFigures: [],
    context: {
      before: "人族成员已能直立行走，脑容量略有增大，但尚未使用工具。",
      after: "石器技术不断进步，从奥尔德万文化到阿舍利文化，最终演化出了复合工具和符号系统。",
    },
    connections: ["人类与黑猩猩分化", "杰贝尔伊罗的早期智人"],
    openQuestions: [
      "最早的石器是哪个人族物种制造的——南方古猿还是早期人属？",
      "石器制造是否需要语言来传授技艺？",
    ],
    deepReading: {
      introduction:
        "石器的出现是人类演化史上的关键里程碑。2015年在肯尼亚发现的洛梅克维石器（约330万年前）是目前已知最古老的石器，比最早的人属化石还要古老，可能由南方古猿制造。",
      sections: [
        {
          title: "最早的石器技术",
          content: [
            "洛梅克维石器是一组粗糙的石片和石核，通过对打方式从母岩上剥离。虽然技术简单，但制造这些石器需要对岩石性质的理解、对打击角度的控制以及双手的精细协调。这些认知要求暗示制造者已具备相当发达的大脑功能。",
            "约260万年前的奥尔德万石器（以坦桑尼亚的奥杜瓦伊峡谷命名）代表了更成熟的石器技术。奥尔德万石器以简单但高效的方式从石核上剥下锋利的石片，用于切割肉类和刮削植物材料。这些工具使早期人属能够获取更多的动物性食物，可能促进了脑容量的增大。",
          ],
        },
        {
          title: "技术与认知的协同演化",
          content: [
            "石器制造技术的不断进步反映了认知能力的持续提升。约176万年前出现的阿舍利手斧是一种精心制作的对称工具，需要事先规划和标准化的操作流程。这种「心理模板」的存在暗示制造者已具备抽象思维和教学能力。",
            "石器技术的传承依赖于社会学习——年轻个体通过观察和模仿年长个体来习得技艺。这一过程需要注意力共享、示范能力和纠错机制，与语言的基础能力相似。从这个意义上说，石器制造可能是语言演化的前奏。",
          ],
        },
      ],
      citations: [
        {
          id: "harmand-2015",
          authors: "Harmand, S. et al.",
          year: 2015,
          title: "3.3-million-year-old stone tools from Lomekwi 3, West Turkana, Kenya",
          journal: "Nature",
          doi: "10.1038/nature14464",
        },
      ],
    },
  },
  {
    id: "first-fire",
    era: "100 万年前",
    event: "人类用火",
    detail: "人属成员开始控制和使用火，改变了饮食方式和社会结构。",
    accent: "#d85a5a",
    category: "animals",
    significance: "火的使用是人类掌握的第一种自然力量，从根本上改变了人类的生存方式和社会组织。",
    keyFigures: [],
    context: {
      before: "早期人属以生食为主，食物加工方式有限，社会互动主要发生在白天。",
      after: "烹饪使食物更易消化、更安全，篝火旁的社交时间促进了语言和文化的发展。",
    },
    connections: ["石器出现", "杰贝尔伊罗的早期智人"],
    openQuestions: [
      "人类是先学会利用自然火还是先学会生火？",
      "烹饪对人类大脑的增大到底有多大贡献？",
    ],
    deepReading: {
      introduction:
        "火的使用是人类演化史上最具变革性的创新之一。最早的用火证据来自南非的斯瓦特克朗斯洞穴（约100万年前）和肯尼亚的切索万贾遗址（约140万年前），但对火的有意识控制可能在约40万年前才完全确立。",
      sections: [
        {
          title: "从利用到控制",
          content: [
            "人类用火可能经历了三个阶段：首先是利用自然火（如雷击引发的野火）获取烤熟的食物；然后是保存和维护自然火种，使其不灭；最后是学会人工取火（通过摩擦或击打）。前两个阶段可能发生在约100万年前，而人工取火的确立可能晚至约40万年前。",
            "火的使用带来了立竿见影的好处：烹饪使肉类和块茎更易咀嚼和消化，提高了营养吸收效率；火光驱赶了夜间掠食者，扩大了安全活动的时间和空间；火还提供了温暖，使人类能够在更寒冷的环境中生存。",
          ],
        },
        {
          title: "烹饪与人类演化",
          content: [
            "哈佛大学人类学家理查德·兰厄姆提出了「烹饪假说」，认为烹饪是推动人类演化的关键力量。烹饪使食物更易消化，释放了更多热量，支持了更大的大脑（大脑仅占体重的2%，却消耗20%的能量）。烹饪还减少了咀嚼时间，使人类能够将更多时间用于社交和文化活动。",
            "篝火旁的社交时间可能是语言和文化发展的重要催化剂。在火光的保护下，人类群体可以在夜间聚在一起，进行更长时间的交流、故事讲述和技术传授。一些研究者认为，人类叙事能力（讲故事）可能起源于篝火旁的夜间社交。",
          ],
        },
      ],
      citations: [
        {
          id: "wrangham-2009",
          authors: "Wrangham, R.",
          year: 2009,
          title: "Catching Fire: How Cooking Made Us Human",
          journal: "Basic Books",
        },
      ],
    },
  },
  {
    id: "first-art",
    era: "至少 14.2 万年前",
    event: "早期贝壳珠饰",
    detail: "摩洛哥比兹穆恩洞穴的穿孔海螺壳保存着磨损与色素痕迹，部分记录至少有 14.2 万年历史。",
    accent: "#a88adf",
    category: "animals",
    significance:
      "装饰物留下了可检验的社会行为痕迹。即使绳线等材料腐烂，珠孔仍可能保留反复穿系的磨损。",
    keyFigures: [],
    context: {
      before: "中石器时代的遗址保留了人群加工石料和利用赭石的线索。",
      after: "南非布隆博斯等其他遗址保存了穿孔贝壳与刻划赭石，为比较不同地区的行为提供了材料。",
    },
    connections: ["杰贝尔伊罗的早期智人", "走出非洲"],
    openQuestions: [
      "怎样区分穿系造成的磨痕与埋藏过程中产生的磨损？",
      "不同遗址出现相似的珠饰时，怎样判断人群之间是否存在交流？",
    ],
    deepReading: {
      introduction:
        "比兹穆恩洞穴位于摩洛哥西部。那里发现的海螺壳尺寸相近，许多壳体在孔口有磨光或划痕，部分还带有红色颜料。研究者结合这些特征和出土位置，提出海螺壳可能被人带入洞穴并用来制作饰物。",
      sections: [
        {
          title: "贝壳本身留下了什么",
          content: [
            "绳线如果经过贝壳孔口，反复摩擦会在接触位置积累磨光。研究者比较了不同部位受磨损的比例，也检查了壳上的色素和孔周边缘。这几类痕迹一起约束解释。",
            "穿孔贝壳可以被当作装饰。以佩戴者的身份、关系或传统来解释它们，还需要其他遗址、成组器物与出土位置提供旁证。",
          ],
        },
        {
          title: "怎样给珠饰定年代",
          content: [
            "研究团队用铀系测定相关洞穴碳酸盐的年代。约 14.2 万年前形成的一处沉积，位于许多珠饰的上方；地层关系让研究者据此估计下方珠饰的最低年龄。",
            "这给某批器物提供了时间下限。布隆博斯洞穴的刻划赭石则记录了另一地点、另一类可保存的行为证据。",
          ],
        },
      ],
      citations: [
        humanOriginsSources.bizmouneShells,
        {
          id: "henshilwood-2002",
          authors: "Henshilwood, C. S. et al.",
          year: 2002,
          title:
            "Emergence of modern human behavior: Middle Stone Age engravings from South Africa",
          journal: "Science",
          doi: "10.1126/science.1067575",
        },
      ],
    },
  },
  {
    id: "out-of-africa",
    era: "约 7–5 万年前",
    event: "走出非洲",
    detail: "后期大规模扩散多以距今约 7 至 5 万年为线索；西亚化石还记录了早得多的到访。",
    accent: "#a88adf",
    category: "animals",
    significance: "出土化石标记具体地点的到访，古基因组则能估计跨人群的遗传交流和后来保留的祖源。",
    keyFigures: [],
    context: {
      before: "米斯利亚上颌骨记录了智人约 19.4 万至 17.7 万年前已经到达东地中海沿岸。",
      after: "古基因组保存了后来的多次相遇。部分曾经存在的人群在今天样本中的直接遗传延续难以识别。",
    },
    connections: ["杰贝尔伊罗的早期智人", "农业革命"],
    openQuestions: [
      "早期扩散人群与后来扩散的人群之间有多少延续？",
      "不同地区的化石、沉积年代与基因组证据能怎样共同检验迁徙路径？",
    ],
    deepReading: {
      introduction:
        "考古地点能提供人群在何时出现在何地的证据。基因组允许研究者追踪留下后代的人群。走出非洲的记录包括更早的区域到访，也包括为今天许多非洲以外人群留下大量祖源的后期扩散。",
      sections: [
        {
          title: "扩散的路线与时间",
          content: [
            "研究人员将米斯利亚遗址的部分上颌骨及其牙齿归入智人。约 19.4 万至 17.7 万年的年龄范围将西亚的这处记录推到后期扩散之前。",
            "现在常用的后期扩散时间窗来自多种证据的比较。重建一条具体路径还需要沿线的材料和可靠测年，海平面变化也会影响早期沿海遗址的保存和发现。",
          ],
        },
        {
          title: "与古人类的基因交流",
          content: [
            "尼安德特人来源的染色体片段会随重组而变短。研究者将不同年代的基因组放在一起，利用片段的分布与长度估计共享基因流的时间。",
            "丹尼索瓦洞穴样本还帮助识别了另一支古人类的祖源。两个古人类支系留下的遗传信号，与化石提供的地理信息可以互相校验。",
          ],
        },
      ],
      citations: [
        humanOriginsSources.misliyaJaw,
        humanOriginsSources.neanderthalGeneFlow,
        {
          id: "mellars-2006",
          authors: "Mellars, P.",
          year: 2006,
          title: "Why did modern human populations disperse from Africa ca. 60,000 years ago?",
          journal: "Proceedings of the National Academy of Sciences",
          doi: "10.1073/pnas.0510792103",
        },
        {
          id: "reich-2010",
          authors: "Reich, D. et al.",
          year: 2010,
          title: "Genetic history of an archaic hominin group from Denisova Cave in Siberia",
          journal: "Nature",
          doi: "10.1038/nature09710",
        },
      ],
    },
  },
  {
    id: "agricultural-revolution",
    era: "1.2 万年前",
    event: "农业革命",
    detail: "西亚等地的食物生产逐步发展，栽培、驯化和定居在不同地点各有进程。",
    accent: "#4a9e6f",
    category: "animals",
    significance: "农业革命是人类历史上最深刻的转变，使人口爆炸、社会分工和文明诞生成为可能。",
    keyFigures: [],
    context: {
      before: "一些人群已能长期留在同一聚落，并有系统地收集野生资源。",
      after: "农业定居导致人口爆炸、城市兴起、社会阶层分化，最终催生了文字、法律和国家。",
    },
    connections: ["走出非洲", "文明起源"],
    openQuestions: [
      "农业革命是一次「进步」还是一次「陷阱」——早期农民的健康和生活质量是否真的优于狩猎采集者？",
      "为什么农业在新月沃地、中国、中美洲和非洲独立起源？是环境压力还是人口压力？",
    ],
    deepReading: {
      introduction:
        "农业革命发生在约1.2万年前，是人类从依赖野生食物转向主动种植作物和驯养动物的转变。这一转变独立发生在至少六个地区，是人类文明诞生的基石。",
      sections: [
        {
          title: "农业的起源",
          content: [
            "最早的农业实践出现在约1.2万年前的新月沃地（今伊拉克、叙利亚、土耳其一带），那里的人类开始驯化小麦、大麦、豌豆和绵羊。几乎同时，中国长江流域的人类开始驯化水稻，黄河流域开始驯化粟。墨西哥巴尔萨斯河谷的考古证据表明，约 8,700 年前当地已有玉米。这个年代告诉我们玉米当时已经出现，驯化从何时开始还需其他证据。",
            "农业革命的触发因素仍有争议。气候变化（末次冰期结束后）可能改变了植被分布；人口增长可能迫使人类寻找新的食物来源；某些植物（如小麦和水稻）的自然特征（大种子、易于栽培）也可能促进了驯化。最可能的是多种因素共同作用的结果。",
          ],
        },
        {
          title: "农业的后果",
          content: [
            "农业革命带来了深刻的社会变革。定居生活使人口密度大幅增加，社会分工和专业化成为可能。食物盈余催生了不从事农业生产的阶层——工匠、祭司、战士和统治者。文字、数学、法律和宗教等文化创新相继出现。",
            "然而，农业革命也带来了负面影响。单一作物种植导致营养不均衡，定居生活促进了传染病的传播，社会分化产生了不平等和暴力。早期农民的身高和健康指标实际上低于狩猎采集者。尤瓦尔·赫拉利在《人类简史》中将农业革命称为「史上最大的骗局」。",
          ],
        },
      ],
      citations: [
        {
          id: "diamond-1997",
          authors: "Diamond, J.",
          year: 1997,
          title: "Guns, Germs, and Steel: The Fates of Human Societies",
          journal: "W.W. Norton & Company",
        },
        {
          id: "piperno-2009-maize",
          authors: "Piperno, D.R. et al.",
          year: 2009,
          title:
            "Starch grain and phytolith evidence for early ninth millennium B.P. maize from the Central Balsas River Valley, Mexico",
          journal: "PNAS",
          doi: "10.1073/pnas.0812525106",
        },
        {
          id: "fuller-2014",
          authors: "Fuller, D.Q. et al.",
          year: 2014,
          title: "Convergent evolution and parallelism in plant domestication",
          journal: "Proceedings of the National Academy of Sciences",
          doi: "10.1073/pnas.1308937110",
        },
      ],
    },
  },
  {
    id: "first-civilization",
    era: "5000 年前",
    event: "文明起源",
    detail: "最早的城市、文字和国家出现在美索不达米亚，人类进入有历史记录的时代。",
    accent: "#c8a45a",
    category: "animals",
    significance: "文明的出现标志着人类从自然的被动适应者转变为社会组织的主动建造者。",
    keyFigures: [],
    context: {
      before: "农业革命后，人口增长催生了村庄和城镇，社会复杂性不断增加。",
      after: "文明从美索不达米亚扩展到埃及、印度、中国和美洲，文字记录使知识能够跨代传承。",
    },
    connections: ["农业革命"],
    openQuestions: [
      "为什么文明最早出现在美索不达米亚而不是其他农业起源地？",
      "文明的出现是否必然导致社会不平等和战争？",
    ],
    deepReading: {
      introduction:
        "约5000年前（约公元前3500-3000年），美索不达米亚（今伊拉克南部）的苏美尔人创造了人类历史上第一个文明——拥有城市、文字、法律、宗教和复杂社会阶层的社会。这一事件标志着人类从史前时代进入历史时代。",
      sections: [
        {
          title: "文明的要素",
          content: [
            "文明的出现需要多个要素的汇聚：农业盈余支持非农业人口、城市作为人口和贸易中心、文字作为记录和管理工具、法律作为社会秩序的保障、以及宗教作为社会凝聚力的来源。苏美尔文明最早具备了所有这些要素。",
            "楔形文字（约公元前3400年）是已知最早的文字系统，最初用于记录商业交易和税收。文字的出现使信息能够跨越时间和空间传播，极大地增强了社会的组织能力。法律（如汉谟拉比法典）则将社会规则从口头传统固化为书面法典。",
          ],
        },
        {
          title: "文明的扩散",
          content: [
            "文明概念从美索不达米亚向外扩散，但也在其他地区独立发展。尼罗河流域的古埃及文明（约公元前3100年）、印度河流域的哈拉帕文明（约公元前2600年）、中国的商朝（约公元前1600年）以及中美洲的奥尔梅克文明（约公元前1200年）都是独立或半独立发展的文明中心。",
            "文明的出现使人类社会进入了加速发展的轨道。文字记录使知识能够跨代积累，而非每一代重新发明。城市集中了人才和资源，促进了技术创新。贸易网络传播了思想和商品。这些正反馈循环使文明成为人类社会组织的主导模式，一直延续至今。",
          ],
        },
      ],
      citations: [
        {
          id: "kramer-1963",
          authors: "Kramer, S.N.",
          year: 1963,
          title: "The Sumerians: Their History, Culture, and Character",
          journal: "University of Chicago Press",
        },
      ],
    },
  },
];
