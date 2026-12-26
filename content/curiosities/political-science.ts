import type { Curiosity } from "@/lib/curiosities";

export const POLITICAL_SCIENCE_CURIOSITIES: Curiosity[] = [
  {
    id: "swiss-women-vote-1971",
    title: "瑞士女性直到 1971 年，才能在全国选举中投票",
    detail:
      "瑞士人很早就习惯用公民投票决定大事，但能投票的一直只有男人。1959 年，他们第一次表决要不要让女性投票，约三分之二的人反对。1971 年再投，才终于通过。各州的选举由各州自己决定，最后一个州到 1990 年仍不同意，是联邦法院判决以后才改变的。",
    source: "瑞士 1959 年与 1971 年联邦公投；瑞士联邦最高法院 1990 年内阿彭策尔州判决",
    tags: ["选举权", "直接民主"],
    url: "/political-science/institutions/referendums-and-direct-democracy",
  },
  {
    id: "liberia-flag",
    title: "利比里亚的国旗，为什么很像美国国旗？",
    detail:
      "两面国旗都有红白横条和蓝色方块，不过利比里亚只有十一道横条和一颗星。十九世纪，一些获得自由的美国黑人移居到西非海岸，1847 年宣布建立利比里亚。十一道横条一般解释为签署独立宣言的十一个人，一颗星表示它是当时非洲少有的独立共和国。",
    source: "CIA, The World Factbook, Liberia；福特总统图书馆 1976 年利比里亚国事访问资料",
    tags: ["利比里亚", "符号政治"],
    url: "/political-science",
  },
  {
    id: "constitution-length",
    title: "印度宪法的长度，是美国宪法的三十多倍",
    detail:
      "印度宪法的英文本约有 14.6 万词，是各国宪法里最长的，连各邦和联邦怎样分工都写得很细。美国宪法 1787 年写成时只有四千多词，许多问题留给后来的法院解释。摩纳哥的更短，约 3800 词。写得细，条文清楚却常要修改；写得短，就要靠人不断解释。",
    source: "Comparative Constitutions Project（各国宪法字数统计）",
    tags: ["宪法", "比较政治"],
    url: "/political-science/institutions/constitutionalism-separation-of-powers",
  },
  {
    id: "us-electoral-college-faithless-electors",
    title: "美国有几位选举人不按约定投票，被罚了一千美元",
    detail:
      "美国选民投票后，由各州的选举人正式选出总统。选举人通常要投给本州的获胜者，可是偶尔有人不照办。2016 年，华盛顿州几位选举人故意投给别人，每人被罚一千美元。他们告到最高法院。2020 年，九位大法官一致判决，各州有权要求选举人遵守约定，也可以处罚。",
    source: "Chiafalo v. Washington, 591 U.S. 578 (2020)",
    tags: ["选举制度", "美国政治", "选举人团"],
    url: "/political-science/institutions/the-electoral-college",
  },
  {
    id: "san-marino-oldest-republic",
    title: "圣马力诺每六个月，就换两位新的国家元首",
    detail:
      "这个小国被意大利包围，面积约 61 平方公里，人口三万多。它的国家元首叫“执政官”，总是两个人一起担任，每年 4 月和 10 月更换，谁也没有时间独揽大权。这个办法从十三世纪一直用到今天。传说这个国家建于公元 301 年，常被称为现存最古老的共和国。",
    source: "圣马力诺政府官网；《The World Factbook》",
    tags: ["共和制", "小国政治", "比较政治"],
    url: "/political-science",
  },
  {
    id: "new-zealand-first-women-vote",
    title: "新西兰女性 1893 年就能投票，却不能参选",
    detail:
      "1893 年，近三万二千名女性在请愿书上签名，约占成年女性的四分之一。同年 9 月，新西兰成为第一个让成年女性在全国选举中投票的自治国家，毛利女性也包括在内。但是女性要到 1919 年才获准竞选议员，直到 1933 年，才有第一位女性当选。",
    source: "New Zealand History (Ministry for Culture and Heritage), Women and the vote",
    tags: ["选举权", "性别政治", "新西兰"],
    url: "/political-science/institutions/electoral-systems",
  },
  {
    id: "roman-republic-dictator-legitimate",
    title: "在古罗马，“独裁官”是一个合法的临时职位",
    detail:
      "罗马共和国平时有两位执政官，互相牵制。遇到战争等紧急情况时，元老院可以请执政官任命一位独裁官，让他一个人指挥。他的任期最多六个月，事情办完就应当提前辞职。公元前 44 年，恺撒却当上了终身独裁官，一个多月后被刺杀，这个职位也随即废除。",
    source: "William Smith 编，A Dictionary of Greek and Roman Antiquities，Dictator 条",
    tags: ["古罗马", "共和制", "宪政史"],
    url: "/political-science/institutions/constitutionalism-separation-of-powers",
  },
  {
    id: "bhutan-gross-national-happiness",
    title: "不丹会派人上门，调查国民幸福不幸福",
    detail:
      "二十世纪七十年代，不丹国王说，国民幸福比国民生产总值更重要。后来政府真的设计了一份调查，问人们睡得好不好、信不信任邻居、有没有时间休息，也问收入和健康，一共分为九个方面。幸福很难量得准，批评者还提醒，这个国家自己也有贫困和难民问题。",
    source: 'Ura et al., "An Extensive Analysis of GNH Index," 2012',
    tags: ["不丹", "发展理论", "福祉政治"],
    url: "/political-science",
  },
  {
    id: "usa-two-party-system-duverger",
    title: "美国总是两个大党竞争，宪法却没有这样规定",
    detail:
      "美国大多数选区只选一个人，得票最多的赢，第二名什么也得不到。法国学者迪韦尔热在 1951 年指出，这种规则容易留下两个大党：选民怕票投给小党会浪费，便转向有希望赢的人。但是也有例外，加拿大和印度用类似的规则，议会里却有好几个政党。",
    source: 'Duverger, Maurice. "Political Parties," 1951',
    tags: ["选举制度", "美国政治", "政党理论"],
    url: "/political-science/institutions/electoral-systems",
  },
  {
    id: "vatican-has-no-natural-born-citizens",
    title: "没有人一出生就是梵蒂冈公民",
    detail:
      "梵蒂冈的国籍一般跟着工作走：在那里任职的枢机主教、外交官和瑞士卫兵可以得到，离开职位通常就会失去。他们的配偶和孩子也可以申请，同样是暂时的。所以，在梵蒂冈出生不会自动得到国籍。多数人还保留着原来国家的国籍，例如瑞士卫兵仍然是瑞士人。",
    source:
      "梵蒂冈城国《公民身份、居住与出入法》第 CXXXI 号（2011）；美国国会图书馆法律博客介绍（2012）",
    tags: ["梵蒂冈", "国籍制度", "小国政治"],
    url: "/political-science/institutions/theocracy",
  },
  {
    id: "filibuster-record-thurmond",
    title: "美国参议员最长的一次发言，超过 25 小时",
    detail:
      "美国参议院的规则允许议员长时间发言，有人用它拖延表决。1957 年，瑟蒙德为了阻挡民权法案，一连讲了 24 小时 18 分钟，法案最后还是通过了。这个纪录保持了六十多年。2025 年 4 月 1 日，黑人参议员布克批评政府政策，讲了 25 小时零几分钟，打破了它。",
    source:
      "美国参议院历史办公室；NPR, “Cory Booker breaks a 68-year-old Senate record” (1 April 2025)",
    tags: ["美国政治", "议会程序", "民权运动"],
    url: "/political-science",
  },
  {
    id: "prussia-abolished-state",
    title: "普鲁士这个邦，是被一道法令取消的",
    detail:
      "普鲁士曾是强大的王国，1871 年领导建立了德国。君主制结束以后，它仍是德国最大的一个邦。第二次世界大战后，美、苏、英、法占领德国，认为普鲁士一直是军国主义的支柱。1947 年 2 月 25 日，四国签署第 46 号法令，宣布它不再存在，土地分给了别的邦和邻国。",
    source: "Allied Control Council Law No. 46, 25 February 1947",
    tags: ["普鲁士", "德国史", "二战后秩序"],
    url: "/political-science",
  },
  {
    id: "singapore-chewing-gum-ban",
    title: "在新加坡，至今买不到普通的口香糖",
    detail:
      "1992 年，新加坡禁止进口和销售口香糖。一个原因是有人把嚼过的口香糖粘在地铁车门的感应器上，使列车停运。2004 年，因为和美国签了贸易协定，政府放宽了一点，药房可以卖戒烟和护牙的口香糖。法律管的主要是买卖和进口，乱吐则按乱扔垃圾处罚。",
    source:
      "新加坡 Regulation of Imports and Exports (Chewing Gum) Regulations；美国—新加坡自由贸易协定（2004 年生效）",
    tags: ["新加坡", "治理模式", "比较政治"],
    url: "/political-science",
  },
  {
    id: "ancient-athens-sortition",
    title: "古雅典人靠抽签选出议员，将军却要投票选",
    detail:
      "雅典的五百人议事会，由十个部落各抽签选出五十人，任期一年，一个人一生最多当两次。他们觉得抽签最公平，因为穷人和富人的机会一样。打仗需要真本领，所以将军用投票选出，还可以连任。今天有些国家也抽签召集普通公民，请他们讨论复杂的政策。",
    source: "亚里士多德学派《雅典政制》第 43、61、62 章",
    tags: ["雅典民主", "抽签制", "政治哲学"],
    url: "/political-science/frontier/sortition-deliberative-democracy",
  },
  {
    id: "andorra-no-army-france-bishop-co-princes",
    title: "法国总统，同时也是另一个国家的“亲王”",
    detail:
      "安道尔夹在法国和西班牙之间，有两位共同元首：西班牙的乌赫尔主教，和法国总统。1278 年，主教同一位伯爵约定共享这片土地。伯爵的权利后来传给法国国王，国王没有了，又传给总统。1993 年，安道尔有了民主宪法，两位“亲王”今天基本上只有象征作用。",
    source: "安道尔《1278 年协议》及现行宪法",
    tags: ["安道尔", "小国政治", "君主制"],
    url: "/political-science",
  },
  {
    id: "proportional-representation-fragmentation",
    title: "同样是选议会，荷兰有 15 个党，英国一党过半",
    detail:
      "荷兰按得票比例分配议席。2025 年选举有 15 个政党进入议会，最大的党在 150 席里只有 26 席，必须找几个党一起组成政府。英国每个选区只选一人。2024 年，工党得到约三分之一的选票，却拿到六成多的议席。前者更能反映不同意见，后者更容易迅速组成政府。",
    source:
      "荷兰议会 Verkiezingen en formatie 2025；英国议会 2024 年大选结果；Lijphart, Patterns of Democracy (2nd ed., 2012)",
    tags: ["选举制度", "比较政治", "政党体制"],
    url: "/political-science/institutions/electoral-systems",
  },
  {
    id: "usa-amendment-27-200-years",
    title: "一篇只得了 C 的作业，推动了一条宪法修正案",
    detail:
      "1789 年，麦迪逊提出，议员给自己加薪，要等下次选举以后才能生效。当时批准的州不够，这件事就放下了。1982 年，大学生沃森发现它没有截止日期，写进作业，老师只给了 C。他便给各州议会写信，一直写了十年。1992 年，它成为第二十七条修正案。2017 年，学校把分数改成了 A。",
    source: "美国国家档案馆；NPR, “The Bad Grade That Changed The U.S. Constitution” (2017)",
    tags: ["美国宪法", "修正案", "立法史"],
    url: "/political-science/institutions/constitutionalism-separation-of-powers",
  },
  {
    id: "iran-theocracy-elected-president",
    title: "伊朗的总统由选民选出，最高权力却不在他手里",
    detail:
      "按照伊朗宪法，军队和司法由一位宗教学者担任的最高领袖掌管，他由专家会议选出，没有固定任期。总统由全国选民投票产生，负责日常行政。想参选的人，还要先通过宪法监护委员会的审查。2024 年有 80 人登记竞选总统，最后只有六人获准参加。",
    source: "伊朗伊斯兰共和国宪法（1989 年修订）第 107、110、113 条；PBS NewsHour (9 June 2024)",
    tags: ["伊朗", "神权政治", "混合政体"],
    url: "/political-science/institutions/theocracy",
  },
  {
    id: "iceland-oldest-parliament",
    title: "一千多年前，冰岛人在露天的岩石旁开议会",
    detail:
      "约公元 930 年，各地首领来到辛格维利尔平原，每年夏天聚会两周，宣布法律，处理纠纷。冰岛当时没有国王，法律靠一位“宣法人”背诵出来。议会 1800 年被取消，1845 年恢复，后来搬到首都雷克雅未克。旧会场正好在两个地壳板块分开的地方，地面有长长的裂缝。",
    source: 'Byock, Jesse. "Viking Age Iceland," 2001；UNESCO 世界遗产登录',
    tags: ["冰岛", "议会史", "北欧政治"],
    url: "/human-history/knowledge/中世纪--维京人",
  },
  {
    id: "new-york-lost-seat-by-89",
    title: "少数了 89 个人，纽约州就丢了一个议席",
    detail:
      "美国每十年数一次人口，按各州人数分配众议院的 435 个席位。2020 年普查以后，最后一席给了明尼苏达州，排在下一位的是纽约州。人口普查局算出，如果其他州的人数不变，纽约州只要多数到 89 人，这一席就会归它。那一年，纽约州登记的人口超过两千万。",
    source: "U.S. Census Bureau, 2020 Census Apportionment Results (2021)",
    tags: ["人口普查", "席位分配", "选举制度"],
    url: "/political-science/institutions/the-last-house-seat-2020",
  },
  {
    id: "women-village-heads-and-water",
    title: "村长职位留给女性以后，村里修了更多水井",
    detail:
      "印度规定，每一轮选举有三分之一的村议会主席必须由女性担任，各村轮流。研究者由此比较了条件相近的村庄。在西孟加拉邦的一个地区，女性主席的村里新建和维修的饮水设施平均约 24 处，其他村约 15 处。负责取水的多半是女性，她们向村里提出用水要求也更多。",
    source: "Chattopadhyay & Duflo, “Women as Policy Makers”, Econometrica 72 (2004): 1409–1443",
    tags: ["印度", "性别配额", "随机轮换"],
    url: "/political-science/methods/india-village-council-women-water",
  },
  {
    id: "knocking-on-doors-raises-turnout",
    title: "当面提醒一声，去投票的人真的会变多",
    detail:
      "1998 年，两位学者把美国纽黑文近三万名选民随机分组，有的派人上门提醒投票，有的寄信，有的请公司打电话，还有的什么也不做。选举以后，他们查阅官方记录。真正见到面的人，投票率约高出 8.7 个百分点；寄信只有一点作用，简短的电话几乎没有作用。",
    source:
      "Gerber & Green, “The Effects of Canvassing, Telephone Calls, and Direct Mail on Voter Turnout”, American Political Science Review 94 (2000): 653–663",
    tags: ["投票率", "田野实验", "动员"],
    url: "/political-science/methods/gerber-green-new-haven-gotv",
  },
];
