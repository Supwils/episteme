export const REGIONS = [
  {
    slug: "east-asia",
    name: "东亚",
    description: "米面、发酵酱料与汤底，在各地的家常餐桌上有不同组合。",
  },
  {
    slug: "southeast-asia",
    name: "东南亚",
    description: "雨季稻作、海上贸易和街头摊档，让香草、鱼露、椰浆与酸味走进一餐。",
  },
  {
    slug: "south-asia",
    name: "南亚",
    description: "从印度河平原到孟加拉湾，面饼、稻米、豆类与香料各有地方用法。",
  },
  {
    slug: "west-central-asia",
    name: "西亚与中亚",
    description: "烤炉、面饼、豆类和抓饭串起山地、草原、绿洲与沿海市场。",
  },
  {
    slug: "europe",
    name: "欧洲",
    description: "从地中海橄榄油，到中北部的谷物、乳制品、根菜和冬季储藏。",
  },
  {
    slug: "africa",
    name: "非洲",
    description: "从马格里布粗麦粒到非洲之角苔麸饼，分开看不同的主食与汤酱传统。",
  },
  {
    slug: "north-america",
    name: "北美与加勒比",
    description: "碱煮玉米、沿海炖锅、烟熏工艺和移民餐馆各有自己的历史。",
  },
  {
    slug: "south-america",
    name: "南美",
    description: "安第斯高地、太平洋渔场、巴西各地和南部草原供应着不同的食材。",
  },
  {
    slug: "oceania",
    name: "大洋洲",
    description: "地炉、岛屿作物、礁湖渔获和近代烘焙共同出现在太平洋餐桌上。",
  },
] as const;

export type CuisineRegion = (typeof REGIONS)[number]["slug"];

interface Cuisine {
  slug: string;
  region: CuisineRegion;
  name: string;
  description: string;
  guides?: readonly string[];
}

