interface CuisinePhoto {
  id: string;
  alt: string;
}

export const CUISINE_PHOTOS: Readonly<Record<string, CuisinePhoto>> = {
  atlas: { id: "cuisine-atlas", alt: "木餐桌上分别盛着麻婆豆腐、埃塞俄比亚发酵薄饼与墨西哥玉米饼" },
  "mapo-tofu": { id: "cuisine-mapo-tofu", alt: "白色豆腐块在深红酱汁中，撒有肉末、花椒和葱绿" },
  "pizza-napoletana": {
    id: "cuisine-pizza-napoletana",
    alt: "披萨中间是番茄和马苏里拉，鼓起的饼边带少量黑色焦点",
  },
  "ethiopian-injera": {
    id: "cuisine-ethiopian-injera",
    alt: "编织托盘上的苔麸薄饼有密集小孔，旁边放着扁豆菜和绿叶菜",
  },
  dosa: { id: "cuisine-dosa", alt: "金黄的薄米豆饼卷成筒，钢盘中另盛椰子蘸酱和豆汤" },
  bibimbap: { id: "cuisine-bibimbap", alt: "全州风格拌饭的饭碗中分放各色蔬菜、蛋和肉" },
  chawanmushi: { id: "cuisine-chawanmushi", alt: "带盖茶碗中的淡黄色蒸蛋，表面放有香菇和香草" },
  ratatouille: {
    id: "cuisine-ratatouille",
    alt: "浅盘中的家常炖蔬菜，能分辨茄子、西葫芦和红甜椒块",
  },
  "corn-tortilla": { id: "cuisine-nixtamal", alt: "烙板上的手压玉米薄饼和一旁未压成形的玉米面团" },
  "pho-bo": { id: "cuisine-pho-bo", alt: "牛肉米粉汤中的扁米粉、牛肉片与葱和香菜" },
  "uzbek-plov": { id: "cuisine-uzbek-plov", alt: "白底蓝纹盘中的中亚抓饭，米粒间有胡萝卜条和羊肉" },
  "peruvian-ceviche": {
    id: "cuisine-peruvian-ceviche",
    alt: "柑汁拌鱼配红洋葱、白色玉米粒与熟红薯",
  },
  "samoan-palusami": { id: "cuisine-samoan-palusami", alt: "打开的熟芋叶包裹着浓稠椰浆" },
  "michelin-guide-and-beyond": {
    id: "cuisine-michelin-systems",
    alt: "餐厅厨房的出菜台上放着两盘摆盘方式不同的菜",
  },
  "maghreb-couscous": {
    id: "cuisine-couscous",
    alt: "共享盘上松散的蒸粗麦粒，铺有炖软的胡萝卜、茄瓜与鹰嘴豆",
  },
  "kung-pao-chicken": {
    id: "cuisine-kung-pao-chicken",
    alt: "宫保鸡丁，鸡肉粒表面挂汁，盘中可辨花生、干辣椒和葱段",
  },
  "peking-duck": {
    id: "cuisine-peking-duck",
    alt: "片好的北京烤鸭与薄饼、葱丝、黄瓜条和甜面酱分盘上桌",
  },
  "har-gow": { id: "cuisine-har-gow", alt: "竹屉里的虾饺，半透明褶皮下透出虾仁的淡橙色" },
  "longjing-shrimp": {
    id: "cuisine-longjing-shrimp",
    alt: "浅盘盛着炒熟的淡色虾仁，散有舒展开的龙井茶叶",
  },
  "chongqing-xiaomian": {
    id: "cuisine-chongqing-xiaomian",
    alt: "重庆小面的细面、绿叶菜和碗边的红油",
  },
  "shanghai-xiaolongbao": {
    id: "cuisine-shanghai-xiaolongbao",
    alt: "竹屉里的南翔小笼，细褶收拢于顶部，旁边另放姜丝醋",
  },
  "dan-dan-noodles": {
    id: "cuisine-dan-dan-noodles",
    alt: "细面上铺着碎肉臊子和葱绿，碗边露出红油",
  },
  "boeuf-bourguignon": {
    id: "cuisine-boeuf-bourguignon",
    alt: "深色炖汁包着大块牛肉，盘中还有小洋葱与蘑菇",
  },
  "jollof-rice": {
    id: "cuisine-jollof-rice",
    alt: "橙红的米饭颗粒可辨，旁边摆着几片炸成金黄的大蕉",
  },
  "tom-yum": { id: "cuisine-tom-yum", alt: "微红的汤里有大虾、蘑菇和香茅，汤面浮着几片绿叶" },
  "baechu-kimchi": {
    id: "cuisine-baechu-kimchi",
    alt: "卷起的白菜叶断面露出层层浅色叶脉，叶片之间有红色调味料",
  },
  rendang: { id: "cuisine-rendang", alt: "绿叶垫着几块牛肉，深褐色肉块裹着近干的椰浆香料碎屑" },
  "pad-thai": { id: "cuisine-pad-thai", alt: "米粉里夹着蛋和韭菜，盘边有豆芽、碎花生和一块青柠" },
  "tacos-al-pastor": {
    id: "cuisine-tacos-al-pastor",
    alt: "两张小玉米饼托着烤肉薄片、白洋葱、菠萝和香菜",
  },
  "singapore-chicken-rice": {
    id: "cuisine-singapore-chicken-rice",
    alt: "带皮白切鸡片摆在一团米饭旁，另有青瓜和红白两种蘸料",
  },
  "fish-and-chips": {
    id: "cuisine-fish-and-chips",
    alt: "炸鱼一角露出白色鱼肉，油纸上还有粗薯条和一小杯豌豆泥",
  },
  "sopa-de-lima": {
    id: "cuisine-sopa-de-lima",
    alt: "浅色鸡汤里能看见鸡肉丝，汤面有交叠的炸玉米饼条和一片酸柑",
  },
  "nagoya-miso-katsu": {
    id: "cuisine-nagoya-miso-katsu",
    alt: "炸猪排切段后淋上深褐色酱汁，外皮边缘有金黄色面包糠，旁边是白菜丝",
  },
  feijoada: {
    id: "cuisine-feijoada",
    alt: "陶碗里盛着黑豆和猪肉，旁边分碗放米饭、绿叶菜和烘炒木薯粉",
  },
  "pao-de-queijo": {
    id: "cuisine-pao-de-queijo",
    alt: "盘上有几个烤得浅金色的小球，一个掰开后露出内部不规则的气孔",
  },
  mohinga: { id: "cuisine-mohinga", alt: "碗中米粉浸在黄褐色鱼汤里，上面放着脆炸配料，碗边有青柠" },
  bouillabaisse: {
    id: "cuisine-bouillabaisse",
    alt: "橙黄色鱼汤和熟鱼块分碗盘盛放，旁边有蒜辣蘸酱和烤面包",
  },
  "moroccan-chicken-tagine": {
    id: "cuisine-moroccan-chicken-tagine",
    alt: "浅口陶锅里有鸡块、柠檬和绿橄榄，锥形锅盖放在旁边",
  },
  "ecuadorian-encebollado": {
    id: "cuisine-ecuadorian-encebollado",
    alt: "鱼汤里可见成片的鱼肉和木薯块，汤面放着细切的红洋葱",
  },
  "assam-laksa": {
    id: "cuisine-assam-laksa",
    alt: "深红褐色的汤里有白色粗米粉和鱼肉，旁边放着黄瓜丝、洋葱和薄荷",
  },
  "quebec-poutine": {
    id: "cuisine-quebec-poutine",
    alt: "浅碗的粗薯条上有大小不一的浅色奶酪凝块和棕色肉汁",
  },
  "russian-ukha": {
    id: "cuisine-russian-ukha",
    alt: "清汤中有带皮的鱼肉块、土豆和胡萝卜，表面散有莳萝",
  },
  tahdig: {
    id: "cuisine-tahdig",
    alt: "圆盘上的米饭缺了一角，切面上方是金黄米壳，下方能辨认白米粒",
  },
  "ghormeh-sabzi": {
    id: "cuisine-ghormeh-sabzi",
    alt: "深绿色的碎叶炖汁里有红豆和肉块，另有一碟蒸白米",
  },
  fesenjan: {
    id: "cuisine-fesenjan",
    alt: "浓稠深棕酱汁裹着鸡肉，碗边点着几颗石榴籽，旁边放着一碟米",
  },
  "maori-hangi": {
    id: "cuisine-maori-hangi",
    alt: "铁丝网篮里垫着熟菜叶，篮中分得出熟肉、橙色薯块、土豆和南瓜",
  },
  "fijian-lovo": {
    id: "cuisine-fijian-lovo",
    alt: "托盘上有几个深色叶包，掀开的一个露出鸡肉和浅色芋块",
  },
  "samoan-oka": { id: "cuisine-samoan-oka", alt: "白色椰汁中有粉红的鱼丁、细切番茄和黄瓜" },
  "fijian-kokoda": {
    id: "cuisine-fijian-kokoda",
    alt: "半个椰壳里的白色鱼丁拌有红洋葱和彩椒丁，底部有椰奶",
  },
  "tahitian-poisson-cru": {
    id: "cuisine-tahitian-poisson-cru",
    alt: "浅碗里有粉红鱼丁、橙色胡萝卜丝和带皮黄瓜片，食材间有白色椰汁",
  },
  "vanuatu-laplap": {
    id: "cuisine-vanuatu-laplap",
    alt: "展开的蕉叶上有一块切去一角的灰白色厚糕，切下的小块放在一旁",
  },
  "australia-meat-pie": {
    id: "cuisine-australia-meat-pie",
    alt: "小圆派的面壳呈金黄色，切下一块后能看见带稠肉汁的碎牛肉馅",
  },
  "australia-damper": {
    id: "cuisine-australia-damper",
    alt: "圆面包的壳上撒着薄粉，掰开的一角露出略紧密的浅色面包芯",
  },
  "anzac-biscuit": {
    id: "cuisine-anzac-biscuit",
    alt: "烤盘上的几个扁圆饼干呈金黄，表面能辨认完整和碎裂的燕麦片",
  },
  pavlova: {
    id: "cuisine-pavlova",
    alt: "开口处可见白色脆裂外壳和软芯，顶层放有草莓、猕猴桃与百香果",
  },
  "new-zealand-boil-up": {
    id: "cuisine-new-zealand-boil-up",
    alt: "清汤中有带骨肉、绿叶菜、橙色薯块和一只浅色煮面团",
  },
  idli: {
    id: "cuisine-idli",
    alt: "钢盘上有几只乳白色圆蒸糕，撕开一只可见细孔，旁边放酸角豆汤和椰子蘸酱",
  },
  sambar: {
    id: "cuisine-sambar",
    alt: "橙褐汤里有带棱的辣木荚、软红黄蔬菜和几片咖喱叶，碗边放着汤匙",
  },
  "murgh-makhani": {
    id: "cuisine-murgh-makhani",
    alt: "橙红色奶油番茄汁裹着有煎烤痕的鸡块，后方是一片烤馕",
  },
  "dal-makhani": {
    id: "cuisine-dal-makhani",
    alt: "深棕色浓豆汤里仍有完整豆粒，表面放着小块融化的黄油",
  },
  "chole-bhature": {
    id: "cuisine-chole-bhature",
    alt: "钢盘上有一张鼓起的金黄炸饼，旁边是香料鹰嘴豆和红洋葱圈",
  },
  "palak-paneer": { id: "cuisine-palak-paneer", alt: "几块浅色奶酪方块半浸在深绿的碎菠菜浓汁里" },
  "kerala-appam": {
    id: "cuisine-kerala-appam",
    alt: "两张碗形米饼的一层薄边上布满小孔，圆心可见较厚的白色米饼",
  },
  "kerala-puttu": {
    id: "cuisine-kerala-puttu",
    alt: "浅白色柱形米糕有几条椰丝隔层，断开的米粒碎屑落在叶上",
  },
  "hyderabadi-biryani": {
    id: "cuisine-hyderabadi-biryani",
    alt: "深碗中有浅白与金黄相间的长粒米、熟鸡肉块和柔软炸葱丝",
  },
  "shorshe-ilish": {
    id: "cuisine-shorshe-ilish",
    alt: "两块带银色鱼皮的横切鲥鱼浸在颗粒可见的黄色芥末汁里，旁边有绿辣椒",
  },
  "sri-lanka-hoppers": {
    id: "cuisine-sri-lanka-hoppers",
    alt: "碗形米饼边薄而翘起，中央有一枚蛋，旁边是红色辣椒洋葱拌料",
  },
  "kottu-roti": { id: "cuisine-kottu-roti", alt: "钢盘上的烙饼短条混有胡萝卜丝、卷心菜和蛋块" },
  "nepali-momo": { id: "cuisine-nepali-momo", alt: "钢盘上几只褶口朝上的蒸饺围着一碗红色蘸酱" },
  "ema-datshi": {
    id: "cuisine-ema-datshi",
    alt: "白色奶酪浓汁中有切开的细长青红辣椒，旁边另放一小碗红米饭",
  },
  "sindhi-biryani": {
    id: "cuisine-sindhi-biryani",
    alt: "米饭里同时有金黄和浅色长米，盘中能找出三角土豆块和肉块",
  },
  "sri-lanka-parippu": {
    id: "cuisine-sri-lanka-parippu",
    alt: "浅黄的软扁豆酱上有深绿咖喱叶和芥子，碗中另盛白饭",
  },
  "dal-bhat": { id: "cuisine-dal-bhat", alt: "钢盘把白米饭、浅黄豆汤、绿叶菜和红色拌料分别摆放" },
  "vada-pav": { id: "cuisine-vada-pav", alt: "软面包夹一块薄壳炸土豆团，面包开口处可见红色蒜辣粉" },
  "turkish-manti": {
    id: "cuisine-turkish-manti",
    alt: "盘里许多小面皮捏包上淋了白酸奶和一点红油，缝间还有干香草碎",
  },
  lahmacun: {
    id: "cuisine-lahmacun",
    alt: "一张圆薄饼烤出微焦的细边，大片表面覆着薄层熟肉末，中央放香芹和柠檬",
  },
  simit: { id: "cuisine-simit", alt: "两只扭成环的深金色面包表面沾满烤芝麻，中央都有大孔" },
  hummus: { id: "cuisine-hummus", alt: "浅碟里的鹰嘴豆泥有同心匙痕，中央小凹处有橄榄油和两粒熟豆" },
  "levantine-falafel": {
    id: "cuisine-levantine-falafel",
    alt: "几颗深金色炸豆丸表面粗脆，掰开的一只露出绿色碎香草和豆粒",
  },
  tabbouleh: { id: "cuisine-tabbouleh", alt: "一碗切细的绿色香芹中混着红番茄块和少量浅色碎麦粒" },
  "palestinian-musakhan": {
    id: "cuisine-palestinian-musakhan",
    alt: "深红紫色的软洋葱铺满一张面饼，上面放着烤鸡腿和几粒松子",
  },
  maqluba: { id: "cuisine-maqluba", alt: "倒扣后顶上露出成圈的深色茄片，缺口能看见长米与鸡肉块" },
  "yemeni-mandi": {
    id: "cuisine-yemeni-mandi",
    alt: "浅金色长粒饭托着一大块带骨烤鸡，饭粒间可见少量焦黄洋葱",
  },
  "saudi-kabsa": {
    id: "cuisine-saudi-kabsa",
    alt: "一只共享大盘铺着偏橙红的长粒米饭和数块烤鸡，中间散有细坚果与果干",
  },
  "uzbek-samsa": {
    id: "cuisine-uzbek-samsa",
    alt: "盘里三角馅饼外皮有薄层，切开的两半露出切碎的羊肉和洋葱",
  },
  "kazakh-beshbarmak": {
    id: "cuisine-kazakh-beshbarmak",
    alt: "共享盘里有薄面片、熟羊肉块和透亮洋葱条，旁边另盛一碗肉汤",
  },
  "georgian-khachapuri": {
    id: "cuisine-georgian-khachapuri",
    alt: "面饼两端捏尖成船形，中间盛着融化的奶酪和一颗蛋",
  },
  "georgian-khinkali": {
    id: "cuisine-georgian-khinkali",
    alt: "圆润饺肚上方的细褶收拢成厚柄，饺身有少量黑胡椒",
  },
  "ceebu-jen": { id: "cuisine-ceebu-jen", alt: "橙红碎米饭上放着一块横切鱼身和几样煮软的整块蔬菜" },
  "egyptian-koshari": {
    id: "cuisine-egyptian-koshari",
    alt: "碗中有浅色米饭、弯通心粉与扁豆，上方堆着番茄汁、鹰嘴豆和炸洋葱丝",
  },
  "doro-wat": {
    id: "cuisine-doro-wat",
    alt: "一只熟蛋和带骨鸡肉浸在深红稠汁里，碗后是一小卷有孔薄饼",
  },
  baguette: {
    id: "cuisine-baguette",
    alt: "两支长棍表面有斜向划痕，前面一支的断口露出浅色面包心和大小不一的孔洞",
  },
  croissant: {
    id: "cuisine-croissant",
    alt: "一只金黄可颂完整放着，另一只的切面能看到弯曲的薄层和不规则空隙",
  },
  "mongolian-buuz": {
    id: "cuisine-mongolian-buuz",
    alt: "浅盘上的蒸包各有一个收拢的顶褶，部分褶口露出深色肉馅",
  },
  "filipino-adobo": {
    id: "cuisine-filipino-adobo",
    alt: "一碗带骨鸡块覆着深棕色汁，表面有一片月桂叶，后方另有白饭",
  },
  "dhakai-kacchi": {
    id: "cuisine-dhakai-kacchi",
    alt: "盘上的浅白和金橙色长米粒混合，米中露出熟羊肉、黄土豆块和炸葱丝",
  },
  "paella-valenciana": {
    id: "cuisine-paella-valenciana",
    alt: "两边有提耳的浅锅摊开金黄色米粒、带骨肉块、扁豆荚和淡色大颗豆粒",
  },
  sauerbraten: {
    id: "cuisine-sauerbraten",
    alt: "牛肉切片覆有棕色浓汁，其旁分别盛一只浅色团子和熟红卷心菜",
  },
  smorrebrod: {
    id: "cuisine-smorrebrod",
    alt: "一片深色黑麦面包上放着腌鲱鱼、薄红洋葱圈和少量莳萝",
  },
  "polish-pierogi": {
    id: "cuisine-polish-pierogi",
    alt: "圆弧边的小馅饺表面有少量熟洋葱，打开的一只露出浅白色的土豆奶酪馅",
  },
  "greek-moussaka": {
    id: "cuisine-greek-moussaka",
    alt: "厚切块的底层有茄片和肉馅，上层淡黄白汁烤出褐色斑点",
  },
  "east-africa-ugali": {
    id: "cuisine-east-africa-ugali",
    alt: "盘中一团浅白玉米团切去一角，旁边分别是深绿叶菜和红褐色炖菜",
  },
  "cameroonian-ndole": {
    id: "cuisine-cameroonian-ndole",
    alt: "深绿碎叶裹着浅色花生汁，表面能看到弯曲的熟虾，另盘摆着熟大蕉块",
  },
  "south-african-bobotie": {
    id: "cuisine-south-african-bobotie",
    alt: "切块的碎肉层顶部有烤金黄的蛋奶层，旁边是一小份黄色米饭",
  },
  "louisiana-gumbo": {
    id: "cuisine-louisiana-gumbo",
    alt: "深棕汤里可见虾与切圈秋葵，碗中央盛一小团白米饭",
  },
  "jamaican-jerk-chicken": {
    id: "cuisine-jamaican-jerk-chicken",
    alt: "烤鸡外皮有不规则的深色烤斑，切口露出浅色熟肉，旁边放着豆饭",
  },
  "salvadoran-pupusa": {
    id: "cuisine-salvadoran-pupusa",
    alt: "几张圆厚玉米饼上有细小焦点，掰开一张能看到馅，盘边是卷心菜和红色酱汁",
  },
  "argentinian-empanada": {
    id: "cuisine-argentinian-empanada",
    alt: "三只金黄半月饼中一只掰开露出牛肉馅，完整饼的弧边能看到绞褶",
  },
  "gazpacho-andaluz": {
    id: "cuisine-gazpacho-andaluz",
    alt: "陶碗里的橙红番茄冷汤较稀，另盘有黄瓜丁、绿甜椒丁和一小块面包",
  },
  salmorejo: {
    id: "cuisine-salmorejo",
    alt: "浅碗里橙红色浓番茄糊能留住匙痕，中央有煮熟的碎蛋和火腿粒",
  },
  "onion-soup-gratinee": {
    id: "cuisine-onion-soup-gratinee",
    alt: "带耳陶碗里一片厚面包浮在褐色汤面，覆盖它的奶酪烤成深浅金色",
  },
  "risotto-milanese": {
    id: "cuisine-risotto-milanese",
    alt: "浅白盘中金黄短米粒由浓稠米汁连在一起，表面撒少量碎干酪",
  },
  "mongolian-khuushuur": {
    id: "cuisine-mongolian-khuushuur",
    alt: "两只扁平半月炸饼有起泡的焦黄外皮，切开的一块露出深色熟肉馅",
  },
  sinigang: {
    id: "cuisine-sinigang",
    alt: "清汤碗里能找到肉块、白萝卜片、绿叶菜和长辣椒，旁边另有白饭",
  },
  jambalaya: { id: "cuisine-jambalaya", alt: "陶碗中的橙褐色米粒间有熟虾、圆形熏肠片和绿椒丁" },
  "guatemalan-pepian": {
    id: "cuisine-guatemalan-pepian",
    alt: "红棕色浓汁中有整块熟鸡腿和几块蔬菜，旁边放着薄玉米饼",
  },
  "chilean-pastel-de-choclo": {
    id: "cuisine-chilean-pastel-de-choclo",
    alt: "圆陶盘里黄色玉米糊顶部有焦点，缺口露出底层深色肉馅",
  },
  "ajiaco-bogotano": {
    id: "cuisine-ajiaco-bogotano",
    alt: "稠黄汤里有玉米段、鸡肉丝和熟土豆，另有两小碟酸豆和奶油",
  },
  "twice-cooked-pork": {
    id: "cuisine-twice-cooked-pork",
    alt: "带皮薄肉片边缘卷起，表面有红豆瓣汁，盘中可见蒜苗白茎和绿叶",
  },
  "water-boiled-beef": {
    id: "cuisine-water-boiled-beef",
    alt: "红油汤上覆着成片熟牛肉和细碎红辣椒，碗边露出部分熟菜",
  },
  "salt-baked-chicken": {
    id: "cuisine-salt-baked-chicken",
    alt: "熟鸡切成带骨肉块，肉色浅、皮色微黄，盘边有拆开的包纸",
  },
  "nanjing-salted-duck": {
    id: "cuisine-nanjing-salted-duck",
    alt: "鸭肉切片沿白盘排开，可见浅黄鸭皮、细嫩肉层和小块骨截面",
  },
  "dongpo-pork": {
    id: "cuisine-dongpo-pork",
    alt: "一方深棕肉皮亮润，下面的肥瘦层次分明，碗中有少量浓炖汁",
  },
  "nanchang-mixed-rice-noodles": {
    id: "cuisine-nanchang-mixed-rice-noodles",
    alt: "碗里圆米粉裹着红褐色薄汁，粉间能看到花生、葱末和切碎的腌萝卜",
  },
  roujiamo: { id: "cuisine-roujiamo", alt: "圆馍外壳有焦斑，从开口能看到许多细切的熟肉" },
  "shaanxi-lamb-paomo": {
    id: "cuisine-shaanxi-lamb-paomo",
    alt: "浅汤中有不规则小馍块，碗上有切熟羊肉和葱，旁边一碟糖蒜",
  },
  "taiwan-luroufan": {
    id: "cuisine-taiwan-luroufan",
    alt: "小碗白米饭中央覆有深棕色细切卤肉，旁边是一小撮浅黄腌菜",
  },
  "edomae-nigiri": {
    id: "cuisine-edomae-nigiri",
    alt: "四只椭圆醋饭团各托着一片鱼或虾，可见红鱼肉、炖鳗和银皮鱼",
  },
  "hakata-tonkotsu": {
    id: "cuisine-hakata-tonkotsu",
    alt: "乳白汤里有几片薄叉烧和小粒葱，筷端夹起一束直细面",
  },
  gimbap: { id: "cuisine-gimbap", alt: "切成段的紫菜饭卷露出圆形断面，米饭围着黄萝卜、蛋和绿叶菜" },
  "cantonese-siu-mai": {
    id: "cuisine-cantonese-siu-mai",
    alt: "竹屉里有几只黄皮开口烧卖，馅上各放了一点橙红色胡萝卜丁",
  },
  "cheung-fun": {
    id: "cuisine-cheung-fun",
    alt: "软白粉皮卷里露出虾仁，长白碟底有一层浅褐色豉油汁",
  },
  "char-siu-bao": {
    id: "cuisine-char-siu-bao",
    alt: "竹屉中的白色叉烧包，前面的一个露出湿润的叉烧丁",
  },
  "lo-mai-gai": { id: "cuisine-lo-mai-gai", alt: "开着的褐色荷叶上，深浅不一的糯米围着鸡肉与香菇" },
  "turnip-cake": {
    id: "cuisine-turnip-cake",
    alt: "方形萝卜糕的表面煎成浅金色，切面可见萝卜和点状配料",
  },
  "hong-kong-egg-tart": {
    id: "cuisine-hong-kong-egg-tart",
    alt: "浅金色分层挞皮托着表面光滑的黄色蛋馅，一只切出断面",
  },
  "ham-sui-gok": {
    id: "cuisine-ham-sui-gok",
    alt: "椭圆炸点的金色表面有细气泡，切开的半只露出浅褐色碎馅",
  },
  "ma-lai-go": {
    id: "cuisine-ma-lai-go",
    alt: "棕糖色马拉糕切面的气孔细而密，糕体在竹屉中分成扇片",
  },
  "char-siu-sou": {
    id: "cuisine-char-siu-sou",
    alt: "浅金色酥皮上有芝麻，切开的酥点露出棕红叉烧馅",
  },
  "teochew-fun-guo": {
    id: "cuisine-teochew-fun-guo",
    alt: "三只半透明粉果盛在竹屉，开口的一个露出碎花生和绿叶段",
  },
  "char-siu": { id: "cuisine-char-siu", alt: "椭圆叉烧片在盘里排开，外缘的烤釉色泽较深" },
  "white-cut-chicken": {
    id: "cuisine-white-cut-chicken",
    alt: "斩切整齐的鸡块皮色浅黄，盘边有一小碟姜葱蘸料",
  },
  "claypot-rice": {
    id: "cuisine-claypot-rice",
    alt: "小瓦煲里是白米饭、斜切腊肠和菜心，近处露出煲边的焦香米层",
  },
  "hakka-stuffed-tofu": {
    id: "cuisine-hakka-stuffed-tofu",
    alt: "方形豆腐的上方留着肉馅，浅褐色焖汁围在豆腐底部",
  },
  "meicai-kourou": {
    id: "cuisine-meicai-kourou",
    alt: "五花肉薄片层层叠在一团深色梅菜上，肥瘦相间",
  },
  "teochew-marinated-goose": {
    id: "cuisine-teochew-marinated-goose",
    alt: "一盘带深色鹅皮的卤鹅切片，旁边盛了一小碟浅色蒜醋",
  },
  "cantonese-wonton-noodles": {
    id: "cuisine-cantonese-wonton-noodles",
    alt: "清汤里有细面和几枚浅金色云吞，薄皮下能看见馅料",
  },
  "ten-don": { id: "cuisine-ten-don", alt: "碗里的白米饭上铺炸虾和蔬菜天妇罗，面衣松脆有细孔" },
  "tokyo-soba": { id: "cuisine-tokyo-soba", alt: "浅竹屉上是一团灰褐色荞麦面，旁边有一杯深色蘸汁" },
  "fukagawa-meshi": {
    id: "cuisine-fukagawa-meshi",
    alt: "饭粒露出在浅色味噌汤中，上方有蛤蜊肉和斜切葱段",
  },
  oyakodon: { id: "cuisine-oyakodon", alt: "白米饭上覆着金黄蛋片、鸡块和细洋葱，最上面有一片绿叶" },
  "osaka-okonomiyaki": {
    id: "cuisine-osaka-okonomiyaki",
    alt: "厚菜饼切去一角，断面上卷心菜混在面糊中，表面刷了深色酱汁",
  },
  "hiroshima-okonomiyaki": {
    id: "cuisine-hiroshima-okonomiyaki",
    alt: "圆饼切口露出卷心菜和一整层炒面，顶部刷深色酱汁",
  },
  takoyaki: {
    id: "cuisine-takoyaki",
    alt: "纸盒里的章鱼烧外壳焦黄，打开的一个露出软面糊和小块章鱼",
  },
  "kyoto-yudofu": {
    id: "cuisine-kyoto-yudofu",
    alt: "小锅里的清汤托着白色豆腐块，底部有昆布，旁边备了蘸汁",
  },
  "kyoto-saikyo-yaki": {
    id: "cuisine-kyoto-saikyo-yaki",
    alt: "蓝灰碟盛着一片带皮烤鱼，表面有焦痕，断面呈淡色",
  },
  "aomori-senbei-jiru": {
    id: "cuisine-aomori-senbei-jiru",
    alt: "汤里的大块浅色仙贝边缘已煮软，旁边有鸡肉和细蔬菜",
  },
  "akita-kiritanpo": {
    id: "cuisine-akita-kiritanpo",
    alt: "清鸡汤中有几截带烤痕的中空米棒，也看得见绿叶、菇和鸡肉",
  },
  "nagoya-hitsumabushi": {
    id: "cuisine-nagoya-hitsumabushi",
    alt: "木饭盒上铺切小段的烤鳗鱼，旁边是葱、海苔和汤壶",
  },
  "okinawa-goya-champuru": {
    id: "cuisine-okinawa-goya-champuru",
    alt: "有棱的绿色苦瓜片与浅色豆腐块、蛋和薄肉片拌在一起",
  },
  japchae: { id: "cuisine-japchae", alt: "半透明的褐色粉丝里有胡萝卜丝、深色菇片与叶菜" },
  naengmyeon: {
    id: "cuisine-naengmyeon",
    alt: "钢碗里的清凉汤围着灰色细面，顶上放了煮蛋、黄瓜和薄肉",
  },
  kongguksu: { id: "cuisine-kongguksu", alt: "浅色小麦面露出在乳白豆汤上，点缀细黄瓜丝和黑芝麻" },
  tteokbokki: { id: "cuisine-tteokbokki", alt: "白碗中柱形米糕裹着橙红酱汁，能看见几片折起的鱼饼" },
  jajangmyeon: {
    id: "cuisine-jajangmyeon",
    alt: "浅色面条覆着浓稠黑褐酱汁，里面有蔬菜丁，表面点缀黄瓜丝",
  },
  kkakdugi: { id: "cuisine-kkakdugi", alt: "白萝卜块在小盘里堆起，方形切口挂着红色辣椒颗粒" },
  "doenjang-jjigae": {
    id: "cuisine-doenjang-jjigae",
    alt: "黑色小锅里是棕黄汤汁，浮着方豆腐和绿边西葫芦",
  },
  "sundubu-jjigae": {
    id: "cuisine-sundubu-jjigae",
    alt: "红色锅汤里有不规则的白色嫩豆腐和已经开壳的蛤蜊",
  },
  samgyetang: { id: "cuisine-samgyetang", alt: "清汤里有一只浅色整鸡，周围可见葱段、参和一粒红枣" },
  seolleongtang: { id: "cuisine-seolleongtang", alt: "黑碗中乳白汤上有薄牛肉片，表面撒着青葱" },
  "haemul-pajeon": {
    id: "cuisine-haemul-pajeon",
    alt: "薄煎饼里有长条绿葱和海鲜，盘边的一角被切开",
  },
  bulgogi: { id: "cuisine-bulgogi", alt: "浅褐色牛肉薄片卷起，夹着软洋葱丝，表面撒了芝麻" },
  "sarson-da-saag": {
    id: "cuisine-sarson-da-saag",
    alt: "小碗里是带有碎叶纹理的深绿芥菜泥，中央有一点融化的白黄油",
  },
  "makki-di-roti": {
    id: "cuisine-makki-di-roti",
    alt: "两张粗边淡黄色玉米饼叠放，饼面有烙痕和少许黄油",
  },
  "aloo-paratha": {
    id: "cuisine-aloo-paratha",
    alt: "有深色烙斑的全麦饼掀起一角，露出淡黄色土豆馅",
  },
  "delhi-chaat": {
    id: "cuisine-delhi-chaat",
    alt: "矮盘里能看见酥脆圆饼、豆粒、酸奶和深浅不同的酸辣汁",
  },
  "awadhi-galouti-kebab": {
    id: "cuisine-awadhi-galouti-kebab",
    alt: "三枚深棕色扁肉饼，其中一枚切开露出细软肉馅",
  },
  "kashmiri-rogan-josh": {
    id: "cuisine-kashmiri-rogan-josh",
    alt: "铜碗中红亮油汁裹着羊肉块，其中一块露出骨头",
  },
  "kashmiri-dum-aloo": {
    id: "cuisine-kashmiri-dum-aloo",
    alt: "辛香红汁中是整颗的小土豆，切开的土豆露出浅色内心",
  },
  "banarasi-tamatar-chaat": {
    id: "cuisine-banarasi-tamatar-chaat",
    alt: "小陶杯中是柔软的番茄土豆泥，表面撒有炸脆面屑",
  },
  "punjabi-kadhi": {
    id: "cuisine-punjabi-kadhi",
    alt: "稠黄的酸奶豆粉汁中露出两块炸蔬菜饼，汤面有香料油",
  },
  "kashmiri-yakhni": {
    id: "cuisine-kashmiri-yakhni",
    alt: "浅色酸奶香料汁中可见完整羊肉块，表面散着细小香料",
  },
  rasam: { id: "cuisine-rasam", alt: "钢碗里是清稀的红褐酸汤，表面有咖喱叶和细小香料" },
  vada: { id: "cuisine-vada", alt: "金黄的炸豆圈各留着中孔，掰开的一块可见松软细孔" },
  uttapam: { id: "cuisine-uttapam", alt: "厚米豆饼表面嵌有洋葱和番茄，切面保留松软的浅色内层" },
  "pongal-ven": { id: "cuisine-pongal-ven", alt: "软稠的咸米豆粥上点缀黑胡椒粒、烤腰果和咖喱叶" },
  avial: { id: "cuisine-avial", alt: "多色蔬菜长条裹着湿润椰蓉，配有几片深绿咖喱叶" },
  "pazham-pori": { id: "cuisine-pazham-pori", alt: "长条熟蕉包着一层浅金脆皮，其中一段露出软蕉肉" },
  "meen-moilee": {
    id: "cuisine-meen-moilee",
    alt: "浅黄椰乳汤汁包着鱼块，能看见姜丝、绿辣椒和咖喱叶",
  },
  "gongura-pachadi": {
    id: "cuisine-gongura-pachadi",
    alt: "小碟中是带碎叶纹理的深色酸叶酱，表面有少许香料和红椒",
  },
  "bisi-bele-bath": {
    id: "cuisine-bisi-bele-bath",
    alt: "米和豆煮成柔软稠饭，混着菜丁，上面点缀腰果",
  },
  "ragi-mudde": { id: "cuisine-ragi-mudde", alt: "浅钢盘上是两个深褐色指小米团，旁边有一小碗蘸汤" },
  "neer-dosa": { id: "cuisine-neer-dosa", alt: "蕉叶上的白色薄米饼轻轻折起，表面分布着细小孔洞" },
  "chettinad-pepper-chicken": {
    id: "cuisine-chettinad-pepper-chicken",
    alt: "深色鸡块上裹着粗磨胡椒和收浓的酱汁，盘中有咖喱叶",
  },
  dhokla: { id: "cuisine-dhokla", alt: "浅色米豆蒸糕切成小方块，切面有细孔，表面散有芥菜籽" },
  thepla: { id: "cuisine-thepla", alt: "折起的薄麦饼上能看到小块葫芦巴叶和深色烙斑" },
  undhiyu: { id: "cuisine-undhiyu", alt: "茄子、扁豆荚、块根和两枚蔬菜丸裹着粗粒香料" },
  "dal-baati-churma": {
    id: "cuisine-dal-baati-churma",
    alt: "钢盘里的烤麦团带裂纹，旁边分放豆汤和拌过油糖的粗甜麦屑",
  },
  "gatte-ki-sabzi": {
    id: "cuisine-gatte-ki-sabzi",
    alt: "橙黄色酸奶香料汁中有一片片切成圆段的鹰嘴豆粉卷",
  },
  "pav-bhaji": { id: "cuisine-pav-bhaji", alt: "烤软面包旁盛着橙红蔬菜泥，另放红洋葱碎和一角酸橘" },
  "misal-pav": {
    id: "cuisine-misal-pav",
    alt: "带红油的豆芽咖喱露出小豆粒，撒有炸脆料，旁边放软面包",
  },
  "goan-pork-vindaloo": {
    id: "cuisine-goan-pork-vindaloo",
    alt: "红褐醋蒜酱汁浸着几块熟猪肉，肉上能看到浅色脂层",
  },
  "goan-fish-curry": {
    id: "cuisine-goan-fish-curry",
    alt: "橙红椰浆酸汁中盛着两片横切鱼块，鱼肉轮廓清楚",
  },
  modak: { id: "cuisine-modak", alt: "白色蒸点捏出细褶和尖顶，切面露出深金色椰糖馅" },
  "bengali-shukto": {
    id: "cuisine-bengali-shukto",
    alt: "浅色汤汁裹着苦瓜、薯和蕉块，蔬菜仍保有切好的形状",
  },
  "kolkata-kathi-roll": {
    id: "cuisine-kolkata-kathi-roll",
    alt: "烙饼卷的开口处可见烤肉块、洋葱丝和饼皮内侧的蛋层",
  },
  "mughlai-paratha": {
    id: "cuisine-mughlai-paratha",
    alt: "方形煎饼切开，层起的面皮包着蛋、洋葱和碎馅",
  },
  "bengali-mishti-doi": {
    id: "cuisine-bengali-mishti-doi",
    alt: "赤陶杯里是焦糖色的甜凝乳，挖开一匙后可见细滑内层",
  },
  "litti-chokha": {
    id: "cuisine-litti-chokha",
    alt: "烤麦面团外层有焦斑，切开可见炒豆粉，旁边盛烤茄子番茄泥",
  },
  "bihari-sattu-paratha": {
    id: "cuisine-bihari-sattu-paratha",
    alt: "烙饼掰开可见浅黄色细碎豆粉馅，面层上有深褐烙痕",
  },
  "odisha-dalma": {
    id: "cuisine-odisha-dalma",
    alt: "豆汤中保留南瓜、青蕉和茄子的块状纹理，汤面浮有香料",
  },
  "odisha-chhena-poda": {
    id: "cuisine-odisha-chhena-poda",
    alt: "烤鲜奶酪糕外层深褐，切面呈浅暖色，质地略松",
  },
  "assam-masor-tenga": {
    id: "cuisine-assam-masor-tenga",
    alt: "清浅酸汤里放着煎过的鱼块，旁边能辨认煮软的番茄片",
  },
  "assam-khar": {
    id: "cuisine-assam-khar",
    alt: "淡黄汤汁中可见煮软的青木瓜小块，汤面浮着一条绿辣椒",
  },
  "naga-smoked-pork-bamboo": {
    id: "cuisine-naga-smoked-pork-bamboo",
    alt: "深色熏猪肉块带浅色脂纹，肉间散着细长竹笋条",
  },
  "pakistan-nihari": {
    id: "cuisine-pakistan-nihari",
    alt: "肉羹为深红褐色，碗里仍能看到一块连着纤维的牛肉，表面放姜丝",
  },
  "lahori-fried-fish": {
    id: "cuisine-lahori-fried-fish",
    alt: "金褐炸鱼外壳有细小起伏，掰开能看到湿润的白色鱼肉",
  },
  "pakistan-haleem": {
    id: "cuisine-pakistan-haleem",
    alt: "碗里的麦豆炖肉糊可见细碎肉丝，上面放炸葱和少许姜丝",
  },
  "chapli-kebab": {
    id: "cuisine-chapli-kebab",
    alt: "薄肉饼边缘不规则且煎至焦脆，掰开的部分露出粗绞肉馅",
  },
  "peshawari-karahi": {
    id: "cuisine-peshawari-karahi",
    alt: "深铁锅里羊肉块裹着收浓的番茄汁，表面有绿辣椒和姜丝",
  },
  "bhuna-khichuri": {
    id: "cuisine-bhuna-khichuri",
    alt: "钢盘里的米豆焖饭收得较干，饭粒和黄豆瓣仍能分辨",
  },
  "bangladesh-hilsa-fry": {
    id: "cuisine-bangladesh-hilsa-fry",
    alt: "白饭旁放有两块煎鲥鱼，横切片可见中央鱼骨和一圈鱼皮",
  },
  "bangladesh-panta-bhat": {
    id: "cuisine-bangladesh-panta-bhat",
    alt: "陶碗中白米饭泡在浅浅的清水里，旁边是洋葱和辣椒",
  },
  bhorta: { id: "cuisine-bhorta", alt: "小碟中是一团粗捣土豆泥，可见红葱与辣椒碎" },
  "chitai-pitha": {
    id: "cuisine-chitai-pitha",
    alt: "几个浅圆形米浆蒸饼大小相近，白色朝上表面可见细孔",
  },
  "string-hoppers": {
    id: "cuisine-string-hoppers",
    alt: "细白米线盘叠成一张张薄圆团，盘边另有浅金色椰汁",
  },
  "pol-sambol": { id: "cuisine-pol-sambol", alt: "橙红拌菜里可辨细短椰丝和红葱碎，碗边放一角酸橘" },
  "fish-ambul-thiyal": {
    id: "cuisine-fish-ambul-thiyal",
    alt: "浅陶盘里是收得近干的深褐鱼块，酸辛香料裹在表面",
  },
  "sel-roti": { id: "cuisine-sel-roti", alt: "手浇米浆炸出的细长棕金圆圈略不规则，外壳有小孔" },
  "kewa-datshi": { id: "cuisine-kewa-datshi", alt: "奶酪汁裹着浅黄色土豆片，碗中间有几条绿辣椒" },
  "jasha-maru": { id: "cuisine-jasha-maru", alt: "浅红鸡汤里能看到小鸡块、辣椒段和煮软的番茄" },
  "sri-lanka-kiribath": {
    id: "cuisine-sri-lanka-kiribath",
    alt: "椰浆饭压平后切成几块白色菱形，断面仍能辨认饭粒",
  },
  "sri-lanka-pittu": {
    id: "cuisine-sri-lanka-pittu",
    alt: "蒸成短圆柱的米粉椰蓉糕掰开后，断面散出细小颗粒",
  },
  "sri-lanka-pol-roti": {
    id: "cuisine-sri-lanka-pol-roti",
    alt: "烙椰肉饼两面有深色烙斑，掰开的部分可见细碎椰肉",
  },
  "sri-lanka-lunu-miris": {
    id: "cuisine-sri-lanka-lunu-miris",
    alt: "小碗里的深红辣椒葱泥仍能看见葱碎和粗辣椒粒",
  },
  "iskender-kebab": {
    id: "cuisine-iskender-kebab",
    alt: "番茄酱覆着旋烤肉薄片和面饼块，盘边另有一勺酸奶",
  },
  "imam-bayildi": {
    id: "cuisine-imam-bayildi",
    alt: "整根细茄子自中间剖开，里面填着煮软的洋葱丝和番茄",
  },
  menemen: { id: "cuisine-menemen", alt: "小铜锅里软嫩的蛋与红番茄、绿椒碎相间，旁边有一角面包" },
  "mercimek-corbasi": {
    id: "cuisine-mercimek-corbasi",
    alt: "浅碗中的扁豆汤细滑，表面几点红椒油，碗旁有柠檬",
  },
  "turkish-baklava": {
    id: "cuisine-turkish-baklava",
    alt: "小块烤酥饼切面可见细叠薄皮，中间夹有绿色开心果碎",
  },
  muhlama: { id: "cuisine-muhlama", alt: "铜锅里的浅金玉米奶酪糊有黄油光泽，木勺提起一点奶酪丝" },
  fattoush: { id: "cuisine-fattoush", alt: "黄瓜、番茄和生菜之间夹着脆饼碎片，表面有细小漆树粉" },
  mujaddara: { id: "cuisine-mujaddara", alt: "扁豆和细长米粒拌在盘中，上面堆着焦糖色的细洋葱丝" },
  kibbeh: { id: "cuisine-kibbeh", alt: "纺锤形碎麦肉枣外皮焦褐，一枚切开露出细碎肉馅" },
  kanafeh: { id: "cuisine-kanafeh", alt: "金黄的细丝面盖着浅色软奶酪，切角露出分层" },
  "zereshk-polo": {
    id: "cuisine-zereshk-polo",
    alt: "白米上有藏红花染黄的米粒和细小红色伏牛花果干",
  },
  "kuku-sabzi": {
    id: "cuisine-kuku-sabzi",
    alt: "切开的厚蛋饼里密布深绿香草碎，外缘有煎熟的棕色薄层",
  },
  "ash-reshteh": {
    id: "cuisine-ash-reshteh",
    alt: "浓汤里看得见面条、豆粒和香草，汤面点着发酵乳汁和薄荷油",
  },
  "iranian-dizi": {
    id: "cuisine-iranian-dizi",
    alt: "一边小碗盛着羊肉豆汤，另一边陶盘是捣过的羊肉和豆薯泥",
  },
  "iranian-jujeh-kabab": {
    id: "cuisine-iranian-jujeh-kabab",
    alt: "藏红花鸡串呈金黄色，鸡块带烤痕，旁边放着米饭和烤番茄",
  },
  "yemeni-saltah": {
    id: "cuisine-yemeni-saltah",
    alt: "石碗里的肉菜浓汤表面有浅绿色胡芦巴泡沫，碗边仍看得到汤",
  },
  "gulf-machboos": {
    id: "cuisine-gulf-machboos",
    alt: "大盘里调味长米围着带骨熟鸡肉，旁边有一颗深色干酸橘",
  },
  "omani-shuwa": {
    id: "cuisine-omani-shuwa",
    alt: "打开的深色叶包中是香料烤羊肉，掰开一角可见松软肉纤维",
  },
  "kyrgyz-boorsok": {
    id: "cuisine-kyrgyz-boorsok",
    alt: "炸面块呈大小相近的小方枕形，掰开的一块露出浅色中空处",
  },
  "kyrgyz-laghman": {
    id: "cuisine-kyrgyz-laghman",
    alt: "淡色手拉面上浇有羊肉与蔬菜，碗底可见薄层红褐汤汁",
  },
  "georgian-lobio": {
    id: "cuisine-georgian-lobio",
    alt: "小陶罐中豆粒一部分已煮散，表面点缀香草和碎核桃",
  },
  "armenian-lavash": {
    id: "cuisine-armenian-lavash",
    alt: "几张大片薄饼叠放，饼面有浅色薄处、少量焦斑和柔软折角",
  },
  "armenian-ghapama": {
    id: "cuisine-armenian-ghapama",
    alt: "烤南瓜里塞着米饭、果干与少量坚果，切口露出橙色瓜肉",
  },
  "azeri-qutab": {
    id: "cuisine-azeri-qutab",
    alt: "烙熟的半月形薄饼带斑点，切开可见贴着薄皮的绿叶馅",
  },
  "lomo-saltado": {
    id: "cuisine-lomo-saltado",
    alt: "牛肉条、紫洋葱和番茄同盛，盘中一侧有薯条和白饭",
  },
  "aji-de-gallina": {
    id: "cuisine-aji-de-gallina",
    alt: "金黄色稠汁里能看见细鸡丝，旁边放白饭、熟蛋和黑橄榄",
  },
  "causa-limena": {
    id: "cuisine-causa-limena",
    alt: "两层黄色土豆泥夹着鸡肉馅和鳄梨，边缘呈平整层次",
  },
  "papa-a-la-huancaina": {
    id: "cuisine-papa-a-la-huancaina",
    alt: "熟土豆片上浇有浅黄奶酪辣酱，旁边放熟蛋和黑橄榄",
  },
  "peruvian-anticuchos": {
    id: "cuisine-peruvian-anticuchos",
    alt: "两串薄切烤牛心带深色烤痕，另配大粒玉米和一块土豆",
  },
  "peruvian-pachamanca": {
    id: "cuisine-peruvian-pachamanca",
    alt: "叶垫上分放带皮薯类、玉米段和烤熟的肉块",
  },
  "bolivian-saltena": {
    id: "cuisine-bolivian-saltena",
    alt: "金褐烤馅饼的花褶在顶部，切口可以看到湿润肉馅和豌豆",
  },
  "bolivian-sopa-de-mani": {
    id: "cuisine-bolivian-sopa-de-mani",
    alt: "浅褐色浓花生汤上放着少量炸细薯条和绿叶碎",
  },
  "bolivian-silpancho": {
    id: "cuisine-bolivian-silpancho",
    alt: "薄肉排铺在米饭和圆薯片上，表面有煎蛋和细碎番茄洋葱",
  },
  acaraje: { id: "cuisine-acaraje", alt: "焦金色豆团剖开，夹着虾、浓稠橙黄酱和少量碎蔬菜" },
  "bahia-moqueca": {
    id: "cuisine-bahia-moqueca",
    alt: "深陶锅里鱼块浸在橙红椰乳汁中，能看见椒圈和浮起的油点",
  },
  vatapa: { id: "cuisine-vatapa", alt: "小碗中的橙黄虾坚果酱很稠，勺痕仍可辨认" },
  "brazil-baiao-de-dois": {
    id: "cuisine-brazil-baiao-de-dois",
    alt: "盘中饭粒和豇豆仍能分辨，间有浅色奶酪丁和少量咸肉碎",
  },
  farofa: { id: "cuisine-farofa", alt: "深碟里木薯粗粉粒干爽松散，混有细小煎肉和洋葱碎" },
  "brasil-tacaca": {
    id: "cuisine-brasil-tacaca",
    alt: "深色葫芦碗里是浅黄木薯酸汤、虾和绿叶，碗边可见一点透明淀粉糊",
  },
  brigadeiro: {
    id: "cuisine-brigadeiro",
    alt: "几枚可可炼乳球裹着巧克力碎，剖开的一枚露出密实内馅",
  },
  "argentinian-asado": {
    id: "cuisine-argentinian-asado",
    alt: "木板上分放烤牛肋条、切开的牛排和香肠，旁边有一小碟香草酱",
  },
  "argentinian-locro": {
    id: "cuisine-argentinian-locro",
    alt: "厚炖锅里能辨认大粒白玉米、豆、南瓜和几块肉，表面有一点红色调味汁",
  },
  "uruguayan-chivito": {
    id: "cuisine-uruguayan-chivito",
    alt: "软面包夹着薄牛排、火腿、煎蛋、番茄和叶菜，夹层彼此可辨",
  },
  "chilean-curanto": {
    id: "cuisine-chilean-curanto",
    alt: "叶垫上的熟贝类已经开壳，旁边分放土豆、肉块和浅色薯团",
  },
  "chilean-completo": {
    id: "cuisine-chilean-completo",
    alt: "长面包夹住热狗肠，顶上依次可见番茄丁、鳄梨泥和蛋黄酱",
  },
  arepa: { id: "cuisine-arepa", alt: "厚玉米饼的外面有烙痕，侧开口露出鸡丝和浅绿色鳄梨馅" },
  "bandeja-paisa": {
    id: "cuisine-bandeja-paisa",
    alt: "长盘中米饭、红豆、脆猪皮、煎蛋和蕉片分开盛放",
  },
  "venezuelan-pabellon": {
    id: "cuisine-venezuelan-pabellon",
    alt: "手撕牛肉、黑豆与白饭分区盛放，盘沿排着几片金黄煎甜蕉",
  },
  "venezuelan-hallaca": {
    id: "cuisine-venezuelan-hallaca",
    alt: "一个玉米团仍绑在蕉叶中，另一个拆开后露出黄色玉米面和内馅",
  },
  "ecuadorian-llapingachos": {
    id: "cuisine-ecuadorian-llapingachos",
    alt: "圆形酥边土豆饼切开后，浅黄薯泥中可见一薄层奶酪",
  },
  "bahia-abara": { id: "cuisine-bahia-abara", alt: "半掀开的深色蕉叶露出橙黄色豆团，切面湿润细密" },
  "turkish-yufka": {
    id: "cuisine-turkish-yufka",
    alt: "几张圆形薄面饼摞在布上，轻卷的饼边能看出薄度，饼面有浅褐烙斑",
  },
  "turkish-gozleme": {
    id: "cuisine-turkish-gozleme",
    alt: "方形薄馅饼表面有烙斑，切面可见薄薄一层白奶酪和欧芹",
  },
  "turkish-pide": {
    id: "cuisine-turkish-pide",
    alt: "细长船形面饼两端收尖，烤黄的边沿围着肉末和蔬菜",
  },
  "bun-cha": { id: "cuisine-bun-cha", alt: "蘸汁碗里有炭烤猪肉片和小肉饼，细米粉和香草分别盛放" },
  "cha-ca-la-vong": {
    id: "cuisine-cha-ca-la-vong",
    alt: "金黄鱼块与莳萝、葱段同锅，旁边另盛米粉和花生",
  },
  "banh-cuon": { id: "cuisine-banh-cuon", alt: "白色薄蒸米皮卷起肉末和木耳，表面撒有炸红葱" },
  "xoi-xeo": { id: "cuisine-xoi-xeo", alt: "浅碗里是黄色糯米饭、刨细的绿豆和酥脆炸红葱" },
  "bun-bo-hue": { id: "cuisine-bun-bo-hue", alt: "红橙色汤里可见粗圆米粉、牛肉片和葱" },
  "mi-quang": { id: "cuisine-mi-quang", alt: "宽扁米面上有虾、肉片和花生，碗边靠着芝麻脆米纸" },
  "cao-lau": { id: "cuisine-cao-lau", alt: "黄棕色面条上放着烧猪肉、香草和方形脆面块" },
  "banh-mi": { id: "cuisine-banh-mi", alt: "脆壳夹馅面包里露出肉片、腌胡萝卜、白萝卜和香草" },
  "goi-cuon": { id: "cuisine-goi-cuon", alt: "半透明软米纸包着熟虾、细米粉和绿叶，旁边有蘸酱" },
  "banh-xeo": { id: "cuisine-banh-xeo", alt: "金黄米煎饼对折，薄脆边下能看到虾和芽菜" },
  "hu-tieu": { id: "cuisine-hu-tieu", alt: "清汤中能看到细粉、猪肉片、熟虾和葱" },
  "com-tam": { id: "cuisine-com-tam", alt: "小碎米饭旁放着烤排骨、黄瓜和腌萝卜" },
  "filipino-adobong-puti": {
    id: "cuisine-filipino-adobong-puti",
    alt: "米白色鸡块周围是浅色醋汁、蒜瓣和几粒黑胡椒",
  },
  "filipino-adobong-gata": {
    id: "cuisine-filipino-adobong-gata",
    alt: "乳白椰乳醋汁裹着带骨鸡块，汁中有几段辣椒和蒜",
  },
  "banyumas-keripik-tempe": {
    id: "cuisine-banyumas-keripik-tempe",
    alt: "几张薄而平的方形天贝脆片斜叠，折断处还能看见豆粒",
  },
  "gaeng-keow-wan": {
    id: "cuisine-gaeng-keow-wan",
    alt: "淡绿色椰浆咖喱里有鸡肉、泰国小茄子和罗勒叶",
  },
  "pad-krapao": {
    id: "cuisine-pad-krapao",
    alt: "金黄脆边煎蛋放在米饭上，另一侧是蒜辣椒和圣罗勒炒肉末",
  },
  "mango-sticky-rice": {
    id: "cuisine-mango-sticky-rice",
    alt: "成熟芒果切成长片，旁边的白糯米饭淋了椰浆",
  },
  "tom-kha-gai": { id: "cuisine-tom-kha-gai", alt: "白色椰汁鸡汤里能辨认南姜片、香茅和鸡肉" },
  "thai-khao-soi": {
    id: "cuisine-thai-khao-soi",
    alt: "橙金咖喱汤中有鸡腿和软蛋面，上方另堆一撮炸脆面",
  },
  "sai-ua": { id: "cuisine-sai-ua", alt: "香肠外皮焦褐，切成圆片后可见细碎香草和香料" },
  "isaan-som-tam": {
    id: "cuisine-isaan-som-tam",
    alt: "青木瓜细丝拌了西红柿、长豆角、辣椒和少许花生碎",
  },
  "isaan-larb": { id: "cuisine-isaan-larb", alt: "熟猪肉末上有红葱、薄荷和烘米粉，旁边单放糯米饭" },
  "massaman-curry": { id: "cuisine-massaman-curry", alt: "棕色椰浆咖喱里是软炖牛肉块、土豆和花生" },
  "gaeng-tai-pla": {
    id: "cuisine-gaeng-tai-pla",
    alt: "深棕色鱼肚咖喱中有鱼肉、竹笋、小茄子和长豆角",
  },
  "gado-gado": { id: "cuisine-gado-gado", alt: "花生酱淋在蔬菜、豆腐、熟蛋和米糕上" },
  "nasi-goreng-id": { id: "cuisine-nasi-goreng-id", alt: "深褐色炒饭上放着煎蛋，旁边有黄瓜和脆片" },
  "sate-madura": { id: "cuisine-sate-madura", alt: "细竹签串着烤鸡块，肉上有花生酱和少量甜酱油" },
  "soto-ayam": { id: "cuisine-soto-ayam", alt: "金黄鸡汤中能辨认鸡丝、粉丝和切开的熟蛋" },
  "tempe-mendoan": {
    id: "cuisine-tempe-mendoan",
    alt: "浅金面衣裹着几片薄天贝，边缘有细葱和可辨认的豆粒",
  },
  pempek: { id: "cuisine-pempek", alt: "金黄鱼饼切开露出熟蛋，旁边有圆柱鱼饼和深色蘸汁" },
  rawon: { id: "cuisine-rawon", alt: "近黑色的牛肉汤里有炖牛肉块，上面放着白豆芽和葱" },
  gudeg: { id: "cuisine-gudeg", alt: "棕色嫩菠萝蜜块还能看出纤维，旁边摆着白饭和卤蛋" },
  "balinese-lawar": { id: "cuisine-balinese-lawar", alt: "切细的长豆角拌着浅色椰丝和少量熟鸡肉末" },
  "nasi-lemak": { id: "cuisine-nasi-lemak", alt: "蕉叶摊开后可见椰浆饭、参巴酱、小鱼干、花生和蛋" },
  "char-kway-teow": {
    id: "cuisine-char-kway-teow",
    alt: "宽粿条与豆芽、蛋、腊肠和虾混炒，部分面条带深色锅痕",
  },
  "katong-laksa": { id: "cuisine-katong-laksa", alt: "橙色椰浆汤里的粗米粉切得短，汤匙托着几段粉" },
  "roti-canai": { id: "cuisine-roti-canai", alt: "圆形煎饼的边缘露出薄层，旁边另盛一小碗豆咖喱" },
  "singapore-chilli-crab": {
    id: "cuisine-singapore-chilli-crab",
    alt: "分块的熟蟹覆着番茄辣汁，另盛金黄色炸馒头",
  },
  "bak-kut-teh": { id: "cuisine-bak-kut-teh", alt: "浅色胡椒汤里放着带骨猪肋排，旁边另盛油条" },
  "kaya-toast": { id: "cuisine-kaya-toast", alt: "薄片脆吐司切成三角，夹层露出咖椰酱和一片黄油" },
  "kare-kare": { id: "cuisine-kare-kare", alt: "浓花生酱裹着带骨牛尾、茄子和长豆角，旁边另盛虾酱" },
  "philippine-lechon": {
    id: "cuisine-philippine-lechon",
    alt: "蕉叶上的烤全猪表皮带脆泡，前景另放几片带皮熟肉",
  },
  sisig: { id: "cuisine-sisig", alt: "黑色铁盘上是带焦边的细碎猪肉、紫洋葱和一颗切开的酸橘" },
  "pancit-bihon": {
    id: "cuisine-pancit-bihon",
    alt: "细米粉和卷心菜、胡萝卜、肉虾炒在一起，旁边可挤酸橘",
  },
  "halo-halo": {
    id: "cuisine-halo-halo",
    alt: "玻璃杯中能看到甜豆、果胶和奶刨冰，上面放了紫山药泥和焦糖蛋奶布丁",
  },
  "lahpet-thoke": { id: "cuisine-lahpet-thoke", alt: "深绿色发酵茶叶周围有炸豆、花生、芝麻和蒜片" },
  "shan-noodles": {
    id: "cuisine-shan-noodles",
    alt: "米粉上放着番茄煮熟的鸡肉碎、葱和花生，碗里汤汁少",
  },
  "amok-trei": { id: "cuisine-amok-trei", alt: "蕉叶盒盛着蒸成软羹的椰香鱼，开口能看见熟鱼块" },
  "nom-banh-chok": {
    id: "cuisine-nom-banh-chok",
    alt: "细白米粉浇浅绿色鱼汁，碗边放黄瓜丝、长豆角和香叶",
  },
  "lao-lap": { id: "cuisine-lao-lap", alt: "熟鸡肉碎拌香草、红葱、烘米粉，另有竹篮盛糯米饭" },
  "tam-mak-hoong": {
    id: "cuisine-tam-mak-hoong",
    alt: "青木瓜丝和番茄拌有深色鱼汁，盘旁放着捣拌所用的臼",
  },
  "moroccan-pastilla": {
    id: "cuisine-moroccan-pastilla",
    alt: "圆形薄皮馅饼切下一角，露出禽肉丝和杏仁碎，表面有浅浅糖粉",
  },
  harira: { id: "cuisine-harira", alt: "砖红色稠汤中有鹰嘴豆、扁豆、细面和切碎的香草" },
  rfissa: { id: "cuisine-rfissa", alt: "撕开的薄饼吸了鸡汁，鸡块、扁豆和洋葱铺在上面" },
  zaalouk: { id: "cuisine-zaalouk", alt: "茄子和番茄煮成半泥状，仍有软茄纤维，旁边放着面包" },
  "algerian-rechta": {
    id: "cuisine-algerian-rechta",
    alt: "细蒸面上有鸡肉、鹰嘴豆和萝卜块，碗底带少量浅色汤汁",
  },
  "tunisian-brik": {
    id: "cuisine-tunisian-brik",
    alt: "半月形薄面皮炸得金黄，边缘带小泡，切口露出馅心",
  },
  "tunisian-lablabi": {
    id: "cuisine-tunisian-lablabi",
    alt: "热鹰嘴豆汤浸着撕开的面包块，浮着少量辣酱和孜然",
  },
  "tunisian-harissa": {
    id: "cuisine-tunisian-harissa",
    alt: "深红辣椒糊质地浓稠，勺子划过处留下沟纹",
  },
  "mauritanian-mechoui": {
    id: "cuisine-mauritanian-mechoui",
    alt: "一大块慢烤羊肉外层焦褐，撕开的地方露出熟软肉丝",
  },
  "ful-medames": {
    id: "cuisine-ful-medames",
    alt: "软煮蚕豆有的完整、有的压碎，边上另放柠檬和面饼",
  },
  "egyptian-taameya": {
    id: "cuisine-egyptian-taameya",
    alt: "扁圆炸豆饼外壳金黄，掰开可见绿色香草碎",
  },
  "egyptian-molokhia": {
    id: "cuisine-egyptian-molokhia",
    alt: "深绿汤面能看到细碎菜叶和少量蒜粒，旁边另盛米饭",
  },
  "egyptian-fattah": {
    id: "cuisine-egyptian-fattah",
    alt: "米饭和带汤熟牛肉叠在烤脆面包块上，表面有蒜醋番茄汁",
  },
  "egyptian-om-ali": {
    id: "cuisine-egyptian-om-ali",
    alt: "小陶碗里是牛奶浸软的酥皮，表面有烤痕、坚果和果干",
  },
  "misir-wat": {
    id: "cuisine-misir-wat",
    alt: "稠红扁豆炖酱盛在有细孔的因杰拉上，还能辨认一些软扁豆",
  },
  shiro: { id: "cuisine-shiro", alt: "柔滑的豆粉浓酱装在陶碗里，旁边另盛卷起的因杰拉" },
  "ethiopian-tibs": {
    id: "cuisine-ethiopian-tibs",
    alt: "煎香的牛肉小块和洋葱、青椒同锅，旁边另有因杰拉",
  },
  "eritrean-zigni": {
    id: "cuisine-eritrean-zigni",
    alt: "砖红色浓炖汁裹着熟牛肉丁，下面垫着一张带孔的薄饼",
  },
  "eritrean-ga-at": {
    id: "cuisine-eritrean-ga-at",
    alt: "浅色谷粉团中间挖出圆形凹窝，盛着橙红色香料油脂",
  },
  "ethiopian-firfir": {
    id: "cuisine-ethiopian-firfir",
    alt: "带小孔的软薄饼撕成不规则碎片，吸了红色酱汁",
  },
  "senegal-yassa": { id: "cuisine-senegal-yassa", alt: "熟鸡块上铺着煮软的浅褐洋葱，旁边盛白饭" },
  "senegal-mafe": {
    id: "cuisine-senegal-mafe",
    alt: "浓花生酱裹着熟牛肉、土豆和胡萝卜，旁边是白饭",
  },
  "ghanaian-waakye": {
    id: "cuisine-ghanaian-waakye",
    alt: "暗红色米饭和豇豆混煮，旁边放熟蛋与少量深色辣酱",
  },
  "ghanaian-kenkey": {
    id: "cuisine-ghanaian-kenkey",
    alt: "浅色发酵玉米团从干玉米叶中解开，旁边另有烤鱼和辣酱",
  },
  "ghanaian-banku": {
    id: "cuisine-ghanaian-banku",
    alt: "两团光滑浅色面团与烤鱼同盘，旁边有红辣椒酱",
  },
  "nigerian-egusi": {
    id: "cuisine-nigerian-egusi",
    alt: "汤里有磨瓜籽形成的金黄碎粒、深绿菜叶和熟肉，旁边另盛主食团",
  },
  "nigerian-moin-moin": {
    id: "cuisine-nigerian-moin-moin",
    alt: "绿叶打开后露出蒸成形的橙黄豆糕，切面带一块熟蛋",
  },
  "nigerian-akara": {
    id: "cuisine-nigerian-akara",
    alt: "几只炸豇豆团外壳金黄，掰开后能看到松软浅色豆心",
  },
  "nigerian-suya": {
    id: "cuisine-nigerian-suya",
    alt: "细签串着薄烤牛肉片，表面有红褐香料粉，旁边是生洋葱",
  },
  "west-african-fufu": {
    id: "cuisine-west-african-fufu",
    alt: "光滑的熟木薯和大蕉捣团放在浅碗里，旁边有汤和熟肉",
  },
  "ivoirian-attieke": {
    id: "cuisine-ivoirian-attieke",
    alt: "浅白木薯细粒松散堆着，靠勺子的一侧能看到不规则小颗粒",
  },
  "ivoirian-garba": {
    id: "cuisine-ivoirian-garba-v2",
    alt: "粗细不一、略结团的熟木薯粒放在炸鱼块旁，还有碎洋葱和辣椒",
  },
  "kenyan-nyama-choma": {
    id: "cuisine-kenyan-nyama-choma",
    alt: "烤山羊肉顺着骨切成块，旁边分别放生拌番茄洋葱和乌加里",
  },
  "kenyan-githeri": {
    id: "cuisine-kenyan-githeri",
    alt: "煮软的白玉米粒和红斑豆仍各有轮廓，碗底带少量菜汁",
  },
  "kenyan-sukuma-wiki": {
    id: "cuisine-kenyan-sukuma-wiki",
    alt: "切细的深绿叶菜和番茄、红葱炒软，与浅色玉米团分放",
  },
  "zanzibar-pilau": {
    id: "cuisine-zanzibar-pilau",
    alt: "棕色香料米饭颗粒分明，饭里有牛肉块和少量土豆",
  },
  "tanzanian-mchuzi-wa-samaki": {
    id: "cuisine-tanzanian-mchuzi-wa-samaki",
    alt: "浅橙椰浆番茄汁中有煨好的鱼块，裂开处能看到熟鱼肉",
  },
  "east-african-mandazi": {
    id: "cuisine-east-african-mandazi",
    alt: "三角形炸面点外壳金黄，掰开能看见蓬松面心，旁边有茶",
  },
  "ugandan-matoke": {
    id: "cuisine-ugandan-matoke",
    alt: "蕉叶展开后露出浅黄色蒸大蕉泥，旁边另放一碗酱",
  },
  "congolese-pondu": {
    id: "cuisine-congolese-pondu",
    alt: "炖熟的木薯叶搅成深绿色稠菜，能见少量鱼肉碎",
  },
  "congolese-moambe": {
    id: "cuisine-congolese-moambe",
    alt: "橙褐色棕榈果酱裹着熟鸡，旁边另盛白饭",
  },
  "cameroonian-koki": {
    id: "cuisine-cameroonian-koki",
    alt: "叶包打开后露出橙黄色蒸豆糕，切面有细小气孔",
  },
  "south-african-pap": {
    id: "cuisine-south-african-pap",
    alt: "白色玉米粉煮成松散小团，旁边另盛肉汁",
  },
  "south-african-bunny-chow": {
    id: "cuisine-south-african-bunny-chow",
    alt: "方块白面包挖空装咖喱豆，挖出的白面包芯放在旁边",
  },
  "south-african-boerewors": {
    id: "cuisine-south-african-boerewors",
    alt: "盘曲香肠外皮带烤痕，切片露出粗粒熟肉馅",
  },
  "zimbabwean-sadza": {
    id: "cuisine-zimbabwean-sadza",
    alt: "密实的白玉米粉团和熟叶菜分放，肉汤另盛",
  },
  "mozambican-matapa": {
    id: "cuisine-mozambican-matapa",
    alt: "细碎熟叶在椰乳和花生酱汁里炖浓，表面有少量熟虾",
  },
  "egyptian-aish-baladi": {
    id: "cuisine-egyptian-aish-baladi",
    alt: "圆面饼有褐色烙斑与麦麸，撕开的边上露出两层之间的口袋",
  },
  chilaquiles: {
    id: "cuisine-chilaquiles",
    alt: "三角玉米饼片裹红酱，饼尖仍能辨认，上面有碎奶酪、洋葱和熟鸡丝",
  },
  "mexican-tamales": {
    id: "cuisine-mexican-tamales",
    alt: "玉米苞叶解开后露出蒸熟的淡黄玉米面团，断面有红椒肉馅",
  },
  pozole: {
    id: "cuisine-pozole",
    alt: "红汤里有煮开花的大玉米粒和熟猪肉，萝卜片、卷心菜和青柠另盛",
  },
  tlacoyo: {
    id: "cuisine-tlacoyo",
    alt: "梭形蓝玉米厚饼的切面露出豆馅，饼面放少量仙人掌丁和碎奶酪",
  },
  "tacos-de-canasta": {
    id: "cuisine-tacos-de-canasta",
    alt: "几只带橙色油痕的软玉米饼在有衬布的篮里叠放，边上露出一点土豆馅",
  },
  "torta-de-chilaquiles": {
    id: "cuisine-torta-de-chilaquiles",
    alt: "软面包从中间剖开，夹着裹红酱的三角玉米饼片和少量碎奶酪",
  },
  "quesadilla-central-mexico": {
    id: "cuisine-quesadilla-central-mexico",
    alt: "对折的烙玉米饼露出深色玉米乌米馅，表面有小块烙斑",
  },
  "puebla-chiles-en-nogada": {
    id: "cuisine-puebla-chiles-en-nogada",
    alt: "浅色核桃酱覆在填馅青辣椒上，露出一点椒皮并撒有石榴籽",
  },
  "pollo-mole-poblano": {
    id: "cuisine-pollo-mole-poblano",
    alt: "熟鸡块上淋着深红棕色莫莱酱，酱面撒白芝麻，米饭另放",
  },
  "mole-negro": { id: "cuisine-mole-negro", alt: "近黑色的瓦哈卡莫莱酱覆住熟禽肉，旁边另放玉米饼" },
  tlayuda: { id: "cuisine-tlayuda", alt: "一张张开的薄脆大玉米饼抹豆泥，铺着奶酪丝、卷心菜和烤肉" },
  memela: { id: "cuisine-memela", alt: "三张带捏边的小厚玉米饼抹黑豆泥，上面有碎奶酪和少量红酱" },
  "sopa-de-guia": {
    id: "cuisine-sopa-de-guia",
    alt: "清汤中有嫩南瓜藤、黄色南瓜花和成段玉米，另能看见小面团",
  },
  "cochinita-pibil": {
    id: "cuisine-cochinita-pibil",
    alt: "蕉叶上的胭脂红炖猪肉拆成细丝，旁边是一撮粉红腌洋葱",
  },
  papadzules: {
    id: "cuisine-papadzules",
    alt: "玉米饼卷的切口露出碎熟蛋，外面淋浅绿南瓜籽酱和少许番茄汁",
  },
  panuchos: { id: "cuisine-panuchos", alt: "煎炸玉米饼的边缝露出黑豆泥，饼面有熟鸡丝与腌红葱" },
  "poc-chuc": { id: "cuisine-poc-chuc", alt: "薄烤猪肉带明显焦痕，粉红腌葱和番茄酱放在一侧" },
  birria: { id: "cuisine-birria", alt: "红棕辣椒汤中是炖软肉块和肉丝，青柠与软玉米饼另放" },
  carnitas: { id: "cuisine-carnitas", alt: "熟猪肉切成不规则块，能看出软肉丝和深色焦边" },
  "torta-ahogada": {
    id: "cuisine-torta-ahogada",
    alt: "夹熟猪肉的硬壳面包半浸在红汁里，仍能看见完整外形",
  },
  "sonoran-flour-tortilla": {
    id: "cuisine-sonoran-flour-tortilla",
    alt: "几张宽大的小麦薄饼摞放在布上，边缘柔软并带褐色烙斑",
  },
  machaca: { id: "cuisine-machaca", alt: "细肉丝与炒蛋、小块番茄和青椒同炒，旁边另有小麦薄饼" },
  "baja-fish-taco": {
    id: "cuisine-baja-fish-taco",
    alt: "软玉米饼托着金黄炸鱼条、卷心菜丝和白酱，旁边有青柠",
  },
  "sinaloa-aguachile": {
    id: "cuisine-sinaloa-aguachile",
    alt: "熟虾版青辣椒虾冷盘，粉红虾、黄瓜和红葱浸在浅绿色汁里",
  },
  "southern-shrimp-grits": {
    id: "cuisine-southern-shrimp-grits",
    alt: "煮软的粗玉米糊上放煎熟虾，周围留有些许褐色锅汁",
  },
  "texas-smoked-brisket": {
    id: "cuisine-texas-smoked-brisket",
    alt: "牛胸厚切片有深色外壳和一圈浅红烟熏带，中心是熟肉",
  },
  "carolina-pulled-pork": {
    id: "cuisine-carolina-pulled-pork",
    alt: "拆散的熏猪肉丝有深色焦边，卷心菜沙拉与面包另放",
  },
  "southern-cornbread": {
    id: "cuisine-southern-cornbread",
    alt: "铸铁锅烤的圆玉米面包切出一角，能看到浅黄内瓤和金棕脆底",
  },
  "new-england-clam-chowder": {
    id: "cuisine-new-england-clam-chowder",
    alt: "奶白色浓汤里有土豆小块与熟蛤蜊，饼干另盛",
  },
  "maine-lobster-roll": {
    id: "cuisine-maine-lobster-roll",
    alt: "两侧烤黄的软面包装着拌过蛋黄酱的熟龙虾块",
  },
  "new-york-bagel": {
    id: "cuisine-new-york-bagel",
    alt: "棕金色圆面包表皮有光泽，横着切开能看到紧实的内芯",
  },
  "chicago-deep-dish": {
    id: "cuisine-chicago-deep-dish",
    alt: "深盘披萨切出一角，可见高饼壳、下层奶酪与上面的番茄汁",
  },
  "california-cioppino": {
    id: "cuisine-california-cioppino",
    alt: "红色番茄汤中能看到熟鱼、虾、煮开壳的贝和蟹块",
  },
  "navajo-fry-bread": {
    id: "cuisine-navajo-fry-bread",
    alt: "圆形炸面饼表面起泡并带焦斑，掰开露出浅色面心",
  },
  "hawaiian-poke": {
    id: "cuisine-hawaiian-poke",
    alt: "红色金枪鱼块拌海藻和少量坚果碎，盛在一只浅碗里",
  },
  "quebec-tourtiere": {
    id: "cuisine-quebec-tourtiere",
    alt: "双层酥皮肉派切出一角，里面是熟肉末，表面有烤出的裂纹",
  },
  "montreal-smoked-meat": {
    id: "cuisine-montreal-smoked-meat",
    alt: "黑麦面包之间叠着厚切熏牛胸肉，切口附近露出少量黄芥末",
  },
  "canadian-butter-tart": {
    id: "cuisine-canadian-butter-tart",
    alt: "小酥壳烤成金黄，切开后能看到柔软的琥珀色糖馅",
  },
  "atlantic-fish-and-brewis": {
    id: "cuisine-atlantic-fish-and-brewis",
    alt: "复水后烧熟的硬饼块和鳕鱼碎拌在一起，表面撒褐色肥肉碎",
  },
  "canadian-bannock": {
    id: "cuisine-canadian-bannock",
    alt: "圆面饼表面带金棕煎痕，切开露出较厚的浅色面心",
  },
  "jamaican-ackee-saltfish": {
    id: "cuisine-jamaican-ackee-saltfish",
    alt: "浅黄熟阿开果瓣与鳕鱼碎、洋葱和少量彩椒轻拌，果瓣保有形状",
  },
  "jamaican-rice-and-peas": {
    id: "cuisine-jamaican-rice-and-peas",
    alt: "椰浆焖熟的长粒米之间混着红豆，盘边有一小枝百里香",
  },
  "puerto-rican-mofongo": {
    id: "cuisine-puerto-rican-mofongo",
    alt: "捣紧的大蕉团露出碎粒和脆皮小块，旁边另盛蒜香熟虾",
  },
  "cuban-ropa-vieja": {
    id: "cuisine-cuban-ropa-vieja",
    alt: "熟牛肉拆成纤维丝，和椒条在番茄汁里煨；米饭和黑豆分放",
  },
  "haitian-griot": {
    id: "cuisine-haitian-griot",
    alt: "炸猪肉块的外层金棕，旁边放着细切卷心菜和胡萝卜辣腌菜",
  },
  "trinidad-doubles": {
    id: "cuisine-trinidad-doubles",
    alt: "两张小炸饼叠在纸上，托着黄咖喱鹰嘴豆和少量蘸汁",
  },
  "guatemalan-kakik": {
    id: "cuisine-guatemalan-kakik",
    alt: "红橙色香草汤中有大块熟火鸡，旁边另盛浅色主食",
  },
  "honduran-baleada": {
    id: "cuisine-honduran-baleada",
    alt: "柔软小麦饼对折，开口露出豆泥、碎奶酪和少量奶油",
  },
  "costa-rica-gallo-pinto": {
    id: "cuisine-costa-rica-gallo-pinto",
    alt: "米饭和黑豆同炒，粒间有小红椒碎，盘旁另放炒蛋",
  },
  "nicaragua-nacatamal": {
    id: "cuisine-nicaragua-nacatamal",
    alt: "蕉叶包打开后露出蒸熟玉米团，切口可见熟猪肉、米和菜馅",
  },
  "panama-sancocho": {
    id: "cuisine-panama-sancocho",
    alt: "清鸡汤中放熟鸡和几块浅色山药类根茎，旁边单盛米饭",
  },
  "trinidad-aloo-pie": {
    id: "cuisine-trinidad-aloo-pie",
    alt: "长形炸饼从一角开口，露出黄色调味土豆泥，旁边有罗望子蘸汁",
  },
  "trinidad-pholourie": {
    id: "cuisine-trinidad-pholourie",
    alt: "小圆炸团色泽金黄，掰开有松软小孔，旁边单放深色罗望子汁",
  },
  "aioli-provencal": {
    id: "cuisine-aioli-provencal",
    alt: "一碗稠蒜油酱放在中央，旁边分别摆着煮土豆、胡萝卜、四季豆、蛋与鳕鱼",
  },
  "salade-nicoise": {
    id: "cuisine-salade-nicoise",
    alt: "生番茄、甜椒和葱上放金枪鱼块、凤尾鱼、黑橄榄及熟蛋块",
  },
  socca: { id: "cuisine-socca", alt: "宽铜盘里的薄鹰嘴豆饼表面有焦斑，纸上放着一片撒过黑胡椒的饼" },
  pissaladiere: {
    id: "cuisine-pissaladiere",
    alt: "方切薄饼上铺软洋葱丝，凤尾鱼和小黑橄榄留在表面",
  },
  "pieds-paquets": {
    id: "cuisine-pieds-paquets",
    alt: "浅橙色炖汁中有三个扎好的羊肚包和一小段羊蹄，旁放熟土豆",
  },
  "daube-provencale": {
    id: "cuisine-daube-provencale",
    alt: "深色酒汁里有厚切牛肉块、胡萝卜、少量黑橄榄和一缕橙皮",
  },
  "coq-au-vin": { id: "cuisine-coq-au-vin", alt: "红酒汁里的带骨鸡块旁散着小蘑菇、小洋葱和培根丁" },
  "oeufs-en-meurette": {
    id: "cuisine-oeufs-en-meurette",
    alt: "烤面包上放水波蛋，碟底环着深红酒汁和小培根丁",
  },
  "escargots-bourgogne": {
    id: "cuisine-escargots-bourgogne",
    alt: "六个蜗牛壳朝上摆在有凹槽的盘里，壳口可见融化的欧芹蒜黄油",
  },
  gougeres: { id: "cuisine-gougeres", alt: "几枚金黄奶酪泡芙中有一枚掰开，露出薄壳包住的空腔" },
  "lyonnaise-salad": {
    id: "cuisine-lyonnaise-salad",
    alt: "卷曲苦叶上放着脆面包丁、培根条和一枚水波蛋",
  },
  "quenelles-lyonnaises": {
    id: "cuisine-quenelles-lyonnaises",
    alt: "两枚长椭圆梭鱼软丸在橙粉色甲壳鲜汁里焗熟，顶面泛浅褐色",
  },
  "tablier-de-sapeur": {
    id: "cuisine-tablier-de-sapeur",
    alt: "方切炸牛肚的金黄外层下露出浅色蜂窝纹，旁边另盛蘸酱",
  },
  "croque-monsieur": {
    id: "cuisine-croque-monsieur",
    alt: "三明治切口露出火腿夹层，方吐司顶上的奶酪和白酱已烤成褐斑",
  },
  "alsatian-choucroute": {
    id: "cuisine-alsatian-choucroute",
    alt: "浅色酸菜旁放两种香肠、厚片熏肉和煮土豆",
  },
  "tarte-flambee": {
    id: "cuisine-tarte-flambee",
    alt: "不规则薄饼的焦脆边围着浅色奶油、细洋葱片和咸肉条",
  },
  "quiche-lorraine": {
    id: "cuisine-quiche-lorraine",
    alt: "洛林咸挞切开后露出嫩浅色蛋奶馅，馅里散着培根丁",
  },
  potjevleesch: {
    id: "cuisine-potjevleesch",
    alt: "切开的浅色冷肉冻里，透明肉冻填在不同熟肉块之间",
  },
  "paris-brest": {
    id: "cuisine-paris-brest",
    alt: "车轮形泡芙横切，果仁焦糖奶油挤成一圈，烤杏仁片留在上壳",
  },
  "breton-galette": {
    id: "cuisine-breton-galette",
    alt: "深色荞麦薄饼四边向内折，露出中央的火腿、融化奶酪和煎蛋",
  },
  "kouign-amann": {
    id: "cuisine-kouign-amann",
    alt: "圆形黄油糖酥饼切开，深色焦糖外缘包住层层浅色酥皮",
  },
  "norman-moules": {
    id: "cuisine-norman-moules",
    alt: "蓝黑色贻贝壳蒸开露出金黄贝肉，碗底有浅色奶油果酒汁",
  },
  "norman-apple-tart": {
    id: "cuisine-norman-apple-tart",
    alt: "短酥皮挞切面露出凝住的蛋奶馅和果片，表层苹果烤出了焦色",
  },
  cassoulet: { id: "cuisine-cassoulet", alt: "陶锅中白豆围着鸭腿和香肠，勺子拨开薄焦壳露出软豆" },
  "confit-de-canard": {
    id: "cuisine-confit-de-canard",
    alt: "金褐色脆皮包住一整只油封鸭腿，盘边放着几片烤土豆",
  },
  "bordelaise-canele": {
    id: "cuisine-bordelaise-canele",
    alt: "几枚深褐色条纹可露丽中有一枚切开，露出带小孔的湿润浅黄内芯",
  },
  "alpine-tartiflette": {
    id: "cuisine-alpine-tartiflette",
    alt: "焗盘边角露出软土豆片、洋葱和咸肉丁，表面覆着融化的萨瓦奶酪",
  },
  aligot: { id: "cuisine-aligot", alt: "勺子从铜锅里牵起一条宽长的浅色奶酪土豆泥" },
  "toulouse-sausage": {
    id: "cuisine-toulouse-sausage",
    alt: "一根图卢兹粗香肠切开露出猪肉和脂肪颗粒，另一根完整放在旁边",
  },
  "pan-bagnat": { id: "cuisine-pan-bagnat", alt: "圆面包边缘露出番茄、熟蛋、鱼肉和黑橄榄" },
  ossobuco: {
    id: "cuisine-ossobuco",
    alt: "横切小牛膝的中央露出圆骨和骨髓，边上有炖汁、少量柠檬欧芹末和藏红花饭",
  },
  "risotto-nero": {
    id: "cuisine-risotto-nero",
    alt: "墨鱼汁把米染成近黑色，能看清独立米粒和短小的熟墨鱼片",
  },
  polenta: { id: "cuisine-polenta", alt: "温热的柔软玉米糊放在木板上，木勺带出一道露着细粒的波纹" },
  "vitello-tonnato": {
    id: "cuisine-vitello-tonnato",
    alt: "重叠的薄切小牛肉部分覆着米色金枪鱼酱，表面散着几颗酸豆",
  },
  "bagna-cauda": {
    id: "cuisine-bagna-cauda",
    alt: "小陶温炉里是热蒜鱼油酱，旁边摆甜椒、刺菜蓟茎和叶菜",
  },
  "pesto-trofie": {
    id: "cuisine-pesto-trofie",
    alt: "短小的手搓细扭面裹着绿色罗勒酱，与四季豆段和软土豆块同装",
  },
  "focaccia-genovese": {
    id: "cuisine-focaccia-genovese",
    alt: "长方佛卡夏上的指坑微亮，切边可见约一指厚的多孔面包心",
  },
  "tagliatelle-ragu": {
    id: "cuisine-tagliatelle-ragu",
    alt: "宽扁的金色鸡蛋面裹着慢炖肉酱，几条展开的面带还能看清",
  },
  "tortellini-in-brodo": {
    id: "cuisine-tortellini-in-brodo",
    alt: "清亮金汤里是数枚小环饺，汤面处可看见面皮对折后捏合的边",
  },
  erbazzone: {
    id: "cuisine-erbazzone",
    alt: "方切叶菜饼由两层薄皮夹住深绿碎叶菜馅，表面留着烤前戳的孔",
  },
  "sarde-in-saor": {
    id: "cuisine-sarde-in-saor",
    alt: "银色鱼尾从软洋葱丝下露出，腌煎沙丁鱼上散着少量松子和葡萄干",
  },
  carbonara: { id: "cuisine-carbonara", alt: "意面裹着金黄蛋奶酪酱，焦褐的猪颊肉块散在面条间" },
  "cacio-e-pepe": {
    id: "cuisine-cacio-e-pepe",
    alt: "略带棱角的长面裹着浅色羊奶酪薄酱，表面能看见粗碾黑胡椒",
  },
  amatriciana: {
    id: "cuisine-amatriciana",
    alt: "粗管面裹着红番茄汁，散有焦香猪颊肉和少量磨碎的羊奶酪",
  },
  saltimbocca: {
    id: "cuisine-saltimbocca",
    alt: "两片小牛肉各覆薄火腿和一片鼠尾草，浅碟里留着白酒煎汁",
  },
  "carciofi-alla-romana": {
    id: "cuisine-carciofi-alla-romana",
    alt: "带长茎的浅绿朝鲜蓟焖到软，合拢的苞叶间有蒜和薄荷末",
  },
  "carciofi-alla-giudia": {
    id: "cuisine-carciofi-alla-giudia",
    alt: "炸朝鲜蓟的薄脆苞叶像花瓣展开，尖端焦褐，中央颜色稍浅",
  },
  ribollita: {
    id: "cuisine-ribollita",
    alt: "白豆、深色羽衣甘蓝和煮软的旧面包把托斯卡纳汤炖得浓稠",
  },
  gricia: { id: "cuisine-gricia", alt: "浅色奶酪汁薄裹粗纹短管面，能分辨焦褐的猪颊肉条" },
  "bistecca-fiorentina": {
    id: "cuisine-bistecca-fiorentina",
    alt: "厚切带丁字骨牛排表面焦褐，切片中央呈红色",
  },
  panzanella: {
    id: "cuisine-panzanella",
    alt: "回软的乡村面包块吸进番茄汁，和番茄、薄红葱及罗勒凉拌",
  },
  porchetta: { id: "cuisine-porchetta", alt: "猪肉卷切片上有成圈的肉层和香草线，外缘包着金褐脆皮" },
  "spaghetti-vongole": {
    id: "cuisine-spaghetti-vongole",
    alt: "意面间夹着几枚开壳蛤蜊，清亮油汁和少量欧芹附在面上",
  },
  "melanzane-parmigiana": {
    id: "cuisine-melanzane-parmigiana",
    alt: "方切焗茄子露出软茄片、红番茄汁和薄奶酪的叠层",
  },
  sfogliatella: {
    id: "cuisine-sfogliatella",
    alt: "贝壳形酥点的细脆面纹层层相叠，其中一枚切开露出浅色内馅",
  },
  "orecchiette-cime-di-rapa": {
    id: "cuisine-orecchiette-cime-di-rapa",
    alt: "凹心耳朵面与深色芜菁嫩叶同拌，面壳微微发亮",
  },
  burrata: { id: "cuisine-burrata", alt: "柔软奶酪袋切开后还能维持袋形，奶油和细丝状内馅流在盘里" },
  "sicilian-arancini": {
    id: "cuisine-sicilian-arancini",
    alt: "尖锥炸饭团纵切后可见薄酥壳、黄色米层与中央的肉馅",
  },
  "sicilian-caponata": {
    id: "cuisine-sicilian-caponata",
    alt: "油润熟茄块和软芹菜拌在红褐酸甜汁里，有绿橄榄和酸豆",
  },
  "pasta-alla-norma": {
    id: "cuisine-pasta-alla-norma",
    alt: "短纹面拌番茄汁，上面是深边炸茄片、咸乳清奶酪碎与罗勒",
  },
  cannoli: { id: "cuisine-cannoli", alt: "炸薄壳卷管两端露出白色甜奶酪，一端点几粒开心果碎" },
  "sardinian-culurgiones": {
    id: "cuisine-sardinian-culurgiones",
    alt: "白色鼓腹馅面沿封口捏出一条麦穗纹，番茄汁只放在盘的一侧",
  },
  "fregola-con-arselle": {
    id: "cuisine-fregola-con-arselle",
    alt: "浅褐和金色粗麦珠浸在少量蛤蜊汁里，能看见开壳的小蛤蜊",
  },
  "spanish-tortilla": {
    id: "cuisine-spanish-tortilla",
    alt: "厚土豆蛋饼切去一角，熟蛋包住层层软土豆片",
  },
  "pulpo-a-feira": {
    id: "cuisine-pulpo-a-feira",
    alt: "木盘上是带吸盘边的章鱼切轮，撒红椒粉和粗盐，边上有熟土豆片",
  },
  "fabada-asturiana": {
    id: "cuisine-fabada-asturiana",
    alt: "白大豆周围有浅橙褐炖汁和几块香肠、血肠与咸肉",
  },
  "bacalao-al-pil-pil": {
    id: "cuisine-bacalao-al-pil-pil",
    alt: "瓦盘里有一块能看出层纹的熟鳕鱼，周围挂着浅黄油汁和薄蒜片",
  },
  "churros-con-chocolate": {
    id: "cuisine-churros-con-chocolate",
    alt: "几根带棱金黄炸面条挨着一杯浓稠热巧克力",
  },
  "bacalhau-a-bras": {
    id: "cuisine-bacalhau-a-bras",
    alt: "熟鳕鱼丝、细土豆丝和嫩蛋拌在一起，表面放几颗黑橄榄与欧芹",
  },
  "caldo-verde": {
    id: "cuisine-caldo-verde",
    alt: "浅色马铃薯汤里漂着细切深绿叶菜，碗边浮着少量香肠片",
  },
  "portuguese-cataplanta": {
    id: "cuisine-portuguese-cataplanta",
    alt: "合页式圆铜锅敞开，浅红汤汁里有开壳蛤蜊、洋葱和甜椒",
  },
  "pasteis-de-nata": {
    id: "cuisine-pasteis-de-nata",
    alt: "三枚葡式蛋挞表面有焦斑，掰开的挞露出薄酥层与软奶馅",
  },
  francesinha: {
    id: "cuisine-francesinha",
    alt: "熔化奶酪盖住方形肉三明治，切边能见几层熟肉，盘底积着棕红热汁",
  },
  "yorkshire-pudding": {
    id: "cuisine-yorkshire-pudding",
    alt: "三枚约克郡布丁膨成高边凹碗，中间空着，旁边放一壶烤肉汁",
  },
  "scotch-egg": {
    id: "cuisine-scotch-egg",
    alt: "炸蛋一切两半，金黄面包屑内依次露出熟香肠肉、蛋白和蛋黄",
  },
  "cornish-pasty": {
    id: "cuisine-cornish-pasty",
    alt: "半圆馅饼沿弧侧捏出粗褶，切面里有熟牛肉、土豆与甘蓝芜菁块",
  },
  haggis: {
    id: "cuisine-haggis",
    alt: "拆开外包膜后的哈吉斯能看见碎肉和燕麦，另盛土豆泥和橙色根菜泥",
  },
  "irish-stew": { id: "cuisine-irish-stew", alt: "清炖汁里有软烂羊肉、土豆块、洋葱和少量胡萝卜" },
  "irish-soda-bread": {
    id: "cuisine-irish-soda-bread",
    alt: "圆形苏打面包顶上有深十字刀口，切片内屑浅色而细密",
  },
  colcannon: {
    id: "cuisine-colcannon",
    alt: "热土豆泥里混着软绿叶，中央凹处有一小块正在融化的黄油",
  },
  "british-tikka-masala": {
    id: "cuisine-british-tikka-masala",
    alt: "烤鸡块留着少许焦边，裹在光滑的橙红香料番茄奶酱里",
  },
  "sticky-toffee-pudding": {
    id: "cuisine-sticky-toffee-pudding",
    alt: "湿润的椰枣软糕有细孔，太妃汁从糕顶流到盘底",
  },
  "hidalgo-pastes": {
    id: "cuisine-hidalgo-pastes",
    alt: "两枚伊达尔戈半月形烤馅饼中有一枚打开，露出熟牛肉、土豆和少许椒料",
  },
  spaetzle: { id: "cuisine-spaetzle", alt: "一盘黄白短蛋面长短不一，面身弯曲，表面略有黄油光泽" },
  maultaschen: {
    id: "cuisine-maultaschen",
    alt: "汤里的施瓦本大方饺薄皮封紧，切开的一枚露出肉与菠菜馅",
  },
  currywurst: {
    id: "cuisine-currywurst",
    alt: "纸盘上的香肠切成粗圆片，铺红番茄酱和咖喱粉，旁放薯条",
  },
  "swabian-roast-onions": {
    id: "cuisine-swabian-roast-onions",
    alt: "煎牛排上堆着细脆焦葱丝，盘底有褐汁，旁边是短蛋面",
  },
  "black-forest-cake": {
    id: "cuisine-black-forest-cake",
    alt: "黑森林蛋糕切片可见巧克力糕、白奶油和酸樱桃，边缘沾着巧克力屑",
  },
  "wiener-schnitzel": {
    id: "cuisine-wiener-schnitzel",
    alt: "拍薄的小牛排裹金黄酥衣，表面鼓起皱褶，旁边放一瓣柠檬",
  },
  apfelstrudel: {
    id: "cuisine-apfelstrudel",
    alt: "苹果卷切面有薄软果片和少许果干，外面卷着极薄烤皮",
  },
  "austrian-kaiserschmarrn": {
    id: "cuisine-austrian-kaiserschmarrn",
    alt: "奥地利厚松饼撕成不规则小块，撒糖粉，李子酱另盛",
  },
  "swiss-fondue": {
    id: "cuisine-swiss-fondue",
    alt: "长叉挑起一小块蘸了奶酪的面包，低锅里是柔滑融化奶酪",
  },
  roesti: { id: "cuisine-roesti", alt: "金黄土豆丝压成圆饼，一角翻起，露出内部较软的熟土豆丝" },
  raclette: {
    id: "cuisine-raclette",
    alt: "半轮奶酪切面受热，刮下的奶酪流到熟土豆上，旁边有腌小黄瓜",
  },
  "swedish-meatballs": {
    id: "cuisine-swedish-meatballs",
    alt: "小肉丸下有淡褐奶油肉汁，一旁分别是土豆泥和深红越橘酱",
  },
  gravlax: { id: "cuisine-gravlax", alt: "薄切腌鲑鱼带橙红色泽和莳萝碎，边上是一匙莳萝芥末酱" },
  faarikaal: { id: "cuisine-faarikaal", alt: "带骨羊块与大片软卷心菜浸在清汤里，能看见整粒黑胡椒" },
  karjalanpiirakka: {
    id: "cuisine-karjalanpiirakka",
    alt: "船形黑麦薄皮沿边捏褶，内部露出烤软的米馅，一枚加蛋黄油",
  },
  lohikeitto: { id: "cuisine-lohikeitto", alt: "奶汤中露出熟鲑鱼块、土豆与细莳萝，汤色浅白" },
  "icelandic-plokkfiskur": {
    id: "cuisine-icelandic-plokkfiskur",
    alt: "浓白汁拌着碎白鱼、软土豆和洋葱，旁边放一片深色黑麦面包",
  },
  "polish-bigos": {
    id: "cuisine-polish-bigos",
    alt: "炖得深褐的酸菜与鲜卷心菜仍能看出细丝，间杂香肠片和小肉块",
  },
  gulyas: { id: "cuisine-gulyas", alt: "红椒粉染成橙红色的汤里露出牛肉、土豆和胡萝卜块" },
  "chicken-paprikash": {
    id: "cuisine-chicken-paprikash",
    alt: "鸡块裹着浓稠橙红椒粉汁，浅色酸奶油拌进汁里，旁边放少量小面团",
  },
  "czech-svickova": {
    id: "cuisine-czech-svickova",
    alt: "薄牛肉片浇上浅橙根菜奶油汁，盘边有切片面团和一小勺红果酱",
  },
  "ukrainian-borscht": {
    id: "cuisine-ukrainian-borscht",
    alt: "甜菜红汤里有甜菜丝、卷心菜、土豆和熟肉，顶上放少许酸奶油",
  },
  "ukrainian-varenyky": {
    id: "cuisine-ukrainian-varenyky",
    alt: "煮熟的月牙饺边沿压合，切开能看见土豆馅，旁边放软焦葱和酸奶油",
  },
  "romanian-sarmale": {
    id: "cuisine-romanian-sarmale",
    alt: "腌卷心菜叶卷相互叠住，切面露出熟肉和米，旁边是玉米糊",
  },
  "russian-shchi": {
    id: "cuisine-russian-shchi",
    alt: "浅金色汤里有软卷心菜丝、土豆和牛肉，碗边放少量酸奶油",
  },
  "russian-rassolnik": {
    id: "cuisine-russian-rassolnik",
    alt: "金浅色汤里可辨珍珠麦粒、盐水腌黄瓜薄片和软土豆",
  },
  "russian-okroshka": {
    id: "cuisine-russian-okroshka",
    alt: "浅色凉汤里是切成小丁的黄瓜、萝卜、熟土豆和蛋，表面散莳萝",
  },
  "russian-solyanka": {
    id: "cuisine-russian-solyanka",
    alt: "红褐肉汤里有熏肉块、腌菜和黑橄榄，汤面放一片柠檬",
  },
  "russian-blini": {
    id: "cuisine-russian-blini",
    alt: "数张带浅褐斑的极薄软煎饼叠在一起，翻起的一角能看出厚度",
  },
  "russian-kulebyaka": {
    id: "cuisine-russian-kulebyaka",
    alt: "长条酥皮馅饼切开，里面看得出熟鲑鱼、米饭、蘑菇和莳萝的分层",
  },
  "ukrainian-pampushky": {
    id: "cuisine-ukrainian-pampushky",
    alt: "一盘能掰开的金黄小面包刷有蒜末和莳萝，撕开处露出松软面包心",
  },
  "russian-olivier": {
    id: "cuisine-russian-olivier",
    alt: "熟土豆、肠、蛋和腌菜切成细小丁，与青豌豆拌进浅色调味酱",
  },
  "russian-pelmeni": {
    id: "cuisine-russian-pelmeni",
    alt: "小饺子两角相合，切开的一枚露出熟肉馅，旁边可见少量酸奶油",
  },
  "russian-buckwheat-kasha": {
    id: "cuisine-russian-buckwheat-kasha",
    alt: "松散的褐色荞麦粒保持轮廓，靠边有炒蘑菇和正在融化的黄油",
  },
  "russian-syrniki": {
    id: "cuisine-russian-syrniki",
    alt: "金黄小煎饼切开可见白色湿润奶渣，酸奶油与果酱分开放",
  },
  "russian-medovik": {
    id: "cuisine-russian-medovik",
    alt: "蜂蜜蛋糕切片里，许多薄蜜饼与淡色乳脂馅交替叠放",
  },
  spanakopita: {
    id: "cuisine-spanakopita",
    alt: "金黄菲洛薄皮层层包住深绿菠菜和白色菲达碎，切口能分辨酥层",
  },
  "greek-dolmades": {
    id: "cuisine-greek-dolmades",
    alt: "葡萄叶卷表面能看到叶脉，切开的一卷露出带香草的熟米饭",
  },
  "greek-souvlaki": {
    id: "cuisine-greek-souvlaki",
    alt: "三串切块烤肉有焦边，另外放一角饼和少量凉拌酸奶酱",
  },
  cevapi: { id: "cuisine-cevapi", alt: "短条炭烤碎肉放在掰开的圆饼中，旁边摊开白洋葱碎" },
  "balkan-burek": {
    id: "cuisine-balkan-burek",
    alt: "褐金薄皮卷成螺旋，一段切开，露出层皮之间的细肉馅",
  },
  banitsa: { id: "cuisine-banitsa", alt: "螺旋烤饼外层酥薄，切口里有咸白奶酪和凝固的鸡蛋馅" },
  "shopska-salata": {
    id: "cuisine-shopska-salata",
    alt: "番茄、黄瓜和甜椒块上堆着磨碎的白奶酪，碗底可见少量油醋汁",
  },
  "tokyo-monja": {
    id: "cuisine-tokyo-monja",
    alt: "铁板上摊着稀软细菜面糊，底缘刚起焦色，边上放短小刮铲",
  },
  "kanto-sukiyaki": {
    id: "cuisine-kanto-sukiyaki",
    alt: "浅锅里分区摆着熟牛肉薄片、豆腐、白菜、香菇和透明细粉，浸着酱色汤汁",
  },
  tsukudani: {
    id: "cuisine-tsukudani",
    alt: "小碟里是一小撮带深色甜咸汁的细鱼干，背景另有一碗白米饭",
  },
  kushikatsu: {
    id: "cuisine-kushikatsu",
    alt: "数根细竹串上的小块肉菜裹金黄面包屑，另有一碟深色蘸汁",
  },
  "shippoku-udon": {
    id: "cuisine-shippoku-udon",
    alt: "热乌冬上浇入萝卜、胡萝卜与切成小条的油豆腐，熟白粗面从清汤里露出",
  },
  "mongolian-milk-tea": {
    id: "cuisine-mongolian-milk-tea",
    alt: "一杯浅褐色蒙古奶茶旁放金属壶，后面另有少量干乳酪",
  },
  "kakinoha-zushi": {
    id: "cuisine-kakinoha-zushi",
    alt: "柿叶各自折成小方包，打开的一份露出方形醋饭和银皮鲭鱼片",
  },
  "kyoto-nishin-soba": {
    id: "cuisine-kyoto-nishin-soba",
    alt: "热荞麦汤面顶上一整片深色炖鲱鱼，汤里只点少量葱花",
  },
  "kansai-kitsune-udon": {
    id: "cuisine-kansai-kitsune-udon",
    alt: "清亮汤里的白乌冬上覆一整片金褐油豆腐，碗面点着葱圈",
  },
  funazushi: {
    id: "cuisine-funazushi",
    alt: "数片薄切发酵鲫鱼露出银灰皮边，切面浅褐，边上留有发酵米饭",
  },
  "sanuki-udon": {
    id: "cuisine-sanuki-udon",
    alt: "粗白乌冬盛在竹篦上，能看见方截面，旁边单放浅量蘸汁",
  },
  "ehime-tai-meshi": {
    id: "cuisine-ehime-tai-meshi",
    alt: "小陶锅的米饭上放一整尾熟鲷鱼，边上露出吸汁后仍分开的米粒",
  },
  "ishikari-nabe": {
    id: "cuisine-ishikari-nabe",
    alt: "浅味噌汤里有熟鲑鱼块、软白菜、萝卜和菇，几样料松散分置",
  },
  jingisukan: {
    id: "cuisine-jingisukan",
    alt: "凸起的铸铁盘中央有烤羊肉片，顺盘低边一圈摆豆芽和软洋葱",
  },
  "hokkaido-soup-curry": {
    id: "cuisine-hokkaido-soup-curry",
    alt: "稀香料汤里放一只熟鸡腿和大块土豆、南瓜与胡萝卜，米饭另盛",
  },
  "sapporo-miso-ramen": {
    id: "cuisine-sapporo-miso-ramen",
    alt: "褐色味噌汤里露出卷曲黄面和炒豆芽，旁有洋葱和少许熟猪肉末",
  },
  "iwate-wanko-soba": {
    id: "cuisine-iwate-wanko-soba",
    alt: "前面两只小漆碗各盛一口荞麦面，后面叠起一摞同样的空碗",
  },
  "yamagata-imoni": {
    id: "cuisine-yamagata-imoni",
    alt: "深色清汤里有大块软芋头、薄牛肉和斜切葱段",
  },
  "sendai-gyutan": {
    id: "cuisine-sendai-gyutan",
    alt: "厚切烤牛舌留切纹和焦斑，旁放少量腌菜，麦饭和牛尾汤另盛",
  },
  kishimen: { id: "cuisine-kishimen", alt: "清褐出汁里露出宽薄面带，上面放熟油豆腐和少许柴鱼片" },
  "shinshu-oyaki": {
    id: "cuisine-shinshu-oyaki",
    alt: "浅褐烙包切开，薄面皮裹住深绿切碎的熟叶菜馅",
  },
  "ho-to-noodles": {
    id: "cuisine-ho-to-noodles",
    alt: "稠味噌汤里能看见粗宽面片、熟南瓜和蘑菇，南瓜让汤色偏黄",
  },
  "toyama-masu-zushi": {
    id: "cuisine-toyama-masu-zushi",
    alt: "圆盒里竹叶向外展开，鳟鱼覆在压紧的醋饭上，切成扇片后可见层叠",
  },
  "ishikawa-jibuni": {
    id: "cuisine-ishikawa-jibuni",
    alt: "略稠的调味汤包住熟鸭片，配蘑菇和一小束熟绿菜",
  },
  "gifu-hoba-miso": {
    id: "cuisine-gifu-hoba-miso",
    alt: "宽干朴叶上抹深色味噌，撒葱和菌菇，旁边另有一小碗米饭",
  },
  "hakata-motsunabe": {
    id: "cuisine-hakata-motsunabe",
    alt: "韭菜条盖在软卷心菜上，近边汤面露出卷曲的熟牛杂和薄蒜片",
  },
  "nagasaki-champon": {
    id: "cuisine-nagasaki-champon",
    alt: "浅色汤里有粗面、熟猪肉、虾、鱿鱼和软白菜，能看见鱼糕薄片",
  },
  "miyazaki-chicken-nanban": {
    id: "cuisine-miyazaki-chicken-nanban",
    alt: "炸熟的鸡腿肉切开露浅色内层，表面沾甜醋，覆一部分碎蛋塔塔酱",
  },
  "kagoshima-satsuma-age": {
    id: "cuisine-kagoshima-satsuma-age",
    alt: "金褐鱼饼有扁椭圆和小圆形，切开的饼内层紧实浅色，夹少量胡萝卜碎",
  },
  "okinawa-soba": {
    id: "cuisine-okinawa-soba",
    alt: "浅色清汤里是较宽小麦面，表面有两片层次分明的卤五花肉和细红姜",
  },
  "okinawa-rafute": {
    id: "cuisine-okinawa-rafute",
    alt: "厚切卤五花肉可见上下交替的深浅肉层，盘底只有少量深色卤汁",
  },
  "okinawa-sata-andagi": {
    id: "cuisine-okinawa-sata-andagi",
    alt: "炸甜丸的金褐外壳自然开裂，剖面是略紧实的浅色蛋糕状内芯",
  },
  sujebi: { id: "cuisine-sujebi", alt: "清汤里有随手揪成的不规则薄面片，旁见土豆和少量西葫芦片" },
  "galbi-gui": {
    id: "cuisine-galbi-gui",
    alt: "炭烤牛肋排短条保留几段圆骨，边缘有焦色，肉面带薄酱光泽",
  },
  bossam: { id: "cuisine-bossam", alt: "切片白煮猪肉与可包食的浅色白菜叶分放，旁有拌萝卜丝和蘸汁" },
  "mongolian-tsuivan": {
    id: "cuisine-mongolian-tsuivan",
    alt: "手切宽面与熟羊肉、胡萝卜丝和洋葱拌在一起，盘底少见游离汤汁",
  },
  "mongolian-aaruul": {
    id: "cuisine-mongolian-aaruul",
    alt: "粗糙干乳酪块呈浅色，留着切出时的棱纹，有些表面略带干裂",
  },
  "mongolian-khorkhog": {
    id: "cuisine-mongolian-khorkhog",
    alt: "熟羊肉、土豆和胡萝卜盛在金属盘里，旁边另放几块圆形烹调石",
  },
  guobaorou: {
    id: "cuisine-guobaorou",
    alt: "薄猪肉片裹浅金酥壳，表面挂少量清亮酸甜汁和细胡萝卜丝",
  },
  "northeast-disansian": {
    id: "cuisine-northeast-disansian",
    alt: "软茄块带紫皮，金黄土豆和青椒分明，表面裹薄薄酱汁",
  },
  "northeast-chicken-mushrooms": {
    id: "cuisine-northeast-chicken-mushrooms",
    alt: "熟鸡块和回软的深褐榛蘑同盛，碗底留少量浅褐鸡汤",
  },
  "northeast-pork-vermicelli": {
    id: "cuisine-northeast-pork-vermicelli",
    alt: "半透明薯粉条卷弯并沾有酱汁，夹着炖软的带肥猪肉块",
  },
  "northeast-pickled-cabbage-stew": {
    id: "cuisine-northeast-pickled-cabbage-stew",
    alt: "浅金汤里是熟五花肉薄片和细软酸白菜，肥瘦肉层仍分明",
  },
  "northeast-stewed-spareribs-and-beans": {
    id: "cuisine-northeast-stewed-spareribs-and-beans",
    alt: "带骨排骨与宽软的豆角同炖，豆角颜色深绿，表面裹少许煮汁",
  },
  "northeast-pot-stew": {
    id: "cuisine-northeast-pot-stew",
    alt: "圆铁锅中部炖着熟鱼，靠内壁贴一圈黄玉米饼，饼面有浅褐烙痕",
  },
  "northeast-la-pi": {
    id: "cuisine-northeast-la-pi",
    alt: "宽而半透明的淀粉皮和黄瓜丝、胡萝卜丝同拌，盘边留浅色蒜醋汁",
  },
  "harbin-red-sausage": {
    id: "cuisine-harbin-red-sausage",
    alt: "红褐外皮的熏红肠切成几片，切面紧实，能见肉粒与浅色脂肪点",
  },
  "yanbian-cold-noodles": {
    id: "cuisine-yanbian-cold-noodles",
    alt: "不锈钢碗里是细褐色冷面和清亮凉汤，面上放黄瓜、熟牛肉与半枚熟蛋",
  },
  "northeast-stirred-sauce": {
    id: "cuisine-northeast-stirred-sauce",
    alt: "浓褐大酱里拌着金黄熟蛋碎，旁边放可蘸食的黄瓜条和生叶菜",
  },
  "northeast-glutinous-bean-buns": {
    id: "cuisine-northeast-glutinous-bean-buns",
    alt: "蒸好的黄米面小团掰开，黏韧黄皮包住颜色较深的红豆馅",
  },
  "liaoning-seaweed-buns": {
    id: "cuisine-liaoning-seaweed-buns",
    alt: "白面包子掰开后露出湿润海菜细馅和熟肉碎，外皮厚而松软",
  },
  "tibetan-tsampa": {
    id: "cuisine-tibetan-tsampa",
    alt: "浅褐炒青稞粉捏成几块粗纹小团，旁边单放一杯酥油茶",
  },
  "tibetan-po-cha": {
    id: "cuisine-tibetan-po-cha",
    alt: "淡棕色酥油茶盛在无柄碗里，表面有少量细泡，后方隐约见搅打器",
  },
  "tibetan-thukpa": {
    id: "cuisine-tibetan-thukpa",
    alt: "一碗热汤面里有码好的熟牛肉碎、软菜和胡萝卜，面条浸在浅汤里",
  },
  "tibetan-sha-momo": {
    id: "cuisine-tibetan-sha-momo",
    alt: "圆形蒸饺的褶集中在顶部，切开的一枚露出熟肉馅与少量汤汁",
  },
  "tibetan-dre-si": {
    id: "cuisine-tibetan-dre-si",
    alt: "酥油拌饭的米粒带薄光泽，间杂细小熟蕨麻与少量果干",
  },
  "inner-mongolia-milk-tea": {
    id: "cuisine-inner-mongolia-milk-tea",
    alt: "浅色咸奶茶里漂着少许金黄炒米粒，旁边露出旧式金属茶壶",
  },
  "inner-mongolia-milk-skin": {
    id: "cuisine-inner-mongolia-milk-skin",
    alt: "浅乳色奶皮子分成几片，可见表面轻皱和微卷的干边",
  },
  "inner-mongolia-roast-whole-lamb": {
    id: "cuisine-inner-mongolia-roast-whole-lamb",
    alt: "长托盘上整羊烤至表皮金褐，靠边已分切一小块熟羊肉",
  },
  "inner-mongolia-shaomai": {
    id: "cuisine-inner-mongolia-shaomai",
    alt: "羊肉烧麦的薄皮捏出外展细褶，褶口里能见熟羊肉末，旁边另放茶",
  },
  "inner-mongolia-fried-millet": {
    id: "cuisine-inner-mongolia-fried-millet",
    alt: "一碗干燥疏松的金褐小圆炒米旁有小勺，奶茶另盛",
  },
  "fish-fragrant-eggplant": {
    id: "cuisine-fish-fragrant-eggplant",
    alt: "软茄子长块仍留紫皮，裹鲜红泡椒蒜姜汁，表面有少量葱碎",
  },
  "mouthwatering-chicken": {
    id: "cuisine-mouthwatering-chicken",
    alt: "熟鸡块保留浅色嫩皮，浸在一层红油里，表面有芝麻和细葱碎",
  },
  "long-chaoshou": {
    id: "cuisine-long-chaoshou",
    alt: "薄皮抄手的两个角交叠，露出柔软褶面，碗底盛红油",
  },
  "zhong-dumplings": {
    id: "cuisine-zhong-dumplings",
    alt: "小半月猪肉水饺没有宽薄飘角，浇深色甜酱油、红油与蒜泥",
  },
  "chicken-bean-curd-soup": {
    id: "cuisine-chicken-bean-curd-soup",
    alt: "极清鸡汤里浮着松软浅色凝团，形态像嫩豆花，几乎没有其他配菜",
  },
  laziji: { id: "cuisine-laziji", alt: "炸香小鸡块藏在许多短段干红辣椒和花椒之间，盘底少有汁水" },
  maoxuewang: {
    id: "cuisine-maoxuewang",
    alt: "麻辣红汤上能辨深红色血豆腐方块、浅色熟毛肚和少量豆芽",
  },
  "double-pepper-rabbit": {
    id: "cuisine-double-pepper-rabbit",
    alt: "小兔肉块和鲜红、青椒圈同炒，盘底只有薄薄的油汁",
  },
  "sichuan-ice-jelly": {
    id: "cuisine-sichuan-ice-jelly",
    alt: "透明软冰粉浮在红糖水里，表面少量山楂碎、葡萄干与软糍小团",
  },
  "kaishui-baicai": {
    id: "cuisine-kaishui-baicai",
    alt: "嫩白菜心舒展开在极清浅金色鸡汤里，汤面几乎没有配料",
  },
  "bangbang-chicken": {
    id: "cuisine-bangbang-chicken",
    alt: "熟鸡拆成松散细丝，裹浅褐芝麻酱，上面还能看到线状红油",
  },
  "yibin-burning-noodles": {
    id: "cuisine-yibin-burning-noodles",
    alt: "面条沥干后带油光，顶上散深色芽菜、粗花生碎和辣椒末",
  },
  "sichuan-paocai": {
    id: "cuisine-sichuan-paocai",
    alt: "小碟里分得出浅色萝卜、粉红萝卜与青豇豆段，后方隐约见泡菜坛",
  },
  "steamed-cantonese-fish": {
    id: "cuisine-steamed-cantonese-fish",
    alt: "长盘里是一整尾蒸鱼，局部露出白嫩鱼肉，表面有姜葱丝和少量豉油",
  },
  "teochew-beef-balls": {
    id: "cuisine-teochew-beef-balls",
    alt: "清汤里几枚潮汕牛肉丸表面略不齐，剖开后内层细密，汤面稍点葱",
  },
  "teochew-oyster-omelette": {
    id: "cuisine-teochew-oyster-omelette",
    alt: "蚝烙边缘金脆，较软的薯粉与熟蛋中夹着小蚝，鱼露另盛",
  },
  "shunde-double-skin-milk": {
    id: "cuisine-shunde-double-skin-milk",
    alt: "白瓷碗里的奶面略皱，勺子从一侧拨开，露出下方洁白凝乳",
  },
  "dry-fried-beef-hor-fun": {
    id: "cuisine-dry-fried-beef-hor-fun",
    alt: "宽河粉与熟牛肉片、白豆芽和葱段干炒，盘底没有成潭酱汁",
  },
  "cantonese-roast-goose": {
    id: "cuisine-cantonese-roast-goose",
    alt: "烧鹅斩成几块，红褐薄脆皮贴在熟肉外侧，旁边放一小碟蘸汁",
  },
  "dace-and-fermented-beans": {
    id: "cuisine-dace-and-fermented-beans",
    alt: "深金色鲮鱼块间散着乌黑豆豉，表面带油光，局部可见软化鱼皮",
  },
  "boat-congee": {
    id: "cuisine-boat-congee",
    alt: "细腻白粥上有熟鱼片或鱿鱼片，点炸花生、葱丝及少量脆料",
  },
  "hunan-chopped-chili-fish-head": {
    id: "cuisine-hunan-chopped-chili-fish-head",
    alt: "对切摊开的熟鱼头铺满碎红剁椒，边上露出浅色鱼脸肉与盘底红汁",
  },
  "hunan-pepper-pork": {
    id: "cuisine-hunan-pepper-pork",
    alt: "起浅焦斑的长青椒与熟猪肉薄片同炒，肉边卷曲，表面有薄酱光",
  },
  "hunan-smoked-pork": {
    id: "cuisine-hunan-smoked-pork",
    alt: "烟熏腊肉切薄后能辨红褐瘦肉和浅色脂肪，与青蒜段同炒",
  },
  "hunan-stacked-smoked-meats": {
    id: "cuisine-hunan-stacked-smoked-meats",
    alt: "腊肉、腊鸡和腊鱼分片码在同碗，蒸后在碗底聚一点咸香肉汁",
  },
  "mao-style-red-braised-pork": {
    id: "cuisine-mao-style-red-braised-pork",
    alt: "红棕糖色裹住炖软的五花肉块，肥瘦层分明，盘底只积少量汁",
  },
  "dong-an-chicken": {
    id: "cuisine-dong-an-chicken",
    alt: "熟鸡切件后与姜丝、细红椒同炒，碟底留清亮浅色酸汁",
  },
  "hunan-masala-millet-pork": {
    id: "cuisine-hunan-masala-millet-pork",
    alt: "肉片外覆金黄小米粒，拨开一角能辨下面炖蒸熟软的肉层",
  },
  "changsha-stinky-tofu": {
    id: "cuisine-changsha-stinky-tofu",
    alt: "黑色酥壳豆腐块破口露出浅色孔隙，几块顶上放剁椒和蒜蓉",
  },
  "xiangxi-sour-fish": {
    id: "cuisine-xiangxi-sour-fish",
    alt: "小块酸鱼煎熟后有浅焦色，鱼皮边仍留浅色米粉粒与少量椒碎",
  },
  "changde-beef-noodles": {
    id: "cuisine-changde-beef-noodles",
    alt: "白色粗米粉浸在牛肉汤里，上面放红褐烧牛肉块和少量细葱",
  },
  "changsha-sweet-fried-rice-cake": {
    id: "cuisine-changsha-sweet-fried-rice-cake",
    alt: "扁圆糯米粑粑外层沾金褐糖汁，掰开露出浅色软糯内心",
  },
  "xiangtan-lampwick-cake": {
    id: "cuisine-xiangtan-lampwick-cake",
    alt: "细长象牙白糕条并放在浅盘里，几根断头露出干松的浅色内芯",
  },
  "huizhou-fermented-mandarin-fish": {
    id: "cuisine-huizhou-fermented-mandarin-fish",
    alt: "红褐酱汁浇过整尾鳜鱼，侧口能看见熟后仍成瓣的浅色鱼肉",
  },
  "huizhou-hairy-tofu": {
    id: "cuisine-huizhou-hairy-tofu",
    alt: "徽州豆腐煎成金色薄壳，掰开的浅色内层柔软，辣汁另放",
  },
  "yipin-guo": {
    id: "cuisine-yipin-guo",
    alt: "砂锅中蛋饺、豆腐、白菜和熟肉分层摆放，浅褐汤汁透在各层之间",
  },
  "huangshan-sesame-shaobing": {
    id: "cuisine-huangshan-sesame-shaobing",
    alt: "小圆酥饼沾满白芝麻，掰开能看见薄酥层和深色干菜肉馅",
  },
  "wuhu-shrimp-roe-noodles": {
    id: "cuisine-wuhu-shrimp-roe-noodles",
    alt: "透明浅汤中的细面上铺少量如细砂的红褐虾籽，汤面没有大块虾肉",
  },
  "huainan-beef-soup": {
    id: "cuisine-huainan-beef-soup",
    alt: "清褐牛肉汤里有薄牛肉、滑粉丝和浅色千张丝，旁放一小块面饼",
  },
  "hefei-duck-oil-sesame-cake": {
    id: "cuisine-hefei-duck-oil-sesame-cake",
    alt: "略椭圆的芝麻烧饼断开后能见层层浅色酥皮，里面没有深色馅",
  },
  "wuwei-smoked-duck": {
    id: "cuisine-wuwei-smoked-duck",
    alt: "熏卤鸭斩块后仍留深金褐皮，紧实的熟肉切面呈浅褐色",
  },
  "wuhu-red-skin-duck": {
    id: "cuisine-wuhu-red-skin-duck",
    alt: "熟鸭斩块的皮呈红亮色，旁边另盛一小碟浅褐卤汁",
  },
  "fuliji-chicken": {
    id: "cuisine-fuliji-chicken",
    alt: "整只烧鸡的卤皮带浅褐光泽，一侧熟肉已顺着纹理拆出几缕",
  },
  "nanchang-clay-jar-soup": {
    id: "cuisine-nanchang-clay-jar-soup",
    alt: "带小盖的深色瓦罐里盛浅金汤与熟肉丸，背景另放一碗拌米粉",
  },
  "jiangxi-three-cup-chicken": {
    id: "cuisine-jiangxi-three-cup-chicken",
    alt: "酱褐色浓汁裹着带骨熟鸡小块，盘面能看见少量煨软姜片",
  },
  "yichun-powder-steamed-pork": {
    id: "cuisine-yichun-powder-steamed-pork",
    alt: "熟五花肉表面覆粗米粉，底下露出一排蒸软浅色芋块",
  },
  "jiangxi-wax-duck": {
    id: "cuisine-jiangxi-wax-duck",
    alt: "切好的熟腊鸭保留些小骨，深浅肉色紧实，表面只有一点蒸出的油光",
  },
  "jiangxi-liliang-dumpling": {
    id: "cuisine-jiangxi-liliang-dumpling",
    alt: "浅色拉糖条横切露出密集小孔，中央围着深色芝麻糖芯",
  },
  "jingdezhen-cold-noodles": {
    id: "cuisine-jingdezhen-cold-noodles",
    alt: "略粗白米粉拌过酱色调味，顶上有细辣椒和腌菜碎，碗底少汤",
  },
  "ruijin-beef-soup": {
    id: "cuisine-ruijin-beef-soup",
    alt: "浅褐汤中的牛肉薄片完全熟透、略带滑光，表面撒细葱",
  },
  "tian-shui-mian": {
    id: "cuisine-tian-shui-mian",
    alt: "粗方截面的甜水面端头厚实，短面条裹着红油，面上撒碎花生",
  },
  "yangzhou-lion-head": {
    id: "cuisine-yangzhou-lion-head",
    alt: "清汤和菜叶围着一颗大肉圆，汤匙露出切粒肉馅的松软断面",
  },
  "wensi-tofu": { id: "cuisine-wensi-tofu", alt: "嫩豆腐细丝在清汤里轻轻散开，间有少量青叶细丝" },
  "dazhu-gansi": { id: "cuisine-dazhu-gansi", alt: "鸡汤浸着细切豆干丝，上有火腿丝和去壳虾仁" },
  "crystal-pork": {
    id: "cuisine-crystal-pork",
    alt: "薄切水晶肴肉可见粉白肉纹和透明胶冻边，旁有香醋碟",
  },
  "squirrel-fish": {
    id: "cuisine-squirrel-fish",
    alt: "切花刀的炸鳜鱼鱼身张开细密尖角，翘起鱼尾，淋橙红糖醋芡",
  },
  "duck-blood-vermicelli": {
    id: "cuisine-duck-blood-vermicelli",
    alt: "清鸭汤里有透明细粉丝、深色鸭血小块、鸭胗片和蒜叶",
  },
  "suzhou-red-soup-noodles": {
    id: "cuisine-suzhou-red-soup-noodles",
    alt: "细面整齐浸在酱油红汤里，一片焖肉另放小碟",
  },
  "suzhou-osmanthus-lotus": {
    id: "cuisine-suzhou-osmanthus-lotus",
    alt: "莲藕圆片的孔里填满糯米，表面有糖汁和零星桂花",
  },
  "wuxi-spare-ribs": { id: "cuisine-wuxi-spare-ribs", alt: "露出骨端的肋排裹着深褐色浓亮酱汁" },
  "yangzhou-fried-rice": {
    id: "cuisine-yangzhou-fried-rice",
    alt: "炒饭米粒分明，夹着蛋碎、火腿丁、豌豆和虾仁",
  },
  "yangzhou-three-dice-bun": {
    id: "cuisine-yangzhou-three-dice-bun",
    alt: "松软白包掰开，能看到棕色肉丁和浅色笋丁",
  },
  "yuhua-stone-dumplings": {
    id: "cuisine-yuhua-stone-dumplings",
    alt: "清汤里的小汤圆表面有浅红、米黄和灰色的石纹",
  },
  "west-lake-vinegar-fish": {
    id: "cuisine-west-lake-vinegar-fish",
    alt: "水煮熟的鱼展开盛盘，细姜丝下覆着深琥珀色糖醋芡",
  },
  "song-sister-fish-soup": {
    id: "cuisine-song-sister-fish-soup",
    alt: "浅琥珀色稠羹里有拆碎鱼肉和细笋丝",
  },
  "beggars-chicken": {
    id: "cuisine-beggars-chicken",
    alt: "荷叶摊开露出一整只金褐色鸡，碎泥壳放在盘外",
  },
  "ningbo-tangyuan": {
    id: "cuisine-ningbo-tangyuan",
    alt: "白汤圆浮在清汤里，勺中破口流出黑芝麻馅",
  },
  "ningbo-drunken-crab": {
    id: "cuisine-ningbo-drunken-crab",
    alt: "切开的熟蟹蟹壳橙红，盘底有浅琥珀色酒汁",
  },
  "ningbo-fried-rice-cakes": {
    id: "cuisine-ningbo-fried-rice-cakes",
    alt: "白色年糕薄片和细肉丝、深绿雪菜同炒",
  },
  "shaoxing-drunken-chicken": {
    id: "cuisine-shaoxing-drunken-chicken",
    alt: "浅金色黄酒汁托着冷切鸡块，表皮浅黄而滑润",
  },
  "shaoxing-stinky-tofu": {
    id: "cuisine-shaoxing-stinky-tofu",
    alt: "金黄豆腐方块炸至外皮起壳，掰开的豆腐露出浅色软芯",
  },
  "jinhua-ham": {
    id: "cuisine-jinhua-ham",
    alt: "盐腌熟成的火腿切面深红夹浅脂，案上放着几片细切火腿",
  },
  "jian-de-tofu-bun": {
    id: "cuisine-jian-de-tofu-bun",
    alt: "发面包掰开露出嫩豆腐丁、碎红椒和细葱绿",
  },
  "wenzhou-fish-balls": {
    id: "cuisine-wenzhou-fish-balls",
    alt: "清汤中有手捏成不规则短条的白鱼丸，面上点少量葱绿",
  },
  "hemudu-yongkang-meat-cake": {
    id: "cuisine-hemudu-yongkang-meat-cake",
    alt: "煎烙肉麦饼表面金黄带焦点，切口可见肉馅和梅干菜",
  },
  "shanghai-hongshaorou": {
    id: "cuisine-shanghai-hongshaorou",
    alt: "大块五花肉覆深色稠酱，切侧仍可分出肉皮、脂肪和瘦肉",
  },
  "shanghai-shengjian": {
    id: "cuisine-shanghai-shengjian",
    alt: "生煎包上半部白软，一只翻过来露出深栗色的煎底",
  },
  "shanghai-scallion-noodles": {
    id: "cuisine-shanghai-scallion-noodles",
    alt: "拌面染上葱油酱色，面上放有焦褐细葱段",
  },
  "shanghai-smoked-fish": {
    id: "cuisine-shanghai-smoked-fish",
    alt: "斜切鱼件炸后浸汁，深色外皮发亮，能辨出鱼块横纹",
  },
  "shanghai-drunken-crab": {
    id: "cuisine-shanghai-drunken-crab",
    alt: "橙红熟醉蟹摆在酒汁里，切开一块露出橙色蟹黄",
  },
  "shanghai-lion-head-muffin": {
    id: "cuisine-shanghai-lion-head-muffin",
    alt: "圆鲜肉月饼外皮层层略碎，剖面是扎实的熟肉馅",
  },
  "shanghai-scallion-pancake": {
    id: "cuisine-shanghai-scallion-pancake",
    alt: "葱油饼外层焦金，斜立的一半露出中间的葱绿和折层",
  },
  "shanghai-fried-gluten": {
    id: "cuisine-shanghai-fried-gluten",
    alt: "多孔烤麸块浸着深色汁，旁有香菇、木耳和花生",
  },
  "shanghai-yanduxian": {
    id: "cuisine-shanghai-yanduxian",
    alt: "浅白汤里有粗切春笋、鲜肉、带粉色的咸肉和百叶结",
  },
  "shanghai-pork-chop-rice-cake": {
    id: "cuisine-shanghai-pork-chop-rice-cake",
    alt: "边缘炸脆的排骨与软年糕同盘，上面淋有深色甜酱",
  },
  "shanghai-grass-jelly": {
    id: "cuisine-shanghai-grass-jelly",
    alt: "圆形青团的糯皮呈柔和绿色，一只掰开露出深色豆沙",
  },
  "buddha-jumps-over-wall": {
    id: "cuisine-buddha-jumps-over-wall",
    alt: "褐色小陶坛半揭盖，汤里隐约可见鲍鱼和深色海参",
  },
  "fuzhou-fish-ball": {
    id: "cuisine-fuzhou-fish-ball",
    alt: "清汤盛着白圆鱼丸，一颗切开后能看见深浅分明的熟肉芯",
  },
  "fuzhou-meat-swallow": {
    id: "cuisine-fuzhou-meat-swallow",
    alt: "清汤里的肉燕皮薄微透，褶尾散开，隐约可见中间肉馅",
  },
  "fuzhou-lychee-pork": {
    id: "cuisine-fuzhou-lychee-pork",
    alt: "福州荔枝肉的花刀肉块炸卷成荔枝状，表面裹红亮汁",
  },
  "xiamen-shacha-noodles": {
    id: "cuisine-xiamen-shacha-noodles",
    alt: "红褐沙茶汤里有黄碱面、豆腐泡、虾和少量青菜",
  },
  "xiamen-oyster-omelette": {
    id: "cuisine-xiamen-oyster-omelette",
    alt: "小海蛎、蒜苗和地瓜粉煎成边缘焦黄的不规则薄饼",
  },
  "xiamen-tusundong": {
    id: "cuisine-xiamen-tusundong",
    alt: "小盏倒扣成半透明土笋冻，冻里可见浅色弯曲土笋，配蒜醋",
  },
  "quanzhou-noodle-paste": {
    id: "cuisine-quanzhou-noodle-paste",
    alt: "细面线和汤煮成浅色稠糊，配卤大肠和半根油条",
  },
  "fujian-popiah": {
    id: "cuisine-fujian-popiah",
    alt: "薄白润饼皮卷住炒过的细丝和豆干，斜切口露出多层馅料",
  },
  "tong-an-fengrou": {
    id: "cuisine-tong-an-fengrou",
    alt: "一整块带皮五花肉放在摊开的包叶上，周围有卤汁和菌菇",
  },
  "fujian-ginger-duck": {
    id: "cuisine-fujian-ginger-duck",
    alt: "陶锅内是酱褐色鸭件和金黄厚姜片，油汁不多",
  },
  "zhangzhou-braised-noodles": {
    id: "cuisine-zhangzhou-braised-noodles",
    alt: "黄面上浇薄芡，笋条、肉丝与菌菇在卤汁中可辨",
  },
  "putian-braised-noodles": {
    id: "cuisine-putian-braised-noodles",
    alt: "宽面在浅色海鲜汤里，能辨出蛤蜊、虾、肉片和菜叶",
  },
  "taiwan-beef-noodles": {
    id: "cuisine-taiwan-beef-noodles",
    alt: "红烧汤里有面条、厚切熟牛腱和青菜，牛肉侧面能看见筋纹",
  },
  "taiwan-oyster-omelette": {
    id: "cuisine-taiwan-oyster-omelette",
    alt: "蚵仔、煎蛋和叶菜连在半透明粉皮里，表面淋橙色稠酱",
  },
  "taiwan-three-cup-chicken": {
    id: "cuisine-taiwan-three-cup-chicken",
    alt: "砂锅鸡块裹深色亮汁，可见姜片、蒜瓣和受热变软的九层塔",
  },
  "taiwan-salt-pepper-chicken": {
    id: "cuisine-taiwan-salt-pepper-chicken",
    alt: "小块鸡肉炸起粗脆外壳，间有深绿炸九层塔和细椒盐粉",
  },
  "taiwan-pineapple-cake": {
    id: "cuisine-taiwan-pineapple-cake",
    alt: "金色方形凤梨酥有酥松外皮，切开是带细纹的琥珀色馅",
  },
  "taiwan-pearl-milk-tea": {
    id: "cuisine-taiwan-pearl-milk-tea",
    alt: "透明杯底聚着黑色木薯粉圆，杯中是浅褐奶茶和粗吸管",
  },
  "taiwan-da-chang-bao-xiao-chang": {
    id: "cuisine-taiwan-da-chang-bao-xiao-chang",
    alt: "烤糯米肠纵向割开，夹红色香肠和少量碎腌菜",
  },
  "taiwan-meatball": {
    id: "cuisine-taiwan-meatball",
    alt: "肉圆的半透明淀粉皮剪开后露出熟肉馅，上面有橙红稠酱",
  },
  "taiwan-oyster-vermicelli": {
    id: "cuisine-taiwan-oyster-vermicelli",
    alt: "褐色稠羹里有细红面线、小蚵和少量卤大肠",
  },
  "scallion-sea-cucumber": {
    id: "cuisine-scallion-sea-cucumber",
    alt: "深色海参表面带凸刺，周围是烧软的粗葱段和褐色芡汁",
  },
  "jiuzhuan-dachang": {
    id: "cuisine-jiuzhuan-dachang",
    alt: "几段厚肠圈立在盘中，能辨出环纹和挂在表面的红褐酱汁",
  },
  "sweet-sour-yellow-river-carp": {
    id: "cuisine-sweet-sour-yellow-river-carp",
    alt: "整条鲤鱼炸至弯尾，花刀口层层撑开，金壳挂糖醋汁",
  },
  "jiaodong-mackerel-dumpling": {
    id: "cuisine-jiaodong-mackerel-dumpling",
    alt: "个头较大的白皮水饺掰开后露出浅色鲅鱼馅和细韭",
  },
  "jiaodong-seafood-noodles": {
    id: "cuisine-jiaodong-seafood-noodles",
    alt: "浅色海鲜汤中有小麦面条、开壳蛤蜊和熟虾",
  },
  "dezhou-braised-chicken": {
    id: "cuisine-dezhou-braised-chicken",
    alt: "整只扒鸡四肢折入，卤皮棕红，剥开一小段能看见浅色熟肉",
  },
  "boshan-crispy-pork-pot": {
    id: "cuisine-boshan-crispy-pork-pot",
    alt: "瓦锅里能看到五花肉、莲藕孔、海带和软白菜层层叠放",
  },
  "zhou-cun-sesame-cake": {
    id: "cuisine-zhou-cun-sesame-cake",
    alt: "薄圆周村烧饼密布芝麻，碎片露出很薄的脆边",
  },
  "jiaodong-seafood-potstickers": {
    id: "cuisine-jiaodong-seafood-potstickers",
    alt: "海鲜锅贴翻起一只露出焦底，切开的馅内看得到熟虾",
  },
  "zibo-tofu-box": {
    id: "cuisine-zibo-tofu-box",
    alt: "炸豆腐方块像小盒，切面能辨出豆腐壁和里面的熟馅",
  },
  "liaocheng-smoked-chicken": {
    id: "cuisine-liaocheng-smoked-chicken",
    alt: "切段熏鸡外皮深褐，露出的熟鸡肉较浅，几段带骨",
  },
  "qingdao-spicy-clams": {
    id: "cuisine-qingdao-spicy-clams",
    alt: "开壳蛤蜊与红辣椒同盘，少量褐红汁聚在盘底",
  },
  "beijing-zhajiangmian": {
    id: "cuisine-beijing-zhajiangmian",
    alt: "白面旁分放黄瓜丝与豆芽，深色炸酱中能辨出肉丁",
  },
  "beijing-luzhu": { id: "cuisine-beijing-luzhu", alt: "卤汤里有肠圈、肺片、豆腐和切块火烧" },
  "beijing-baodu": {
    id: "cuisine-beijing-baodu",
    alt: "烫好的细肚条有浅色卷边和深色蜂窝纹，芝麻酱另放",
  },
  "beijing-shuan-yangrou": {
    id: "cuisine-beijing-shuan-yangrou",
    alt: "铜锅中央是烟筒，旁边熟羊肉薄片和小碟芝麻酱清晰可见",
  },
  "beijing-lvdagun": {
    id: "cuisine-beijing-lvdagun",
    alt: "滚过豆粉的糯米卷切开，深红豆馅与白糯米呈螺旋",
  },
  "qishan-saozi-noodles": {
    id: "cuisine-qishan-saozi-noodles",
    alt: "碗中细面不多，红亮臊汤里有肉丁、豆腐丁和葱绿",
  },
  "yangling-dipping-noodles": {
    id: "cuisine-yangling-dipping-noodles",
    alt: "长面在浅汤大碗里舒展，旁边另盛蒜辣蘸水",
  },
  "shaanxi-fenzheng-lamb": {
    id: "cuisine-shaanxi-fenzheng-lamb",
    alt: "熟羊肉切小块，裹的粗米粉粒上能看见少量汁光",
  },
  "hanzhong-rice-noodles": {
    id: "cuisine-hanzhong-rice-noodles",
    alt: "热面皮白薄柔软，裹红辣油，边上有几根豆芽",
  },
  "shaanxi-zenggao": {
    id: "cuisine-shaanxi-zenggao",
    alt: "甑糕的糯米层染上枣红，切侧能辨出红豆和软米粒",
  },
  "hutou-paomo": { id: "cuisine-hutou-paomo", alt: "骨汤泡着手掰小馍块和宽肠圈，旁边另有一碟糖蒜" },
  "beijing-wandouhuang": {
    id: "cuisine-beijing-wandouhuang",
    alt: "淡黄豌豆黄切成短方块，断面细密，边角平整",
  },
  "beijing-jiaoquan": {
    id: "cuisine-beijing-jiaoquan",
    alt: "焦圈薄而呈金褐，掰断处能看到炸出的细孔",
  },
  "beijing-douzhi": {
    id: "cuisine-beijing-douzhi",
    alt: "灰绿豆汁盛在碗里，旁边另放焦圈和一碟细切咸菜",
  },
  "tianjin-jianbing-guozi": {
    id: "cuisine-tianjin-jianbing-guozi",
    alt: "折成方形的薄饼带熟蛋层，切面露出里面的酥油条",
  },
  "tianjin-erduoyan": {
    id: "cuisine-tianjin-erduoyan",
    alt: "炸糕表皮薄脆，掰开能看到黏白糯皮和深色豆馅",
  },
  "tianjin-guobacai": {
    id: "cuisine-tianjin-guobacai",
    alt: "绿豆薄饼切条后浸在深色稠卤里，面上点芝麻酱",
  },
  "shanxi-knife-shaved-noodles": {
    id: "cuisine-shanxi-knife-shaved-noodles",
    alt: "刀削面两边薄、中央略厚，面上有熟肉臊",
  },
  "shanxi-cat-ears": {
    id: "cuisine-shanxi-cat-ears",
    alt: "小面卷像凹起的猫耳，内窝兜住红色和绿色菜丁",
  },
  "shanxi-oat-tubes": {
    id: "cuisine-shanxi-oat-tubes",
    alt: "浅褐莜面空筒立在竹屉，排成蜂窝状，旁放小碟醋",
  },
  "shanxi-tijian": {
    id: "cuisine-shanxi-tijian",
    alt: "细面条粗细不一、两头收尖，配少量番茄和蒜料",
  },
  "shanxi-bowl-jelly": {
    id: "cuisine-shanxi-bowl-jelly",
    alt: "褐灰荞麦碗托脱模后切块，表面拌醋、辣油和细蒜",
  },
  "shanxi-millet-cold-cake": {
    id: "cuisine-shanxi-millet-cold-cake",
    alt: "黄米凉糕切成方块，浅黄色米层之间夹着红枣馅",
  },
  "pingyao-beef": { id: "cuisine-pingyao-beef", alt: "冷切平遥牛肉纹理细直，薄片层层摞放" },
  "datong-mutton-offal": {
    id: "cuisine-datong-mutton-offal",
    alt: "羊杂汤中能辨出肚丝、深色羊杂、透明粉条和红油",
  },
  "shanxi-immortals-broth": {
    id: "cuisine-shanxi-immortals-broth",
    alt: "稠白汤里露出熟羊肉块和白色山药，汤面平滑",
  },
  "shanxi-oil-cake": {
    id: "cuisine-shanxi-oil-cake",
    alt: "黄米油糕炸出薄金壳，切开露出黏黄米皮与深色豆馅",
  },
  "biang-biang-noodles": {
    id: "cuisine-biang-biang-noodles",
    alt: "宽扯面折叠成带，面上堆有辣椒面、细蒜和葱花",
  },
  "shaanxi-liangpi": {
    id: "cuisine-shaanxi-liangpi",
    alt: "半透明凉皮宽条、面筋块和黄瓜丝拌着红油",
  },
  "shaanbei-yangyucaca": {
    id: "cuisine-shaanbei-yangyucaca",
    alt: "土豆细丝裹一层浅色粉衣，熟后松散，之间能看见细蒜",
  },
  "shaanxi-guokui": {
    id: "cuisine-shaanxi-guokui",
    alt: "圆锅盔外壳硬挺带焦点，切角露出紧实浅色内芯",
  },
  "lanzhou-beef-noodles": {
    id: "cuisine-lanzhou-beef-noodles",
    alt: "清牛肉汤里有细拉面、白萝卜薄片、熟牛肉和红油",
  },
  "xinjiang-big-plate-chicken": {
    id: "cuisine-xinjiang-big-plate-chicken",
    alt: "鸡块、金黄土豆和辣椒同盛，盘沿宽皮带面沾着浓汁",
  },
  "uyghur-polo": { id: "cuisine-uyghur-polo", alt: "长米粒吸入肉汁，拌有粗切金黄胡萝卜和熟羊肉" },
  "xinjiang-nan": { id: "cuisine-xinjiang-nan", alt: "烤馕边缘厚圆，中间薄，烤深的区域有细密戳花" },
  "uyghur-laghman": {
    id: "cuisine-uyghur-laghman",
    alt: "细圆拉面上浇羊肉、椒块和番茄炒菜，部分面仍能单独看见",
  },
  "xinjiang-samsa": {
    id: "cuisine-xinjiang-samsa",
    alt: "方烤包子外壳起小焦泡，剖开有熟羊肉粒和透亮洋葱",
  },
  "xinjiang-lamb-skewers": {
    id: "cuisine-xinjiang-lamb-skewers",
    alt: "金属签上羊肉肥瘦相间，烤面焦褐，附着孜然和辣椒碎",
  },
  "xinjiang-pepper-chicken": {
    id: "cuisine-xinjiang-pepper-chicken",
    alt: "熟鸡丝在花椒辣汁里散开，夹着细葱丝和少量红椒",
  },
  "ningxia-hand-grab-lamb": {
    id: "cuisine-ningxia-hand-grab-lamb",
    alt: "清煮羊肋分段盛盘，肉在骨边松开，另配小碟蘸汁",
  },
  "qinghai-niangpi": {
    id: "cuisine-qinghai-niangpi",
    alt: "浅金宽酿皮滑亮，表面挂辣油和蒜醋，旁有少量面筋",
  },
  "gansu-hui-mianpian": {
    id: "cuisine-gansu-hui-mianpian",
    alt: "手揪小面片和番茄、羊肉、绿菜同煮，在红汤中可见形状",
  },
  "hexi-scrambled-dough": {
    id: "cuisine-hexi-scrambled-dough",
    alt: "热铁盘上是熟羊杂、洋葱和香料，肉块大小不一",
  },
  "crossing-bridge-noodles": {
    id: "cuisine-crossing-bridge-noodles",
    alt: "一大碗清汤旁，小碟分盛白米线、熟鸡片、熟蛋和青菜",
  },
  "yunnan-small-pot-noodles": {
    id: "cuisine-yunnan-small-pot-noodles",
    alt: "白米线沉在热汤里，配熟肉末、酸菜和斜切韭菜",
  },
  "yunnan-steam-pot-chicken": {
    id: "cuisine-yunnan-steam-pot-chicken",
    alt: "紫陶汽锅中央的空心柱高过汤面，四周是浅汤和带皮熟鸡块",
  },
  "yunnan-rushen": {
    id: "cuisine-yunnan-rushen",
    alt: "浅白乳扇薄片卷在细签上，带点烤斑，旁放一小碟玫瑰糖",
  },
  "yunnan-xuanwei-ham": {
    id: "cuisine-yunnan-xuanwei-ham",
    alt: "薄切宣威火腿叠在白盘里，浅红瘦肉边缘有白色油脂",
  },
  "yunnan-erkuai": {
    id: "cuisine-yunnan-erkuai",
    alt: "浅白米饵块表面有烤点，热折包住油条和薄薄的酱",
  },
  "yunnan-ham-mooncake": {
    id: "cuisine-yunnan-ham-mooncake",
    alt: "酥烤圆月饼掰开，甜馅中有暗红色熟火腿丁",
  },
  "yunnan-jidou-lianfen": {
    id: "cuisine-yunnan-jidou-lianfen",
    alt: "灰褐鸡豆凉粉切成薄块，表面有辣椒汁和细蒜",
  },
  "dai-pineapple-rice": {
    id: "cuisine-dai-pineapple-rice",
    alt: "菠萝半壳盛着蒸软的紫糯米，表面能见到黄色菠萝丁",
  },
  "yunnan-dai-grilled-fish": {
    id: "cuisine-yunnan-dai-grilled-fish",
    alt: "烤鱼皮金黄带焦点，腹口和鱼身周围可见绑住的香茅",
  },
  "yunnan-tofu-skin": {
    id: "cuisine-yunnan-tofu-skin",
    alt: "豆腐块烤至略鼓焦黄，裂口露出嫩白内芯，旁有小碟蘸水",
  },
  "yunnan-rice-rolls": {
    id: "cuisine-yunnan-rice-rolls",
    alt: "细白米皮卷起熟肉菜碎，切口露馅，盘底有薄卤汁",
  },
  "guizhou-sour-fish-soup": {
    id: "cuisine-guizhou-sour-fish-soup",
    alt: "橙红酸汤里有熟鱼块和少量番茄，鱼皮和骨边可辨",
  },
  "guiyang-changwang-noodles": {
    id: "cuisine-guiyang-changwang-noodles",
    alt: "红汤配黄细蛋面，面上有肠圈、血旺块和小粒脆哨",
  },
  "guiyang-silk-dolls": {
    id: "cuisine-guiyang-silk-dolls",
    alt: "小薄面皮半卷着多种细切蔬菜，旁放酸辣汁",
  },
  "guizhou-sour-chili-pork": {
    id: "cuisine-guizhou-sour-chili-pork",
    alt: "薄熟肉片裹着湿润红糟辣椒碎，之间有少量葱段",
  },
  "guizhou-potato-cakes": {
    id: "cuisine-guizhou-potato-cakes",
    alt: "土豆饼一面煎出金黄硬皮，掰开露软内芯，另放辣椒粉",
  },
  "liuzhou-luosifen": {
    id: "cuisine-liuzhou-luosifen",
    alt: "红汤米粉上有切细酸笋、炸腐竹片、花生和菜梗",
  },
  "guilin-rice-noodles": {
    id: "cuisine-guilin-rice-noodles",
    alt: "圆米粉上放锅烧肉片、碎酸豆角和花生，碗底有卤水",
  },
  "nanning-laoyou-noodles": {
    id: "cuisine-nanning-laoyou-noodles",
    alt: "酸辣热汤里泡着米粉、熟肉片、酸笋丝和深色豆豉",
  },
  "guangxi-oil-tea": {
    id: "cuisine-guangxi-oil-tea",
    alt: "浅褐绿茶汤漂着一层米花，旁边另放少量待添的米花",
  },
  "wuzhou-paper-wrapped-chicken": {
    id: "cuisine-wuzhou-paper-wrapped-chicken",
    alt: "浅褐油纸包打开一角，露出酱色熟鸡块",
  },
  "guangxi-five-color-rice": {
    id: "cuisine-guangxi-five-color-rice",
    alt: "圆盘并排摆了白、黄、红、紫和深色糯米，米粒清晰",
  },
  "guangxi-lemongrass-duck": {
    id: "cuisine-guangxi-lemongrass-duck",
    alt: "熟鸭块裹咸酸汁，表面夹着薄片腌柠檬皮",
  },
  "wuhan-hot-dry-noodles": {
    id: "cuisine-wuhan-hot-dry-noodles",
    alt: "黄碱面均匀挂芝麻酱，面上放细萝卜丁和葱花",
  },
  "wuhan-three-fresh-doupi": {
    id: "cuisine-wuhan-three-fresh-doupi",
    alt: "豆皮煎出黄褐脆壳，方块切面可见糯米、肉丁和笋丁",
  },
  "hubei-lotus-root-pork-soup": {
    id: "cuisine-hubei-lotus-root-pork-soup",
    alt: "浅褐汤中有厚切藕片和带骨熟排骨，藕孔与粉糯断面清楚",
  },
  "hubei-steamed-wuchang-fish": {
    id: "cuisine-hubei-steamed-wuchang-fish",
    alt: "清蒸整鱼鱼身宽扁，浅色熟皮上铺细葱姜，有少量汁",
  },
  "jingzhou-fish-cake": {
    id: "cuisine-jingzhou-fish-cake",
    alt: "白鱼糕厚片顶有薄黄层，端面细密，盘底添浅汤",
  },
  "mianyang-three-steams": {
    id: "cuisine-mianyang-three-steams",
    alt: "一只蒸屉分盛裹米粉的鱼块、肉片和青菜，配料各自可辨",
  },
  "xiantao-rice-dumpling": {
    id: "cuisine-xiantao-rice-dumpling",
    alt: "蒸米团子白软，破开一个可见熟肉末和细咸菜馅",
  },
  "xiangyang-beef-noodles": {
    id: "cuisine-xiangyang-beef-noodles",
    alt: "红辣牛油汤盛碱面、熟牛肉块和细豆芽",
  },
  "henan-hulatang": {
    id: "cuisine-henan-hulatang",
    alt: "胡椒稠汤里有木耳褶片、面筋块和肉丝，旁放一小片早餐饼",
  },
  "henan-huimian": {
    id: "cuisine-henan-huimian",
    alt: "奶白羊汤里有宽面、熟羊肉片、细粉条和少量深色海带",
  },
  "kaifeng-soup-dumplings": {
    id: "cuisine-kaifeng-soup-dumplings",
    alt: "细褶薄皮汤包在竹屉里，一只在瓷勺中开口流出浅琥珀色汤汁",
  },
  "luoyang-lianshu": {
    id: "cuisine-luoyang-lianshu",
    alt: "微稠浅汤里浮着薄熟肉片、菌菇片和少量青菜",
  },
  "henan-steamed-dough-rolls": {
    id: "cuisine-henan-steamed-dough-rolls",
    alt: "干爽蒸细面与长豆角段、熟肉片拌在一起，没有明显汤底",
  },
  "wenchang-chicken": {
    id: "cuisine-wenchang-chicken",
    alt: "白切鸡斩件铺盘，鸡皮浅黄油润，旁边配姜蒜蘸碟和酸橘",
  },
  "hainan-chicken-rice": {
    id: "cuisine-hainan-chicken-rice",
    alt: "鸡油饭米粒浅金，成团摆在白切鸡与姜蒜蘸料一旁",
  },
  "hainan-hainanfen": {
    id: "cuisine-hainan-hainanfen",
    alt: "细圆米粉表面淋浓卤，可见花生、细腌菜和少量肉丝",
  },
  "hainan-hou-an-noodles": {
    id: "cuisine-hainan-hou-an-noodles",
    alt: "浅色猪骨汤里有米粉、薄瘦肉、粉肠和葱末",
  },
  "hainan-baoluo-noodles": {
    id: "cuisine-hainan-baoluo-noodles",
    alt: "抱罗粗米粉挂褐色卤汁，面上放牛肉干丝和花生",
  },
  "hainan-coconut-chicken": {
    id: "cuisine-hainan-coconut-chicken",
    alt: "浅汤里是带皮熟鸡块和细椰肉片，另放一小碟酸味蘸料",
  },
  "hainan-qingbuliang": {
    id: "cuisine-hainan-qingbuliang",
    alt: "冷椰奶里有红豆、浅色米粒、凉粉块和少量西瓜丁",
  },
  "hainan-jiaji-duck": {
    id: "cuisine-hainan-jiaji-duck",
    alt: "白切嘉积鸭斩成带骨块，浅皮下有脂肪层，另配姜蒜碟",
  },
  "hainan-hele-crab": {
    id: "cuisine-hainan-hele-crab",
    alt: "熟青蟹壳橙红，开壳处可见蟹黄与蟹肉，旁放一碟蘸汁",
  },
};
