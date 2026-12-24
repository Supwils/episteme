export interface EraDeepReading {
  title: string;
  author: string;
  titleEn: string;
  year: number;
  note: string;
}

export interface EraDetail {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  desc: string;
  longDesc: string;
  color: string;
  icon: string;
  highlights: string[];
  quote: { text: string; author: string };
  keyFigures: string[];
  keyEvents: string[];
  achievements: string[];
  legacy: string;
  deepReading: EraDeepReading[];
}

export const ERAS: EraDetail[] = [
  {
    id: "prehistoric",
    name: "远古时期",
    startYear: -300000,
    endYear: -3000,
    desc: "从非洲的早期智人遗存到两河流域的泥板，化石、工具、岩画与聚落揭示人群迁徙和生活变化。",
    longDesc: [
      "一件早期工具、一枚人类牙齿和一块带字的泥板，能回答的是三种不同的问题。工具留下加工的痕迹，牙齿有助于辨认曾在哪里生活的人群，泥板把特定事务直接记了下来。本站把约三十万年前到公元前三千年编排为「远古时期」，方便把这些证据放在一条时间轴上比较。各地很早便有不同形态的社会和政治组织，最早文字也在不同时间出现，这两个刻度只是导航所用的约数。",
      "摩洛哥杰贝尔依罗遗址的面骨、下颌与牙齿具有早期智人的一些特征，颅骨形状却保留与近代智人不同的特点。于布兰团队比较了这些特征，里希特团队用同层曾被火加热的燧石做热释光测年，得出约 31.5 万年前、误差约 3.4 万年的估计。石片中的一部分能量自上次加热后逐渐积累，实验再次加热时可通过放出的光估计经过多久。年龄与解剖判断来自不同证据，两者结合才说明这些化石能怎样丰富对智人演化史的认识。它们无法指出某个人就是第一个智人。",
      "火留下的线索往往比用火者更容易保存。南非旺德韦克洞穴里，贝尔纳等人鉴定出距今约一百万年地层中的灰化植物残留和烧过的骨头。它们保留在原有沉积物里，能支持洞内曾发生燃烧。考古学上还要再问，古人是有意带来或维持火种，还是已经能按需要取火，能否在每个居住地点重复这么做。一次燃烧和一种稳定日常技术之间，还缺其他地点和时段的证据。",
      "走出非洲也包含不同时期的活动。米斯利亚洞穴的一块上颌骨及其牙齿被研究团队归入智人，测得的年龄范围为距今约 17.7 万至 19.4 万年。这一发现支持早期智人已在非洲以外活动。至于这些活动和后来人群之间有怎样的延续，仅凭这一块化石无法回答。更远的澳大利亚北部，克拉克森等人把马杰德贝贝岩棚一处早期石器层定在约 6.5 万年前，学界也曾争论器物能否和同层沉积年代牢靠对应。一处遗址能给航海迁徙提供活动时间的依据，过海路线则还要比较附近岛屿遗址和当时的地理。",
      "岩画保存了另外一种人类活动。2026 年，奥克塔维亚纳等人报告，在苏拉威西东南部海域的穆纳岛，一幅手印覆盖着后来生长的矿物薄层，测年给出至少 6.78 万年前的底线。颜料先在墙上，后来覆盖上去的钙质才是实验的测量对象，所以岩画至少和钙质一样古老。手指的轮廓确实保存下来，作者所说的话、文化身份以及图案在什么场合使用，还要靠别的材料寻找线索。某个遗址年代特别早，也没有把图像创造的历史限定在那个地点。",
      "已经开始长时间居住的社群，也可以主要依靠采集与狩猎。约 1.2 万年前，加利利湖畔的纳哈尔恩盖夫二号遗址留下成组建筑、墓葬和野生食物遗存。发掘者讨论了长期聚落的解释，也说明目前缺少可靠的季节指标，难确定居住是否贯穿全年。几代人持续使用一个地点、人工栽培植物、作物的形态因选育而改变，是时间可以错开的变化。把这些线索摆在一起，能看到采集、栽培和定居在不同生活环境中有不同组合。",
      "过渡到有文字可读的历史也没有一个全球共同日期。大都会艺术博物馆藏一件约公元前 3100 至前 2900 年的两河流域泥板（藏号 1988.433.3），研究者从中辨认出关于麦芽与大麦碎粒的记录。器物所保留的账目，使粮食如何被计算和调拨成为可追查的问题。没有这类文书的社群同样留下住房、工具与食物遗存。不同材料有各自的保存环境和解释范围，同一个过去可以从不同类型的证据进入。",
    ].join("\n\n"),
    color: "#8B4513",
    icon: "mdi:tent",
    highlights: ["早期智人", "人群迁徙", "岩画", "用火证据", "聚落与驯化"],
    quote: {
      text: "杰贝尔依罗的化石呈现出一组镶嵌式特征。",
      author: "于布兰等，2017 年论文摘要（译）",
    },
    keyFigures: ["智人先祖"],
    keyEvents: ["智人诞生", "认知革命", "走出非洲", "农业革命", "苏美尔城邦"],
    achievements: [
      "留存用火遗迹",
      "制造和加工石器",
      "创作岩画",
      "跨海迁徙",
      "建立长期聚落",
      "栽培与驯化",
    ],
    legacy:
      "远古社群留下的组合各不相同。有些人围绕反复使用的住处安排生活，有些人跨海迁移，有些人把生产和账目编进聚落的日常。这些材料使人们能追溯早期社会的具体选择，也展示了仅从少数遗址推断整片大陆时会失去什么。",
    deepReading: [
      {
        title: "杰贝尔依罗遗址的人类化石与测年",
        author: "于布兰等、里希特等",
        titleEn: "New fossils from Jebel Irhoud / The age of the hominin fossils from Jebel Irhoud",
        year: 2017,
        note: "两篇配套论文分别讨论化石形态和与之相关的燧石测年。",
      },
      {
        title: "旺德韦克洞穴的原地燃烧证据",
        author: "贝尔纳等",
        titleEn:
          "Microstratigraphic evidence of in situ fire in the Acheulean strata of Wonderwerk Cave",
        year: 2012,
        note: "沉积物显微分析和红外谱鉴定烧骨与灰化植物残留。",
      },
      {
        title: "米斯利亚洞穴上颌骨",
        author: "赫什科维茨等",
        titleEn: "The earliest modern humans outside Africa",
        year: 2018,
        note: "上颌骨与牙齿的归类和 17.7 万至 19.4 万年的测年范围。",
      },
      {
        title: "澳大利亚北部的早期居住证据",
        author: "克拉克森等",
        titleEn: "Human occupation of northern Australia by 65,000 years ago",
        year: 2017,
        note: "测年对象是沉积物中的矿物颗粒，石器年代由其所处地层推断。",
      },
      {
        title: "穆纳岛手印的年龄下限",
        author: "奥克塔维亚纳等",
        titleEn: "Rock art from at least 67,800 years ago in Sulawesi",
        year: 2026,
        note: "图 2–3 展示手印、覆盖层和支持年龄下限的样本。",
      },
      {
        title: "纳哈尔恩盖夫二号遗址",
        author: "格罗斯曼等",
        titleEn: "Nahal Ein Gev II, a Late Natufian Community at the Sea of Galilee",
        year: 2016,
        note: "报告比较建筑、墓葬与动物遗存，讨论常年定居的判断。",
      },
    ],
  },
  {
    id: "classical",
    name: "古典时期",
    startYear: -3000,
    endYear: 500,
    desc: '帝国兴起，哲学诞生，丝绸之路连接东西方。文字的成熟使知识得以积累和传播，"轴心时代"的思想巨人们奠定了人类精神文明的基石。',
    longDesc:
      '古典时期是人类文明的第一个高峰期。苏美尔的楔形文字（约前3200年）、埃及的象形文字（约前3200年）、中国的甲骨文（约前1200年）相继成熟——文字的发明使知识可以跨越时间和空间传播，不再依赖口耳相传。第一批大帝国——阿卡德、波斯、亚历山大、秦汉、罗马——将广袤领土纳入统一治理，建立了法律、税收、道路和官僚系统。\n\n公元前800年至前200年间，中国、印度、希腊和波斯几乎同时出现了一批伟大的思想家——孔子、老子、苏格拉底、柏拉图、亚里士多德、释迦牟尼。德国哲学家雅斯贝尔斯将这一时期称为"轴心时代"。丝绸之路将东西方连接起来（前138年张骞出使西域），技术和思想沿商路流通。佛教从印度传入中国，希腊艺术影响了中亚的犍陀罗文化，罗马的奢侈品沿着丝路到达中国汉朝。',
    color: "#C8A951",
    icon: "mdi:temple-hindu",
    highlights: ["帝国崛起", "轴心时代", "文字成熟", "宗教诞生", "丝绸之路", "法治萌芽"],
    quote: {
      text: "求知是人的本性。",
      author: "亚里士多德《形而上学》第一卷第一章（980a）",
    },
    keyFigures: ["孔子", "苏格拉底", "释迦牟尼", "秦始皇", "凯撒", "亚历山大大帝"],
    keyEvents: ["埃及统一", "秦统一六国", "罗马帝国", "丝绸之路开通", "轴心时代"],
    achievements: [
      "文字系统",
      "成文法典",
      "帝国治理",
      "哲学和科学",
      "丝绸之路贸易",
      "宗教和伦理体系",
    ],
    legacy:
      "古典时期奠定了人类文明的基本框架：文字、法律、帝国、哲学、宗教。轴心时代的思想至今仍是人类精神文明的基石。秦始皇建立的中央集权制度延续了两千年，罗马法至今仍是西方法律传统的基础。",
    deepReading: [
      {
        title: "《历史的起源与目标》",
        author: "卡尔·雅斯贝尔斯",
        titleEn: "The Origin and Goal of History",
        year: 1949,
        note: '提出"轴心时代"概念的经典著作。',
      },
      {
        title: "《罗马帝国衰亡史》",
        author: "爱德华·吉本",
        titleEn: "The History of the Decline and Fall of the Roman Empire",
        year: 1776,
        note: "罗马帝国从鼎盛到衰落的史诗级叙事。",
      },
      {
        title: "《丝绸之路新史》",
        author: "瓦莱丽·汉森",
        titleEn: "The Silk Road: A New History",
        year: 2012,
        note: "基于考古证据重新审视丝绸之路的贸易与文化交流。",
      },
      {
        title: "《SPQR：古罗马史》",
        author: "玛丽·比尔德",
        titleEn: "SPQR: A History of Ancient Rome",
        year: 2015,
        note: "从共和到帝制，重新讲述古罗马千年历史。",
      },
      {
        title: "《古代中国的思想世界》",
        author: "本杰明·史华兹",
        titleEn: "The World of Thought in Ancient China",
        year: 1985,
        note: "先秦诸子思想的深度比较研究。",
      },
    ],
  },
  {
    id: "medieval",
    name: "中世纪",
    startYear: 500,
    endYear: 1500,
    desc: "唐宋辉煌，伊斯兰黄金时代，蒙古帝国重塑欧亚。东西方走上不同道路，但通过丝绸之路和蒙古征服保持着深层联系。",
    longDesc:
      '中世纪绝非欧洲中心论者所谓的"黑暗时代"。唐朝的长安是世界上最大、最开放的城市之一，汇聚了波斯商人、日本遣唐使、阿拉伯旅行者。宋朝经济高度繁荣，发明了活字印刷，发展了火药武器和指南针航海，并出现了世界上最早的纸币"交子"。\n\n伊斯兰世界（750-1258年）在数学、天文学、医学和哲学上遥遥领先。巴格达的"智慧宫"更像王室图书馆，翻译靠分散的赞助。非洲的马里帝国（约1235–1670年）富甲天下，曼萨·穆萨的麦加朝觐震动了整个地中海世界。蒙古帝国打通了欧亚大陆的交流通道——马可·波罗沿丝路来到中国，火药、印刷术、指南针等技术西传。到中世纪后期，文艺复兴的种子在意大利萌芽。',
    color: "#2D6A4F",
    icon: "mdi:castle",
    highlights: [
      "宗教力量",
      "丝路繁荣",
      "蒙古征服",
      "文艺复兴前奏",
      "伊斯兰黄金时代",
      "四大发明传播",
    ],
    quote: {
      text: "以铜为镜，可以正衣冠；以古为镜，可以知兴替；以人为镜，可以明得失。",
      author: "唐太宗，见吴兢《贞观政要·任贤》",
    },
    keyFigures: ["唐太宗", "成吉思汗", "穆罕默德", "伊本·西那", "曼萨·穆萨", "郑和"],
    keyEvents: ["唐朝建立", "阿拔斯王朝", "宋朝建立", "十字军东征", "蒙古帝国", "黑死病"],
    achievements: [
      "四大发明成熟",
      "伊斯兰科学黄金时代",
      "蒙古和平与欧亚交流",
      "唐诗宋词",
      "哥特式建筑",
      "大学制度起源",
    ],
    legacy:
      "中世纪证明了文明不是单线发展的——唐宋、伊斯兰、西非、印度洋世界都有各自的辉煌。蒙古帝国在巨大破坏的同时打通了欧亚交流通道；中国的造纸、印刷、火药、指南针等技术经由这一网络西传，对文艺复兴和大航海时代起到了推动作用。",
    deepReading: [
      {
        title: "《中国科学技术史》",
        author: "李约瑟",
        titleEn: "Science and Civilisation in China",
        year: 1954,
        note: "系统梳理中国古代科技成就及其对世界的影响。",
      },
      {
        title: "《伊斯兰：千年信仰与权力》",
        author: "乔纳森·布鲁姆 / 希拉·布莱尔",
        titleEn: "Islam: A Thousand Years of Faith and Power",
        year: 2002,
        note: "伊斯兰文明黄金时代的全面介绍。",
      },
      {
        title: "《阿拉伯人眼中的十字军东征》",
        author: "阿敏·马卢夫",
        titleEn: "The Crusades Through Arab Eyes",
        year: 1983,
        note: "从阿拉伯视角重新审视十字军东征。",
      },
      {
        title: "《成吉思汗与现代世界的形成》",
        author: "杰克·韦泽弗德",
        titleEn: "Genghis Khan and the Making of the Modern World",
        year: 2004,
        note: "蒙古帝国对世界历史格局的深远影响。",
      },
      {
        title: "《剑桥中国隋唐史》",
        author: "崔瑞德",
        titleEn: "The Cambridge History of China, Vol. 3",
        year: 1979,
        note: "唐宋政治、经济、文化的权威学术著作。",
      },
    ],
  },
  {
    id: "earlyModern",
    name: "近代",
    startYear: 1500,
    endYear: 1800,
    desc: "大航海连接世界，科学革命颠覆认知，启蒙运动照亮前路。欧洲从文明边缘一跃成为世界主导力量，但也带来了殖民和奴役。",
    longDesc:
      '近代是世界历史的转折点。1492年哥伦布到达美洲、1498年达·伽马到达印度、1519-1522年麦哲伦环球航行——将各个大陆第一次连接在一起。"哥伦布大交换"重塑了全球生态：美洲的玉米、马铃薯养活了更多人口，旧大陆的天花、麻疹导致原住民人口减少了90%以上。\n\n科学革命彻底颠覆了人类对自然的认知：哥白尼的日心说、伽利略的望远镜观测、牛顿的万有引力定律——人类第一次用数学语言理解了自然界的运行规律。洛克、伏尔泰、卢梭的启蒙思想催生了美国独立和法国大革命。但光明的另一面是黑暗：殖民扩张摧毁了美洲原住民社会，大西洋奴隶贸易使约1250万非洲人被强行运往美洲。',
    color: "#1E3A5F",
    icon: "mdi:sail-boat",
    highlights: ["大航海时代", "科学革命", "启蒙运动", "殖民扩张", "宗教改革", "文艺复兴"],
    quote: {
      text: "我思故我在。",
      author: "笛卡尔《谈谈方法》第四部分（1637 年）",
    },
    keyFigures: ["达芬奇", "牛顿", "哥伦布", "伽利略", "洛克", "伏尔泰", "卢梭"],
    keyEvents: [
      "古腾堡印刷术",
      "哥伦布发现新大陆",
      "宗教改革",
      "日心说",
      "牛顿力学",
      "美国独立",
      "法国大革命",
    ],
    achievements: [
      "大航海连接全球",
      "科学革命方法论",
      "启蒙思想",
      "现代民主制度",
      "印刷术普及知识",
      "工业革命前奏",
    ],
    legacy:
      "近代塑造了现代世界的框架：全球贸易体系、科学方法论、民主政治理念、资本主义经济。但也埋下了殖民主义、种族主义和环境破坏的种子。",
    deepReading: [
      {
        title: "《作为变革动因的印刷术》",
        author: "伊丽莎白·爱森斯坦",
        titleEn: "The Printing Press as an Agent of Change",
        year: 1979,
        note: "印刷术如何推动宗教改革和科学革命。",
      },
      {
        title: "《哥伦布大交换》",
        author: "阿尔弗雷德·克罗斯比",
        titleEn: "The Columbian Exchange",
        year: 1972,
        note: "新旧大陆之间的物种、疾病和文化交换。",
      },
      {
        title: "《政府论》",
        author: "约翰·洛克",
        titleEn: "Two Treatises of Government",
        year: 1689,
        note: "启蒙思想的基石，影响了美国独立宣言。",
      },
      {
        title: "《1491：哥伦布之前的美洲》",
        author: "查尔斯·C·曼",
        titleEn: "1491: New Revelations of the Americas Before Columbus",
        year: 2005,
        note: "颠覆对哥伦布之前美洲文明的认知。",
      },
      {
        title: "《大西洋奴隶贸易》",
        author: "赫伯特·S·克莱因",
        titleEn: "The Atlantic Slave Trade",
        year: 1999,
        note: "大西洋奴隶贸易的规模、结构和影响。",
      },
    ],
  },
  {
    id: "modern",
    name: "现代",
    startYear: 1800,
    endYear: 1945,
    desc: "工业革命改变世界，两次大战重塑格局。蒸汽机、电力、内燃机彻底改变了生产方式和社会结构，民族主义和帝国主义将世界推向战争深渊。",
    longDesc:
      "现代时期是人类变革最剧烈的时代。从英国开始的工业革命将人类从农业社会推入工业社会——蒸汽机、铁路、电报、电力、内燃机彻底改变了生产方式、交通方式和通信方式。城市化率从不到20%飙升到超过50%。\n\n帝国主义列强在19世纪末瓜分了整个非洲和大部分亚洲。两次世界大战是人类历史上最惨烈的冲突：一战造成约1500万-2000万人死亡，四大帝国解体；二战造成约7000万-8500万人死亡，纳粹大屠杀系统屠杀了约600万犹太人。核武器的问世使人类第一次拥有了自我毁灭的能力。中国经历了从鸦片战争到抗日战争的百年屈辱，也在探索中寻找复兴之路。",
    color: "#8B1A1A",
    icon: "mdi:factory",
    highlights: ["工业革命", "帝国主义", "两次大战", "民族觉醒", "共产主义", "核武器"],
    quote: {
      text: "哲学家们只是用不同的方式解释世界，而问题在于改变世界。",
      author: "卡尔·马克思《关于费尔巴哈的提纲》第十一条（1845 年）",
    },
    keyFigures: ["拿破仑", "爱因斯坦", "马克思", "达尔文", "居里夫人", "毛泽东", "图灵"],
    keyEvents: ["海地独立", "鸦片战争", "明治维新", "一战爆发", "十月革命", "二战爆发"],
    achievements: [
      "工业革命",
      "现代科学体系",
      "现代医学",
      "通信和交通革命",
      "民族独立运动",
      "联合国成立",
    ],
    legacy:
      "现代时期创造了我们今天生活的世界：工业化、城市化、全球化、民族国家体系、国际组织。但也留下了核武器、环境破坏、贫富差距和殖民遗产。",
    deepReading: [
      {
        title: "《大国的兴衰》",
        author: "保罗·肯尼迪",
        titleEn: "The Rise and Fall of the Great Powers",
        year: 1987,
        note: "五百年来大国兴衰的经济与军事逻辑。",
      },
      {
        title: "《资本论》",
        author: "卡尔·马克思",
        titleEn: "Das Kapital",
        year: 1867,
        note: "对资本主义生产方式的经典批判。",
      },
      {
        title: "《21世纪资本论》",
        author: "托马斯·皮凯蒂",
        titleEn: "Capital in the Twenty-First Century",
        year: 2013,
        note: "用数据揭示两百年来财富不平等的演变。",
      },
      {
        title: "《梦游者：1914年欧洲如何走向战争》",
        author: "克里斯托弗·克拉克",
        titleEn: "The Sleepwalkers",
        year: 2012,
        note: "重新审视一战爆发的复杂因果链。",
      },
      {
        title: "《棉花帝国》",
        author: "斯文·贝克特",
        titleEn: "Empire of Cotton",
        year: 2014,
        note: "以棉花为线索讲述资本主义全球扩张史。",
      },
    ],
  },
  {
    id: "contemporary",
    name: "当代",
    startYear: 1945,
    endYear: 2025,
    desc: "冷战与和平，信息爆炸，全球化与人工智能。人类登上了月球，也制造了核恐惧；互联网连接了世界，也带来了新的分裂。",
    longDesc:
      '当代是变化速度最快的时代。美苏冷战主导了半个世纪的地缘政治——核威慑下的"恐怖和平"维持至今。殖民体系瓦解，100多个新独立国家诞生。\n\n技术革命以指数级速度推进：1957年苏联发射第一颗人造卫星，1969年美国登月，1989年万维网发明，2007年iPhone发布，2023年ChatGPT引爆AI革命。中国从一穷二白崛起为世界第二大经济体——这是人类历史上最大规模的经济奇迹。但当代也面临前所未有的挑战：气候变化、核武器扩散、贫富差距、人工智能的伦理和安全问题。',
    color: "#4A148C",
    icon: "mdi:earth",
    highlights: ["冷战对峙", "信息时代", "全球化", "AI革命", "中国崛起", "气候变化"],
    quote: {
      text: "我们是能够终结贫困的第一代人，也是能够避免气候变化最坏影响的最后一代人。",
      author: "潘基文（时任联合国秘书长），2015 年 2 月 26 日在巴拉圭国会的演讲",
    },
    keyFigures: ["毛泽东", "邓小平", "曼德拉", "马丁·路德·金", "乔布斯", "屠呦呦"],
    keyEvents: [
      "二战结束",
      "新中国成立",
      "人类登月",
      "改革开放",
      "柏林墙倒塌",
      "苏联解体",
      "AI大爆发",
    ],
    achievements: [
      "登月",
      "互联网和万维网",
      "全球化贸易",
      "人类基因组测序",
      "AI革命",
      "可再生能源",
    ],
    legacy:
      "当代的历史仍在书写中。我们正站在一个十字路口：技术可以让人类成为星际物种、消除贫困和疾病，也可能带来AI失控、气候灾难和核战争。",
    deepReading: [
      {
        title: "《历史的终结？》",
        author: "弗朗西斯·福山",
        titleEn: "The End of History?",
        year: 1989,
        note: "冷战结束后对自由民主制度前景的思考。",
      },
      {
        title: "《文明的冲突》",
        author: "塞缪尔·亨廷顿",
        titleEn: "The Clash of Civilizations",
        year: 1996,
        note: "后冷战时代文明冲突的理论框架。",
      },
      {
        title: "《冷战：一部世界史》",
        author: "文安立",
        titleEn: "The Cold War: A World History",
        year: 2017,
        note: "从全球视角审视冷战的起因、进程和影响。",
      },
      {
        title: "《邓小平时代》",
        author: "傅高义",
        titleEn: "Deng Xiaoping and the Transformation of China",
        year: 2011,
        note: "改革开放如何重塑中国与世界。",
      },
      {
        title: "《全球化悖论》",
        author: "丹尼·罗德里克",
        titleEn: "The Globalization Paradox",
        year: 2011,
        note: "全球化、民主和国家主权之间的深层矛盾。",
      },
    ],
  },
  {
    id: "future",
    name: "未来展望",
    startYear: 2025,
    endYear: 2100,
    desc: "从研究者的问卷、临床随访和太空探测记录出发，比较今天已经取得的成果与人们设想的未来。",
    longDesc:
      "这条时间线把未来年份用作讨论情景。比如 2030 年的人工智能条目，依据的是研究者在调查中作出的预测。调查已经完成，机器何时能胜任各种工作仍有分歧。再看 2035 年的气候条目，模型给出满足特定温控条件的减排路径，实际排放量还需逐年观测。\n\n遇到一个年份，可以先问它标记了什么。实验完成、论文发表、政策目标和情景设定，各自需要不同的证据。点开事件，核对页末的来源，再想想下一份观测记录可能怎样改变判断。",
    color: "#00897B",
    icon: "mdi:rocket-launch",
    highlights: ["AGI时代", "碳中和", "火星殖民", "基因编辑", "量子计算", "星际文明"],
    quote: {
      text: "预测未来的最好方式，就是把它发明出来。",
      author: "艾伦·凯，据其自述始用于 1971 年",
    },
    keyFigures: ["马斯克"],
    keyEvents: [
      "通用人工智能（AGI）预期",
      "碳中和关键节点",
      "基因编辑时代",
      "量子计算突破",
      "火星殖民",
    ],
    achievements: [
      "人工智能能力预测调查",
      "温室气体减排路径评估",
      "火星制氧实验",
      "聚变靶上能量增益",
    ],
    legacy:
      "未来的历史正在由今天的选择书写。21世纪可能是人类文明最伟大的世纪——也可能是最后一个世纪。",
    deepReading: [
      {
        title: "《AI·未来》",
        author: "李开复",
        titleEn: "AI Superpowers: China, Silicon Valley, and the New World Order",
        year: 2018,
        note: "人工智能对全球格局和就业的深远影响。",
      },
      {
        title: "《改变一切：资本主义与气候》",
        author: "娜奥米·克莱因",
        titleEn: "This Changes Everything: Capitalism vs. the Climate",
        year: 2014,
        note: "气候变化与经济体系的深层矛盾。",
      },
      {
        title: "《灾变手记》",
        author: "伊丽莎白·科尔伯特",
        titleEn: "Field Notes from a Catastrophe",
        year: 2006,
        note: "气候变化现场报道与科学证据。",
      },
      {
        title: "《不平等社会》",
        author: "沃尔特·沙伊德尔",
        titleEn: "The Great Leveler",
        year: 2017,
        note: "从石器时代到未来，暴力与灾难如何塑造不平等。",
      },
    ],
  },
];

export const ERA_SLUGS = ERAS.map((era) => era.id);

export function getEraBySlug(slug: string): EraDetail | undefined {
  return ERAS.find((era) => era.id === slug);
}

export function getAdjacentEras(slug: string): {
  prev: EraDetail | null;
  next: EraDetail | null;
} {
  const idx = ERAS.findIndex((era) => era.id === slug);
  return {
    prev: idx > 0 ? ERAS[idx - 1]! : null,
    next: idx < ERAS.length - 1 ? ERAS[idx + 1]! : null,
  };
}
