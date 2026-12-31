import type { Curiosity } from "@/lib/curiosities";

export const LIFE_SCIENCE_CURIOSITIES: Curiosity[] = [
  {
    id: "green-alga-light-switch-for-neurons",
    title: "一种会游泳的绿藻，给了脑科学家一只开关",
    detail:
      "衣藻只有一个细胞，却会朝着光游泳。它身上有一种蛋白质，光一照就打开小孔，只要五千分之一秒。科学家把它的基因放进老鼠的神经细胞，用蓝光就能让细胞放电，甚至叫醒睡着的老鼠。这种办法叫光遗传学，得到了 2026 年的诺贝尔生理学或医学奖。",
    source: "Nobel Prize in Physiology or Medicine 2026: Popular information, NobelPrize.org",
    tags: ["光遗传学", "绿藻"],
    url: "/life-science/frontier/optogenetics-switching-neurons-with-light",
  },
  {
    id: "octopus-three-hearts",
    title: "章鱼有三颗心脏，血是蓝色的",
    detail:
      "两颗心脏把血送进鳃，第三颗再把吸满氧气的血送往全身。人的血靠含铁的蛋白运氧，所以发红；章鱼用的是含铜的蛋白，所以发蓝。它约有五亿个神经元，其中约三分之二长在八条腕里，腕即使切断了与大脑的联系，也能做一些简单的抓取动作。",
    source:
      "Hochner, “An Embodied View of Octopus Neurobiology”, Current Biology 22 (2012): R887–R892",
    tags: ["章鱼", "神经系统"],
    url: "/life-science/species/octopus",
  },
  {
    id: "tardigrade-survival",
    title: "水熊虫去过太空，回来还能活",
    detail:
      "水熊虫长不到一毫米。环境变干时，它会缩成小桶的形状，几乎停止一切生命活动。2007 年，欧洲的卫星把干燥的水熊虫带进太空，直接暴露在真空里，回到地球后许多还能恢复并产卵。不过，同时受到强烈太阳紫外线照射的，绝大多数都没有活下来。",
    source: "Jönsson et al., Current Biology 18 (2008): R729–R731",
    tags: ["水熊虫", "极端生命"],
    url: "/life-science/species/tardigrade",
  },
  {
    id: "microbiome-cells",
    title: "你身上的细菌，和你自己的细胞差不多一样多",
    detail:
      "过去常说人体里的细菌是人体细胞的十倍。2016 年，三位研究者重新计算，一个成年男子约有 38 万亿个细菌和 30 万亿个人体细胞，比例接近 1.3 比 1。细菌很小，全部加起来只有约 0.2 公斤，多数住在大肠里，帮助分解我们消化不了的食物。",
    source: "Sender, Fuchs & Milo, PLoS Biology 14 (2016): e1002533",
    tags: ["微生物组"],
    url: "/medicine/concepts/microbiome-and-health",
  },
  {
    id: "slime-mold-tokyo-rail",
    title: "没有大脑的黏菌，铺出了像东京铁路的网络",
    detail:
      "2010 年，日本研究者在平板上放了 36 块食物，位置对应东京周围的城市，再让黏菌从“东京”向外生长。一天左右，它长成一张管道网：养分流得多的管道变粗，流得少的消失。计算表明，这张网的总长度、效率和抗故障能力，都与真实的铁路网差不多。",
    source: "Tero et al., Science 327 (2010): 439–442",
    tags: ["黏菌", "生物智能", "网络优化"],
    url: "/life-science/species/slime-mould",
  },
  {
    id: "naked-mole-rat-cancer",
    title: "裸鼹鼠能活三四十年，还很少得癌症",
    detail:
      "裸鼹鼠和老鼠差不多大，老鼠一般只活两三年。它的细胞之间有一种特别长的透明质酸分子，2013 年的研究认为这有助于防止癌症。2023 年，研究者把制造它的基因转给小鼠，小鼠的寿命中位数延长了约 4.4%。裸鼹鼠也会得癌，只是报告过的病例很少。",
    source: "Tian et al., Nature 499 (2013): 346–349; Zhang et al., Nature 621 (2023): 196–205",
    tags: ["裸鼹鼠", "抗癌", "长寿"],
    url: "/life-science/species/naked-mole-rat",
  },
  {
    id: "mantis-shrimp-vision",
    title: "螳螂虾有 12 种感色细胞，辨色却不如人",
    detail:
      "人眼靠 3 种感色细胞分辨颜色，有些螳螂虾有 12 种。2014 年，研究者训练它们根据颜色找食物，结果两种颜色稍微接近一点，它们就分不清了，而人能轻松分开。一种解释是，它不必仔细比较各种信号，只要扫一眼就能快速认出大致是什么颜色。",
    source: "Thoen et al., Science 343 (2014): 411–413",
    tags: ["螳螂虾", "视觉", "感知"],
    url: "/life-science/knowledge-base/进化专题--眼睛的进化",
  },
  {
    id: "crow-compound-tools",
    title: "有的乌鸦会把几段短管接成长工具",
    detail:
      "2018 年，研究者给八只新喀里多尼亚乌鸦几段能够互相插接的短管，每一段都太短，够不到箱子里的食物。没有人教，其中四只就把两段接在一起，推出了食物。一只叫“芒果”的乌鸦还接出了三段和四段的工具。人类的孩子通常要到几岁以后才会这样做。",
    source: "von Bayern et al., Scientific Reports 8 (2018): 15676",
    tags: ["乌鸦", "工具使用", "动物智能"],
    url: "/life-science/knowledge-base/进化专题--动物行为与本能",
  },
  {
    id: "electric-eel-860v",
    title: "电鳗能放出 860 伏的电",
    detail:
      "2019 年，科学家发现过去所说的“电鳗”其实有三个物种，其中一种放电达到 860 伏，是动物里测到的最高值。它身体的大部分都是发电器官，数千个细胞像电池一样串联起来，每个只产生约十分之一伏。弱电用来探路，强电用来让猎物的肌肉失去控制。",
    source: "de Santana et al., Nature Communications 10 (2019): 4000",
    tags: ["电鳗", "生物电", "鱼类"],
  },
  {
    id: "planaria-memory-headless",
    title: "涡虫换了新的头，似乎还记得以前学过的事",
    detail:
      "涡虫被切掉头以后，约两周能长出新的头和脑。2013 年，研究者先让一批涡虫习惯在粗糙的底面上找食物，再切掉头。等新头长好，只要稍微复习一次，它们就比没训练过的涡虫更快去吃东西。记忆可能有一部分留在身体里，但具体怎样保存，还不清楚。",
    source: "Shomrat & Levin, Journal of Experimental Biology 216 (2013): 3799–3810",
    tags: ["扁形虫", "记忆", "再生"],
  },
  {
    id: "mycorrhizal-network",
    title: "树木会通过地下的真菌传递养分吗？",
    detail:
      "许多树根上长着真菌，真菌提供水和矿物质，树木用糖作交换。1997 年的野外实验发现，碳可以从一棵树转移到另一棵。于是有了“大树照顾小树”的说法。2023 年，三位研究者重新检查证据，认为森林里这种转移有多少、对幼苗有没有好处，现在还说不准。",
    source:
      "Simard et al., Nature 388 (1997): 579–582; Karst, Jones & Hoeksema, Nature Ecology & Evolution 7 (2023): 501–511",
    tags: ["菌根", "森林", "植物"],
    url: "/life-science/species/mycorrhiza",
  },
  {
    id: "gut-serotonin",
    title: "身体里的血清素，约九成来自肠道",
    detail:
      "血清素常被称为“快乐激素”，人们以为它主要在大脑里。实际上，约 90% 由肠壁上的细胞制造，用来调节肠道蠕动和血液凝固。2015 年的小鼠实验发现，一些肠道细菌会促使肠壁多制造它。肠道里的血清素很难直接进入大脑，大脑用的那一份由自己制造。",
    source: "Yano et al., Cell 161 (2015): 264–276",
    tags: ["肠脑轴", "微生物组", "血清素"],
    url: "/medicine/concepts/microbiome-and-health",
  },
  {
    id: "elephant-mirror-self",
    title: "一头大象认出了镜子里的自己",
    detail:
      "2006 年，研究者在纽约的动物园里给三头亚洲象装了一面大镜子，并在它们额头上画了一个只有照镜子才能看见的记号。其中一头名叫“快乐”的象，对着镜子反复用鼻子去摸那个记号，另外两头没有。能通过这种测试的动物不多，还包括黑猩猩、海豚和喜鹊。",
    source: "Plotnik, de Waal & Reiss, PNAS 103 (2006): 17053–17057",
    tags: ["大象", "自我意识", "动物认知"],
  },
  {
    id: "immortal-jellyfish",
    title: "有一种水母，长大后还能变回小时候",
    detail:
      "灯塔水母受伤或挨饿时，成年的个体会缩成一团，固定在海底，重新变成幼年时的水螅体，然后再长出新的水母。这时，已经定型的细胞会改变成另一种细胞。从道理上说，它可以一再重来，所以有人叫它“不死水母”。但它照样会被吃掉，也会生病死去。",
    source: "Piraino et al., Biological Bulletin 190 (1996): 302–312",
    tags: ["水母", "不老", "转分化"],
    url: "/life-science/species/immortal-jellyfish",
  },
  {
    id: "bone-living-organ",
    title: "成年人的骨头，约十年差不多换新一遍",
    detail:
      "骨头是活的。一种细胞不断拆掉旧骨，另一种细胞在原处填上新骨，成年人每年约更换十分之一。运动会让受力的地方变得更结实，长期卧床或太空飞行则会让骨头变弱。骨细胞还分泌激素，告诉肾脏该排出多少磷。",
    source:
      "U.S. Surgeon General, Bone Health and Osteoporosis: A Report of the Surgeon General (2004)",
    tags: ["骨骼", "内分泌", "骨重塑"],
    url: "/medicine/concepts/musculoskeletal-system",
  },
  {
    id: "salamander-limb-regrowth",
    title: "蝾螈断了腿，能长出一条完整的新腿",
    detail:
      "人受伤以后，伤口常常结疤。蝾螈断肢后，断口附近的细胞会退回较年轻的状态，聚成一团，再重新长出骨头、肌肉、神经和血管，大小也合适。在四足动物里，成年以后还能完整长回四肢的只有蝾螈这一类。美西螈还能修复脊髓和部分心脏。",
    source:
      "Tanaka, “The Molecular and Cellular Choreography of Appendage Regeneration”, Cell 165 (2016): 1598–1608",
    tags: ["蝾螈", "再生", "脊椎动物"],
    url: "/life-science/species/axolotl",
  },
  {
    id: "trees-measure-time",
    title: "菊花靠计算黑夜的长短，决定何时开花",
    detail:
      "秋天夜晚变长，菊花就开始开花。实验表明，关键在于连续的黑暗有多久：半夜只要开一小会儿灯，把长夜打断，它就不开花。叶子里的光敏色素能感到有没有光，体内的生物钟负责计时。花农用这个办法控制花期，让菊花在一年中的任何时候上市。",
    source: "Higuchi et al., Proceedings of the National Academy of Sciences 110 (2013)",
    tags: ["植物", "生理钟", "开花"],
    url: "/life-science/knowledge-base/植物生物学--chrysanthemums-count-from-dusk",
  },
  {
    id: "shark-electroreception",
    title: "鲨鱼能感到埋在沙里的鱼发出的微弱电场",
    detail:
      "1971 年，卡尔迈恩把一条比目鱼藏进沙里，罩上只透电、不透气味的琼脂，鲨鱼仍准确地冲过去。再盖一层不导电的塑料薄膜，鲨鱼就找不到了。换成两根通着微弱电流的电极，它又扑上去咬。鲨鱼的鼻子周围布满小孔，里面的胶状物质连着感电的细胞。",
    source:
      "Kalmijn, “The Electric Sense of Sharks and Rays”, Journal of Experimental Biology 55 (1971): 371–383",
    tags: ["鲨鱼", "电感知", "感官"],
  },
  {
    id: "coral-spawning-synchrony",
    title: "一百多种珊瑚，在同几个夜晚一起产卵",
    detail:
      "每年春末，满月过后的几个夜晚，澳大利亚大堡礁的珊瑚会同时放出卵子和精子，海面像下了一场倒着飘的雪。后来的记录里，参加的珊瑚超过一百种。珊瑚没有眼睛，却有能感受蓝光的蛋白质，可以察觉月光的变化。大家同时产卵，卵子更容易遇到精子。",
    source:
      "Harrison et al., Science 223 (1984): 1186–1189; Levy et al., Science 318 (2007): 467–470",
    tags: ["珊瑚", "繁殖", "同步"],
    url: "/life-science/species/coral",
  },
  {
    id: "frigatebirds-sleep-on-the-wing",
    title: "军舰鸟能一边飞行，一边睡觉",
    detail:
      "2016 年，研究者给大军舰鸟戴上小型脑电记录仪，跟踪它们在海上连续多天的飞行。鸟确实会在空中睡着，有时半边大脑睡、半边醒着，有时两边都睡，每次只有几秒。加起来，一天平均只睡约 42 分钟；回到陆地后，一天要睡 12 个多小时。",
    source: "Rattenborg et al., Nature Communications 7 (2016): 12468",
    tags: ["军舰鸟", "睡眠", "飞行"],
    url: "/life-science/knowledge-base/生理学--how-frigatebirds-sleep-while-flying",
  },
  {
    id: "desert-ants-on-stilts",
    title: "给蚂蚁装上高跷，它就走过了家门",
    detail:
      "沙漠蚂蚁找到食物后能直接走回家。2006 年，研究者在离巢十米的地方，给一些蚂蚁的腿粘上猪鬃做的高跷。回程时步子变大，它们走到约十五米才开始找家门；腿被剪短的则走得太近。这说明蚂蚁会记住自己走了多少步。",
    source:
      "Wittlinger, Wehner & Wolf, “The Ant Odometer: Stepping on Stilts and Stumps”, Science 312 (2006): 1965–1967",
    tags: ["蚂蚁", "导航", "行为实验"],
    url: "/life-science/knowledge-base/进化专题--desert-ant-distance-on-stilts",
  },
  {
    id: "wood-frogs-freeze-and-thaw",
    title: "有一种青蛙，冬天冻成冰块，春天再醒来",
    detail:
      "北美林蛙在落叶下过冬时，身体里大量的水会结冰，心跳和呼吸都停止。肝脏在结冰时迅速放出葡萄糖，帮助细胞留住水分，不被冻坏。2013 年的研究显示，阿拉斯加的林蛙有些能挺过零下 16 度，也有些在零下 4 度冻了两个月后仍能恢复。",
    source: "Costanzo et al., Journal of Experimental Biology 216 (2013): 3461–3473",
    tags: ["林蛙", "越冬", "冻结"],
    url: "/life-science/knowledge-base/生理学--how-wood-frogs-survive-partial-freezing",
  },
  {
    id: "zavodovski-penguins-lost-title",
    title: "世界最大的企鹅聚居地，十四年里少了五十多万只",
    detail:
      "南大西洋的扎沃多夫斯基岛是一座火山岛，曾经住着世界上最多的企鹅。2011 到 2025 年，岛上的帽带企鹅占用的巢少了 63%。2016 年火山喷发过，但研究者认为主要原因不是它，而是海水变暖后，企鹅吃的磷虾向南移走了。这个“最大”的称号，已经转给南极罗斯海边的一处阿德利企鹅聚居地。",
    source: "Ratcliffe et al., Current Biology (2026); British Antarctic Survey (7 October 2026)",
    tags: ["企鹅", "磷虾", "南极"],
    url: "/life-science/knowledge-base/生态学--极地生态",
  },
  {
    id: "veronika-the-cow-uses-a-brush",
    title: "奥地利有一头牛，会用刷子给自己挠痒",
    detail:
      "宠物牛薇罗妮卡会用舌头卷起一把长柄刷，再用牙齿咬住。她多半用带毛的一头刷后背，碰到肚皮和乳房这些柔软的地方，就换成光滑的木柄。2026 年发表的研究说，除了灵长类，以前没有见过哪种哺乳动物这样使用同一件工具的两头。",
    source:
      "Osuna-Mascaró & Auersperg, “Flexible use of a multi-purpose tool by a cow”, Current Biology 36 (2026): R44–R45",
    tags: ["牛", "工具", "动物行为"],
    url: "/life-science/knowledge-base/进化专题--动物行为与本能",
  },
  {
    id: "mouse-cloned-for-58-generations",
    title: "把克隆鼠再克隆，做到第 58 代就停了",
    detail:
      "日本科学家从一只小鼠出发，每次都用上一代克隆鼠的细胞做下一代，做了二十年，得到一千二百多只。从第 27 代起，出生率开始下降，第 58 代生下来第二天就都死了。原因是每一代都会增加新的突变。有性生殖能淘汰一部分有害的突变，克隆却做不到。",
    source:
      "Wakayama et al., “Limitations of serial cloning in mammals”, Nature Communications 17 (2026): 2495",
    tags: ["克隆", "小鼠", "突变"],
    url: "/life-science/knowledge-base/生物技术--克隆技术",
  },
  {
    id: "bolivian-tiger-cat-new-species",
    title: "2026 年，科学家认出了一种新的野猫",
    detail:
      "玻利维亚一户人家养了一只带斑点的小猫，后来发现它是野生的，便送到了动物救助站。那里的生物学家觉得它与众不同。比较 38 只野猫的完整基因组以后，研究者认为它属于一个没有命名过的物种，与近亲大约在 140 万年前分开。当地人其实早就认识这种猫。",
    source:
      "Lescroart et al., “Phylogenomics and museomics reveal five distinct species of tiger cats in South America”, Current Biology 36 (2026): 5027–5041",
    tags: ["小斑虎猫", "新物种", "基因组"],
    url: "/life-science/knowledge-base/进化机制--物种形成",
  },
  {
    id: "puppy-buried-with-people",
    title: "一万四千年前，有人照顾过一只生病的小狗",
    detail:
      "德国波恩附近的古墓里，一男一女与一只小狗葬在一起。它的牙齿显示，它几个月大时多次得过重病，没有人照料，几个星期都活不过去。它还不能打猎，也不能看门，却有人一次次把它救了回来。",
    source:
      "Janssens et al., “A New Look at an Old Dog: Bonn-Oberkassel Reconsidered”, Journal of Archaeological Science 92 (2018)",
    tags: ["狗", "驯化", "考古"],
    url: "/life-science/species/domestic-dog",
  },
  {
    id: "panda-thumb-is-a-wrist-bone",
    title: "熊猫的“拇指”，其实是一块手腕的骨头",
    detail:
      "熊猫握竹子时好像有一根大拇指。数一数，真正的五根手指都并排朝前，那根“拇指”是手腕上一块长大了的小骨头。进化不会重新画图纸，只能修改手边现有的东西。云南出土的化石说明，六百多万年前的熊猫祖先就已经有了它，那时还更长一些。",
    source: "Wang et al., “Earliest giant panda false thumb”, Scientific Reports 12 (2022): 10538",
    tags: ["大熊猫", "进化", "骨头"],
    url: "/life-science/species/giant-panda",
  },
  {
    id: "crows-remember-a-mask",
    title: "乌鸦记住了一张面具，十几年没有忘",
    detail:
      "2006 年，西雅图的研究者戴着面具抓了七只乌鸦，套上脚环又放走。以后，只要有人戴着这张面具走过，乌鸦就聚过来大叫。几年里叫的乌鸦越来越多，其中大多数从来没有被抓过，是跟父母和邻居学来的。换一张别的面具，它们毫不理会。",
    source:
      "Cornell, Marzluff & Pecoraro, “Social learning spreads knowledge about dangerous humans among American crows”, Proceedings of the Royal Society B 279 (2012): 499–508",
    tags: ["乌鸦", "记忆", "学习"],
    url: "/life-science/species/crow",
  },
];
