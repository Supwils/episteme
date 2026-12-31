import type { Curiosity } from "@/lib/curiosities";

export const COMPUTER_SCIENCE_CURIOSITIES: Curiosity[] = [
  {
    id: "first-programmer-1840s",
    title: "第一个发表的计算机程序，写在 1843 年",
    detail:
      "巴贝奇设计过一台用齿轮计算的“分析机”，一直没有造出来。1843 年，阿达·洛夫莱斯翻译一篇介绍它的文章，加上了很长的注释，其中一条列出了让机器计算一串数的步骤。她还想到，机器将来也许能处理音乐。一百年后，电子计算机才出现。",
    source: "Lovelace 对分析机的注释 (1843)",
    tags: ["阿达·洛夫莱斯", "算法"],
    url: "/computer-science/pioneers/ada-lovelace",
  },
  {
    id: "at-sign-email-1971",
    title: "电子邮件地址里，为什么有一个 @？",
    detail:
      "1971 年，汤姆林森写出了能在两台不同电脑之间传信的程序。他需要一个符号，把收信人的名字和电脑的名字隔开。键盘上的 @ 在英语里读作 at，意思是“在”，人名里又从来不会用到它，正好合适。于是，“某人 @ 某台电脑”的写法一直用到今天。",
    source: "互联网名人堂 Official Biography: Raymond Tomlinson",
    tags: ["电子邮件", "符号"],
    url: "/human-history/knowledge/当代--数字革命与互联网",
  },
  {
    id: "halting-problem-undecidable",
    title: "没有一个程序，能判断所有程序会不会停下来",
    detail:
      "有的程序运行完就停，有的会永远转下去。能不能写一个检查程序，看一眼就知道结果？1936 年，图灵的论证表明不可能。假如有这样的检查程序，就能造一个专门和它作对的程序：它说会停，就偏不停；它说不停，就马上停。无论怎样回答，它都会错。",
    source: "Turing, Proceedings of the London Mathematical Society 42 (1936–37): 230–265",
    tags: ["停机问题", "可计算性"],
    url: "/computer-science/theory/turing-1936-halting",
  },
  {
    id: "null-reference-billion-dollar-mistake",
    title: "他为自己四十多年前的一个设计公开道歉",
    detail:
      "1965 年，霍尔设计编程语言时加入了“空引用”，表示这里没有东西，因为实现起来很容易。后来，程序常常忘记检查是不是空的，结果突然崩溃。2009 年，他在演讲中称它为“价值十亿美元的错误”。如今，Rust、Kotlin 等语言会在程序运行之前就检查这种问题。",
    source: "Tony Hoare, QCon London 2009",
    tags: ["编程语言", "Bug", "软件工程"],
    url: "/computer-science/pioneers/tony-hoare",
  },
  {
    id: "morris-worm-first-internet-worm",
    title: "1988 年，一个研究生的程序让许多电脑瘫痪",
    detail:
      "罗伯特·莫里斯写了一个能自己在网络上传播的程序。它本来会检查电脑是否已经感染，但他怕被人骗过，让它每七次仍有一次照样复制，结果同一台电脑被重复感染，越来越慢。估计约六千台电脑受影响。他成为第一个按美国《计算机欺诈与滥用法》被定重罪的人。",
    source:
      "Spafford, “The Internet Worm Program: An Analysis” (Purdue, 1988); United States v. Morris, 928 F.2d 504 (1991)",
    tags: ["网络安全", "历史", "蠕虫"],
  },
  {
    id: "git-created-in-ten-days",
    title: "程序员每天用的 Git，最初只写了十天左右",
    detail:
      "2005 年 4 月，开发 Linux 的人不能再免费使用原来的版本管理软件。托瓦兹决定自己写一个，4 月 7 日就用它保存了它自己的代码，4 月 16 日开始用来管理 Linux 内核。几个月后，他把维护工作交给滨野纯。今天，世界上多数软件团队都用 Git 记录修改。",
    source:
      "Git 源代码仓库首次提交（2005-04-07）；GitHub Blog, “Git turns 20: A Q&A with Linus Torvalds” (2025)",
    tags: ["Git", "开源", "Linux"],
    url: "/computer-science/concepts/version-control",
  },
  {
    id: "sha1-collision-shattered",
    title: "两份不同的文件，算出了相同的“指纹”",
    detail:
      "哈希算法把任意文件变成一小段固定长度的代码，像指纹一样用来核对。2017 年，谷歌和荷兰的 CWI 研究所造出两份内容不同的 PDF，用 SHA-1 算出的指纹却完全一样。他们一共计算了约 900 亿亿次。这种算法从此不能再用来证明文件没有被调换，网站早已改用更强的。",
    source: "Stevens et al., “The First Collision for Full SHA-1”, CRYPTO 2017; shattered.io",
    tags: ["密码学", "哈希", "安全"],
    url: "/computer-science/systems/git-object-model",
  },
  {
    id: "ariane-5-integer-overflow",
    title: "一个数太大装不下，火箭升空四十秒就毁了",
    detail:
      "1996 年 6 月 4 日，阿丽亚娜 5 号首次发射。导航程序里有一段代码来自上一代火箭，把一个数字放进只能装到 32767 的格子里。新火箭横向速度更大，这个数超出范围，导航系统停止工作，还送出了错误的数据。火箭突然转向，解体爆炸。这段代码在起飞以后已经没有用处。",
    source: "Ariane 5 Flight 501 Inquiry Board Report (1996)",
    tags: ["软件工程", "Bug", "航天"],
    url: "/engineering/frontiers/ariane-5-flight-501",
  },
  {
    id: "therac-25-race-condition",
    title: "操作员改得太快，放疗机放出了上百倍的剂量",
    detail:
      "1985 到 1987 年，放疗机 Therac-25 发生六次严重事故，至少三人因此死去。其中一次，操作员很快改正了输错的设置，机器的零件还没转到位，程序却以为准备好了。病人一瞬间可能受到处方九十倍以上的照射。旧型号有独立的硬件保护，新型号改成只靠软件检查。",
    source: "Leveson & Turner, IEEE Computer 26 (1993): 18–41",
    tags: ["软件工程", "Bug", "医疗"],
    url: "/computer-science/systems/therac-25",
  },
  {
    id: "dijkstra-algorithm-twenty-minutes",
    title: "导航用的算法，是喝咖啡时想出来的",
    detail:
      "1956 年，迪科斯彻和未婚妻在阿姆斯特丹逛街，累了坐下来喝咖啡。他用约二十分钟，在心里想出了怎样找到两座城市之间最短的路，手边没有纸和笔。他后来说，正因为这样，方法才会这么简单。1959 年论文发表，只有三页。地图导航和网络至今仍在用它。",
    source:
      "Misa, “An Interview with Edsger W. Dijkstra”, Communications of the ACM 53 (2010); Dijkstra, Numerische Mathematik 1 (1959): 269–271",
    tags: ["算法", "图论", "Dijkstra"],
    url: "/computer-science/pioneers/edsger-dijkstra",
  },
  {
    id: "diffie-hellman-public-key",
    title: "两个陌生人当众说话，也能约好一个秘密",
    detail:
      "以前要秘密通信，双方得先见面或派人送去密码本。1976 年，迪菲和赫尔曼公开了一种办法：两人各想一个秘密的数，互相交换计算的结果，就能算出同一把钥匙，偷听的人却很难算出来。你打开网址以 https 开头的网页时，浏览器常常就在做类似的事。",
    source: "Diffie & Hellman, 'New Directions in Cryptography' (1976)",
    tags: ["密码学", "公钥", "互联网安全"],
    url: "/computer-science/theory/diffie-hellman-1976",
  },
  {
    id: "cobol-atm-transactions",
    title: "1959 年设计的编程语言，银行今天还在用",
    detail:
      "COBOL 的写法接近英语句子，方便处理账目，设计时参考了格蕾丝·霍珀先前做的语言。许多银行和政府的核心系统仍靠它运行。2017 年，路透社估计，还有约 2200 亿行 COBOL 代码在使用。改写这些老程序又贵又有风险，所以懂得它的老程序员至今很抢手。",
    source: "Reuters Graphics, “COBOL blues” (2017); Computer History Museum, Grace Hopper",
    tags: ["编程语言", "历史", "银行"],
    url: "/computer-science/pioneers/grace-hopper",
  },
  {
    id: "first-computer-bug-moth",
    title: "电脑里真的抓到过一只“虫子”",
    detail:
      "英语里的 bug 是虫子，也指机器的毛病，爱迪生的时代就有人这样说。1947 年 9 月 9 日，哈佛大学的一台计算机出了故障，工作人员在继电器里找到一只飞蛾，用胶带贴在日志上，写道“首次发现真正的 bug”。格蕾丝·霍珀很爱讲这个故事，日志现在收藏在博物馆。",
    source: "Smithsonian National Museum of American History; logbook entry Sept. 9, 1947",
    tags: ["历史", "Bug", "格蕾丝·霍珀"],
    url: "/computer-science/pioneers/grace-hopper",
  },
  {
    id: "nan-not-equal-itself",
    title: "电脑里有一个值，和自己也不相等",
    detail:
      "让电脑算 0 除以 0，它会给出 NaN，意思是“不是一个数”。按照通用的浮点数标准，拿 NaN 和任何东西比较是否相等，答案都是“否”，和它自己比也一样。因为两个 NaN 可能来自完全不同的错误，不能说它们相同。所以程序员要用专门的函数来检查它。",
    source: "IEEE 754-2019, Standard for Floating-Point Arithmetic",
    tags: ["浮点数", "IEEE 754", "编程"],
    url: "/computer-science/concepts/floating-point-and-ieee754",
  },
  {
    id: "lempel-ziv-compression-universal",
    title: "压缩文件的秘诀：前面出现过的，就不再写一遍",
    detail:
      "1977 年和 1978 年，以色列学者伦佩尔和齐夫发表了两种压缩方法。如果一段文字前面已经出现过，就只记下“往前多少个字，抄多少个字”，解压时照着抄回来，一个字也不会错。今天的 ZIP 文件和 PNG 图片用的是前一种的改进，GIF 图片用的是后一种的改进。",
    source: "Ziv & Lempel, IEEE Trans. Inf. Theory (1977, 1978)",
    tags: ["算法", "压缩", "信息论"],
    url: "/computer-science/theory/information-theory",
  },
  {
    id: "heartbleed-missing-bounds-check",
    title: "少写一行检查，网站的秘密漏了两年",
    detail:
      "许多网站用 OpenSSL 软件加密。它有个功能是让对方“把这几个字原样送回来”，却没有检查对方说的长度是否属实。攻击者只送几个字，却要求送回 64 KB，服务器就把内存里的其他内容也交了出去，可能包括密码。2014 年 4 月公开时，约 17% 的加密网站受影响。",
    source:
      "Netcraft, “Half a million widely trusted websites vulnerable to Heartbleed bug” (8 April 2014); CVE-2014-0160",
    tags: ["安全", "漏洞", "OpenSSL"],
    url: "/economics/concepts/market-failure-public-goods",
  },
  {
    id: "tcp-ip-cerf-kahn-1974",
    title: "互联网的基本规则，出自一篇 12 页的论文",
    detail:
      "1970 年代初，已经有好几个电脑网络，但各用各的办法，彼此不通。1974 年，瑟夫和卡恩提出，在网络之间放一种“网关”，再让所有电脑遵守同一套传送规则，丢了的数据由发送方重发。这套规则后来分成 TCP 和 IP 两部分，今天的互联网仍在使用。两人获得 2004 年图灵奖。",
    source:
      "Cerf & Kahn, IEEE Transactions on Communications 22 (1974): 637–648; ACM Turing Award 2004",
    tags: ["互联网", "TCP/IP", "协议"],
    url: "/computer-science/concepts/tcp-and-reliable-transport",
  },
  {
    id: "spacewar-first-influential-video-game",
    title: "1962 年，几位程序员在大电脑上玩起了太空战",
    detail:
      "麻省理工学院的拉塞尔和朋友们为 PDP-1 电脑写了《太空大战》：两艘飞船绕着一颗有引力的恒星互相射击。这种电脑只造了几十台，游戏却传到了其中许多台上。作者没有靠它赚钱。1971 年，早期的投币街机《电脑空间》就是照着它做的。",
    source: "Computer History Museum, PDP-1 Restoration Project: Spacewar!",
    tags: ["游戏历史", "MIT", "PDP-1"],
  },
  {
    id: "shazam-matches-peaks",
    title: "手机怎样在吵闹的店里认出一首歌？",
    detail:
      "2003 年，Shazam 的工程师 Avery Wang 公开了做法。程序只记下声音里最突出的一些点：在什么时刻、哪个音高最响。它把这些点两两配对，去歌曲库里寻找相同的间隔。噪声会盖掉一些点，但只要有足够多的点对得上，时间也对得齐，就能认出是哪一首歌、放到了哪里。",
    source: "Wang, “An Industrial-Strength Audio Search Algorithm”, ISMIR 2003",
    tags: ["声音识别", "搜索", "音乐"],
    url: "/computer-science/systems/matching-song-landmarks-in-noise",
  },
  {
    id: "huffman-term-paper",
    title: "为了不考期末考试，学生解决了老师的难题",
    detail:
      "1951 年，麻省理工学院的法诺让学生选择：参加考试，或者写论文，找出最省位数的编码方法。他没有说这个问题还没人解决。霍夫曼想了几个月，发现应该从最少见的符号开始，两个两个合并。这样得到的编码一定最短，比老师的方法更好。JPEG 图片和 ZIP 文件都用到了它。",
    source:
      "Huffman, Proceedings of the IRE 40 (1952): 1098–1101; Stix, “Profile: David A. Huffman”, Scientific American (September 1991)",
    tags: ["霍夫曼编码", "压缩", "算法"],
    url: "/computer-science/algorithms/huffman-coding",
  },
  {
    id: "mars-pathfinder-priority-inversion",
    title: "火星上的探测器反复重启，工程师在地球上修好了",
    detail:
      "1997 年，火星探路者号着陆后多次自动重启。原因是一个不重要的任务占着共用的资源，中等重要的任务又不断插队，最重要的任务一直等不到，系统以为出了故障，就重新开始。工程师在地面用同样的设备重现了问题，再把一个设置改动发送到火星，重启就停止了。",
    source:
      "Glenn E. Reeves, “What really happened on Mars?” (RISKS Digest 19.53–54, December 1997)",
    tags: ["火星探路者", "优先级反转", "实时系统"],
    url: "/computer-science/concepts/priority-inversion",
  },
  {
    id: "count-to-1023-on-fingers",
    title: "十根手指，可以数到 1023",
    detail:
      "让每根手指依次代表 1、2、4、8……一直到 512，竖起来的算数，弯下去的不算，再把它们加起来。十根手指就能表示 0 到 1023 之间的每一个数。计算机里几百亿个开关，用的就是同一个办法。",
    source: "Petzold, Code: The Hidden Language of Computer Hardware and Software (2022)",
    tags: ["二进制", "手指", "比特"],
    url: "/computer-science/concepts/binary",
  },
  {
    id: "lawyers-cited-fake-cases",
    title: "律师引用了六个案子，全是聊天机器人编的",
    detail:
      "2023 年，纽约两位律师交给法院的文件里，六个判决有名称、有日期、有法官的话，却没有一个真的存在。律师还问过机器人这些案子是不是真的，它说是。法院罚了他们五千美元。它的本领是写出像真的句子，而不是核对真假。",
    source: "Mata v. Avianca, Inc., 678 F. Supp. 3d 443 (S.D.N.Y. 2023)",
    tags: ["聊天机器人", "幻觉", "法院"],
    url: "/computer-science/concepts/how-chatbots-work",
  },
  {
    id: "amateur-beat-superhuman-go",
    title: "业余棋手用一个大圈，赢了顶尖围棋程序",
    detail:
      "2023 年，一位美国业余棋手在十五盘里赢了顶尖程序十四盘。办法是慢慢围成一个大圈，把对方的一大块棋包起来，程序却看不出危险。它在见过的局面里很强，遇到没见过的样子，却不知道自己不知道。",
    source: "Wang et al., “Adversarial Policies Beat Superhuman Go AIs”, ICML (2023)",
    tags: ["围棋", "人工智能", "弱点"],
    url: "/computer-science/concepts/how-computers-play-games",
  },
];