export const CUISINES: readonly Cuisine[] = [
  {
    slug: "china",
    region: "east-asia",
    name: "中国饮食",
    description:
      "从川菜复合味到粤菜清蒸、淮扬刀工与西北面食，按地方传统展示有具体做法和使用场景的菜肴。",
    guides: [
      "sichuan-layered-seasoning",
      "peking-duck-two-ovens",
      "cantonese-dim-sum-and-teahouses",
      "shunde-double-skin-milk-and-steaming",
      "hunan-chopped-chili-fish-head-and-steam",
      "yangzhou-tofu-and-knife-work",
      "minnan-and-taiwan-oyster-fritters",
      "tianjin-jianbing-and-breakfast-stalls",
      "lanzhou-beef-noodles-and-the-counter",
      "jianshui-steam-pot-chicken-and-condensation",
      "wuhan-hot-dry-noodles-and-sesame-paste",
      "fermented-staples",
    ],
  },
  {
    slug: "japan",
    region: "east-asia",
    name: "日本饮食",
    description: "从家常的一汁多菜到地方寿司、荞麦与炊饭，顺着出汁、米和时令食材认识各地餐桌。",
    guides: [
      "washoku-and-dashi",
      "osaka-and-hiroshima-okonomiyaki",
      "osaka-kitsune-udon-and-dashi",
    ],
  },
  {
    slug: "korea",
    region: "east-asia",
    name: "韩国饮食",
    description:
      "饭、汤、酱与小菜可以同桌并存。泡菜和酱缸联系季节储藏，拌饭、面与汤饭各有地方传统。",
    guides: ["korean-table-and-kimjang"],
  },
  {
    slug: "mongolia",
    region: "east-asia",
    name: "蒙古饮食",
    description: "在牧业与城镇生活交会处辨认乳食、肉食、蒸包和油炸面点。",
    guides: ["mongolian-aaruul-and-milk-tea"],
  },
  {
    slug: "vietnam",
    region: "southeast-asia",
    name: "越南饮食",
    description: "米粉汤、米纸卷、鱼露和香草从北到南有不同配法。顺着汤底、口感和蘸汁辨认变化。",
    guides: ["southeast-asian-street-food"],
  },
  {
    slug: "thailand",
    region: "southeast-asia",
    name: "泰国饮食",
    description: "中部咖喱、伊森酸辣沙拉和北部面汤有不同的香料底。辣、酸、咸和甜的比例随菜而变。",
    guides: ["southeast-asian-street-food"],
  },
  {
    slug: "indonesia",
    region: "southeast-asia",
    name: "印度尼西亚饮食",
    description: "群岛内部有上百个饮食传统。以西苏门答腊的椰浆菜、爪哇豆食等具体例子进入。",
    guides: ["javanese-tempe-and-frying"],
  },
  {
    slug: "malaysia-singapore",
    region: "southeast-asia",
    name: "马来西亚与新加坡饮食",
    description:
      "马来、华人、印度及土生社群的摊档和家庭料理互相借鉴，形成不同版本的米饭、面汤和小食。",
    guides: ["southeast-asian-street-food"],
  },
  {
    slug: "philippines",
    region: "southeast-asia",
    name: "菲律宾饮食",
    description: "以醋、酸果、椰乳和炖煮为线索，比较群岛各地的一锅家常菜与节庆盛宴。",
    guides: ["philippine-adobo-and-vinegar"],
  },
  {
    slug: "mekong-mainland",
    region: "southeast-asia",
    name: "缅甸、柬埔寨与老挝饮食",
    description: "以鱼汤米粉、蒸鱼椰浆和糯米佐食等各地实例，进入三个相邻而各具特色的传统。",
  },
  {
    slug: "india",
    region: "south-asia",
    name: "印度饮食",
    description:
      "按北部、南部、西部、东部与东北部观察主食、豆类和香料技法，不同社区在同一城市也有各自做法。",
    guides: ["indian-regional-kitchens", "fermented-staples"],
  },
  {
    slug: "pakistan",
    region: "south-asia",
    name: "巴基斯坦饮食",
    description: "旁遮普的炉烤、信德香料饭和普什图肉食各有做法，许多配方跨越今天的国界。",
  },
  {
    slug: "bangladesh",
    region: "south-asia",
    name: "孟加拉国饮食",
    description: "河流渔获、稻米、芥末和豆汤构成孟加拉三角洲的许多家常搭配。",
  },
  {
    slug: "sri-lanka",
    region: "south-asia",
    name: "斯里兰卡饮食",
    description: "稻米与咖喱可以配酸辣椰蓉、豆汤或椰浆饼。沿岸鱼菜和高地饮食各有特色。",
    guides: ["sri-lankan-rice-and-coconut"],
  },
  {
    slug: "himalayas",
    region: "south-asia",
    name: "尼泊尔与不丹饮食",
    description: "比较山地谷物、豆汤饭、蒸饺和辣椒奶酪菜，了解不同海拔下的饮食选择。",
  },
  {
    slug: "turkiye",
    region: "west-central-asia",
    name: "土耳其饮食",
    description: "从安纳托利亚烤炉到伊斯坦布尔家厨，看面包、奶制品、豆类和炭烤的不同用途。",
    guides: ["flatbreads-of-anatolia-and-caucasus"],
  },
  {
    slug: "levant",
    region: "west-central-asia",
    name: "黎凡特饮食",
    description: "以鹰嘴豆、芝麻酱、橄榄油、酸味和香草为线索，比较沿海与内陆家常做法。",
  },
  {
    slug: "iran",
    region: "west-central-asia",
    name: "伊朗饮食",
    description: "蒸米、酸果、深色炖菜和香草的组合贯穿不同餐桌，有锅巴也有过节菜。",
    guides: ["iranian-tahdig-and-steamed-rice"],
  },
  {
    slug: "arabian-peninsula",
    region: "west-central-asia",
    name: "阿拉伯半岛饮食",
    description: "认识也门炉烤米饭、海湾香料饭与阿曼混合蒸煮的不同方式。",
  },
  {
    slug: "central-asia",
    region: "west-central-asia",
    name: "中亚饮食",
    description: "乌兹别克抓饭、哈萨克煮肉和吉尔吉斯馕饼反映绿洲市镇与牧业之间的交流。",
    guides: ["central-asian-pilaf"],
  },
  {
    slug: "caucasus",
    region: "west-central-asia",
    name: "高加索饮食",
    description: "按菜名辨认格鲁吉亚、亚美尼亚和阿塞拜疆的面点、核桃酱、香草和肉食。",
    guides: ["flatbreads-of-anatolia-and-caucasus"],
  },
  {
    slug: "france",
    region: "europe",
    name: "法国饮食",
    description: "从普罗旺斯家常蔬菜、勃艮第炖锅到阿尔萨斯面点，区分地方餐桌和餐厅传统。",
    guides: [
      "french-table-and-service",
      "baguette-and-croissant",
      "nice-socca-and-copper-pans",
      "michelin-guide-and-beyond",
    ],
  },
  {
    slug: "italy",
    region: "europe",
    name: "意大利饮食",
    description:
      "玉米糊、烩饭、宽面、细面和披萨分别扎根于不同地区。看原料、形状和质地怎样互相配合。",
    guides: ["neapolitan-pizza-and-standards", "roman-cacio-e-pepe-and-pasta-water"],
  },
  {
    slug: "iberia",
    region: "europe",
    name: "西班牙与葡萄牙饮食",
    description: "从巴伦西亚米饭、安达卢西亚凉汤到葡萄牙鳕鱼与沿海炖菜。",
  },
  {
    slug: "britain-ireland",
    region: "europe",
    name: "英国与爱尔兰饮食",
    description: "炉烤面食、沿海炸鱼、根菜炖肉和家庭烘焙各有历史，移民料理继续改变餐桌。",
    guides: ["cornish-pasty-crimping-and-pgi"],
  },
  {
    slug: "germanic",
    region: "europe",
    name: "德语区饮食",
    description: "把德国、奥地利和瑞士的面点、酸味炖肉与奶酪菜放回各自的地域语境。",
  },
  {
    slug: "nordic",
    region: "europe",
    name: "北欧饮食",
    description: "腌鱼、黑麦、浆果和乳品在丹麦、瑞典、挪威、芬兰与冰岛有多种组合。",
  },
  {
    slug: "central-europe",
    region: "europe",
    name: "中欧与东欧饮食",
    description: "从波兰馅饺、匈牙利红椒炖汤到乌克兰红菜汤，看主食与酸味在一餐中的关系。",
    guides: ["ukrainian-borscht-at-the-table"],
  },
  {
    slug: "russia",
    region: "europe",
    name: "俄罗斯饮食",
    description:
      "酸味汤、荞麦、烤馅饼与西伯利亚饺子在不同地区组成家常饭，也有常随节庆分享的甜咸做法。",
  },
  {
    slug: "greece-balkans",
    region: "europe",
    name: "希腊与巴尔干饮食",
    description: "海岸鱼菜、山地乳酪、薄面皮和炭烤同处一个大区，各地保有自己的叫法与习惯。",
  },
  {
    slug: "maghreb",
    region: "africa",
    name: "马格里布饮食",
    description: "比较摩洛哥、阿尔及利亚、突尼斯和毛里塔尼亚的粗麦粒、炖锅和辣酱。",
    guides: ["african-staples-and-stews"],
  },
  {
    slug: "egypt",
    region: "africa",
    name: "埃及饮食",
    description: "蚕豆、扁豆、面包和稻米既组成快速早餐，也能成为大盘共享的主餐。",
    guides: ["egyptian-koshari-and-the-counter"],
  },
  {
    slug: "ethiopia-eritrea",
    region: "africa",
    name: "埃塞俄比亚与厄立特里亚饮食",
    description: "以因杰拉饼和酱炖为入口，辨认酸味、豆类和香料对于一张共享餐盘的作用。",
    guides: ["african-staples-and-stews", "fermented-staples"],
  },
  {
    slug: "west-africa",
    region: "africa",
    name: "西非饮食",
    description: "从塞内加尔鱼饭到尼日利亚瓜籽汤，比较稻米、块根和浓汤在不同社区的用法。",
    guides: ["african-staples-and-stews", "ivorian-attieke-from-lagoons"],
  },
  {
    slug: "east-africa",
    region: "africa",
    name: "东非与斯瓦希里沿岸饮食",
    description: "内陆的硬粥、豆饭与印度洋沿岸的香料饭、椰浆菜彼此相邻。",
  },
  {
    slug: "central-africa",
    region: "africa",
    name: "中部非洲饮食",
    description: "从刚果河流域木薯叶到喀麦隆苦叶炖菜，辨认叶菜、坚果与棕榈油的配法。",
  },
  {
    slug: "southern-africa",
    region: "africa",
    name: "南部非洲饮食",
    description: "玉米主食、地炉、炭烤和迁徙社区带来的咖喱以不同方式进入日常。",
  },
  {
    slug: "mexico",
    region: "north-america",
    name: "墨西哥饮食",
    description: "从碱煮玉米和辣椒入手，比较瓦哈卡州、尤卡坦半岛及中部市场的小吃与节庆菜。",
    guides: ["mexican-maize-and-nixtamal", "cornish-pasty-crimping-and-pgi"],
  },
  {
    slug: "united-states",
    region: "north-america",
    name: "美国饮食",
    description: "路易斯安那炖锅、美南熏烤、新英格兰海鲜和移民街区的餐馆各有来路。",
  },
  {
    slug: "canada",
    region: "north-america",
    name: "加拿大饮食",
    description: "从魁北克肉馅派和肉汁奶酪薯条，到大西洋渔业与原住民食物传统。",
    guides: ["quebec-poutine-and-cheese-curds"],
  },
  {
    slug: "caribbean",
    region: "north-america",
    name: "加勒比饮食",
    description: "以腌料、木薯、豆饭与蕉芋等为线索，区分岛屿间的相似做法与历史差别。",
    guides: ["trinidad-doubles-and-breakfast-stalls"],
  },
  {
    slug: "central-america",
    region: "north-america",
    name: "中美洲饮食",
    description: "玉米饼、黑豆、稻米和香蕉叶沿山地与海岸变化，各地有自己的家常吃法。",
  },
  {
    slug: "peru-andes",
    region: "south-america",
    name: "秘鲁与安第斯饮食",
    description: "高地薯类与海岸渔获在今天的餐馆、市场和家厨中有不同位置。",
    guides: ["peruvian-coast-and-highlands"],
  },
  {
    slug: "brazil",
    region: "south-america",
    name: "巴西饮食",
    description: "从巴伊亚海产到米纳斯奶酪面包，沿豆类、木薯和棕榈油追踪地方传统。",
    guides: ["bahia-acaraje-and-street-stalls"],
  },
  {
    slug: "southern-cone",
    region: "south-america",
    name: "南锥体饮食",
    description: "阿根廷、智利、乌拉圭等地分享烤肉、玉米和肉馅面点，也各有沿海或草原的菜肴。",
  },
  {
    slug: "northern-andes",
    region: "south-america",
    name: "哥伦比亚、委内瑞拉与厄瓜多尔饮食",
    description: "对照玉米饼、土豆汤、绿色大蕉与可可，读出高地和加勒比沿岸的差别。",
  },
  {
    slug: "australia-new-zealand",
    region: "oceania",
    name: "澳大利亚与新西兰饮食",
    description: "比较地炉、牧业、移民烘焙和现代便餐诸传统，了解相同食物名称背后的不同故事。",
    guides: ["pacific-earth-ovens"],
  },
  {
    slug: "pacific-islands",
    region: "oceania",
    name: "太平洋岛屿饮食",
    description:
      "芋头、面包果、椰乳和海鱼都能在岛屿餐桌遇到。沿萨摩亚、斐济和大溪地的菜看地炉、叶包与拌鱼。",
    guides: ["pacific-earth-ovens", "pacific-coconut-fish"],
  },
];

export type { Cuisine };
