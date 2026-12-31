import type { Curiosity } from "@/lib/curiosities";

export const ARTS_CURIOSITIES: Curiosity[] = [
  {
    id: "prussian-blue-great-wave",
    title: "《神奈川冲浪里》的蓝色颜料，发明于柏林",
    detail:
      "约 1706 年，柏林的一间作坊在制作红色颜料时出了差错，意外得到一种深蓝，后来叫普鲁士蓝。一百多年后，它经长崎的贸易进入日本，价格渐渐降低，画师开始大量使用。1831 年前后，北斋画《富岳三十六景》，就用它和传统的靛蓝套印出海浪的深浅。",
    source:
      "大都会博物馆《神奈川冲浪里》藏本与颜料分析；Bartoll, “The Early History of Prussian Blue” (2008)",
    tags: ["北斋", "普鲁士蓝", "浮世绘"],
    url: "/arts/methods/great-wave-kanagawa-close-reading",
  },
  {
    id: "las-meninas-looking-back",
    title: "《宫娥》里的镜子，映出了画面外的国王和王后",
    detail:
      "1656 年，委拉斯开兹把自己也画进了这幅画：他站在大画布前，看着画外。房间后墙有一面小镜子，里面是国王夫妇。他们也许正站在你现在的位置上，也许镜子照到的只是画布上的肖像。有人用几何模型推算过，后一种情况也说得通，争论至今没有结束。",
    source: "普拉多博物馆《宫娥》作品说明；Foucault, Les mots et les choses (1966)",
    tags: ["委拉斯开兹", "宫娥", "观看"],
    url: "/arts/methods/las-meninas-close-reading",
  },
  {
    id: "vanishing-point-just-geometry",
    title: "为什么画里的铁轨，会在远处相交？",
    detail:
      "真正的铁轨永远一样宽，只是离得越远，看起来越窄。1435 年，意大利人阿尔贝蒂把画面比作一扇窗，写下了画法：固定一只眼睛的位置，让所有伸向深处的平行线都指向同一个点。今天这个点叫灭点。照着做，平平的纸上就会出现一个有远近的房间。",
    source: "Alberti, De pictura (1435)",
    tags: ["透视", "灭点", "阿尔贝蒂"],
    url: "/arts/foundations/perspective-and-space",
  },
  {
    id: "whyte-movable-chairs",
    title: "想让广场有人停留，可以多放几把能搬动的椅子",
    detail:
      "二十世纪七十年代，威廉·怀特在纽约的广场架起摄像机，记录人们坐在哪里、待多久。他发现，最能预测人数的条件是有多少可以坐的地方。食物、阳光和来往的行人也很重要。椅子能搬动时，许多人坐下前会先挪动一下，哪怕只挪几厘米。",
    source: "Whyte, The Social Life of Small Urban Spaces (1980)",
    tags: ["公共空间", "城市", "怀特"],
    url: "/arts/architecture/urban-public-space",
  },
  {
    id: "photography-two-fathers-1839",
    title: "1839 年 1 月，两个人先后宣布发明了摄影",
    detail:
      "1 月 7 日，法国科学院宣布了达盖尔的办法：在镀银铜板上留下一张照片。英国的塔尔博特早在 1834 年就开始试验，却一直没有发表，得到消息后，1 月底赶紧向皇家学会提交论文。达盖尔的照片每次只有一张；塔尔博特后来改用纸做底片，一张底片可以印出许多照片。",
    source:
      "Arago 向法国科学院的宣布（1839 年 1 月 7 日）；Talbot, “Some Account of the Art of Photogenic Drawing” (1839)",
    tags: ["摄影史", "达盖尔", "塔尔博特"],
    url: "/arts/media/photography-history",
  },
  {
    id: "bauhaus-only-fourteen-years",
    title: "影响了全世界设计的包豪斯，只办了十四年",
    detail:
      "1919 年，建筑师格罗皮乌斯在德国魏玛创办了这所学校，让学生在作坊里学习材料和手艺。它先后有三位校长，搬过两次家。1933 年 4 月，警察和冲锋队封闭了柏林的校舍，几个月后教师们决定解散学校。许多师生去了国外，也把这套教学方法带到了那里。",
    source: "Gropius, The New Architecture and the Bauhaus (1935)",
    tags: ["包豪斯", "现代主义", "格罗皮乌斯"],
    url: "/arts/architecture/modernism-and-international-style",
  },
  {
    id: "hokusai-manga-four-thousand",
    title: "两百年前的《北斋漫画》，里面没有连环故事",
    detail:
      "1814 年，葛饰北斋出版了第一本《北斋漫画》，后来陆续出到十五本，约有四千个小图：摔跤的人、鬼怪、鱼虫、桥梁、海浪。当时的“漫画”指随手画下的各种图样，学画的人可以照着练习。很久以后，日本人才普遍用这个词称呼有情节的连环图画。",
    source: "葛饰北斋《北斋漫画》初编（名古屋永乐屋，1814）；大都会艺术博物馆藏本说明",
    tags: ["北斋", "漫画", "浮世绘"],
    url: "/arts/traditions/japanese-ukiyoe",
  },
  {
    id: "ukiyoe-one-color-one-block",
    title: "印一张《神奈川冲浪里》，要把纸反复按在几块木板上",
    detail:
      "北斋只画了底稿。雕师把线条和各个色块分别刻在木板上，摺师再给木板刷色，铺上同一张纸，一次印一部分。木板角上刻着记号，纸每次都对准它，颜色才不会错位。研究者估计这幅画可能印过约八千张。印得多了，木板磨损，有些线条就出现了断口。",
    source:
      "Korenberg, “The Making and Evolution of Hokusai’s Great Wave”（大英博物馆）；大都会艺术博物馆北斋印本研究",
    tags: ["版画", "套印", "北斋"],
    url: "/arts/media/printmaking",
  },
  {
    id: "yingzao-fashi-modularity",
    title: "九百年前的宫殿，尺寸都从一根木料推算出来",
    detail:
      "1103 年刊行的《营造法式》规定，先选定一种标准木料的截面，高分成 15 份，宽取 10 份，柱、梁和斗拱的大小都用这个份数表示。木料共有八个等级，大殿用大的，小亭用小的。工匠记住一套份数，换一个等级，就能造出大小不同、比例相近的房子。",
    source: "李诫《营造法式》（崇宁二年 / 1103 刊行）",
    tags: ["营造法式", "斗拱", "模数"],
    url: "/arts/architecture/east-asian-timber-frame",
  },
  {
    id: "fuchun-scroll-almost-burned",
    title: "《富春山居图》被扔进火里，抢出来时成了两段",
    detail:
      "1350 年前后，黄公望画成了这幅长卷。三百年后，收藏它的吴洪裕病重，叫人把画烧掉，陪自己离开人世。侄子从火里抢出了画，它已经烧断。短的一段现藏杭州，约半米长；长的一段在台北，超过六米。2011 年，两段在台北故宫博物院一起展出。",
    source: "黄公望《富春山居图》流传记录；台北故宫博物院 2011 年合璧展",
    tags: ["黄公望", "手卷", "书画"],
    url: "/arts/traditions/chinese-painting",
  },
  {
    id: "newton-seven-colors-are-notes",
    title: "彩虹分成七种颜色，是牛顿对着音阶选的",
    detail:
      "阳光穿过棱镜，展开的颜色是连续变化的，中间没有界线。牛顿在 1704 年出版的《光学》里把它们排成一个圆，分成七段，每一段的长短对应音阶里的一个音程。如果当初对照的是别的东西，我们背的也许就是五种颜色或者六种颜色。",
    source: "Newton, Opticks (1704)",
    tags: ["牛顿", "光谱", "色彩"],
    url: "/arts/foundations/color-and-light",
  },
  {
    id: "last-supper-is-a-stack-of-repairs",
    title: "《最后的晚餐》画完几十年，颜料就开始脱落",
    detail:
      "传统壁画要趁灰泥没干时画，达·芬奇却在干墙上慢慢画，颜料粘得不牢。1652 年，修道院把墙上的门开大，切掉了基督的脚。此后几百年，不断有人在破损处补画。1977 年到 1999 年的修复，用显微镜一点点清除后人的颜料，找回还留着的原作。",
    source:
      "Brambilla Barcilon & Marani, Leonardo: The Last Supper (University of Chicago Press, 2001)；米兰《最后的晚餐》博物馆修复说明",
    tags: ["达·芬奇", "修复", "保护科学"],
    url: "/arts/methods/conservation-science",
  },
  {
    id: "greek-temple-is-not-a-hall",
    title: "古希腊人祭神，多半站在神庙外面",
    detail:
      "希腊神庙的内殿是给神住的，里面放着神像。帕特农神庙里就有一尊用黄金和象牙装饰的雅典娜，高十米以上。到了节日，人们排队走上雅典卫城，在露天的祭坛前宰杀牛羊，焚烧祭品，然后分吃烤肉。后来的教堂和清真寺才需要一个能装下许多信徒的大厅。",
    source:
      "帕特农建造记录（伊克提诺斯、卡利克拉提斯；菲迪亚斯主持雕刻）；Vitruvius, De architectura",
    tags: ["神庙", "帕特农", "神圣空间"],
    url: "/arts/architecture/sacred-spaces",
  },
  {
    id: "van-meegeren-fooled-the-connoisseur",
    title: "为了证明自己没有卖国，他承认自己造了假画",
    detail:
      "1937 年，荷兰权威专家把《以马忤斯的晚餐》认作维米尔的杰作，博物馆随后买下它。战后，画家范·米格伦被捕，因为他经手的一幅“维米尔”卖给了纳粹头目戈林。他说那些画都出自自己之手，还当着看守又画了一幅。1947 年，法院以诈骗罪判他一年监禁。",
    source:
      "Bredius, “A New Vermeer”, The Burlington Magazine 71 (1937): 210–211；博伊曼斯·范伯宁恩博物馆藏品 St 1；荷兰文化遗产机构 NK3394 档案",
    tags: ["赝品", "维米尔", "鉴定"],
    url: "/arts/methods/provenance-and-attribution",
  },
  {
    id: "golden-ratio-named-in-1835",
    title: "“黄金分割”这个名字，十九世纪才流行起来",
    detail:
      "约公元前 300 年，欧几里得就写过这种分法：整段比长段，等于长段比短段，约为 1.618。他只给了一个朴素的名称，没有说它美。目前常被引用的早期用例，是 1835 年德国的一本数学课本。1854 年，泽伊辛出书主张人体和建筑都符合它，审美上的名声才传开。",
    source:
      "Ohm, Die reine Elementar-Mathematik (1835); Zeising, Neue Lehre von den Proportionen des menschlichen Körpers (1854); Livio, The Golden Ratio (2002)",
    tags: ["黄金分割", "比例", "帕特农"],
    url: "/arts/foundations/proportion-and-harmony",
  },
  {
    id: "chevreul-black-threads-looked-dirty",
    title: "挂毯上的黑色发暗，毛病不在染料",
    detail:
      "有人抱怨巴黎戈布兰工场的黑毛线不够黑，尤其是织在蓝色和紫色旁边时。化学家舍夫勒尔找来各地最好的黑毛线比较，发现质量都差不多。原来眼睛会把相邻的颜色看得差别更大，黑线在蓝线旁边就带上了一点橙黄。1839 年，他把这个规律写成了一本书。",
    source: "Chevreul, De la loi du contraste simultané des couleurs (1839)",
    tags: ["同时对比", "舍夫勒尔", "印象派"],
    url: "/arts/foundations/color-and-light",
  },
  {
    id: "balinese-gongs-tuned-apart",
    title: "巴厘岛的乐师，故意把两件乐器调得不一样高",
    detail:
      "巴厘岛的铜键乐器常常成对制作，同一个音，一件稍高，一件稍低。两件一起响，声音就会一强一弱地闪动。二十世纪七十年代，有人测量了 49 套乐队的每一块键，发现闪动的速度都在每秒 6 到 10 次之间，常见的是 8 次。当地人把它叫作“波浪”。",
    source:
      "Vitale & Sethares, “Balinese Gamelan Tuning: The Toth Archives”, Analytical Approaches to World Music 9(2) (2021)",
    tags: ["甘美兰", "调音", "拍音"],
    url: "/arts/traditions/gamelan-paired-tuning",
  },
  {
    id: "bach-crab-canon-backwards",
    title: "巴赫写过一段旋律，正着和倒着可以同时演奏",
    detail:
      "1747 年，巴赫把《音乐的奉献》献给普鲁士国王。其中一首小曲只印了一行谱，长十八小节，末尾却有一个反写的谱号。它的意思是：一个人从头往后奏，另一个人从尾往前奏，两人同时开始。这种写法叫“螃蟹卡农”，两个声部合起来依然和谐。",
    source:
      "Phillips, “Math and the Musical Offering”, American Mathematical Society Feature Column (1999)",
    tags: ["巴赫", "卡农", "对称"],
    url: "/arts/media/a-canon-you-can-sing-backwards",
  },
  {
    id: "guqin-score-writes-finger-moves",
    title: "古琴谱上没有音符，写的是手指怎么动",
    detail:
      "古琴谱把几个汉字的零件拼成一个方块，告诉你左手哪根手指按在哪里，右手怎样拨哪根弦。它没有直接写出每个音要弹多久。如果一首曲子没有人会弹了，后来的琴人只能照着指法反复试，自己决定快慢。同一份谱子，不同的人会弹出长短不同的音乐。",
    source:
      "姚丙炎《七弦琴曲〈酒狂〉打谱经过》，《音乐艺术》（1981）；文化艺术出版社减字谱编码提案，ISO/IEC JTC1/SC2/WG2 N5041 (2019)",
    tags: ["古琴", "减字谱", "记谱"],
    url: "/arts/media/guqin-tablature-tells-fingers-not-notes",
  },
  {
    id: "sun-king-danced-the-sun",
    title: "芭蕾最早的明星，是一位国王",
    detail:
      "1653 年，巴黎宫廷里的一场演出从傍晚跳到天亮，最后出场的是全身金光的太阳神阿波罗。扮演他的是十四岁的路易十四。那时台上几乎全是男人，白纱裙和脚尖鞋要到近两百年以后才出现。",
    source: "Homans, Apollo’s Angels: A History of Ballet (2010)",
    tags: ["芭蕾", "路易十四", "舞蹈"],
    url: "/arts/media/ballet",
  },
];
