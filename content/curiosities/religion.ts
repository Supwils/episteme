import type { Curiosity } from "@/lib/curiosities";

export const RELIGION_CURIOSITIES: Curiosity[] = [
  {
    id: "calendars-dont-line-up",
    title: "1582 年，有些国家的 10 月少了十天",
    detail:
      "复活节的日期和春分有关。旧历法每年多算十几分钟，一千多年后，日历上的春分差了十天。教宗格里高利十三世下令，10 月 4 日的第二天直接写成 15 日。伊斯兰历却完全跟随月亮，一年只有约 354 天，所以斋月每年大约提前十一天，三十多年走遍四季。",
    source: "格里高利十三世诏书 Inter gravissimas (1582)；香港天文台历法说明",
    tags: ["历法", "宇宙论", "节日"],
    url: "/religion/religious-history/gregorian-calendar-two-octobers",
  },
  {
    id: "ritual-is-practice-not-secret",
    title: "婚礼、成年礼和葬礼，步骤有相同的次序",
    detail:
      "1909 年，学者范热内普比较了世界各地的仪式，发现许多都分成三步。先让人离开原来的身份，例如换掉旧衣服；中间有一段两边都不算的时候；最后大家用新的称呼迎接他。今天的毕业典礼也可以这样观察：穿上学位服，等待叫名，走下台时已经是毕业生。",
    source: "van Gennep, Les rites de passage (1909)",
    tags: ["仪式", "范热内普", "实践"],
    url: "/religion/religion-foundations/ritual-and-practice",
  },
  {
    id: "james-varieties-experience",
    title: "一位心理学家，读了几百份“遇见神”的自述",
    detail:
      "1901 到 1902 年，威廉·詹姆斯在爱丁堡演讲，内容后来印成《宗教经验之种种》。他暂时放下教堂和教义，专门收集个人写下的皈依、忧郁和狂喜。他总结说，神秘体验常有四个特点：很难说清，觉得明白了什么，时间很短，像被一股力量带着走。他的材料大多来自基督徒。",
    source: "James, The Varieties of Religious Experience (1902)",
    tags: ["詹姆斯", "宗教经验", "吉福德讲座"],
    url: "/religion/religion-foundations/religious-experience",
  },
  {
    id: "comparison-not-one-true",
    title: "1893 年的世界宗教大会，也读了一篇儒学报告",
    detail:
      "那年芝加哥举办博览会，十来种宗教的代表也在城里开了十七天会。清朝驻美使馆的彭光誉写了一篇介绍儒学的报告，由别人用英语代读。可是儒学算不算宗教，当时和现在都有争论。学者乔纳森·史密斯后来说，“宗教”这个分类，是研究者为了比较而划出来的。",
    source:
      "Barrows (ed.), The World's Parliament of Religions (1893); Smith, Imagining Religion (1982)",
    tags: ["比较宗教", "方法", "史密斯"],
    url: "/religion/comparative-religion/comparing-religions",
  },
  {
    id: "nag-hammadi-not-a-coverup",
    title: "埃及农民挖出一只陶罐，里面有十三部古书",
    detail:
      "1945 年，在埃及纳格·哈马迪附近发现的这些书，抄写于公元四世纪前后，用的是科普特文。其中的《多马福音》收集了一百多条耶稣的话，过去人们只见过零星残片。它没有进入《圣经》，早期教会的作者却提到过这个书名。谁把书埋在那里，为什么要埋，至今没有定论。",
    source: "Nag Hammadi 写本；Athanasius, 39th Festal Letter (367)",
    tags: ["伪经", "正典", "抄本"],
    url: "/religion/texts-and-canons/apocrypha-and-canon-contests",
  },
  {
    id: "bible-code-is-multiple-testing",
    title: "“圣经密码”能预言，《白鲸》也能",
    detail:
      "有人每隔固定的字数取一个字母，在《圣经》里拼出了以色列总理遇刺的“预言”，并说批评者在小说《白鲸》里肯定找不到。1997 年，数学家麦凯用同样的办法，在《白鲸》里找到了好几位名人遇刺的“预言”。书够长，间隔又能随便选，总会碰上几个能拼出来的词。",
    source:
      "McKay, “Assassinations Foretold in Moby Dick!” (1997); McKay, Bar-Natan, Bar-Hillel & Kalai, “Solving the Bible Code Puzzle”, Statistical Science 14(2) (1999)",
    tags: ["圣经密码", "统计学", "抄本趣味"],
  },
  {
    id: "adhesion-not-betrayal",
    title: "信了新的神，一定要放弃原来的神吗？",
    detail:
      "在古罗马，一个人可以祭拜本地的神，又加入埃及女神伊西斯的团体，谁也不觉得矛盾。1933 年，学者诺克把这种情况叫“归附”，把必须放弃旧信仰的叫“改宗”。基督教和犹太教要求后一种。在中国，许多人家里供祖先，也去佛寺和道观上香，更接近前一种。",
    source: "Nock, Conversion (1933)",
    tags: ["改宗", "归附", "离散"],
    url: "/religion/religion-and-society/diaspora-and-conversion",
  },
  {
    id: "sacred-time-is-a-switch",
    title: "同样是一天，为什么安息日不能干活？",
    detail:
      "从星期五日落到星期六天黑，守安息日的犹太人不工作、不点火、不做买卖。太阳照常升落，和别的日子没有两样。1912 年，社会学家涂尔干提出，一个日子或一件东西变得神圣，是因为一群人共同把它和平常的事物分开，并用规矩和禁令保护这种区分。",
    source: "《出埃及记》20:8–11；Durkheim, Les formes élémentaires de la vie religieuse (1912)",
    tags: ["神圣", "凡俗", "时间"],
    url: "/religion/religion-foundations/sacred-and-profane",
  },
  {
    id: "septuagint-is-not-one-night",
    title: "传说，七十二个人用七十二天译完了圣经",
    detail:
      "《阿里斯提亚斯书信》说，埃及国王请来七十二位犹太学者，七十二天就把摩西律法译成了希腊文。后来的故事更神奇：他们被分开关在房间里，译文竟然一字不差。学者认为，实际的翻译从公元前三世纪开始，不同的书由不同的人译出，前后经过了一两百年。",
    source:
      "《阿里斯提亚斯书信》第 32–50、307 节；Jobes & Silva, Invitation to the Septuagint (2nd ed., 2015)",
    tags: ["七十士译本", "翻译", "圣经"],
    url: "/religion/texts-and-canons/translation-of-sacred-texts",
  },
  {
    id: "axial-age-is-a-1949-map",
    title: "孔子、佛陀和苏格拉底，生活的年代相差不远",
    detail:
      "孔子卒于公元前 479 年，苏格拉底约十年后出生，佛陀大约也在这前后几十年里。1949 年，哲学家雅斯贝斯把公元前 800 年到前 200 年称作“轴心时代”，认为几个文明同时开始追问人生的根本问题。这六百年很长，三个人也互不相识，所以许多史学家不赞成这个说法。",
    source: "Jaspers, Vom Ursprung und Ziel der Geschichte (1949)",
    tags: ["轴心时代", "雅斯贝斯", "比较"],
    url: "/religion/religious-history/axial-age-religions",
  },
  {
    id: "hajj-quota-is-governance",
    title: "去麦加朝觐，要先等到名额",
    detail:
      "身体和财力允许的穆斯林，一生至少要去麦加朝觐一次。时间集中在每年固定的几天，场地装不下所有人，所以沙特按各国的穆斯林人口分配名额，有些国家的人要排队很多年。2019 年去了约 249 万人，2024 年约 183 万人。人群怎样安全走动，是一门专门的学问。",
    source:
      "General Authority for Statistics, Kingdom of Saudi Arabia, Hajj statistics (2019, 2024)",
    tags: ["朝圣", "哈吉", "圣地"],
    url: "/religion/religion-and-society/pilgrimage-and-sacred-space",
  },
  {
    id: "eckhart-went-into-a-bull",
    title: "教宗审查一位修士，结论出来时他已经去世",
    detail:
      "德意志修士埃克哈特用普通人听得懂的德语讲道，说人放下一切以后，灵魂能与神合一。有人告发他说错了话，他去教廷为自己申辩，约 1328 年去世。第二年，教宗发布诏书，列出他的 28 条说法，认为其中一些是异端，另一些容易误解。他的讲道后来仍有人传抄。",
    source: "John XXII, In agro dominico (1329); McGinn, The Foundations of Mysticism (1991)",
    tags: ["神秘主义", "埃克哈特", "制度"],
    url: "/religion/comparative-religion/mysticism-across-traditions",
  },
  {
    id: "athanasius-list-is-pastoral-mail",
    title: "《新约》27 卷的完整名单，最早见于一封信",
    detail:
      "亚历山大的主教每年都写信通知教会，复活节在哪一天。367 年，主教阿塔那修在这样一封信里列出了应当诵读的书，新约部分正好是今天的 27 卷。在那以前，有的教会不确定《启示录》该不该收，有的还读《黑马牧人书》。这封信以后，各地仍过了很久才逐渐一致。",
    source: "Athanasius, 39th Festal Letter (367); Metzger, The Canon of the New Testament (1987)",
    tags: ["正典", "阿塔那修", "新约"],
    url: "/religion/texts-and-canons/scripture-and-canon",
  },
  {
    id: "vedic-recitation-reorders-the-line",
    title: "为了不背错经文，他们把词序打乱了再背",
    detail:
      "印度的《吠陀》很早就靠口耳相传。学生除了按顺序背诵，还要练习特别的背法。假如一句话有甲乙丙丁四个词，就背成甲乙、乙丙、丙丁；更难的背法还要倒过来，念成甲乙、乙甲、甲乙。漏掉一个词，后面就接不上，老师立刻能听出来，连声调高低也要纠正。",
    source: "Graham, Beyond the Written Word (Cambridge University Press, 1987)",
    tags: ["吠陀", "口传", "记诵"],
    url: "/religion/texts-and-canons/oral-and-written-transmission",
  },
  {
    id: "nida-dynamic-equivalence-is-policy",
    title: "“圣洁的亲吻”，可以译成“热情地握手”吗？",
    detail:
      "《新约》的书信劝信徒用“圣洁的亲吻”互相问候。有一种现代英译写成了热情地握手，因为今天的英国人不这样亲吻。1964 年，长期协助翻译《圣经》的语言学家奈达举了这个例子，说明有一种翻译追求让读者产生相近的感受。反对的人认为，这样会丢掉古代的习俗。",
    source: "Nida, Toward a Science of Translating (E. J. Brill, 1964)",
    tags: ["奈达", "翻译", "圣经公会"],
    url: "/religion/texts-and-canons/translation-of-sacred-texts",
  },
  {
    id: "jamnia-was-not-nicaea",
    title: "犹太圣经的书目，是一次会议投票定下来的吗？",
    detail:
      "过去的教科书常说，公元 90 年前后，拉比们在雅夫内开会，确定了犹太圣经收哪些书。1964 年，学者杰克·刘易斯查对古代文献，发现那里只有对个别书卷的讨论，没有投票或公布书单的记录。这份书目更可能是在几百年的抄写、诵读和争论中，逐渐固定下来的。",
    source: "Lewis, “What Do We Mean by Jabneh?”, Journal of Bible and Religion 32(2) (1964)",
    tags: ["正典", "雅夫内", "书目"],
    url: "/religion/texts-and-canons/scripture-and-canon",
  },
  {
    id: "wu-zetian-gold-slip",
    title: "武则天把一片金简投进嵩山，请神免去她的罪",
    detail:
      "1982 年，一位农民在河南嵩山的石缝里捡到一片薄金，长 36.2 厘米。上面刻着武则天的名字，说她喜好道教，特地派人到山中投下金简，请求“三官九府除武曌罪名”。这件事发生在公元 700 年，她已经七十多岁。道教相信，写好的文书投进山里，就能送到神那里。",
    source: "武则天金简（河南博物院藏）",
    tags: ["武则天", "道教", "嵩山"],
    url: "/religion/religion-foundations/daoist-jiao-ritual-altar",
  },
  {
    id: "sunni-shia-one-word-mawla",
    title: "逊尼派和什叶派，对先知的同一句话理解不同",
    detail:
      "632 年，穆罕默德在归途中拉着堂弟阿里的手说：“我是谁的毛拉，阿里就是谁的毛拉。”两派的文献都记载了这句话。“毛拉”可以指主事的人，也可以指亲近的朋友。什叶派认为这是指定继承人，逊尼派认为这是要大家敬爱他。两派后来过了两三百年才各自定型。",
    source:
      "盖迪尔·胡姆圣训（逊尼派与什叶派圣训集均有收录）；Haider, The Origins of the Shīʿa (Cambridge University Press, 2011)",
    tags: ["伊斯兰教", "什叶派", "逊尼派"],
    url: "/religion/religious-history/sunni-and-shia-a-succession-dispute",
  },
  {
    id: "ise-shrine-new-every-twenty-years",
    title: "这座神社每二十年，就在旁边重建一次",
    detail:
      "日本的伊势神宫有两块相邻的地。工匠照着旧殿的样子，在空着的那块地上盖一座新殿，举行仪式把神镜移过去，再拆掉旧殿。最近一次是 2013 年，下一次计划在 2033 年。所以神殿总是新的，样式却很古老，年轻工匠也有机会跟着老师傅学会整套手艺。",
    source: "伊势神宫官网“式年迁宫”说明",
    tags: ["伊势神宫", "神道教", "手艺"],
    url: "/religion/religion-and-society/ise-two-sites-one-sanctuary",
  },
];
