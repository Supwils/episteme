import type { Curiosity } from "@/lib/curiosities";

export const PHILOSOPHY_CURIOSITIES: Curiosity[] = [
  {
    id: "ship-of-theseus",
    title: "一艘船的木板全换过了，它还是原来那艘船吗？",
    detail:
      "普鲁塔克说，雅典人保存着英雄忒修斯的船，哪块木板烂了就换一块新的。日子久了，哲学家开始争论它是不是原来那艘。十七世纪，霍布斯又加了一道难题：如果有人把换下的旧木板收集起来，照原样拼成一艘船，现在有两艘了，哪一艘才是忒修斯的船？",
    source: "普鲁塔克《忒修斯传》23；斯坦福哲学百科 Material Constitution",
    tags: ["同一性", "悖论"],
    url: "/philosophy/experiments/ship-of-theseus",
  },
  {
    id: "trolley-problem-origin",
    title: "“电车难题”，最早出现在一篇谈堕胎的论文里",
    detail:
      "1967 年，英国哲学家菲利帕·富特想弄清楚一件事：故意伤害一个人，和预见到有人会受伤却仍然去做，有没有区别？她举了一个例子：电车刹不住，司机只能选择撞五个人，或者转向撞一个人。几年后，美国哲学家汤姆森改动了情节，并给它取了“电车难题”这个名字。",
    source:
      "Foot, “The Problem of Abortion and the Doctrine of the Double Effect”, Oxford Review 5 (1967); Thomson, “Killing, Letting Die, and the Trolley Problem”, The Monist 59 (1976)",
    tags: ["电车难题", "伦理学"],
    url: "/philosophy/experiments/trolley-problem",
  },
  {
    id: "wittgenstein-one-book",
    title: "维特根斯坦的第二部名著，在他去世后才出版",
    detail:
      "他的《逻辑哲学论》1921 年发表，只有几十页。他以为主要问题都解决了，便离开大学，去奥地利的山村教小学。后来他发现自己错了，重新思考语言怎样在生活中使用，反复修改书稿十几年，一直不满意。1951 年他去世，两年后，《哲学研究》才由学生和朋友整理出版。",
    source: "维特根斯坦《哲学研究》序言；斯坦福哲学百科 Ludwig Wittgenstein",
    tags: ["维特根斯坦", "语言"],
    url: "/philosophy/thinkers/wittgenstein",
  },
  {
    id: "plato-real-name-wrestler",
    title: "“柏拉图”是摔跤教练起的外号吗？多半不是",
    detail:
      "古代传记说，他本名阿里斯托克勒斯，因为肩膀宽，教练叫他“柏拉图”，意思接近“宽”。这本传记写于他去世五百多年以后，同时还列出了别的解释，比如额头宽、文风宽广。现代学者查到，当时雅典有不少人就叫这个名字，所以它很可能本来就是他的真名。",
    source:
      "Diogenes Laertius, Lives of the Eminent Philosophers III.4; Waterfield, Plato of Athens (Oxford University Press, 2023)",
    tags: ["柏拉图", "古希腊"],
    url: "/philosophy/thinkers/plato",
  },
  {
    id: "descartes-cogito-french-first",
    title: "“我思故我在”最早是用法语写出来的",
    detail:
      "1637 年，学者大多用拉丁语写书，笛卡尔却用法语出版《谈谈方法》，希望没上过大学的人也能读。书里写着“je pense, donc je suis”。人们熟悉的拉丁语“cogito, ergo sum”，到 1644 年的《哲学原理》里才出现。他的意思是：什么都可以怀疑，但是正在怀疑的我一定存在。",
    source: "Descartes, Discours de la méthode (1637)",
    tags: ["笛卡尔", "认识论"],
    url: "/philosophy/thinkers/descartes",
  },
  {
    id: "socrates-never-wrote",
    title: "苏格拉底没有留下一本书，我们怎样认识他？",
    detail:
      "他每天在雅典的街上找人谈话，却没有著作传下来。我们读到的苏格拉底，主要来自学生柏拉图和色诺芬的描写，而两人写出的他并不一样。喜剧作家阿里斯托芬还把他写成一个骗人的怪老师。柏拉图说，他在狱中等待处死时，倒是把伊索寓言改写成了诗，可惜也没有留下来。",
    source: "柏拉图《斐多篇》60d–61b；色诺芬《回忆苏格拉底》；阿里斯托芬《云》",
    tags: ["苏格拉底", "古希腊"],
    url: "/philosophy/thinkers/socrates",
  },
  {
    id: "kant-never-left-hometown",
    title: "康德一生没有离开过东普鲁士",
    detail:
      "康德出生在哥尼斯堡，也在那里教书和去世。年轻时他去乡下当过几年家庭教师，最远的地方离城一百多公里。他却喜欢读游记，还开了几十年地理课，能把没见过的伦敦大桥讲得很清楚。关于他散步准得能让邻居对表的故事，说的是他中年以后的样子，年轻时他爱打牌和聚会。",
    source: "Kuehn, Kant: A Biography (2001)",
    tags: ["康德", "德国哲学"],
    url: "/philosophy/thinkers/kant",
  },
  {
    id: "nietzsche-god-is-dead-misread",
    title: "尼采笔下喊出“上帝死了”的，是一个疯子",
    detail:
      "在 1882 年的《快乐的科学》里，一个疯子大白天提着灯笼跑进市场，说他在寻找上帝。旁边不信教的人都嘲笑他。他说：“我们杀死了他。”尼采自己也不信上帝，但他更关心后面的问题：欧洲人的是非标准一直靠宗教支撑，如果大家不再相信，这些标准还能靠什么站住？",
    source: "Nietzsche, Die fröhliche Wissenschaft (1882)",
    tags: ["尼采", "道德哲学"],
    url: "/philosophy/thinkers/nietzsche",
  },
  {
    id: "pythagoras-bean-cult",
    title: "毕达哥拉斯的学生，不许吃蚕豆",
    detail:
      "毕达哥拉斯在意大利南部带领一群追随者过集体生活。古代作家记下他们的许多规矩：不吃蚕豆，不碰白公鸡，新来的人要先沉默五年。为什么不吃蚕豆，说法很多，有人说和灵魂有关。还有人说，他被追杀时不肯踏进豆田，因此丧命。这些故事都写于他死后几百年，未必可靠。",
    source: "Diogenes Laertius, Lives of the Eminent Philosophers VIII",
    tags: ["毕达哥拉斯", "古希腊"],
    url: "/philosophy/thinkers/pythagoras",
  },
  {
    id: "jeremy-bentham-auto-icon",
    title: "哲学家边沁把自己的遗体做成了展品",
    detail:
      "边沁 1832 年去世，遗嘱要求先把遗体交给医学生解剖，再把骨骼穿上他的衣服，坐在椅子上展出。他的头没有保存好，所以换成了蜡像。今天在伦敦大学学院还能看到他。传说他照常出席学校会议，被记作“出席但不投票”，其实学校只在 2013 年的一次会议上请他到过场。",
    source: "UCL Museums & Collections, Auto-icon documentation",
    tags: ["边沁", "功利主义"],
    url: "/philosophy/thinkers/bentham",
  },
  {
    id: "spinoza-excommunication",
    title: "斯宾诺莎 23 岁被逐出社区，没有人写明原因",
    detail:
      "1656 年，阿姆斯特丹的犹太社区宣布开除斯宾诺莎，用了一长串诅咒，还禁止任何人同他说话、读他写的东西。文件只提到“可憎的异端”和“骇人的行为”，没有说明具体是什么。当时他还没有发表过任何著作。后来他靠磨镜片维持生活，继续写作，再也没有回去。",
    source: 'NEH, "Why Spinoza Was Excommunicated" (2012)',
    tags: ["斯宾诺莎", "17世纪"],
    url: "/philosophy/thinkers/spinoza",
  },
  {
    id: "john-stuart-mill-prodigy",
    title: "密尔三岁学希腊文，二十岁时却陷入了绝望",
    detail:
      "父亲亲自教他，不送他上学，也不让他和同龄孩子玩。他三岁学希腊文，八岁学拉丁文，十几岁读完许多经典。二十岁那年，他问自己：如果追求的目标全部实现，我会快乐吗？答案是不会，于是消沉了好几个月。后来他读华兹华斯的诗，才发现只训练头脑、不培养感情是不够的。",
    source: "J.S. Mill, Autobiography (1873)",
    tags: ["密尔", "功利主义"],
    url: "/philosophy/thinkers/mill",
  },
  {
    id: "simone-de-beauvoir-becomes-woman",
    title: "《第二性》一周卖出两万册，后来成了教廷禁书",
    detail:
      "1949 年，波伏瓦在书中写道，女人不是天生的，是后来变成的。她的意思是，生来的身体不会决定一个人该怎样生活，“女人应该怎样”是家庭、学校和社会慢慢教出来的。第一卷在法国出版后，一周卖出约两万册，也引来许多谩骂。1956 年，梵蒂冈把它列入禁书目录。",
    source: "de Beauvoir, Le Deuxième Sexe (1949)",
    tags: ["波伏瓦", "女性主义"],
    url: "/philosophy/thinkers/simone-de-beauvoir",
  },
  {
    id: "diogenes-barrel-alexander",
    title: "亚历山大问他想要什么，他说：别挡住我的太阳",
    detail:
      "哲学家第欧根尼认为，人需要的东西很少。他住在一只大陶瓮里，看见孩子用手捧水喝，就把自己的杯子也扔了。据说亚历山大来看他，答应满足他一个愿望，他只请国王让开一点，别挡住阳光。这件事最早的记载写于几百年以后，真假已经无法查清。",
    source:
      "Diogenes Laertius, Lives of the Eminent Philosophers VI; Plutarch, Life of Alexander 14",
    tags: ["第欧根尼", "犬儒主义"],
    url: "/philosophy/schools/cynicism",
  },
  {
    id: "hegel-one-student-misunderstood",
    title: "“只有一个人懂我，他也没懂”，黑格尔真的说过吗？",
    detail:
      "据说黑格尔临终时说，只有一个人理解他，接着又补充，那个人也没有理解。目前找到的最早记录，是诗人海涅在 1834 年写下的，那时黑格尔已经去世三年，为他写传记的学者平卡德认为这是编出来的。故事流传很广，大概因为许多读者翻开他的书，都有同样的感受。",
    source:
      "Heine, Zur Geschichte der Religion und Philosophie in Deutschland (1834); Pinkard, Hegel: A Biography (Cambridge University Press, 2000)",
    tags: ["黑格尔", "德国唯心主义"],
    url: "/philosophy/thinkers/hegel",
  },
  {
    id: "zhuangzi-butterfly-dream",
    title: "庄子梦见自己变成蝴蝶，醒来后分不清谁在做梦",
    detail:
      "两千三百年前的《庄子》写道，庄周梦见自己是一只蝴蝶，飞得很快活，完全不知道自己是庄周。忽然醒来，他想：是庄周梦见了蝴蝶，还是蝴蝶正梦见自己是庄周？约两千年后，笛卡尔也问过，怎样证明自己现在没有做梦。笛卡尔要找到确定的答案，庄子却让两种可能都留着。",
    source: "《庄子·齐物论》，约公元前 4 世纪",
    tags: ["庄子", "道家"],
    url: "/philosophy/thinkers/zhuangzi",
  },
  {
    id: "hannah-arendt-banality-of-evil",
    title: "阿伦特去看纳粹受审，发现他满口都是套话",
    detail:
      "1961 年，艾希曼在耶路撒冷受审，他曾负责把几百万犹太人运往集中营。旁听的阿伦特觉得，他不像魔鬼，倒像一个只会重复官话、从不想想别人处境的人。她把这称为“恶的平庸”，同时认为他应当受罚。后来有历史学家查阅他的录音和笔记，认为他其实是坚定的纳粹信徒。",
    source: "Arendt, Eichmann in Jerusalem (1963); Stangneth, Eichmann Before Jerusalem (2014)",
    tags: ["阿伦特", "政治哲学"],
    url: "/philosophy/thinkers/hannah-arendt",
  },
  {
    id: "aristotle-womens-teeth",
    title: "亚里士多德写道，男人的牙齿比女人多",
    detail:
      "他在《动物志》里说，人、绵羊、山羊和猪，都是雄性的牙齿更多，至于其他动物，还没有观察过。正常成年男女的恒牙都是 32 颗。罗素因此取笑他：结过两次婚，却没想到请妻子张开嘴数一数。有学者猜测，他也许真的数过几个人，只是当时的人常常缺牙，数得太少就会得出错误结论。",
    source:
      "Bertrand Russell, The Impact of Science on Society (1952); Aristotle, History of Animals",
    tags: ["亚里士多德", "哲学史"],
    url: "/philosophy/thinkers/aristotle",
  },
  {
    id: "pascal-wager",
    title: "帕斯卡用掷硬币的算法，劝人相信上帝",
    detail:
      "十七世纪，数学家帕斯卡把信仰比作打赌：信了，上帝若存在，就赢得永远的幸福，若不存在，损失也有限。所以只要有一点可能，就值得押上去。这是用“赢多少乘以机会多大”来做决定的早期例子。反对者问：世上有许多宗教，该押哪一个？为了好处而信，又算不算真信？",
    source: "Pascal, Pensées (约 1670 年遗稿出版)",
    tags: ["帕斯卡", "宗教哲学"],
    url: "/philosophy/experiments/pascals-wager",
  },
  {
    id: "foucault-ship-of-fools",
    title: "中世纪真的有载满疯人的船吗？",
    detail:
      "1961 年，福柯在书中写道，中世纪的城市把精神失常的人交给船夫，让“愚人船”载着他们四处漂流。后来的历史学家去查档案，只找到个别病人被送上船遣返回乡的记录，没有找到成群漂流的船。“愚人船”主要出自 1494 年的一部讽刺诗和当时的绘画。",
    source:
      "Foucault, Folie et déraison (1961); Midelfort, “Madness and Civilization in Early Modern Europe” (1980); Brant, Das Narrenschiff (1494)",
    tags: ["福柯", "权力与知识"],
    url: "/philosophy/thinkers/foucault",
  },
  {
    id: "molyneux-first-sight",
    title: "天生失明的人恢复视力，能认出摸过的方块吗？",
    detail:
      "1688 年，莫利纽克斯写信问洛克：一个盲人用手能分清方块和圆球，如果忽然看见了，光用眼睛能分清吗？2011 年，研究者在印度测试了五名刚做完手术、第一次看清东西的孩子和少年。起初，他们看着刚摸过的物体，几乎只能靠猜。不过几天到几周以后，就进步得很快。",
    source:
      "Held et al., “The Newly Sighted Fail to Match Seen with Felt”, Nature Neuroscience 14 (2011): 551–553",
    tags: ["莫利纽克斯问题", "感知", "视觉"],
    url: "/philosophy/experiments/molyneux-problem",
  },
  {
    id: "buridans-donkey-not-by-buridan",
    title: "饿死在两堆草中间的驴，不是布里丹写的",
    detail:
      "一头驴站在两堆一样远、一样好的草中间，找不到理由先吃哪一堆，结果饿死了。这个故事叫“布里丹之驴”，可是十四世纪哲学家布里丹现存的著作里没有这头驴。他只说过，拿不准时可以先不决定。人们猜想，是反对他的人编了故事来笑话他。",
    source: "Zupko, “John Buridan”, Stanford Encyclopedia of Philosophy",
    tags: ["布里丹之驴", "选择", "理性"],
    url: "/philosophy/experiments/buridans-donkey",
  },
  {
    id: "thales-rented-olive-presses",
    title: "为了证明哲学家也会赚钱，他租下了所有榨油机",
    detail:
      "有人笑话古希腊的泰勒斯，说他那么穷，可见哲学没有用。据亚里士多德记载，泰勒斯看天象，料到第二年橄榄会丰收，便在冬天用很少的定金租下当地所有的榨油机。收获季节大家都急着用，他就按自己定的价钱转租出去，赚了一大笔。亚里士多德也怀疑，这个故事是别人加到他身上的。",
    source: "Aristotle, Politics I.11, 1259a",
    tags: ["泰勒斯", "古希腊", "垄断"],
    url: "/philosophy/thinkers/thales",
  },
];
