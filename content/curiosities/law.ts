import type { Curiosity } from "@/lib/curiosities";

export const LAW_CURIOSITIES: Curiosity[] = [
  {
    id: "gambia-sues-myanmar",
    title: "把缅甸告上国际法院的，是一万千米外的小国",
    detail:
      "2019 年，西非国家冈比亚起诉缅甸对罗兴亚人实施种族灭绝。冈比亚自己没有受到伤害，但法院认为，加入《灭绝种族罪公约》的每个国家都有权要求别国遵守。2026 年 11 月，法院以九比六认定缅甸负有责任，这是第一次有国家被判自己实施了种族灭绝。",
    source: "ICJ, The Gambia v. Myanmar, judgment of 19 November 2026; Lawfare (2026)",
    tags: ["国际法院", "种族灭绝公约"],
    url: "/law/judgment-analyses/gambia-v-myanmar-2026-genocide",
  },
  {
    id: "carbolic-smoke-ball-ad",
    title: "药商在报上夸口，结果真的赔了一百英镑",
    detail:
      "1891 年，英国一家公司登广告说，按说明使用它的“烟丸”两周还得流感的人，可以领一百英镑，并称已经存了一千英镑在银行作保证。卡里尔太太照做后还是病了，公司却说广告只是吹嘘。法院判她胜诉：条件写得清楚，又说存了钱，读者有理由当真，照做就等于接受了约定。",
    source: "Carlill v Carbolic Smoke Ball Co [1893] 1 QB 256",
    tags: ["合同法", "要约"],
    url: "/law/judgment-analyses/carlill-v-carbolic-smoke-ball",
  },
  {
    id: "donoghue-snail-unproven",
    title: "著名的“瓶中蜗牛”案，没有人证明过那只蜗牛",
    detail:
      "1928 年，苏格兰的多诺霍太太说，她喝的姜汁啤酒里有一只腐烂的蜗牛。啤酒是朋友买的，她和厂家没有合同，还能索赔吗？1932 年，英国上议院说可以，厂家应当为喝的人着想。法官只是假定她说的是真的。后来双方和解，瓶子里到底有没有蜗牛，再也没有查清。",
    source: "Donoghue v Stevenson [1932] AC 562",
    tags: ["侵权法", "注意义务"],
    url: "/law/judgment-analyses/donoghue-v-stevenson-duty-of-care",
  },
  {
    id: "marbury-lost-the-commission",
    title: "马伯里没拿到任命书，法院却得到一项大权力",
    detail:
      "1801 年，马伯里被任命为治安法官，新政府却扣住任命书不发。他请美国最高法院下令交出来。1803 年，法院说他有权得到，可是让本院直接下这种命令的那条法律违反了宪法，所以无效。马伯里空手而归。从此，美国法院有权判断国会的法律是否违宪。",
    source: "Marbury v. Madison, 5 U.S. (1 Cranch) 137 (1803)",
    tags: ["司法审查", "美国宪法"],
    url: "/law/judgment-analyses/marbury-v-madison-judicial-review",
  },
  {
    id: "mabo-not-terra-nullius",
    title: "1992 年，澳大利亚法院承认原住民早有土地权",
    detail:
      "英国人来到澳大利亚后，法律长期把那里看作没有主人的土地。1982 年，墨累群岛的马博和几位岛民起诉，说明祖辈怎样划分和继承园地。十年后，高等法院承认，他们按传统享有的土地权利一直存在。马博在判决前几个月去世，没有听到这个结果。",
    source: "Mabo v Queensland (No 2) (1992) 175 CLR 1",
    tags: ["原生所有权", "普通法"],
    url: "/law/judgment-analyses/mabo-v-queensland-native-title",
  },
  {
    id: "handyside-lost-the-quote",
    title: "保护“刺耳言论”的名句，出自一场输掉的官司",
    detail:
      "1971 年，英国警方没收了一本写给学生的小书，里面直白地谈到性教育。出版商一直告到欧洲人权法院。1976 年的判决写道，表达自由也保护让人震惊和不安的意见，这句话后来被反复引用。但是法院又认为，各国可以自己判断怎样保护未成年人，所以英国没有违约。",
    source: "Handyside v. United Kingdom, App. No. 5493/72 (ECHR, 1976)",
    tags: ["表达自由", "裁量余地"],
    url: "/law/judgment-analyses/handyside-v-uk-expression-margin",
  },
  {
    id: "brown-chose-topeka",
    title: "校舍一样好，为什么隔离上学仍然不平等？",
    detail:
      "二十世纪五十年代，美国堪萨斯州的托皮卡让黑人和白人孩子分开上小学。地方法院查明，两边的校舍、课程和教师条件大致相同。这样，最高法院就必须直接回答：分开本身算不算不平等。1954 年，九位法官一致认为算，因为隔离会让孩子觉得自己低人一等，影响学习。",
    source: "Brown v. Board of Education, 347 U.S. 483 (1954)",
    tags: ["平等保护", "教育"],
    url: "/law/judgment-analyses/brown-v-board-equal-protection",
  },
  {
    id: "van-gend-five-percent-tariff",
    title: "一批胶水原料的关税，改变了欧洲的法律",
    detail:
      "1960 年，一家荷兰运输公司进口化工原料，被收了 8% 的关税，公司认为原来只有 3%。欧洲的条约禁止成员国之间提高关税，可是条约由国家签订，一家公司能拿它来打官司吗？1963 年，欧洲法院回答可以。从此，普通人也能在本国法院直接引用欧洲条约。",
    source: "Van Gend en Loos, Case 26/62, ECLI:EU:C:1963:1",
    tags: ["欧盟法", "直接效力"],
    url: "/law/judgment-analyses/van-gend-en-loos-direct-effect",
  },
  {
    id: "contract-is-not-a-signature",
    title: "扫码骑走一辆单车，你就签订了一份合同",
    detail:
      "合同不一定要写在纸上。双方对买什么、付多少钱想法一致，合同通常就成立了，所以在自动售货机投币、口头约好买菜，都算合同。写下来的好处是，以后有争执时容易证明。不过，买房这类重要的交易，许多国家的法律要求必须有书面文件。",
    source:
      "《中华人民共和国民法典》第 469、490 条；Atiyah, The Rise and Fall of Freedom of Contract (1979)",
    tags: ["合同法", "合意"],
    url: "/law/private-law/contract-lifecycle",
  },
  {
    id: "feist-phone-book-no-copyright",
    title: "按姓名排列的电话簿，在美国没有版权",
    detail:
      "一家出版社照抄了乡下电话公司的一千三百多条号码，电话公司告它侵权。1991 年，美国最高法院判出版社没有侵权。姓名和号码是事实，谁也不能独占；按字母排列又是人人都会的办法，没有一点创造。为收集资料花了很多力气，也不能换来版权。",
    source: "Feist Publications v. Rural Telephone Service, 499 U.S. 340 (1991)",
    tags: ["著作权", "额头出汗"],
    url: "/law/private-law/intellectual-property",
  },
  {
    id: "loper-bright-buried-chevron",
    title: "渔船要不要付观察员的钱，推翻了一项老规则",
    detail:
      "美国政府要求一些捕鲱鱼的船带上观察员，费用由船主出，一天可达 710 美元。渔民说法律没有这样规定。过去四十年，法条含糊时，法院通常尊重政府部门的合理解释。2024 年，最高法院借这个案子改变了做法：法律是什么意思，应当由法官自己判断。",
    source:
      "Loper Bright Enterprises v. Raimondo, 603 U.S. 369 (2024); Chevron U.S.A. Inc. v. NRDC, 467 U.S. 837 (1984)",
    tags: ["行政法", "Chevron"],
    url: "/law/judgment-analyses/loper-bright-chevron-deference-overruled",
  },
  {
    id: "civil-code-outlasted-napoleon",
    title: "拿破仑认为，民法典比他打的胜仗更长久",
    detail:
      "据陪伴他流放的蒙托隆回忆，拿破仑说，滑铁卢会让人忘记他的许多胜利，他的《民法典》却会永远活下去。这部法典 1804 年颁布，用两千多条短句规定了财产、合同和家庭。经过多次修改，法国今天还在使用它，许多国家也照着它编写了自己的民法。",
    source:
      "Montholon, Récits de la captivité de l'empereur Napoléon (1847); Code civil des Français (1804)",
    tags: ["大陆法", "法典化"],
    url: "/law/legal-traditions/civil-vs-common-law",
  },
  {
    id: "palsgraf-fireworks-too-remote",
    title: "站台一头掉了包裹，另一头有人受伤，谁来赔？",
    detail:
      "1924 年，纽约的铁路员工推一名乘客赶上火车，碰掉了他的包裹。没人知道里面是烟花，它爆炸了，站台另一头的秤倒下来，砸伤了帕尔斯格拉夫太太。1928 年，法院以四比三判铁路公司不用赔：员工虽然不小心，却无法预见会伤到站在远处的她。",
    source: "Palsgraf v. Long Island Railroad Co., 248 N.Y. 339 (1928)",
    tags: ["因果关系", "过失"],
    url: "/law/private-law/tort-and-liability",
  },
  {
    id: "collins-math-witchcraft",
    title: "检察官用乘法证明有罪，法院说算错了",
    detail:
      "1964 年洛杉矶发生抢劫，证人看见扎马尾的金发女子和留胡子的黑人男子坐黄车离开。检察官给每个特征估一个概率，乘在一起，得出只有一千二百万分之一。1968 年，加州最高法院推翻了有罪判决：那些数字是猜的，特征之间也有关联，留络腮胡的人多半也留小胡子。",
    source: "People v. Collins, 68 Cal. 2d 319 (1968)",
    tags: ["证据", "检察官谬误"],
    url: "/law/criminal-and-procedure/evidence-and-proof",
  },
  {
    id: "lochner-invented-contract-freedom",
    title: "限制面包师每周工作 60 小时，曾被判违宪",
    detail:
      "纽约州规定，面包师一天最多工作十小时，一周最多六十小时。面包房老板洛克纳被罚了五十美元，不服上诉。1905 年，美国最高法院以五比四判这条法律无效，理由是它妨碍了老板和工人自由订合同。直到 1937 年，法院才改变态度，允许各州规定最低工资等保护。",
    source: "Lochner v. New York, 198 U.S. 45 (1905)",
    tags: ["契约自由", "正当程序"],
    url: "/law/public-law/lochner-era-freedom-of-contract",
  },
  {
    id: "plessy-was-a-test-case",
    title: "普莱西被捕，是事先安排好的",
    detail:
      "1892 年，新奥尔良一群市民想推翻黑人和白人分车厢的法律。他们请鞋匠普莱西帮忙：他只有八分之一的黑人血统，看上去像白人。普莱西买票坐进白人车厢，说出身份，按计划被捕。1896 年，最高法院以七比一判他败诉。2022 年，路易斯安那州州长正式赦免了他。",
    source: "Plessy v. Ferguson, 163 U.S. 537 (1896)",
    tags: ["隔离", "平等保护"],
    url: "/law/public-law/separate-but-equal",
  },
  {
    id: "dodge-ford-was-closed-company",
    title: "福特想少分红、降车价，两位股东把他告了",
    detail:
      "1916 年，福特公司积累了大笔现金。亨利·福特却宣布不再发额外的红利，要拿钱扩大工厂、降低车价。持有十分之一股份的道奇兄弟起诉，他们自己也在造汽车，正需要钱。1919 年，法院命令公司发放约 1930 万美元红利，但没有阻止福特扩建工厂。",
    source: "Dodge v. Ford Motor Co., 170 N.W. 668 (Mich. 1919)",
    tags: ["公司法", "信义义务"],
    url: "/law/private-law/fiduciary-duty-and-corporate-control",
  },
  {
    id: "singapore-printer-price-error",
    title: "打印机标错价，买家下单一百台，能要求发货吗？",
    detail:
      "2003 年，新加坡一名职员练习改价时出了错，把原价 3854 新元的打印机在网站上标成 66 新元。几位买家连夜下单，每人至少订了一百台，还通知朋友快买。卖家拒绝发货，买家起诉。2005 年，上诉法院判卖家不用发货，因为这些买家当时知道价格一定是标错了。",
    source: "Chwee Kin Keong v Digilandmall.com Pte Ltd [2005] SGCA 2",
    tags: ["合同", "错误", "网购"],
    url: "/law/judgment-analyses/digilandmall-2005-online-price-error",
  },
  {
    id: "whanganui-river-legal-person",
    title: "新西兰有一条河，在法律上算“人”",
    detail:
      "旺加努伊河边的毛利人常说：“我是河，河是我。”2017 年，新西兰通过法律，把这条从山区流到海洋的河看作一个整体，承认它具有法律上的人格，可以拥有权利，也可以成为诉讼的一方。河不会说话，法律便设立了专门的职位代表它。其实，公司早就在法律上算“人”，也由董事代它签字。",
    source: "Te Awa Tupua (Whanganui River Claims Settlement) Act 2017 (New Zealand), ss 12–14, 18",
    tags: ["法律人格", "毛利人", "河流"],
    url: "/anthropology/urban-and-heritage/whanganui-river-two-voices",
  },
  {
    id: "infopaq-eleven-words",
    title: "从报纸上抄 11 个词，也可能侵犯版权",
    detail:
      "丹麦公司 Infopaq 用电脑扫描报纸，每找到一个关键词，就连同前后各五个词一起打印出来，正好十一个词。报业协会反对。2009 年，欧洲法院说，单独一个词没有版权，可是词的选择和排列能表现作者的创造，所以十一个词也可能受保护。抄得多不多，不能只靠数字数来决定。",
    source:
      "Infopaq International A/S v Danske Dagblades Forening, Case C-5/08, ECLI:EU:C:2009:465",
    tags: ["版权", "摘录", "欧洲法院"],
    url: "/law/judgment-analyses/infopaq-2009-eleven-word-extracts",
  },
  {
    id: "red-cross-began-with-a-business-trip",
    title: "一位来谈生意的商人，后来创办了红十字",
    detail:
      "1859 年，瑞士商人杜南赶到意大利，想求见法国皇帝谈生意，正好遇上索尔费里诺战役刚刚结束，几万名伤员躺在教堂和街上没有人管。他留下来帮忙，回去写了一本小书，几年以后就有了红十字和第一份日内瓦公约。他自己的生意破产了，晚年得到第一届诺贝尔和平奖。",
    source: "Dunant, A Memory of Solferino (1862)",
    tags: ["红十字", "日内瓦公约", "战争法"],
    url: "/law/global-and-digital/laws-of-war",
  },
];
