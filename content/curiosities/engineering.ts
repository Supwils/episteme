import type { Curiosity } from "@/lib/curiosities";

export const ENGINEERING_CURIOSITIES: Curiosity[] = [
  {
    id: "citicorp-secret-night-weld",
    title: "59 层大楼有隐患，焊工每晚悄悄进去加固",
    detail:
      "1978 年，纽约花旗中心刚建成一年，设计师勒梅苏里尔重新计算后认为，斜着吹来的强风可能把它吹倒，因为施工时用螺栓代替了焊接。工人在夜里焊上厚钢板，对外只说是普通加强，公众到 1995 年才知道。后来美国标准局的研究者重算，认为斜风并不比正面的风更危险。",
    source:
      "Morgenstern, “The Fifty-Nine-Story Crisis”, The New Yorker (29 May 1995); Park, Duthinh, Simiu & Yeo, Journal of Structural Engineering (2019)",
    tags: ["花旗中心", "近失", "工程伦理"],
    url: "/engineering/frontiers/citicorp-center-lemessurier",
  },
  {
    id: "hyatt-walkway-one-change-doubled-load",
    title: "一根长杆改成两根短杆，走廊塌了",
    detail:
      "1981 年，美国堪萨斯城一家酒店的两层悬空走廊倒塌，114 人死亡。原来的设计是用长杆从屋顶穿过上面一层，再吊住下面一层。施工时为了方便，改成两段：下层走廊改挂在上层走廊上。于是，上层的接头要承受两层的重量，大约增加了一倍，而它本来就不够结实。",
    source:
      "Marshall et al., Investigation of the Kansas City Hyatt Regency Walkways Collapse, NBSIR 82-2465 (1982)",
    tags: ["凯悦走廊", "连接", "失效"],
    url: "/engineering/frontiers/hyatt-regency-walkway-collapse",
  },
  {
    id: "tacoma-narrows-not-resonance",
    title: "塔科马大桥被风扭断，课本讲错了原因",
    detail:
      "1940 年，美国塔科马海峡大桥在约每秒 19 米的风里扭来扭去，最后断裂。许多物理课本说，这是风的节奏正好和桥的节奏一样，像推秋千，叫共振。1991 年，两位研究者指出，当时风的节奏对不上。真实的原因叫颤振：桥一扭动，就改变了周围的气流，气流又推它扭得更厉害。",
    source:
      "Billah & Scanlan, “Resonance, Tacoma Narrows bridge failure, and undergraduate physics textbooks”, American Journal of Physics 59 (1991)",
    tags: ["塔科马", "颤振", "教科书"],
    url: "/engineering/frontiers/tacoma-narrows-and-the-textbook-error",
  },
  {
    id: "quebec-bridge-bent-chord-ignored",
    title: "钢梁已经弯了，桥却还在往前修",
    detail:
      "1907 年，加拿大魁北克桥正在施工。工地上有人量出，下面承重的钢梁越来越弯，但大家争论它是不是出厂时就这样。总工程师在纽约，得知后要求停止加重，消息没有及时传到工地。8 月 29 日，半座桥约 15 秒内坠入河中，75 名工人遇难。调查认为，设计低估了桥自身的重量。",
    source: "Royal Commission, Quebec Bridge Inquiry Report (1908)",
    tags: ["魁北克桥", "压杆", "远程校核"],
    url: "/engineering/frontiers/quebec-bridge-1907-chord",
  },
  {
    id: "schenectady-broke-at-the-dock",
    title: "一艘新船停在平静的码头，忽然自己裂开",
    detail:
      "1943 年 1 月 16 日夜里，油轮斯克内克塔迪号刚完成试航，一声巨响后，从甲板一直裂到船底附近。当晚很冷，水面平静。那时的一些钢在低温下会变脆，焊接的地方又有小缺口。船身整体焊在一起，没有铆接的缝隙阻挡，裂纹一开始就停不下来。",
    source:
      "Board of Investigation, The Design and Methods of Construction of Welded Steel Merchant Vessels (1947)",
    tags: ["脆性断裂", "焊接船", "低温"],
    url: "/engineering/frontiers/liberty-ship-schenectady-brittle-fracture",
  },
  {
    id: "tmi-lamp-told-the-command-not-the-valve",
    title: "核电站的灯灭了，阀门却没有关上",
    detail:
      "1979 年 3 月 28 日，美国三里岛核电站的一个阀门打开后卡住，冷却水不断流走。控制室的指示灯显示“关闭”，但它只表示已经发出关闭的命令，并不检查阀门真的关了没有。操作员误以为水太多，减少了注水，结果约一半堆芯熔化。后来的核电站都要求直接显示阀门的位置。",
    source:
      "Kemeny Commission, Report of the President’s Commission on the Accident at Three Mile Island (1979)",
    tags: ["三里岛", "人因", "指示"],
    url: "/engineering/frontiers/three-mile-island-porv-indicator",
  },
  {
    id: "fail-safe-vs-fail-deadly",
    title: "好的设计，坏掉时也会停在安全的一边",
    detail:
      "火车的气刹靠气压松开，管子一旦断了，刹车会自动抱紧。许多核反应堆的控制棒用电磁铁吊着，停电时会靠重力落下，使反应停止。工程师把这叫作故障安全。不过，社会学家佩罗提醒，保护装置加得太多，系统会变得复杂，它们之间也可能互相干扰。",
    source: "Perrow, Normal Accidents: Living with High-Risk Technologies (1984)",
    tags: ["故障安全", "安全工程", "冗余"],
    url: "/engineering/frontiers/safety-engineering",
  },
  {
    id: "hartford-roof-waited-until-the-crowd-left",
    title: "五千名观众离开几小时后，体育馆的屋顶塌了",
    detail:
      "1978 年 1 月 17 日晚，约五千人在美国哈特福德市政中心看完篮球赛。第二天凌晨 4 点多，积雪的屋顶整个掉下来，当时里面没有人。雪的重量没有超过设计值。调查发现，屋顶上一些受压的杆件缺少足够的支撑，早就开始弯曲，施工时已经有人发现异常。",
    source:
      "Martin & Delatte, “Another Look at the Hartford Civic Center Coliseum Collapse”, Journal of Performance of Constructed Facilities (2001)",
    tags: ["哈特福德", "网架", "积雪"],
    url: "/engineering/frontiers/hartford-civic-center-1978",
  },
  {
    id: "zhaozhou-open-spandrel-not-semicircle",
    title: "一千四百年前的赵州桥，为什么要在两边开洞？",
    detail:
      "河北的赵州桥建于隋代，由李春主持。它的石拱跨过约 37 米，高只有约 7 米，桥面平缓，车马容易通过。大拱两边各开两个小拱，既省了石料、减轻了重量，涨大水时又能让一部分水流过去。这样的敞肩拱，比欧洲的同类石桥早了好几百年。",
    source:
      "Needham, Science and Civilisation in China, Vol. 4, Part 3 (Cambridge University Press, 1971)",
    tags: ["赵州桥", "石拱", "推力"],
    url: "/engineering/civil/bridges",
  },
  {
    id: "fermi-pile-half-watt-squash-court",
    title: "第一座核反应堆，建在大学的球场里",
    detail:
      "1942 年 12 月 2 日，费米等人在芝加哥大学看台下的一个壁球场里，用石墨砖和铀堆成一座装置。他们慢慢抽出控制棒，仪器显示中子越来越多，核反应可以自己维持下去，也可以停下来。当时的功率只有约半瓦，连一只小灯泡也点不亮。",
    source:
      "Fermi, “Experimental Production of a Divergent Chain Reaction”, American Journal of Physics 20 (1952)",
    tags: ["费米", "临界", "核电"],
    url: "/engineering/energy/nuclear-power",
  },
  {
    id: "pantheon-unreinforced-dome-still-stands",
    title: "近两千年前的混凝土圆顶，今天仍在使用",
    detail:
      "罗马万神殿的圆顶跨度约 43 米，里面没有一根钢筋，至今仍是世界上最大的无钢筋混凝土圆顶。罗马人把火山灰和石灰混在一起。圆顶下面很厚，用较重的石块；越往上越薄，用很轻的浮石，顶上还留了一个圆洞。这样，整个圆顶就没有那么重。",
    source:
      "Mark & Hutchinson, “On the Structure of the Roman Pantheon”, The Art Bulletin 68 (1986)",
    tags: ["万神殿", "混凝土", "穹顶"],
    url: "/engineering/materials/concrete-engineering",
  },
  {
    id: "otis-cut-the-rope-crystal-palace",
    title: "他站在升降台上，让人砍断了绳子",
    detail:
      "早期的升降机只能运货，因为绳子断了会摔下来。1854 年，奥的斯在纽约的展览会上站到高高的升降台上，当众叫人砍断绳子。平台只落下几英寸就停住了：绳子一松，弹簧就把卡爪推进两边的齿轨。1857 年，纽约一家商店装上了他的载客电梯，高楼才慢慢变得实用。",
    source: "Otis, U.S. Patent 31,128, “Improvement in Hoisting Apparatus” (1861)",
    tags: ["电梯", "奥的斯", "摩天楼"],
    url: "/engineering/civil/skyscrapers",
  },
  {
    id: "storage-pays-a-round-trip-tax",
    title: "把电存起来再用，大约要损失两成",
    detail:
      "电很难直接大量储存，通常要先变成别的形式：给电池充电，或者把水抽到高处，需要时再放下来发电。每变一次都会损失一些。美国能源信息署 2019 年的数据表明，大型电池平均能取回约 82% 的电，抽水蓄能约 79%。用电制造氢气再发电，损失还要大得多。",
    source:
      "U.S. Energy Information Administration, “Utility-scale batteries and pumped storage return about 80% of the electricity they store” (12 February 2021)",
    tags: ["储能", "往返效率", "电网"],
    url: "/engineering/energy/energy-storage",
  },
  {
    id: "teton-piping-not-overtopping",
    title: "水库还没装满，大坝就从里面被掏空了",
    detail:
      "1976 年 6 月 5 日早晨，美国提顿坝脚下流出浑水。不到五小时，大坝就垮了。水并没有漫过坝顶，而是钻进右岸岩石的裂缝，把坝中间挡水的细土一点点带走，洞越冲越大。这叫管涌。从此，美国修坝时更加重视检查和封堵岩石的裂缝。",
    source:
      "Independent Panel to Review Cause of Teton Dam Failure, Report to U.S. Department of the Interior and the State of Idaho (1976)",
    tags: ["提顿坝", "管涌", "坝肩"],
    url: "/engineering/frontiers/teton-dam-1976",
  },
  {
    id: "malpasset-left-abutment-walked-away",
    title: "大坝本身没有问题，垮的是旁边的山",
    detail:
      "拱坝像一张横放的弓，把水的压力传给两岸的岩石。1959 年 12 月 2 日夜里，法国马尔帕塞坝第一次接近蓄满，左岸的一大块岩石沿着看不见的裂面滑开，坝随即溃决，423 人遇难。调查发现混凝土质量合格。从此，工程师在建坝前要更仔细地研究岩石里的水和裂缝。",
    source: "Londe, “The Malpasset Dam Failure”, Engineering Geology 24 (1987)",
    tags: ["马尔帕塞", "拱坝", "坝肩"],
    url: "/engineering/frontiers/malpasset-1959",
  },
  {
    id: "vaiont-arch-stood-the-slope-did-not",
    title: "大坝几乎完好，下游的小镇却消失了",
    detail:
      "1963 年 10 月 9 日夜里，意大利瓦伊昂水库旁约 2.7 亿立方米的山体，几十秒内滑进水中。巨浪越过 262 米高的大坝，冲毁了下游的隆加罗内镇，约两千人遇难。山坡此前已经慢慢移动了三年，工程师以为调节水位就能控制它。那座坝今天仍然立在原地。",
    source:
      "Müller, “The rock slide in the Vajont valley”, Felsmechanik und Ingenieurgeologie 2 (1964)",
    tags: ["瓦伊昂", "库岸", "滑坡"],
    url: "/engineering/frontiers/vaiont-1963",
  },
  {
    id: "hubble-mirror-perfectly-wrong",
    title: "哈勃望远镜的镜子，磨得很准，形状却错了",
    detail:
      "1990 年，哈勃望远镜升空后照片模糊。原因是检查镜子的仪器里，一块透镜的位置差了约 1.3 毫米，工厂便照着错误的标准，把镜子磨得非常光滑。另外两种较简单的检查其实已经发现异常，却没有人相信。1993 年，宇航员给它装上了校正的光学部件，照片才变清楚。",
    source:
      "Allen et al., The Hubble Space Telescope Optical Systems Failure Report, NASA TM-103443 (1990)",
    tags: ["哈勃望远镜", "检验", "公差"],
    url: "/engineering/frontiers/hubble-primary-mirror-1990",
  },
  {
    id: "mars-orbiter-lost-to-mixed-units",
    title: "单位没有统一，火星探测器丢了",
    detail:
      "1999 年 9 月 23 日，美国的火星气候轨道器在准备进入轨道时失去联系。地面的一个程序用英制单位“磅力秒”输出数据，导航人员却当成公制的“牛顿秒”，两者相差约 4.45 倍。误差一路积累，探测器离火星比计划近得多。调查也批评，早有人觉得数据不对，却没有查到底。",
    source:
      "Mars Climate Orbiter Mishap Investigation Board, Phase I Report (NASA, 10 November 1999)",
    tags: ["火星", "单位", "接口"],
    url: "/engineering/frontiers/mars-climate-orbiter-1999",
  },
  {
    id: "falkirk-wheel-balances-boats",
    title: "一个大转轮，把船抬高 24 米却不太费电",
    detail:
      "苏格兰的福尔柯克轮连接两条高低不同的运河，2002 年启用。它两头各有一个装水的大槽。船开进来时，会排开和自己一样重的水，所以有没有船，两边都一样重，轮子始终平衡。转动时只需要克服摩擦，一次约用 1.5 千瓦时的电。过去，船要经过十一座船闸。",
    source: "Scottish Canals, The Falkirk Wheel",
    tags: ["福尔柯克轮", "浮力", "运河"],
    url: "/engineering/civil/falkirk-wheel-balanced-lift",
  },
  {
    id: "s-bend-water-seal",
    title: "马桶下面那段弯管，总是留着一点水",
    detail:
      "那一小截水像塞子一样，把下水道的臭气挡在外面，叫作水封。1775 年，钟表匠卡明为它取得专利。家里很久不用的地漏会发臭，往往就是因为弯管里的水干了，倒一杯水进去，气味就消失。",
    source: "Science Museum, “A Flushing Story”",
    tags: ["抽水马桶", "存水弯", "卫生"],
    url: "/engineering/civil/flush-toilet",
  },
  {
    id: "lamp-is-a-heater",
    title: "老式灯泡其实更像一个小暖炉",
    detail:
      "白炽灯把钨丝加热到两千多度来发光，大部分电变成了看不见的红外线，变成可见光的只有大约百分之五。所以有人用它孵小鸡。同样的亮度，发光二极管只要用大约七分之一的电。",
    source:
      "Nordhaus, “Do Real-Output and Real-Wage Measures Capture Reality?” (1997); Nobel Prize in Physics 2014, Scientific Background",
    tags: ["电灯", "白炽灯", "节能"],
    url: "/engineering/machines/electric-light",
  },
];
