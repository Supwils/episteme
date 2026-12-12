import type { TimelineEvent } from "./types";

export const ERA_0_3_EVENTS: TimelineEvent[] = [
  {
    id: "earth-formation",
    era: "45 亿年前",
    event: "地球形成",
    detail: "太阳星云中的尘埃与气体凝聚，原始地球在碰撞与吸积中诞生。",
    accent: "#d85a5a",
    category: "earth",
    significance: "地球的形成为生命的诞生提供了物质基础和环境条件，是整个生命演化史的前提。",
    keyFigures: [],
    context: {
      before: "太阳系还是一片由气体和尘埃组成的原行星盘，温度极高，物质处于熔融状态。",
      after: "地球经历了晚期重轰炸期，表面逐渐冷却，原始海洋开始形成，为生命的诞生做好了准备。",
    },
    connections: ["最早的生命", "大氧化事件"],
    openQuestions: [
      "地球上的水究竟来自何处——是彗星携带还是原始星云中就含有？",
      "月球形成的大碰撞假说是否准确？碰撞的具体参数是什么？",
    ],
    deepReading: {
      introduction:
        "地球的形成是太阳系演化过程中的关键事件，也是生命诞生的必要前提。约45亿年前，在太阳系形成后不久，地球通过微行星的吸积过程逐渐成形。",
      sections: [
        {
          title: "吸积过程与地球分化",
          content: [
            "地球的形成始于太阳星云中尘埃颗粒的碰撞与粘附。这些微小的颗粒逐渐聚合成千米级的微行星，再通过引力相互作用形成更大的星子。当星子增长到月球大小时，其引力足以吸引周围的物质，进入失控增长阶段。",
            "地球形成后不久，发生了与一颗火星大小的天体（忒伊亚）的碰撞，这次碰撞产生了足够的碎片形成了月球。这次碰撞还导致地球表面完全熔化，形成了全球性的岩浆海洋。在随后的数百万年中，重的铁镍元素沉入核心，形成了地球的金属核，而较轻的硅酸盐物质则形成了地幔和地壳。",
          ],
        },
        {
          title: "原始大气与海洋",
          content: [
            "早期地球的大气主要由水蒸气、二氧化碳、氮气和少量的甲烷、氨组成，与今天的大气截然不同。随着地球表面温度的下降，水蒸气凝结形成了原始海洋。这些海洋为生命的化学起源提供了反应介质。",
            "晚期重轰炸期（约41-38亿年前）的小行星和彗星撞击可能为地球带来了额外的水和有机分子，这些物质对生命的起源至关重要。",
          ],
        },
      ],
      citations: [
        {
          id: "canup-2004",
          authors: "Canup, R.M.",
          year: 2004,
          title: "Simulations of a late lunar-forming impact",
          journal: "Icarus",
          doi: "10.1016/j.icarus.2003.10.010",
        },
        {
          id: "marchi-2014",
          authors: "Marchi, S. et al.",
          year: 2014,
          title: "Widespread mixing and burial of Earth's Hadean crust by asteroid impacts",
          journal: "Nature",
          doi: "10.1038/nature13539",
        },
      ],
    },
  },
  {
    id: "earliest-life",
    era: "约 34.8 亿年前",
    event: "最早的生命",
    detail: "西澳德雷瑟组保留了早期微生物活动的地质证据。岩层给出生命已经存在的时间界限。",
    accent: "#d85a5a",
    category: "microorganisms",
    significance:
      "古老岩层的形态、有机成分与矿物形成顺序可以相互印证。约 34.8 亿年前已有生命活动的证据，生命起源的年代仍需推断。",
    keyFigures: ["Alexander Oparin", "Stanley Miller"],
    context: {
      before: "格陵兰约 37 亿年前的岩层也曾被解释为微生物构造，其成因有争议。",
      after: "西澳约 34.3 亿年前的斯特雷利池组保存了不同形态的叠层石礁，可以比较群落与沉积环境。",
    },
    connections: ["地球形成", "产氧光合作用", "大氧化事件"],
    openQuestions: [
      "生命究竟起源于深海热泉还是浅水池塘？RNA世界假说是否成立？",
      "从化学分子到第一个能自我复制的系统，具体经历了哪些步骤？",
    ],
    deepReading: {
      introduction:
        "德雷瑟组的层状构造形成于约 34.8 亿年前。早期矿物中的有机质和层理一同进入岩石记录，为已经存在的微生物群落留下线索。",
      sections: [
        {
          title: "叠层石给出的时间界限",
          content: [
            "2019 年的德雷瑟组研究把有机质定位在早期形成的多孔黄铁矿中。若有机质主要集中在后来贯穿岩层的裂隙，它可能来自更晚的流体。其与早期矿物的共存给出了独立于外形的证据。",
            "格陵兰伊苏阿的锥状结构有更古老的年代。2018 年复查从另一方向观察露头，发现结构延伸成脊，与岩层变形相符。同一岩层的横切面和纵切面能帮助区分生长形态与变质变形。",
          ],
        },
        {
          title: "原始汤假说与深海热泉假说",
          content: [
            "1953 年的米勒-尤里实验表明，模拟特定的大气化学条件可以产生氨基酸。热泉假说看重矿物界面和化学梯度能否支持持续反应。两类研究分别检验原料来源与反应环境。",
          ],
        },
        {
          title: "RNA世界与生命的关键创新",
          content: [
            "一些现生 RNA 分子既能携带信息，也能催化反应。RNA 世界把这种双重能力视为早期遗传系统的线索。膜、遗传密码和蛋白质合成何时彼此耦合，仍是开放问题。",
          ],
        },
      ],
      citations: [
        {
          id: "baumgartner-2019",
          authors: "Baumgartner, R.J. et al.",
          year: 2019,
          title:
            "Nano-porous pyrite and organic matter in 3.5-billion-year-old stromatolites record primordial life",
          journal: "Geology",
          doi: "10.1130/G46365.1",
        },
        {
          id: "allwood-2018",
          authors: "Allwood, A.C. et al.",
          year: 2018,
          title: "Reassessing evidence of life in 3,700-million-year-old rocks of Greenland",
          journal: "Nature",
          doi: "10.1038/s41586-018-0610-4",
        },
        {
          id: "allwood-2006",
          authors: "Allwood, A.C. et al.",
          year: 2006,
          title: "Stromatolite reef from the Early Archaean era of Australia",
          journal: "Nature",
          doi: "10.1038/nature04764",
        },
        {
          id: "miller-1953",
          authors: "Miller, S.L.",
          year: 1953,
          title: "A Production of Amino Acids under Possible Primitive Earth Conditions",
          journal: "Science",
          doi: "10.1126/science.117.3046.528",
        },
        {
          id: "martin-2007",
          authors: "Martin, W. & Russell, M.J.",
          year: 2007,
          title:
            "On the origins of cells: a hypothesis for the evolutionary transitions from abiotic geochemistry to chemoautotrophic prokaryotes",
          journal: "Philosophical Transactions of the Royal Society B",
          doi: "10.1098/rstb.2006.1881",
        },
        {
          id: "gilbert-1986",
          authors: "Gilbert, W.",
          year: 1986,
          title: "Origin of life: The RNA world",
          journal: "Nature",
          doi: "10.1038/319618a0",
        },
      ],
    },
  },
  {
    id: "luca",
    era: "约 42 亿年前",
    event: "最后共同祖先 LUCA",
    detail: "一项分子钟研究把现存细胞生命的最后共同祖先估在约 42 亿年前。年代来自模型推断。",
    accent: "#d85a5a",
    category: "microorganisms",
    significance: "细菌、古菌和真核生物共享许多分子机制。可比较现存谱系，推断它们共同继承的特征。",
    keyFigures: [],
    context: {
      before:
        "在最后共同祖先之前，化学演化已产生能够遗传并继续演化的系统。其年代和生态环境仍不清楚。",
      after: "细菌和古菌的支系保留了不同的特征。横向基因转移也会让部分基因的历史偏离物种树。",
    },
    connections: ["最早的生命", "产氧光合作用", "真核生物出现"],
    openQuestions: ["LUCA是单个物种还是一个原始生物群落？", "LUCA生活在深海热泉还是浅水环境中？"],
    deepReading: {
      introduction:
        "最后共同祖先（LUCA）是现生细胞生命在演化树上汇合的位置。通过比较不同谱系的基因家族，研究者在模型下估算这个节点的年代与生物学特征。",
      sections: [
        {
          title: "两种基因组重建",
          content: [
            "Weiss 等在 2016 年用较严格的跨谱系条件筛出 355 个候选祖先基因家族，并据此提出厌氧代谢和高温环境的假说。筛出的家族数描述证据门槛下的集合。",
            "Moody 等在 2024 年用概率模型纳入不同途径的基因获得与丢失，估出约 2,600 种编码蛋白。研究者采用不同规则处理缺失和转移，两个数字反映了重建口径，也提醒读者区分模型规模与直接观察。",
          ],
        },
        {
          title: "分子钟怎样估计年代",
          content: [
            "2024 年研究追踪了在 LUCA 之前已经发生复制的基因，用较年轻的微生物化石和同位素记录为部分分支设定时间约束。模型估计为约 42 亿年前，区间为 40.9 亿至 43.3 亿年前。",
            "最早的岩层证据和分子钟回答不同的问题。前者给出某地的微生物活动发生在何时，后者推断现存谱系的共祖节点。基因的演化速率、校准点和模型选择都能改变共祖年代。",
          ],
        },
      ],
      citations: [
        {
          id: "weiss-2016",
          authors: "Weiss, M.C. et al.",
          year: 2016,
          title: "The physiology and habitat of the last universal common ancestor",
          journal: "Nature Microbiology",
          doi: "10.1038/nmicrobiol.2016.116",
        },
        {
          id: "moody-2024",
          authors: "Moody, E.R.R. et al.",
          year: 2024,
          title:
            "The nature of the last universal common ancestor and its impact on the early Earth system",
          journal: "Nature Ecology & Evolution",
          doi: "10.1038/s41559-024-02461-1",
        },
      ],
    },
  },
  {
    id: "cyanobacteria",
    era: "约 24.3 亿年前",
    event: "产氧光合作用",
    detail: "大气氧积累给出产氧活动已经影响地球环境的地质窗口。具体起源很可能更早。",
    accent: "#e8a840",
    category: "microorganisms",
    significance:
      "蓝细菌相关谱系提供了长期的生物氧来源。演化历史可以从产氧的地层信号、细胞化石和现生亲缘分别追查。",
    keyFigures: [],
    context: {
      before: "大气氧长期处在很低水平，局地含氧环境仍可能随着浅水中的光合活动出现。",
      after:
        "大氧化事件改变了大气和海洋化学。约 17.5 亿年前的微化石给现今已知最早的类囊体留下了形态证据。",
    },
    connections: ["最早的生命", "大氧化事件", "真核生物出现"],
    openQuestions: [
      "光合作用的演化经历了哪些中间步骤？",
      "更早的化石能否保留可诊断的细胞内部结构？",
    ],
    deepReading: {
      introduction:
        "蓝细菌的现生谱系能利用光能并从水取得电子，释放分子氧。要辨认产氧活动的起源，须比较来自岩石、大气和细胞的不同证据。",
      sections: [
        {
          title: "光合作用的演化",
          content: [
            "现生光合生物有多样的能源利用方式，蓝细菌的光系统将光能与水的氧化联系起来。不同反应中心的共同特征可以帮助建立演化序列。",
            "大气持续积累氧需要产氧量和消耗量的长期差额。地球化学年代约束了有可测影响的阶段，古老微体化石补充了生产者形态的信息。",
          ],
        },
        {
          title: "叠层石与早期生态系",
          content: [
            "微生物席能捕集颗粒，也可影响局部矿物沉淀。西澳的古老叠层石保留微生物生态的线索，识别产氧者还需要更具体的结构或地球化学证据。",
            "已有在显微镜下可辨认的类囊体化石，比大氧化的地层记录年轻。不同保存机制解释了为什么环境变化可以比细胞内部结构更早进入可辨认的记录。",
          ],
        },
      ],
      citations: [
        {
          id: "demoulin-2024",
          authors: "Demoulin, C.F. et al.",
          year: 2024,
          title: "Oldest thylakoids in fossil cells directly evidence oxygenic photosynthesis",
          journal: "Nature",
          doi: "10.1038/s41586-023-06896-7",
        },
        {
          id: "blankenship-2010",
          authors: "Blankenship, R.E.",
          year: 2010,
          title: "Early evolution of photosynthesis",
          journal: "Plant Physiology",
          doi: "10.1104/pp.110.160671",
        },
      ],
    },
  },
  {
    id: "great-oxidation",
    era: "24 亿年前",
    event: "大氧化事件",
    detail: "大气氧首次升至可在古老岩层中持续追踪的范围，随后经历反复。",
    accent: "#e8a840",
    category: "earth",
    significance:
      "大气氧上升改变了微生物可以栖居的环境和利用的代谢路径。古老地层约束了氧化发生的时段，厌氧类群损失的规模仍待化石证据。",
    keyFigures: [],
    context: {
      before: "局地产生的氧会被还原性物质和生物呼吸消耗，大气长期保持低氧。",
      after: "地层记录显示初期大气氧曾反复回落，海洋不同区域的氧变化也有各自的时序。",
    },
    connections: ["产氧光合作用", "真核生物出现"],
    openQuestions: [
      "大氧化事件是一次突然的转变还是渐进的过程？",
      "古元古代冰期与大气氧浓度上升有怎样的时间和因果关系？",
    ],
    deepReading: {
      introduction:
        "大氧化事件（Great Oxidation Event, GOE）约在 24 亿年前开始。硫同位素和沉积环境帮助区分最初的氧积累与之后形成的持久氧化条件。",
      sections: [
        {
          title: "氧气积累的机制",
          content: [
            "产氧活动可以早于大气氧的持续累积。测试这个时间差要分别用能约束代谢活动的材料与能约束大气化学的材料。",
            "另一个重要因素是碳的埋藏。当有机碳被沉积物掩埋时，与之配对的氧气就不会被呼吸作用消耗，从而在大气中积累。板块构造活动和沉积环境的变化可能促进了碳埋藏速率的增加。",
          ],
        },
        {
          title: "生物与环境的协同演化",
          content: [
            "氧上升会改变严格厌氧类群和依赖氧的类群能栖居的环境。要给灭绝比例下结论，需要超过目前化石记录的分类和时间分辨率。",
            "一些古元古代地层把大气氧化记录放在冰川沉积之前。甲烷浓度变化是可以进一步检验的气候机制。",
          ],
        },
      ],
      citations: [
        {
          id: "holland-2006",
          authors: "Holland, H.D.",
          year: 2006,
          title: "The oxygenation of the atmosphere and oceans",
          journal: "Philosophical Transactions of the Royal Society B",
          doi: "10.1098/rstb.2006.1838",
        },
        {
          id: "lyons-2014",
          authors: "Lyons, T.W. et al.",
          year: 2014,
          title: "The rise of oxygen in Earth's early ocean and atmosphere",
          journal: "Nature",
          doi: "10.1038/nature13068",
        },
      ],
    },
  },
  {
    id: "eukaryotes",
    era: "约 17.8 亿年前",
    event: "真核生物出现",
    detail:
      "澳大利亚约 17.8 亿年前的微体化石保留了具有真核特征的外壁。内共生的具体时期由亲缘和分子钟约束。",
    accent: "#5cb87a",
    category: "microorganisms",
    significance:
      "细胞核、内膜和细胞骨架在真核生命中形成一套共同的组织结构。古老化石保存外形，基因比较可以推断其中部分结构的演化次序。",
    keyFigures: ["Lynn Margulis"],
    context: {
      before: "更古老的螺旋形、丝状化石也可能来自真核生物，但仅凭外形常难以排除细菌。",
      after:
        "古元古代末期的一些丝状化石已能辨认出细胞排列。真核生物的多个支系后来各自演化出多细胞体。",
    },
    connections: ["大氧化事件", "早期多细胞真核生物", "埃迪卡拉生物群"],
    openQuestions: [
      "线粒体与其宿主最初通过什么机制形成了稳定的共生关系？",
      "细胞核的形成能留下哪些可与化石互相比对的基因组线索？",
    ],
    deepReading: {
      introduction:
        "最早的真核化石鉴定常依靠细胞外壁。澳大利亚麦克德莫特组一些大型微体化石有装饰、开口或复杂壁结构，为细胞能够有序改变形状提供了线索。",
      sections: [
        {
          title: "内共生理论",
          content: [
            "马古利斯于 1967 年系统阐述了内共生的演化解释。线粒体与一支 α-变形菌有亲缘关系，初级质体则来自蓝细菌。两种共生涉及不同的谱系。",
            "细胞器基因组的序列关系是追踪来源的重要证据。共生之后，许多基因转移到宿主细胞核或丢失，线粒体基因组的形状和残留基因随支系发生变化。",
          ],
        },
        {
          title: "基因复制给出的先后次序",
          content: [
            "2026 年的一项研究用重复基因推断细胞结构的演化顺序，发现部分参与细胞骨架和膜运输的宿主基因可能在线粒体形成前已经扩展。",
            "基因复制日期只约束与这些结构有关的组成部分。一个与细胞骨架相关的古老基因家族，可以先执行别的功能，然后才参与现代真核细胞的骨架。",
          ],
        },
      ],
      citations: [
        {
          id: "margulis-1967",
          authors: "Sagan, L. (Lynn Margulis)",
          year: 1967,
          title: "On the origin of mitosing cells",
          journal: "Journal of Theoretical Biology",
          doi: "10.1016/0022-5193(67)90079-3",
        },
        {
          id: "spang-2015",
          authors: "Spang, A. et al.",
          year: 2015,
          title: "Complex archaea that bridge the gap between prokaryotes and eukaryotes",
          journal: "Nature",
          doi: "10.1038/nature14447",
        },
        {
          id: "kay-2026",
          authors: "Kay, C.J. et al.",
          year: 2026,
          title: "Dated gene duplications elucidate the evolutionary assembly of eukaryotes",
          journal: "Nature",
          doi: "10.1038/s41586-025-09808-z",
        },
      ],
    },
  },
  {
    id: "first-multicellular",
    era: "约 16.35 亿年前",
    event: "早期多细胞真核生物",
    detail: "华北串岭沟组的青山藻保留了成列细胞。更晚的红藻化石给出了细胞分化的更多线索。",
    accent: "#5cb87a",
    category: "microorganisms",
    significance:
      "可以从有无连续隔壁、不同部位的细胞形态和生长位置，逐步判断化石记录的是细胞相连、稳定发育还是更复杂的分工。",
    keyFigures: [],
    context: {
      before: "细菌也可以成丝或组织成群。较早的螺旋形化石是否保留了真核多细胞结构，仍有争议。",
      after:
        "约 10.47 亿年前的班吉藻具有不同部位的细胞排列。多细胞红藻与后来的动物属于不同的演化支系。",
    },
    connections: ["真核生物出现", "埃迪卡拉生物群", "寒武纪大爆发"],
    openQuestions: [
      "青山藻接近哪一支真核生物？还能找到哪些可用于分类的结构？",
      "哪些保存条件更容易留下细胞隔壁和局部分化？",
    ],
    deepReading: {
      introduction:
        "2024 年研究描述了华北串岭沟组约 16.35 亿年前的青山藻。化石是不分枝的单列细丝，较宽的细胞直径可达约 190 微米，个别细胞内有球状结构。",
      sections: [
        {
          title: "从形态推断细胞相连",
          content: [
            "细丝中的细胞轮廓和隔壁，说明标本保留了多颗相连的细胞。作者结合化石的大小、形态、光谱与现生生物作对比，倾向把它解释为早期真核生物。球状结构可能与繁殖有关。",
            "格里帕尼亚留下的长带可以卷曲得很规整，但部分标本无法辨认细胞边界。把螺旋轮廓和真正能观察到的细胞排列分开，可以避免用体形替代证据。",
          ],
        },
        {
          title: "比较更复杂的体部",
          content: [
            "班吉藻既有单列的幼期细丝，也有横向分隔带来的多列区域。比较不同结构及其与现代红藻的相似之处，可提出发育顺序和繁殖部位的解释。",
            "动物、陆生植物和某些藻类各自形成了复杂的多细胞体。细胞在每次分裂后保持相连，或原先分离的细胞聚集成共同结构，都是现生生物中可观察的路径。",
          ],
        },
      ],
      citations: [
        {
          id: "miao-2024",
          authors: "Miao, L. et al.",
          year: 2024,
          title:
            "1.63-billion-year-old multicellular eukaryotes from the Chuanlinggou Formation in North China",
          journal: "Science Advances",
          doi: "10.1126/sciadv.adk3208",
        },
        {
          id: "gibson-2018",
          authors: "Gibson, T.M. et al.",
          year: 2018,
          title:
            "Precise age of Bangiomorpha pubescens dates the origin of eukaryotic photosynthesis",
          journal: "Geology",
          doi: "10.1130/G39829.1",
        },
        {
          id: "knoll-2011",
          authors: "Knoll, A.H.",
          year: 2011,
          title: "The multiple origins of complex multicellularity",
          journal: "Annual Review of Earth and Planetary Sciences",
          doi: "10.1146/annurev.earth.031208.100209",
        },
      ],
    },
  },
  {
    id: "snowball-earth",
    era: "7 亿年前",
    event: "雪球地球",
    detail: "地球表面几乎完全被冰层覆盖，从赤道到两极都是一片冰封。",
    accent: "#5a9ad8",
    category: "earth",
    significance: "雪球地球事件筛选出了能够在极端环境中存活的生命，可能加速了真核生物的多样化。",
    keyFigures: ["Joseph Kirschvink", "Paul Hoffman"],
    context: {
      before: "罗迪尼亚超大陆裂解，火山活动减少，大气中二氧化碳浓度下降。",
      after: "冰期结束后，温室效应迅速恢复，海洋中氧气含量上升，为埃迪卡拉生物群的出现创造了条件。",
    },
    connections: ["真核生物出现", "埃迪卡拉生物群"],
    openQuestions: [
      "雪球地球期间冰层到底有多厚？是完全冰封（硬雪球）还是存在开放水域（泥球）？",
      "多细胞生物是在雪球地球期间还是之后才开始多样化的？",
    ],
    deepReading: {
      introduction:
        "雪球地球假说认为，在新元古代（约7.2-6.35亿年前），地球经历了至少两次全球性冰期——斯图特冰期和马林诺冰期。在这些冰期中，冰川可能扩展到了赤道附近，地球表面几乎完全被冰层覆盖。",
      sections: [
        {
          title: "冰封的地球",
          content: [
            "雪球地球的触发可能与罗迪尼亚超大陆的裂解有关。大陆裂解导致更多硅酸盐岩石暴露在风化作用下，消耗大气中的二氧化碳，引发全球降温。正反馈循环——冰面反射阳光（反照率效应）——使温度进一步下降，最终导致全球冰封。",
            "在冰封期间，海洋冰层可能厚达数百米，陆地冰川则更厚。地球表面温度可能降至零下40度以下。然而，火山活动仍在继续，向大气中释放二氧化碳。由于冰封阻止了岩石风化消耗二氧化碳，这些气体逐渐积累，最终在数百万年后引发剧烈的温室效应，使冰层迅速融化。",
          ],
        },
        {
          title: "生命如何存活",
          content: [
            "雪球地球对生命构成了严峻考验。冰层下的海洋可能通过火山热泉维持液态水和化学能，为微生物提供避难所。冰层表面的融水池和冰下湖泊也可能是生命的庇护地。蓝藻和真核藻类的休眠孢子可以在极端条件下存活。",
            "雪球地球结束后，地球经历了快速的气候变暖和海洋环境变化。冰川融化带来的营养物质促进了海洋初级生产力的爆发，氧气含量上升。这些环境变化可能为埃迪卡拉生物群的出现创造了条件，也可能是多细胞生物快速多样化的重要驱动力。",
          ],
        },
      ],
      citations: [
        {
          id: "hoffman-1998",
          authors: "Hoffman, P.F. et al.",
          year: 1998,
          title: "A Neoproterozoic snowball Earth",
          journal: "Science",
          doi: "10.1126/science.281.5381.1342",
        },
        {
          id: "kirschvink-1992",
          authors: "Kirschvink, J.L.",
          year: 1992,
          title: "Late Proterozoic low-latitude global glaciation: the Snowball Earth",
          journal: "The Proterozoic Biosphere",
        },
      ],
    },
  },
  {
    id: "ediacaran",
    era: "约 5.75 亿年前",
    event: "埃迪卡拉生物群",
    detail:
      "晚埃迪卡拉纪的多处海床保留了大型软体生物。不同保存窗口留下了外形、化学成分及活动痕迹。",
    accent: "#5cb87a",
    category: "animals",
    significance:
      "同一时期的海床可保存不同形态和生活方式。辨认某个类群需要把形态、分布和保存条件放在一起考查。",
    keyFigures: [],
    context: {
      before: "埃迪卡拉纪早期出现过多样的藻类和微体化石。大型动物的全貌仍受到化石记录稀疏的限制。",
      after: "部分经典形态在后续岩层中减少。接近寒武纪边界的一些化石群仍显示不同体型共同存在。",
    },
    connections: ["早期多细胞真核生物", "两侧对称动物出现", "寒武纪大爆发"],
    openQuestions: [
      "两地都保存软体外形，为何常见的体型仍有明显差别？",
      "如何用同种保存条件下的地层对照估计物种真实的消失速度？",
    ],
    deepReading: {
      introduction:
        "埃迪卡拉生物群包括多个地区、多个时期留下的化石。从纽芬兰的叶状印痕，到南澳大利亚的分节体，再到云南江川的碳质薄膜，保存方式决定了可用于分类的特征。",
      sections: [
        {
          title: "形态与残余化学成分",
          content: [
            "查恩虫有重复分枝，许多标本的形态和埋藏姿态支持其生活时固着。狄更逊虫保存了重复横向单元，化石附近的甾类分子及其与周围沉积物的对比为动物归属提供了另一类证据。",
            "斯普里格蠕虫保存出前端和重复体节样结构。从一个压平的印痕重建左右关系时，弯折、身体倾斜和埋藏变形都可能改变轮廓。",
          ],
        },
        {
          title: "从江川看到过渡群落",
          content: [
            "2026 年研究报道了云南江川的碳质薄膜化石，群落年代约在 5.54 亿至 5.39 亿年前。作者依据软体结构辨认出多种动物，其中一些接近从寒武纪岩层中认识的体型。",
            "薄膜可保存某些内部轮廓，海床砂岩底部的印模则更容易呈现表面纹理。同一时期在不同环境中的对照，有助于判断某种动物是真的稀少，还是在某种埋藏方式中难以识别。",
          ],
        },
      ],
      citations: [
        {
          id: "dunn-2021",
          authors: "Dunn, F.S. et al.",
          year: 2021,
          title:
            "The developmental biology of Charnia and the eumetazoan affinity of the Ediacaran rangeomorphs",
          journal: "Science Advances",
          doi: "10.1126/sciadv.abe0291",
        },
        {
          id: "bobrovskiy-2018",
          authors: "Bobrovskiy, I. et al.",
          year: 2018,
          title:
            "Ancient steroids establish the Ediacaran fossil Dickinsonia as one of the earliest animals",
          journal: "Science",
          doi: "10.1126/science.aat7228",
        },
        {
          id: "li-2026",
          authors: "Li, G. et al.",
          year: 2026,
          title:
            "The dawn of the Phanerozoic: A transitional fauna from the late Ediacaran of Southwest China",
          journal: "Science",
          doi: "10.1126/science.adu2291",
        },
      ],
    },
  },
  {
    id: "first-bilateral",
    era: "约 5.55 亿年前",
    event: "两侧对称动物出现",
    detail: "南澳的伊卡里亚等化石支持晚埃迪卡拉纪出现有前后方向的动物。遗迹记录了动物如何移动。",
    accent: "#5a9ad8",
    category: "animals",
    significance:
      "身体化石和行为遗迹可以相互印证。若两者在同一表面直接相连，便能更有把握地识别留下足迹的动物。",
    keyFigures: [],
    context: {
      before: "分子钟提示动物谱系可能比明确可辨的身体化石更古老，估算区间受校准方法影响。",
      after: "埃迪卡拉纪末期已经有分节动物和立体掘穴的记录，进入寒武纪后遗迹类型进一步增加。",
    },
    connections: ["埃迪卡拉生物群", "寒武纪大爆发"],
    openQuestions: [
      "尺寸和出现位置相同的身体化石与遗迹，能在什么条件下配对？",
      "怎样从保存的体形识别两侧对称动物的早期分支？",
    ],
    deepReading: {
      introduction:
        "毫米级的伊卡里亚保留了身体两端的差异。研究者比较它的宽度和同一地层中的浅层爬行痕迹，用两类记录探讨动物在沉积物中定向移动的时间。",
      sections: [
        {
          title: "从爬行痕迹推断身体",
          content: [
            "一条轨迹的宽度给出动物尺寸的近似约束。走向改变、运动方向和沉积物被推移的形状，则约束它如何运动。尺寸吻合只能缩小候选范围。",
            "湖北约 5.51 亿至 5.39 亿年前的夷陵虫有细长分节体。一件标本与其末段爬行痕迹相接，使研究者能更直接比较身体的宽度、形态和运动方向。",
          ],
        },
        {
          title: "在沉积物的不同深度活动",
          content: [
            "湖北五河石板滩生物群的遗迹包括探入沉积物的立体结构。这类遗迹比平面的表面轨迹提供了更丰富的活动信息。",
            "如果一支动物把沉积物上下翻动，便能改变局部水和溶解物质的交换。立体遗迹的年代因此也能约束海底生态变化。",
          ],
        },
      ],
      citations: [
        {
          id: "evans-2020",
          authors: "Evans, S.D. et al.",
          year: 2020,
          title: "Discovery of the oldest bilaterian from the Ediacaran of South Australia",
          journal: "Proceedings of the National Academy of Sciences",
          doi: "10.1073/pnas.2001045117",
        },
        {
          id: "chen-2019",
          authors: "Chen, Z. et al.",
          year: 2019,
          title:
            "Death march of a segmented and trilobate bilaterian elucidates early animal evolution",
          journal: "Nature",
          doi: "10.1038/s41586-019-1522-7",
        },
        {
          id: "chen-2025",
          authors: "Chen, Z. et al.",
          year: 2025,
          title:
            "Advent of three-dimensional sediment exploration reveals Ediacaran-Cambrian ecosystem transition",
          journal: "Science Advances",
          doi: "10.1126/sciadv.adx9449",
        },
      ],
    },
  },
  {
    id: "cambrian-explosion",
    era: "约 5.388 亿年前",
    event: "寒武纪大爆发",
    detail:
      "寒武纪早期的动物辐射分批留下小壳、掘穴和软组织记录。5.388 亿年前是寒武纪底界的约略年龄。",
    accent: "#5a9ad8",
    category: "animals",
    significance:
      "对照多地岩层能分别追踪运动、摄食和身体结构的变化，反推出海底与水体怎样出现新的生态角色。",
    keyFigures: [],
    context: {
      before: "晚埃迪卡拉纪的江川等化石群已保存与部分寒武纪动物相近的结构。",
      after: "早寒武纪群落在辛斯克事件等扰动中更替。花垣的深水化石保存了此后不同谱系并存的记录。",
    },
    connections: ["埃迪卡拉生物群", "两侧对称动物出现", "植物登陆"],
    openQuestions: [
      "哪些体型、行为和生态变化在不同水深的地层里同步发生？",
      "如何区分谱系的真实分化与某类结构更容易被保存带来的记录变化？",
    ],
    deepReading: {
      introduction:
        "寒武纪底界的年龄约为 538.8 百万年前。动物辐射持续了更久，研究者可用小壳化石、掘穴遗迹和软组织的不同记录约束过程。",
      sections: [
        {
          title: "触发因素",
          content: [
            "含氧变化可改变动物的代谢条件，捕食和掘穴会改变相邻个体的生境。检验这些因素需要对照多地点的化石、岩层年代与氧化还原指标。",
          ],
        },
        {
          title: "化石证据与动物门类",
          content: [
            "晚埃迪卡拉纪江川和较晚的寒武纪澄江、花垣保存了一些软组织。比较三个生态快照，可以跟踪哪些动物体型在界线之前已存在，哪些群落在后来的扰动中更替。",
          ],
        },
      ],
      citations: [
        {
          id: "erwin-2011",
          authors: "Erwin, D.H. et al.",
          year: 2011,
          title:
            "The Cambrian conundrum: early divergence and later ecological success in the early history of animals",
          journal: "Science",
          doi: "10.1126/science.1206375",
        },
        {
          id: "li-2026",
          authors: "Li, G. et al.",
          year: 2026,
          title:
            "The dawn of the Phanerozoic: A transitional fauna from the late Ediacaran of Southwest China",
          journal: "Science",
          doi: "10.1126/science.adu2291",
        },
        {
          id: "zeng-2026",
          authors: "Zeng, H. et al.",
          year: 2026,
          title: "A Cambrian soft-bodied biota after the first Phanerozoic mass extinction",
          journal: "Nature",
          doi: "10.1038/s41586-025-10030-0",
        },
      ],
    },
  },
  {
    id: "plant-landing",
    era: "4.7 亿年前",
    event: "植物登陆",
    detail: "最早的陆生植物从绿藻演化而来，开始将荒芜的陆地变为绿色世界。",
    accent: "#98c379",
    category: "plants",
    significance:
      "植物登陆彻底改变了陆地环境，为动物登陆创造了条件，是地球生态系统的一次根本性扩张。",
    keyFigures: [],
    context: {
      before: "陆地表面荒芜，缺乏土壤和有机质，只有微生物和地衣在岩石表面生存。",
      after: "陆地植被的出现改变了风化速率、土壤形成和水循环，为昆虫和两栖动物的登陆奠定了基础。",
    },
    connections: ["寒武纪大爆发", "鱼类时代", "石炭纪森林"],
    openQuestions: [
      "陆生植物是单次登陆还是多次独立登陆？",
      "植物与真菌的共生关系在登陆过程中扮演了什么角色？",
    ],
    deepReading: {
      introduction:
        "植物从水生到陆生的转变是生命演化史上最重大的环境跨越之一。约4.7亿年前，最早的陆生植物从绿藻演化而来，开始了征服陆地的漫长历程。",
      sections: [
        {
          title: "适应陆地环境的关键创新",
          content: [
            "从水生到陆生，植物面临着完全不同的环境挑战：重力、干燥、紫外线辐射和温度波动。陆生植物演化出了一系列关键创新来应对这些挑战：角质层（防止水分蒸发）、气孔（调节气体交换和水分平衡）、维管组织（长距离运输水分和营养）以及孢子/种子（在干燥环境中保护生殖细胞）。",
            "苔藓植物是最早登陆的陆生植物类群之一，它们缺乏真正的维管组织，因此体型较小，仍需要水环境来完成受精过程。维管植物（如蕨类）的出现使植物能够长到更高的高度，竞争阳光，并在更干燥的环境中生存。",
          ],
        },
        {
          title: "菌根共生与土壤形成",
          content: [
            "植物登陆可能依赖于与真菌的共生关系。菌根真菌帮助早期陆生植物从岩石中获取矿物质，而植物则为真菌提供光合作用产生的有机碳。这种互利共生关系可能是植物能够在贫瘠的陆地表面生存的关键。",
            "植物的出现加速了岩石的风化和土壤的形成。植物根系分泌的有机酸能够分解岩石中的矿物，而死亡的植物组织则为土壤提供了有机质。这一过程改变了地球的化学循环，增加了大气中二氧化碳的消耗速率，可能对全球气候产生了影响。",
          ],
        },
      ],
      citations: [
        {
          id: "kenrick-1997",
          authors: "Kenrick, P. & Crane, P.R.",
          year: 1997,
          title: "The Origin and Early Diversification of Land Plants",
          journal: "Smithsonian Institution Press",
        },
        {
          id: "wellman-2003",
          authors: "Wellman, C.H. et al.",
          year: 2003,
          title: "Fragments of the earliest land plants",
          journal: "Nature",
          doi: "10.1038/nature01566",
        },
      ],
    },
  },
  {
    id: "first-insects",
    era: "4 亿年前",
    event: "泥盆纪的化石能证明昆虫已经出现了吗？",
    detail: "泥盆纪化石为追溯昆虫的早期演化提供了线索，部分化石的归属仍有争议。",
    accent: "#98c379",
    category: "animals",
    significance: "昆虫是地球上物种最丰富的动物类群，它们与植物的协同演化塑造了陆地生态系统。",
    keyFigures: [],
    context: {
      before: "陆地植物已经建立，但陆地上的动物种类有限，主要是一些原始的节肢动物。",
      after: "昆虫在石炭纪多样化，与石炭纪巨型森林共同演化，部分昆虫演化出了飞行能力。",
    },
    connections: ["植物登陆", "石炭纪森林", "被子植物绽放"],
    openQuestions: [
      "昆虫的飞行能力是单次起源还是多次独立起源？",
      "为什么昆虫能够演化出如此惊人的物种多样性？",
    ],
    deepReading: {
      introduction:
        "昆虫已有约 100 万种得到命名。它们何时出现？研究者曾把约 4 亿年前的 Rhyniognatha 化石归入昆虫。2026 年的显微研究重新检查了它的口器，认为现有特征还不足以确定它属于有颚类的哪一支。",
      sections: [
        {
          title: "昆虫的关键创新",
          content: [
            "昆虫的演化成功归功于一系列关键创新：外骨骼（提供保护和防止水分蒸发）、分节的身体（允许灵活的运动）、气管呼吸系统（高效地在陆地上获取氧气）以及变态发育（幼虫和成虫利用不同的生态位，减少种内竞争）。",
            "昆虫的飞行能力是动物演化史上最重大的创新之一。最早的飞行昆虫出现在石炭纪（约3.5亿年前），比脊椎动物的飞行早了超过1.5亿年。飞行使昆虫能够逃避地面的捕食者、寻找远处的食物和配偶、以及扩散到新的栖息地。",
          ],
        },
        {
          title: "昆虫与植物的协同演化",
          content: [
            "昆虫与植物之间的关系是地球上最重要的种间相互作用之一。传粉昆虫（如蜜蜂、蝴蝶）与开花植物之间的协同演化，创造了地球上最多样化的生物群落。据估计，约87.5%的开花植物依赖动物传粉，而其中绝大多数由昆虫完成。",
            "植食性昆虫与植物之间的「军备竞赛」也是物种多样性的重要驱动力。植物演化出各种化学防御物质（如生物碱、萜类），而昆虫则演化出解毒机制。这种协同演化过程不断产生新的物种，是物种多样性爆炸式增长的引擎之一。",
          ],
        },
      ],
      citations: [
        {
          id: "engel-2004",
          authors: "Engel, M.S. & Grimaldi, D.A.",
          year: 2004,
          title: "New light shed on the oldest insect",
          journal: "Nature",
          doi: "10.1038/nature02291",
        },
        {
          id: "long-2026",
          authors: "Long, E.J. et al.",
          year: 2026,
          title:
            "Morphology of the Devonian mandibulate arthropod Rhyniognatha and its implications for the timing of insect evolution",
          journal: "Scientific Reports",
          doi: "10.1038/s41598-026-70516-3",
        },
        {
          id: "stork-2018",
          authors: "Stork, N.E.",
          year: 2018,
          title: "How Many Species of Insects and Other Terrestrial Arthropods Are There on Earth?",
          journal: "Annual Review of Entomology",
          doi: "10.1146/annurev-ento-020117-043348",
        },
      ],
    },
  },
  {
    id: "age-of-fish",
    era: "约 3.75 亿年前",
    event: "鱼类时代",
    detail:
      "泥盆纪的盾皮鱼、软骨鱼和硬骨鱼留下多样的身体构造。部分肉鳍类已具备用鳍支撑身体的关节。",
    accent: "#5a9ad8",
    category: "animals",
    significance:
      "这批化石同时记录了有颌鱼类的多样化，以及四足动物干群的鳍、头部和躯干如何逐项改变。",
    keyFigures: [],
    context: {
      before: "志留纪已有多样的有颌脊椎动物，包括一些能辨认的早期硬骨鱼和盾皮鱼。",
      after: "晚泥盆世留下多组有指四足动物的骨架，海洋鱼类也经历了灭绝与后续群落变化。",
    },
    connections: ["植物登陆", "石炭纪森林"],
    openQuestions: [
      "更老的疑似四足动物足迹，会怎样限制各支系出现的时间？",
      "只保存大块头甲时，怎样用较完整的近亲检验估算全长的方法？",
    ],
    deepReading: {
      introduction:
        "泥盆纪鱼类留下的牙、头甲和鳍骨并不总在同一块岩板上。体长、取食和运动方式因此要对着不同标本来判断。",
      sections: [
        {
          title: "鱼类多样性的黄金时代",
          content: [
            "邓氏鱼的甲片和颌部适合观察头部结构，全身长度仍要从不完整标本估算。用眼眶附近至鳃区的长度比较现生鱼类，得到的结果比用鲨鱼口部比例外推的估计更短。不同方法的对照可以从化石中保存了哪一段开始。",
            "泥盆纪的头甲、牙齿和鳍骨对应多个支系。现生大多数鱼属于辐鳍类，肉鳍类则还包括肺鱼、腔棘鱼和四足动物。用不同支系的化石和现代成员比较，能分清共有构造与各支独立形成的特征。",
          ],
        },
        {
          title: "鳍怎样承担支撑",
          content: [
            "约 3.75 亿年前的提塔利克鱼前鳍有一套发达的内部关节。断层影像辨认出两根特化肋骨，复原中它们可能靠近骨盆的髂部。这些构造支持浅水中撑住基底、调整身体位置等候选动作。",
            "鳍骨可以约束运动姿态，实际走过的路径还需通过可靠的足迹链来推测。某些波兰中泥盆世痕迹被解释为更早的四足动物足迹。留下痕迹的动物没有与可确认身份的骨架一同保存。",
          ],
        },
      ],
      citations: [
        {
          id: "daeschler-2006",
          authors: "Daeschler, E.B. et al.",
          year: 2006,
          title: "A Devonian tetrapod-like fish and the evolution of the tetrapod body plan",
          journal: "Nature",
          doi: "10.1038/nature04639",
        },
        {
          id: "stewart-2024",
          authors: "Stewart, T. A. et al.",
          year: 2024,
          title: "The axial skeleton of Tiktaalik roseae",
          journal: "PNAS",
          doi: "10.1073/pnas.2316106121",
        },
        {
          id: "engelman-2023",
          authors: "Engelman, R. K.",
          year: 2023,
          title:
            "A Devonian Fish Tale: A New Method of Body Length Estimation Suggests Much Smaller Sizes for Dunkleosteus terrelli",
          journal: "Diversity",
          doi: "10.3390/d15030318",
        },
        {
          id: "niedzwiedzki-2010",
          authors: "Niedźwiedzki, G. et al.",
          year: 2010,
          title: "Tetrapod trackways from the early Middle Devonian period of Poland",
          journal: "Nature",
          doi: "10.1038/nature08623",
        },
      ],
    },
  },
  {
    id: "first-amphibians",
    era: "约 3.65 亿年前",
    event: "早期有指四足动物",
    detail: "鱼石螈和棘螈保存有指的四肢。它们的骨架可用于检验水中运动、浅水支撑及岸边活动。",
    accent: "#5a9ad8",
    category: "animals",
    significance:
      "有指的四肢留下了可以直接核对的骨骼。发达的肢体、能够抬高身体和适于在陆地走较远的路是不同的变化。",
    keyFigures: [],
    context: {
      before: "一些有鳍的近亲已能改变头部方向，并可能用粗壮的鳍部骨骼支撑身体。",
      after: "石炭纪的四足动物分化出多种生活方式。其中羊膜动物此后扩大了远离水体繁殖的机会。",
    },
    connections: ["鱼类时代", "石炭纪森林"],
    openQuestions: [
      "四足动物的四肢是在浅水环境中还是陆地上首先发挥作用的？",
      "不同支系的关节活动范围，能怎样约束可行的步态？",
    ],
    deepReading: {
      introduction:
        "晚泥盆世北极地区的地层留下了带指四肢的早期四足动物。四肢遇到水、泥和较硬基底时承担不同的力。一副有指的骨架足以讨论候选动作，能否按现代四足动物的步态前行还需要检查关节。",
      sections: [
        {
          title: "从鳍骨到有指的肢体",
          content: [
            "棘螈的前肢保存了八指，骨骼还保留与水中呼吸相关的结构。鱼石螈的肋骨、肩带和髋部也保存了多项约束。它们能和有鳍的提塔利克鱼比较，帮助定位肢体各段什么时候具备不同的活动条件。",
            "Pierce 等根据鱼石螈标本重建了三维关节。肩和髋的某些旋转幅度有限，会妨碍它采用许多现生陆生四足动物的交替步态。搭起身体、在岸边调整位置和一直走下去，分别需要不同的关节与肌肉条件。",
          ],
        },
        {
          title: "晚泥盆世标本在树上的位置",
          content: [
            "鱼石螈和棘螈属于接近现生四足动物共同祖先的早期支系。比较它们与现生两栖动物时，应该分别标出化石具备的特征、谱系位置和现生繁殖方式。",
            "现生四足动物可以分成两栖动物和羊膜动物的大支系，后者还包括哺乳动物。化石序列说明不同部件形成的顺序，分支图才说明哪些共享特征可能从共同祖先继承下来。",
          ],
        },
      ],
      citations: [
        {
          id: "pierce-2012",
          authors: "Pierce, S. E., Clack, J. A. & Hutchinson, J. R.",
          year: 2012,
          title: "Three-dimensional limb joint mobility in the early tetrapod Ichthyostega",
          journal: "Nature",
          doi: "10.1038/nature11124",
        },
        {
          id: "clack-2002",
          authors: "Clack, J.A.",
          year: 2002,
          title: "Gaining Ground: The Origin and Evolution of Tetrapods",
          journal: "Indiana University Press",
        },
      ],
    },
  },
  {
    id: "first-reptiles",
    era: "3.2 亿年前",
    event: "爬行类出现",
    detail: "羊膜卵的演化使脊椎动物首次实现了完全的陆地生活，不再依赖水环境繁殖。",
    accent: "#98c379",
    category: "animals",
    significance: "羊膜卵是脊椎动物征服陆地的决定性创新，使爬行动物能够在各种陆地环境中繁衍。",
    keyFigures: [],
    context: {
      before: "两栖类虽然能够登陆，但繁殖仍需回到水中，限制了它们对干旱环境的利用。",
      after:
        "爬行动物迅速多样化，在二叠纪取代两栖动物成为陆地优势脊椎动物，最终演化出了恐龙和哺乳动物。",
    },
    connections: ["早期有指四足动物", "石炭纪森林", "恐龙崛起"],
    openQuestions: ["羊膜卵是一次性出现的还是渐进演化的？", "最早的爬行动物是食虫性还是食草性？"],
    deepReading: {
      introduction:
        "爬行类的出现是脊椎动物演化史上的一个里程碑事件。约3.2亿年前，某些两栖动物演化出了羊膜卵——一种能够在干燥环境中保护胚胎的卵结构——使脊椎动物首次实现了完全的陆地生活。",
      sections: [
        {
          title: "羊膜卵——征服陆地的关键",
          content: [
            "羊膜卵是脊椎动物演化中最精妙的创新之一。它包含四个关键结构：羊膜（包裹胚胎的液体保护层）、绒毛膜（与卵壳相邻的呼吸膜）、卵黄囊（提供胚胎发育所需的营养）和尿囊（储存代谢废物并参与气体交换）。这四个膜结构使胚胎能够在完全干燥的环境中发育。",
            "羊膜卵的壳可以是硬壳（如鸟类和大多数爬行动物）或软壳（如某些蜥蜴和蛇）。硬壳提供了更强的保护，但也限制了气体交换的效率；软壳则允许更多的水分和气体交换，但保护性较弱。这种壳的多样性反映了爬行动物对不同环境的适应。",
          ],
        },
        {
          title: "爬行动物的辐射",
          content: [
            "获得羊膜卵后，爬行动物迅速多样化。石炭纪晚期和二叠纪早期，爬行动物分化为多个主要类群：无孔类（龟鳖类的祖先）、双孔类（蜥蜴、蛇、鳄鱼和鸟类的祖先）和合弓纲（哺乳动物的祖先，有时被称为「似哺乳爬行动物」）。",
            "爬行动物对陆地的完全征服改变了整个陆地生态系统。它们能够在远离水源的干旱环境中繁殖，迅速扩展到两栖动物无法到达的生态位。二叠纪时期，爬行动物已经取代两栖动物成为陆地优势脊椎动物，这一格局一直持续到今天。",
          ],
        },
      ],
      citations: [
        {
          id: "benton-2015",
          authors: "Benton, M.J.",
          year: 2015,
          title: "Vertebrate Palaeontology",
          journal: "Wiley-Blackwell",
        },
      ],
    },
  },
  {
    id: "carboniferous-forests",
    era: "3 亿年前",
    event: "石炭纪森林",
    detail:
      "树状石松、蕨类等植物在部分低地形成泥炭湿地。根系、直立树桩与煤层分别保存森林和沉积过程的线索。",
    accent: "#98c379",
    category: "plants",
    significance:
      "保存在原地的森林有助于重建群落与水位差异，厚泥炭的累积则记录了较长时期的陆地碳埋藏。",
    keyFigures: [],
    context: {
      before: "泥盆纪已有木本植物形成森林。进入石炭纪后，不同植物支系扩展到湿地和较干的生境。",
      after:
        "部分赤道低地随水位和气候变化而出现群落更替。不同地区的煤层持续时间与保存条件存在差异。",
    },
    connections: ["植物登陆", "二叠纪大灭绝"],
    openQuestions: [
      "一处煤层顶板的森林，能代表多大的地理范围和多长的时间？",
      "比较化石昆虫体型时，怎样区分氧气条件、捕食压力与保存偏差？",
    ],
    deepReading: {
      introduction:
        "晚石炭世多处矿区揭露了生长位置仍可辨认的古森林。煤层和附近岩层中出现的植物器官，分别记录较长期的泥炭累积和单次埋藏。",
      sections: [
        {
          title: "石炭纪森林的组成",
          content: [
            "鳞木和封印木是树状石松。蕨类和种子蕨也出现在若干化石群中。煤矿中的树干轮廓与矿化材料保留的显微结构可以互补。辨认不同植物时，应先区分树皮、叶和地下构造。",
            "伊利诺伊盆地赫林煤层上方约一千公顷的化石森林材料，显示树种组成随采集位置改变。湿地容易形成特定的保存环境，较干生境的植物记录通常要去别类沉积中找。",
          ],
        },
        {
          title: "煤、氧气与体型记录",
          content: [
            "部分植物有机碳在泥炭湿地保存并埋入地层，随后在长期压实和受热中形成煤。化石树桩数量可以帮助研究一片林地，它和煤层的碳总量需要分别测量。",
            "有翅昆虫体型和古氧含量可以用不同方法估算，再比较长时段趋势。两条曲线在某些时段相关，也可能受到气候、捕食者及化石收集条件影响。一个大翼片不能单独给出当时氧气的百分比。",
          ],
        },
      ],
      citations: [
        {
          id: "dimichele-2007",
          authors: "DiMichele, W. A. et al.",
          year: 2007,
          title: "Ecological gradients within a Pennsylvanian mire forest",
          journal: "Geology",
          doi: "10.1130/G23472A.1",
        },
        {
          id: "clapham-karr-2012",
          authors: "Clapham, M. E. & Karr, J. A.",
          year: 2012,
          title:
            "Environmental and biotic controls on the evolutionary history of insect body size",
          journal: "PNAS",
          doi: "10.1073/pnas.1204026109",
        },
      ],
    },
  },
];
