import type { Curiosity } from "@/lib/curiosities";

export const EARTH_SCIENCE_CURIOSITIES: Curiosity[] = [
  {
    id: "wegener-drift-ridiculed-fifty-years",
    title: "他说大陆会移动，过了约五十年才被普遍接受",
    detail:
      "1912 年，气象学家魏格纳提出，各大洲曾经连在一起。他的证据除了海岸线相似，还有隔着大西洋的两岸存在同样的化石和岩层。可是他说不清是什么力量推动了大陆，多数地质学家因此不相信。1960 年代，人们发现海底在不断扩张，这个难题才有了答案。",
    source: "Wegener, Die Entstehung der Kontinente und Ozeane (1915)",
    tags: ["魏格纳", "大陆漂移", "板块构造"],
    url: "/earth-science/pioneers/alfred-wegener",
  },
  {
    id: "vine-matthews-seafloor-tape-recorder",
    title: "海底的岩石，记录了地球磁场的多次颠倒",
    detail:
      "地球的南北磁极在历史上多次互换。海底山脊处不断涌出岩浆，冷却时会记下当时的磁场方向，然后向两边移开。于是，山脊两侧形成一条条对称的磁性条纹。1963 年，瓦因和马修斯解释了条纹的来历。用条纹离山脊的距离除以年龄，就能算出海底移动得多快。",
    source: "Vine & Matthews, “Magnetic Anomalies over Oceanic Ridges”, Nature 199 (1963)",
    tags: ["海底扩张", "磁异常", "地磁倒转"],
    url: "/earth-science/event-analyses/vine-matthews-magnetic-stripes",
  },
  {
    id: "hutton-siccar-point-older-than-ussher",
    title: "一处海边的岩石，让人看见时间有多长",
    detail:
      "十七世纪，厄谢尔主教根据《圣经》推算，世界诞生于公元前 4004 年。1788 年，赫顿带同伴到苏格兰的西卡角，那里下面的岩层几乎竖直，上面盖着平缓的红色砂岩。岩层要先沉积、再竖起、被磨平，又重新盖上新的沉积，几千年远远不够。",
    source:
      "Hutton, “Theory of the Earth”, Transactions of the Royal Society of Edinburgh (1788); Playfair, “Biographical Account of the Late Dr James Hutton”, Transactions of the Royal Society of Edinburgh (1805)",
    tags: ["深时间", "赫顿", "均变论"],
    url: "/earth-science/pioneers/james-hutton",
  },
  {
    id: "cascadia-1700-orphan-tsunami-in-japan",
    title: "日本记下一次海啸，地震却发生在美洲",
    detail:
      "1700 年 1 月，海水冲进日本东北的村庄，当地人却没有感到地震。1996 年，研究者用这些记录推算，源头在北美洲西海岸，那里发生过约 9 级的大地震，海浪走了约十小时才到日本。华盛顿州被海水淹死的红柏也能证明：它们最后一圈年轮长于 1699 年。",
    source:
      "Satake, Shimazaki, Tsuji & Ueda, “Time and size of a giant earthquake in Cascadia inferred from Japanese tsunami records of January 1700”, Nature 379 (1996)",
    tags: ["卡斯卡迪亚", "海啸", "年轮"],
    url: "/earth-science/event-analyses/cascadia-1700-orphan-tsunami",
  },
  {
    id: "lehmann-solid-inner-core-from-p-prime",
    title: "没人见过地球中心，却知道那里有个固体球",
    detail:
      "人类最深的钻孔只有 12 公里多，而地球半径约 6371 公里。1936 年，丹麦地震学家莱曼发现，有些地震波出现在本来不该收到的地方，说明液态的地核里面还有一个内核，能把波折回来。后来的测量表明，它是固体，半径约 1220 公里，主要由铁组成。",
    source:
      "Lehmann, “P′”, Publications du Bureau Central Séismologique International, Série A, No. 14 (1936)",
    tags: ["内核", "莱曼", "地震波"],
    url: "/earth-science/event-analyses/lehmann-1936-inner-core",
  },
  {
    id: "hess-kept-the-echo-sounder-on",
    title: "二战军舰上的测深仪，画出了海底的山",
    detail:
      "地质学家赫斯在二战时指挥一艘运输舰，横渡太平洋时一直开着回声测深仪。他由此发现了许多顶部平坦的海底山。1962 年，他提出海底像传送带：新的岩石在洋中脊生成，旧的在海沟沉入地下。他谦虚地称这篇文章为“地质诗”，后来的磁性条纹支持了他的想法。",
    source:
      "Hess, “History of Ocean Basins”, in Petrologic Studies: A Volume in Honor of A. F. Buddington (1962)",
    tags: ["赫斯", "海底扩张", "洋盆"],
    url: "/earth-science/pioneers/harry-hess",
  },
  {
    id: "moho-from-a-modest-croatian-quake",
    title: "一次克罗地亚的地震，让人找到了地壳的底",
    detail:
      "1909 年 10 月，萨格勒布附近发生地震。莫霍洛维奇收集各地的记录，发现较远的地方收到了两组地震波，其中一组走得更快。他推断，它们经过了更深、更硬的岩石，分界约在地下 54 公里。这个地壳与地幔的界面今天叫莫霍面，在海底下只有几公里深。",
    source:
      "Mohorovičić, “Das Beben vom 8. Oktober 1909”, Jahrbuch des meteorologischen Observatoriums in Zagreb (1910)",
    tags: ["莫霍面", "地壳", "走时"],
    url: "/earth-science/event-analyses/mohorovicic-1909-discontinuity",
  },
  {
    id: "gutenberg-core-at-2900-km",
    title: "靠一片收不到地震波的地方，算出了地核的大小",
    detail:
      "大地震发生后，世界上有一圈地方几乎收不到直接传来的地震波，就像物体背后有影子。原因是波进入地核时会突然拐弯。1914 年，古登堡根据这片“影子”的位置，算出地核从地下约 2900 公里开始。今天用更精密的仪器测量，结果仍然非常接近。",
    source:
      "Gutenberg, “Über Erdbebenwellen. VII A”, Nachrichten von der Königlichen Gesellschaft der Wissenschaften zu Göttingen (1914)",
    tags: ["地核", "古登堡", "影区"],
    url: "/earth-science/event-analyses/gutenberg-1914-core-mantle-boundary",
  },
  {
    id: "seafloor-recycled-continents-keep-time",
    title: "大陆上有四十亿年的石头，海底却几乎找不到",
    detail:
      "加拿大西北部有约 40 亿年前形成的片麻岩，而大洋底部的岩石大多不到 2 亿年。原因是海底不断更新：新岩石从洋中脊长出来，向两边移动，又冷又重以后沉进海沟，回到地球内部。大陆的岩石比较轻，不容易沉下去，所以能保存很久。",
    source:
      "Bowring & Williams, Contributions to Mineralogy and Petrology 134 (1999): 3–16; Isacks, Oliver & Sykes, Journal of Geophysical Research 73 (1968)",
    tags: ["板块", "俯冲", "洋壳"],
    url: "/earth-science/processes/plate-tectonics",
  },
  {
    id: "bjerknes-enso-one-coin",
    title: "秘鲁的海水变暖，和澳大利亚的干旱是一回事",
    detail:
      "秘鲁渔民早就知道，有些年份圣诞节前后海水会变暖，他们叫它厄尔尼诺。气象学家则发现，太平洋东西两边的气压像跷跷板一样此起彼落。1969 年，皮耶克尼斯把两件事连了起来：海水变暖会让信风减弱，信风减弱又让暖水继续向东，海洋和大气互相推动。",
    source:
      "Bjerknes, “Atmospheric Teleconnections from the Equatorial Pacific”, Monthly Weather Review 97 (1969)",
    tags: ["厄尔尼诺", "沃克环流", "海气"],
    url: "/earth-science/processes/el-nino-enso",
  },
  {
    id: "ice-age-triggered-by-cool-summers",
    title: "冰期开始，关键是夏天不够热",
    detail:
      "北方的冬天总会下雪。如果夏天太凉，雪化不完，年年堆积，就会变成大冰盖。地球的轨道和倾斜角度会缓慢变化，改变北方夏天得到的阳光。1976 年，研究者分析海底沉积物，发现过去几十万年的冷暖约以 10 万年、4.2 万年和 2.3 万年为周期，与轨道的变化一致。",
    source:
      "Hays, Imbrie & Shackleton, “Variations in the Earth’s Orbit: Pacemaker of the Ice Ages”, Science 194 (1976)",
    tags: ["冰期", "米兰科维奇", "轨道"],
    url: "/earth-science/processes/glaciation-ice-ages",
  },
  {
    id: "st-helens-vei-ruler-after-the-blast",
    title: "火山喷发的大小，也有一张等级表",
    detail:
      "1980 年 5 月 18 日，美国圣海伦斯火山北坡突然滑落，岩浆从侧面喷出，山顶矮了约 400 米。两年后，纽霍尔和塞尔夫提出火山爆发指数，主要按喷出碎屑的体积分成 0 到 8 级，从第 2 级起，每高一级约多十倍。圣海伦斯这次是 5 级，1815 年的坦博拉火山是 7 级。",
    source:
      "Newhall & Self, “The Volcanic Explosivity Index (VEI): An Estimate of Explosive Magnitude for Historical Volcanism”, Journal of Geophysical Research 87 (1982)",
    tags: ["圣海伦斯", "VEI", "火山"],
    url: "/earth-science/processes/volcanism",
  },
  {
    id: "richardson-pencil-forecast-took-months",
    title: "第一次用计算预报天气，算错了，方法却对",
    detail:
      "第一次世界大战期间，理查森在法国开救护车，空闲时用纸笔计算六小时的天气变化，前后花了约两年。结果说气压会变化 145 百帕，大得不可能。后人查明，方法没有问题，错在起始数据没有处理好。他估计要 6.4 万人一起算才能赶上天气，今天由计算机完成。",
    source:
      "Richardson, Weather Prediction by Numerical Process (Cambridge University Press, 1922); Lynch, arXiv:2210.01674 (2022)",
    tags: ["数值预报", "理查森", "混沌"],
    url: "/earth-science/processes/weather-systems",
  },
  {
    id: "tharp-rift-called-girl-talk",
    title: "她发现海底裂谷，同事却说是“女孩子的闲话”",
    detail:
      "1950 年代初，女性不能登上考察船，玛丽·撒普只好在办公室里，把船上测得的水深画成海底剖面。她发现大西洋中央的山脊上有一条深谷，合作者希曾起初不信。后来另一位同事标出海底地震的位置，正好沿着这条谷排列，希曾才接受了。它就是海底裂开的地方。",
    source:
      "Heezen, Tharp & Ewing, The Floors of the Oceans. I. The North Atlantic, Geological Society of America Special Paper 65 (1959)",
    tags: ["撒普", "大洋中脊", "制图"],
    url: "/earth-science/pioneers/marie-tharp",
  },
  {
    id: "foote-1856-carbonic-acid-heat",
    title: "1856 年，一位女士发现二氧化碳晒得更热",
    detail:
      "尤妮斯·富特把普通空气和二氧化碳分别装进两个玻璃筒，放在太阳下。普通空气升到华氏 100 度，二氧化碳升到 120 度，拿开后也凉得更慢。她写道，如果大气里这种气体更多，地球会更热。三年后，丁达尔才测出二氧化碳吸收地面热辐射的能力，那是温室效应的关键。",
    source:
      "Foote, “Circumstances Affecting the Heat of the Sun’s Rays”, American Journal of Science 22 (1856)",
    tags: ["富特", "二氧化碳", "温室"],
    url: "/earth-science/pioneers/eunice-foote",
  },
  {
    id: "keeling-curve-hears-the-planet-breathe",
    title: "二氧化碳的曲线，每年都有一次起伏",
    detail:
      "1958 年，基林开始在夏威夷的莫纳罗亚山上测量空气。北半球植物夏天生长，吸走二氧化碳；秋冬枯叶腐烂，又放出来，所以曲线每年有一个小波浪。但每年的平均值都在升高：1959 年约 316 ppm，2025 年约 427 ppm，主要原因是燃烧煤、石油和天然气。",
    source:
      "Keeling, “The Concentration and Isotopic Abundances of Carbon Dioxide in the Atmosphere”, Tellus 12 (1960); NOAA Global Monitoring Laboratory, Mauna Loa annual means",
    tags: ["基林曲线", "二氧化碳", "莫纳罗亚"],
    url: "/earth-science/pioneers/charles-keeling",
  },
  {
    id: "leap-second-23-59-60",
    title: "2016 年最后一分钟，有 61 秒",
    detail:
      "原子钟走得非常稳，地球自转却时快时慢。为了让两者大致一致，从 1972 年起，有时会在一天末尾加一个闰秒，钟面显示 23:59:60，一共加过 27 次，最近一次在 2016 年底。电脑系统常因此出错。2026 年 10 月，国际计量大会决定，从 2027 年 5 月 20 日起不再加闰秒。",
    source: "BIPM, Resolution 5 of the 28th CGPM (2026); IERS Bulletin C",
    tags: ["闰秒", "时间", "地球自转"],
    url: "/earth-science/concepts/when-the-clock-read-235960",
  },
  {
    id: "mexico-city-sinks-half-a-metre-a-year",
    title: "墨西哥城有些地方，每年下沉约半米",
    detail:
      "墨西哥城建在古代湖泊的泥底上。长期抽取地下水以后，厚厚的黏土慢慢被压紧，再也弹不回去。卫星雷达测量显示，下沉最快的地方每年约 50 厘米。市中心在 1950 年前后每年下沉约 29 厘米，关掉一批水井后才慢下来。许多老教堂因此倾斜。",
    source:
      "Chaussard et al., Journal of Geophysical Research: Solid Earth 126 (2021): e2020JB020648",
    tags: ["地面沉降", "地下水", "墨西哥城"],
    url: "/earth-science/processes/why-mexico-city-keeps-sinking-after-water-levels-stabilize",
  },
  {
    id: "mediterranean-once-turned-to-salt",
    title: "地中海曾经几乎与大洋断开，积下厚厚的盐",
    detail:
      "约 596 万年前，地中海与大西洋之间的通道变窄。海水蒸发得多，补充得少，海底积下厚厚的盐层。约 533 万年前，大西洋的水重新涌入。2009 年的一项研究估计，其中九成的水可能在几个月到两年内灌进来。当时水位究竟降了多少，研究者还在争论。",
    source:
      "Krijgsman et al., Nature 400 (1999): 652–655; Garcia-Castellanos et al., Nature 462 (2009): 778–781",
    tags: ["地中海", "盐层", "大洪水"],
    url: "/earth-science/events/messinian-salinity-crisis",
  },
  {
    id: "november-2026-above-two-degrees",
    title: "2026 年 11 月，全球气温第一次有一个月高出 2℃",
    detail:
      "欧洲的气候机构算出，这个月比 1850 至 1900 年的 11 月平均高 2.05℃。人类排放造成的长期升温约为 1.4℃，这一年又遇上很强的厄尔尼诺，太平洋放出大量热量。《巴黎协定》说的 1.5℃ 和 2℃ 指多年的平均，所以一个月超过，不等于目标已经失守。",
    source: "Copernicus Climate Change Service, November 2026 bulletin (December 2026)",
    tags: ["气候变化", "厄尔尼诺", "气温"],
    url: "/earth-science/climate-risks/carbon-budgets-and-net-zero",
  },
  {
    id: "heme-in-a-cretaceous-dinosaur-bone",
    title: "一块恐龙骨头里，还留着血液的化学痕迹",
    detail:
      "巴西出土的一只恐龙生活在 1.15 亿年前。2026 年，研究者在它的腿骨里看到许多像红细胞的小颗粒，并测出了血红素，也就是血液里与氧结合的那种小分子。完整的血液早已消失，一种含锰的矿物可能包住了这些颗粒，才让痕迹留到今天。",
    source:
      "Grice et al., “Heme signatures in mineralized red blood cells within vascular canals of a 115-million-year-old dinosaur bone”, PNAS 123 (2026): e2614248123",
    tags: ["恐龙", "血红素", "化石"],
    url: "/earth-science/concepts/paleontology-and-fossils",
  },
  {
    id: "seashells-on-top-of-everest",
    title: "珠穆朗玛峰的峰顶，是一片古老的海底",
    detail:
      "登山者从世界最高的地方带回石头，切成薄片一看，里面有三叶虫、海百合等海洋动物的碎壳。它们四亿多年前生活在温暖的浅海里。大约五千万年前，印度撞上亚洲，把海底的岩层一片片铲起来、叠上去，海底就这样到了八千多米的高处。",
    source:
      "Sakai et al., “Geology of the summit limestone of Mount Qomolangma (Everest)”, Island Arc 14 (2005): 297–310",
    tags: ["珠穆朗玛峰", "化石", "板块"],
    url: "/earth-science/concepts/himalayas",
  },
  {
    id: "sahara-dust-feeds-the-amazon",
    title: "亚马孙雨林的肥料，有一部分来自撒哈拉沙漠",
    detail:
      "非洲的一片古老湖底干涸以后，留下了含磷的细土。风把它卷到高空，越过大西洋，每年约有两万多吨磷落在亚马孙，差不多正好补上被雨水冲走的那一部分。世界上最干的地方之一，就这样喂养着最湿润的森林。",
    source:
      "Yu et al., “The fertilizing role of African dust in the Amazon rainforest”, Geophysical Research Letters 42 (2015): 1984–1991",
    tags: ["沙尘", "亚马孙", "撒哈拉"],
    url: "/earth-science/processes/dust-storms",
  },
];
