import type { DishGroupInput } from "./format";

export const CHINESE_DISHES: readonly DishGroupInput[] = [
  {
    slug: "sichuan",
    name: "四川与重庆",
    rows: `
mapo-tofu|麻婆豆腐||豆腐在郫县豆瓣、豆豉和肉末的汤汁里煮入味，临出锅撒花椒面，麻感落在第一口。
kung-pao-chicken|宫保鸡丁||鸡腿丁与花生同炒，干辣椒炝锅，糖醋收成贴在鸡肉上的薄汁。
twice-cooked-pork|回锅肉||带皮猪肉先煮再切片回锅，炒至卷边后加豆瓣和蒜苗，利用第二次受热逼出油脂。
fish-fragrant-eggplant|鱼香茄子||泡椒、姜蒜、葱和糖醋组成鱼香味，软茄子可以吸收汁水，菜里一般不加鱼。
water-boiled-beef|水煮牛肉||薄牛肉片在调味汤里汆熟，垫上蔬菜，末尾用热油激发辣椒和花椒的香气。
mouthwatering-chicken|口水鸡||煮熟冷却的鸡切块，红油调味汁常带芝麻和花椒，冷菜也有明显的麻香。
dan-dan-noodles|担担面||细面拌辣油、酱料、肉臊或芽菜。上桌时调味多沉在碗底，吃前翻拌。
long-chaoshou|红油抄手||薄面皮包猪肉馅，煮熟后拌红油和酱汁，折起的皮比馅心更容易挂住调味。
zhong-dumplings|钟水饺||小个猪肉水饺配甜酱油、红油和蒜泥，甜咸与辣味同在蘸汁里。
chicken-bean-curd-soup|鸡豆花||鸡脯肉细茸在清汤里凝成豆花般的松嫩团块，名字说的是质地。
laziji|辣子鸡||小鸡块炸或炒得偏干香，再和大量干辣椒、花椒翻炒，吃时常从辣椒中夹取鸡肉。
maoxuewang|毛血旺||血旺、毛肚等在麻辣汤里煮，配料可随店家变化，红汤与柔嫩血豆腐是识别线索。
chongqing-xiaomian|重庆小面||细碱面配辣椒油、花椒和酱油等，以碗底调味为主，加豌豆和肉臊又会形成别的搭配。
double-pepper-rabbit|双椒兔||兔块切小后用鲜红、青辣椒炒制，鲜椒气息比干辣椒的焦香更突出。
sichuan-ice-jelly|四川冰粉||透明凉粉配红糖水，常加山楂碎、葡萄干或糍粑，给辛辣餐桌添一口清凉。
kaishui-baicai|开水白菜||清澈鸡汤浇在嫩白菜心上，汤面看似朴素，清汤的澄清与鲜味是功夫所在。
tian-shui-mian|甜水面||手切厚面拌复合酱油、糖和辣油，粗面条的韧与附在表面的甜辣汁相互衬托。
bangbang-chicken|棒棒鸡||煮鸡轻敲后拆丝，淋芝麻酱、辣油等调成的汁，松开的纤维更易裹味。
yibin-burning-noodles|宜宾燃面||面条沥干后拌油、芽菜、花生碎和辣椒，吃起来偏干香而且有碎粒的口感。
sichuan-paocai|四川泡菜||萝卜、豇豆等浸在盐水中发酵，截然不同的脆度与酸香也能用作热菜调味。
`,
  },
  {
    slug: "cantonese",
    name: "广东广府、潮汕与客家",
    rows: `
har-gow|虾饺||澄面薄皮包虾仁，蒸后半透明，皮韧、虾馅弹脆，常见于粤式茶楼。
cantonese-siu-mai|干蒸烧卖||薄皮围着开口馅心，猪肉和虾的组合常见，蒸后从顶部仍能看见馅。
cheung-fun|肠粉||薄米浆蒸成柔软粉皮后卷起，可以包虾、叉烧或牛肉，常配甜咸豉油。
char-siu-bao|蒸叉烧包||发起的小麦面皮包入切碎的叉烧和芡汁。蒸熟的面皮松软，有的包顶会裂开。
lo-mai-gai|糯米鸡||荷叶包着糯米和鸡肉等馅料一起蒸，揭叶时能闻到叶香，米粒相互黏住。
teochew-fun-guo|潮州粉果||淀粉皮包着切碎的肉和蔬菜。茶楼常见带花生的做法，薄皮之下有脆粒。
char-siu-sou|叉烧酥||咸甜叉烧馅裹进油酥面皮烘烤，咬开时有片状外壳和湿润内馅。
ham-sui-gok|咸水角||糯米面团裹咸馅后油炸，外层带细小气泡，壳脆，靠近馅的皮仍软韧。
ma-lai-go|马拉糕||带糖的面糊在蒸笼里发起，切面密布细孔，糕体蓬松而略带弹性。
hong-kong-egg-tart|港式蛋挞||酥皮或曲奇皮托住烤成形的蛋奶馅，常见版本的馅面平滑，外缘形状随挞模成形。
char-siu|叉烧||猪肉条腌过后挂烤，刷带甜味的酱料，切面保有肉汁，外缘颜色更深。
white-cut-chicken|白切鸡||整鸡以热汤浸煮，之后斩切，清淡的鸡肉靠姜葱油或其他蘸料添香。
steamed-cantonese-fish|广式清蒸鱼||整鱼蒸熟后用姜葱和豉油调味，临上桌浇热油，火候直接影响鱼肉细嫩程度。
claypot-rice|煲仔饭||小瓦煲里焖饭并加上肉料，锅底形成米焦，末尾拌豉油把上层香味带进米饭。
salt-baked-chicken|客家盐焗鸡||传统做法用纸包鸡再埋入热粗盐，纸隔开盐粒，热量使鸡肉熟透并保留汁液。
hakka-stuffed-tofu|客家酿豆腐||豆腐挖口填肉馅，多先煎到定型再焖煮，一块里同时有豆香、油香和肉汁。
meicai-kourou|梅菜扣肉||五花肉片和梅菜同蒸，出锅后倒扣在盘里，梅菜吸收肉脂，肉片排在上层。
teochew-marinated-goose|潮州卤鹅||鹅在香料和酱油组成的卤水中煮入味，斩件配蒜醋一类蘸汁。
teochew-beef-balls|潮汕牛肉丸||牛肉打成细茸汆丸，重点是结实的弹性，常在清汤或火锅中煮食。
teochew-oyster-omelette|潮汕蚝烙||小蚝、薯粉糊和蛋在锅里煎，蚝的鲜、粉的韧与边缘焦香同在。
shunde-double-skin-milk|顺德双皮奶||奶加热冷却先起一层皮，混入蛋清后再蒸，奶面与凝乳形成两种触感。
cantonese-wonton-noodles|广式云吞面||碱水细面配云吞在清汤中上桌，面爽、馅鲜、汤清，三件都能单独辨认。
dry-fried-beef-hor-fun|干炒牛河||宽河粉与牛肉、芽菜旺火翻炒，汁水少，薄粉片仍保留韧性。
cantonese-roast-goose|广式烧鹅||整鹅经过充气、上皮水、晾干和烤制等工序，吃的时候薄脆鹅皮与较浓的肉香同入口。
dace-and-fermented-beans|豆豉鲮鱼||炸过的鲮鱼浸在油和豆豉中，浓咸香也能用来炒油麦菜。
turnip-cake|萝卜糕||白萝卜丝与粘米粉浆拌配料蒸成糕，放凉切片后煎，外缘焦而内里软。
boat-congee|艇仔粥||绵软粥底里放鱼片、鱿鱼或炸花生等，配料种类随摊档而变化，口感有软有脆。
`,
  },
  {
    slug: "jiangsu",
    name: "江苏 · 淮扬、苏锡与金陵",
    rows: `
yangzhou-lion-head|扬州狮子头||猪肉切粒拌成大丸后慢炖，肉应软松易散，肥瘦颗粒仍提供口感。
wensi-tofu|文思豆腐||嫩豆腐切成几近细丝，滑入清汤后散开，刀工决定细丝能否完整悬浮。
dazhu-gansi|大煮干丝||厚百叶或方干切丝，用鸡汤煮透，常带火腿和虾仁，干丝也能尝到汤味。
crystal-pork|镇江水晶肴肉||猪蹄肉煮熟压紧，冷却后胶质凝住，切薄片常蘸镇江香醋。
squirrel-fish|松鼠鳜鱼||鳜鱼切花刀后炸开，鱼肉呈松针般散开的形状，浇上糖醋汁。
nanjing-salted-duck|南京盐水鸭||盐腌鸭再浸煮，切开后肉色浅，靠咸香和保住肉汁体现功夫。
duck-blood-vermicelli|鸭血粉丝汤||鸭汤里加鸭血、粉丝和鸭杂，软滑粉丝承接鸭汤，蒜叶等在上桌前提味。
suzhou-red-soup-noodles|苏式红汤面||细面盛入酱油调成的清鲜红汤，可分开点焖肉、爆鱼等浇头。
suzhou-osmanthus-lotus|桂花糖藕||莲藕孔填糯米后煮到软黏，切片淋糖汁与桂花香，口感一节一节可辨。
wuxi-spare-ribs|无锡酱排骨||肋排经酱烧后覆深色甜咸汁，汤汁收浓能附在骨边肉上。
yangzhou-fried-rice|扬州炒饭||熟饭炒到颗粒分开，用蛋和多种切丁配料配色配味，盘中干湿程度要控制。
yangzhou-three-dice-bun|三丁包||常见包馅把鸡肉、猪肉和笋切成丁，蒸过后每口能吃出不同碎粒。
yuhua-stone-dumplings|雨花石汤圆||不同颜色的糯米团揉出纹路，煮熟后呈雨花石般斑纹，里面多包甜馅。
`,
  },
  {
    slug: "zhejiang",
    name: "浙江 · 杭嘉湖、宁绍与浙南",
    rows: `
dongpo-pork|东坡肉||五花肉切大块，用酒和酱油慢炖，皮面色深，肥层在筷下一划便分开。
west-lake-vinegar-fish|西湖醋鱼||鱼经水烹熟后浇糖醋芡汁，酸甜在鱼面，熟度尤其影响淡水鱼口感。
longjing-shrimp|龙井虾仁||虾仁快炒并加龙井茶及茶汤，茶叶香淡，虾肉的嫩比酱料味更显眼。
song-sister-fish-soup|宋嫂鱼羹||熟鱼拆成碎条，加入带酸味的稠汤，笋丝等配料补充爽脆口感。
beggars-chicken|叫花鸡||鸡经包裹焖烤，常用荷叶保香，剥开外层后才见汁水与香气。
ningbo-tangyuan|宁波汤圆||糯米皮裹黑芝麻、糖和脂肪调成的馅，煮熟咬开时馅热而浓稠。
ningbo-drunken-crab|宁波醉蟹||蟹以酒、盐或酱汁调味，有生醉和熟醉等做法，酒香不会替代安全烹调。
ningbo-fried-rice-cakes|宁波炒年糕||粳米年糕切片和肉菜炒至软韧，常加雪菜、肉丝，咸鲜味留在米糕外层。
shaoxing-drunken-chicken|绍兴醉鸡||鸡煮熟冷却后用黄酒汁浸味，冷切时保留酒的芳香和鸡皮的滑。
shaoxing-stinky-tofu|绍兴臭豆腐||豆腐在带发酵气味的卤水中浸过，油炸后皮内外反差明显。
jinhua-ham|金华火腿||猪后腿经盐腌、洗晒和熟成，切薄后可给汤底提鲜，也可作蒸菜配料。
jian-de-tofu-bun|建德豆腐包||发面皮包豆腐丁等馅料，有辣味版本，蒸熟后馅的嫩和面皮的蓬松相配。
wenzhou-fish-balls|温州鱼丸||鱼肉与淀粉等拌匀成不规则鱼丸，连汤上桌，形状往往近条状。
hemudu-yongkang-meat-cake|永康肉麦饼||面团兜入肉馅，压扁煎烙，常见梅干菜与肉同馅，饼面微黄。
`,
  },
  {
    slug: "shandong",
    name: "山东 · 鲁菜与胶东海味",
    rows: `
scallion-sea-cucumber|葱烧海参||大葱段煸到甜香后同海参烧制，葱香、汤汁和弹软的海参是观察重点。
jiuzhuan-dachang|九转大肠||猪大肠切段汆煮后再烹，复合调味裹在肠段外，肠壁保留韧度。
sweet-sour-yellow-river-carp|糖醋鲤鱼||鲤鱼用花刀整炸，起锅浇糖醋汁，酥壳遇热汁保持短暂的脆感。
jiaodong-mackerel-dumpling|胶东鲅鱼饺子||鲅鱼肉打成馅配葱韭等，饺子皮兜住鲜甜鱼汁，常见个头较大。
jiaodong-seafood-noodles|胶东海鲜面||蛤蜊、虾或鱼等煮面入汤，新鲜海产的咸鲜给朴素面条调味。
dezhou-braised-chicken|德州扒鸡||整鸡造型后经炸、卤等工序制成，肉软易离骨，酱色与香料味沿皮肉渗入。
boshan-crispy-pork-pot|博山酥锅||肉、藕、海带与菜等层层下锅，加入带醋的调料慢煨，冷吃也常见。
zhou-cun-sesame-cake|周村烧饼||薄饼表面密布芝麻，烘烤得干而脆，芝麻的焦香先于面味。
jiaodong-seafood-potstickers|胶东海鲜锅贴||薄面皮包海鲜馅，平锅用少量水汽焖熟并煎脆底面。
zibo-tofu-box|博山豆腐箱||炸豆腐块挖空填馅再蒸，浇带芡的调味汁，切开能看见豆腐壁和馅心。
liaocheng-smoked-chicken|聊城熏鸡||鸡经卤煮和熏制，烟香留在皮上，鸡肉带明显的卤料气味。
qingdao-spicy-clams|青岛辣炒蛤蜊||蛤蜊与辣椒等急炒，壳刚开汁水便流进锅里，海鲜味和辣味集中在盘底。
`,
  },
  {
    slug: "fujian",
    name: "福建 · 闽都、闽南与闽西",
    rows: `
buddha-jumps-over-wall|佛跳墙||海味干货、肉和酒汤封坛慢煨，重在各类食材熟度的安排以及汤的醇厚。
fuzhou-fish-ball|福州鱼丸||鱼肉浆包猪肉馅，煮熟后外层弹嫩、里面有肉汁，常盛在清汤中。
fuzhou-meat-swallow|福州肉燕||肉与粉加工成薄燕皮再包肉馅，煮后透明滑韧，外皮本身也含肉。
fuzhou-lychee-pork|福州荔枝肉||肉块切花刀油炸后卷起像荔枝，常以红糟或糖醋风味调汁。
xiamen-shacha-noodles|厦门沙茶面||沙茶调成厚汤，盛入黄碱面，再按摊档选择豆腐、肉或海鲜配料。
xiamen-oyster-omelette|厦门海蛎煎||小海蛎与地瓜粉和葱蒜苗等煎成饼，有时加入蛋，外香内软黏。
xiamen-tusundong|土笋冻||海生星虫煮出胶质后凝成小冻块，常蘸蒜醋上桌。
quanzhou-noodle-paste|泉州面线糊||很细的面线在汤里煮成稠糊，可加大肠或油条，汤和面接近一体。
fujian-popiah|闽南润饼||薄面皮卷炒过的多种细丝，常带海产或豆干，福建和台湾节日都有相关吃法。
tong-an-fengrou|同安封肉||大块五花肉与配料包扎后焖蒸，出锅时肉脂软，配料吸收卤汁。
fujian-ginger-duck|闽南姜母鸭||老姜与麻油煸香后焖鸭，姜的辛香与鸭脂并重，常在天冷时吃。
zhangzhou-braised-noodles|漳州卤面||碱面浇略带黏稠的卤汤，肉、笋、菌菇等配料同卤，吃时可再添醋或蒜香。
putian-braised-noodles|莆田卤面||面条与海产和肉菜在同一锅汤里煮，面条吸进去的咸鲜味与汤汁一样重要。
`,
  },
  {
    slug: "hunan",
    name: "湖南 · 湘江、洞庭与湘西",
    rows: `
hunan-chopped-chili-fish-head|剁椒鱼头||大鱼头铺上剁椒旺火蒸，鱼脸肉嫩，豉汁和椒汁流到盘底，可拌面食。
hunan-pepper-pork|辣椒炒肉||薄猪肉与鲜青椒快炒，先把辣椒炒出香气能使鲜辣贯穿肉片。
hunan-smoked-pork|湘西腊肉||猪肉盐腌后熏干，常切片和青蒜等同炒，烟香和咸味在薄片中集中。
hunan-stacked-smoked-meats|腊味合蒸||腊肉、腊鸡或腊鱼切片码放同蒸，蒸出的咸香肉汁在几种腊味间交融。
mao-style-red-braised-pork|毛氏红烧肉||五花肉加糖色和香料焖至软烂，常见版本保留辣椒香气，汁裹而不淹。
dong-an-chicken|东安鸡||熟鸡切件回锅，用姜、辣椒与醋添味，清酸和鲜辣比浓甜酱汁显著。
hunan-masala-millet-pork|湘西小米蒸肉||猪肉经调味后裹小米同蒸，米吸取肉汁，形成颗粒状外层。
changsha-stinky-tofu|长沙臭豆腐||深色豆腐块炸至表面脆，戳口灌辣汁与蒜味调料，里面仍柔软多孔。
xiangxi-sour-fish|湘西酸鱼||部分地方用盐和米粉等腌鱼使其带酸，食前烹熟，有的切块煎食。
changde-beef-noodles|常德牛肉米粉||粗细不一的米粉浇牛肉汤与酱烧牛肉，可根据摊档添辣椒。
changsha-sweet-fried-rice-cake|糖油粑粑||糯米粉团煎炸后裹糖浆，外层焦甜，内里软糯。
xiangtan-lampwick-cake|湘潭灯芯糕||糯米类甜糕制成细长条，因形似灯芯得名，常带桂花等香气。
`,
  },
  {
    slug: "anhui",
    name: "安徽 · 徽州、皖江与皖北",
    rows: `
huizhou-fermented-mandarin-fish|徽州臭鳜鱼||鳜鱼短期盐腌出特殊气味，之后烧熟，鱼瓣仍紧实，咸鲜带发酵气息。
huizhou-hairy-tofu|徽州毛豆腐||表面长出发酵菌丝的豆腐常煎至金黄，酱汁留在煎过的外壳上。
yipin-guo|徽州一品锅||白菜、豆腐或蛋饺和肉食分层下锅炖，各层互相借味，具体组合因家而异。
huangshan-sesame-shaobing|黄山烧饼||酥皮小饼多包梅干菜和猪肉，烘烤后有芝麻香，馅味咸鲜。
wuhu-shrimp-roe-noodles|芜湖虾籽面||细面配带虾籽的汤，虾籽虽小却提供密集的鲜味。
huainan-beef-soup|淮南牛肉汤||牛肉汤里下粉丝、千张等，撒葱，常配饼食形成一顿早餐。
hefei-duck-oil-sesame-cake|鸭油烧饼||面皮用鸭油起酥后撒芝麻烤制，面层较松且有油香。
wuwei-smoked-duck|无为板鸭||鸭子先经熏制，再用卤汁煮至入味，有烟香和酱色。
wuhu-red-skin-duck|芜湖红皮鸭||整鸭烤出红亮的皮，斩件后常配卤汁，皮面与肉块的咸香分明。
fuliji-chicken|符离集烧鸡||整鸡上色后卤煮，香料味深入鸡皮，熟透的肉能顺纹理拆开。
`,
  },
  {
    slug: "beijing-tianjin",
    name: "北京与天津",
    rows: `
peking-duck|北京烤鸭||鸭皮经处理后烤得酥香，片肉常卷进薄饼，加甜面酱、葱和黄瓜。
beijing-zhajiangmian|北京炸酱面||肉丁与黄酱等熬成稠酱，和面条及黄瓜丝等菜码分别上桌后拌匀。
beijing-luzhu|卤煮火烧||猪肠、肺或豆腐和火烧在卤锅中同煮，切碎后连卤汤盛碗。
beijing-baodu|北京爆肚||羊肚或牛肚切条在沸水里短时烫熟，趁脆蘸芝麻酱等调味。
beijing-shuan-yangrou|涮羊肉||羊肉薄片入清汤短烫，捞出蘸芝麻酱和韭菜花等，肉片易熟保嫩。
beijing-lvdagun|驴打滚||糯米皮卷豆馅后滚熟豆粉，切面见到层次，外层细粉使黏米不易粘手。
beijing-wandouhuang|豌豆黄||去皮豌豆煮烂过筛，再收干冷却切块，成品细密并保留淡豆香。
beijing-jiaoquan|焦圈||发酵面坯入油炸成脆圈，北京早餐里常和豆汁搭配。
beijing-douzhi|豆汁儿||绿豆粉加工后的浆液发酵后加热，酸香明显，常配咸菜和焦圈。
tianjin-jianbing-guozi|天津煎饼馃子||绿豆面糊摊薄，铺鸡蛋并卷油条或脆馃箅儿，方圆之间保留一层脆口。
tianjin-erduoyan|耳朵眼炸糕||糯米外皮包甜豆馅油炸成糕，外皮脆，里面仍黏糯。
tianjin-guobacai|天津锅巴菜||绿豆薄饼切成条浇带香料的稠卤，加芝麻酱等后趁热吃。
`,
  },
  {
    slug: "jiangxi",
    name: "江西 · 赣鄱与地方米食",
    rows: `
nanchang-mixed-rice-noodles|南昌拌粉||米粉沥水后拌酱油、辣椒、萝卜干和葱等，萝卜干让一碗软粉带脆口。
nanchang-clay-jar-soup|南昌瓦罐汤||小瓦罐里放食材与水，置大炉中长时间煨，常与拌粉同吃。
jiangxi-three-cup-chicken|江西三杯鸡||鸡块以酒、酱油与油调味焖收，配比随做法而变化，浓汁贴在肉表面。
yichun-powder-steamed-pork|赣式粉蒸肉||五花肉裹调味米粉蒸熟，肥油和汁渗入米粉，底部常铺薯芋等食材。
jiangxi-wax-duck|南安腊鸭||盐腌晾晒的鸭经蒸或切块炒熟，收紧的肉比鲜鸭有更集中的咸香。
jiangxi-liliang-dumpling|黎川灌芯糖||带孔的拉制糖衣包住芝麻糖芯，咬开时有干脆多孔的断面。
jingdezhen-cold-noodles|景德镇冷粉||较粗米粉拌辣椒、酱油与腌菜等，偏硬的米粉容易和配料区分。
ruijin-beef-soup|瑞金牛肉汤||牛肉切薄加淀粉等挂浆煮汤，嫩片外层微滑，常加香葱。
`,
  },
  {
    slug: "northeast",
    name: "东北 · 辽吉黑",
    rows: `
guobaorou|锅包肉||猪肉薄片挂浆炸酥再快速挂酸甜汁，外壳仍脆，鼻尖能闻到明显醋香。
northeast-disansian|地三鲜||茄子、土豆和青椒分开处理再合炒，土豆绵、茄子软、青椒脆。
northeast-chicken-mushrooms|小鸡炖蘑菇||鸡与干榛蘑等同炖，菌菇回软并释放山林气味，鸡汤也给蘑菇添味。
northeast-pork-vermicelli|猪肉炖粉条||猪肉焖炖后下薯类淀粉粉条，粉条滑韧且吸收酱味。
northeast-pickled-cabbage-stew|酸菜白肉||酸白菜与带脂猪肉片同煮，菜的乳酸酸味会随汤汁散开。
northeast-stewed-spareribs-and-beans|排骨炖豆角||排骨与架豆或油豆角慢炖，豆角充分熟透后吸收肉汤。
northeast-pot-stew|东北铁锅炖||铁锅中炖鱼或肉，也可沿锅边贴饼，让饼的底面烙焦而贴近汤的一端吸香。
northeast-la-pi|东北大拉皮||宽淀粉皮拌黄瓜丝、胡萝卜丝等，蒜醋味带出粉皮的滑韧。
harbin-red-sausage|哈尔滨红肠||蒜香红肠经熏制，切片可直接作为冷盘，反映东北城市与欧洲加工传统的交流。
yanbian-cold-noodles|延边冷面||荞麦等制成的劲韧面条盛入冷汤，配黄瓜、蛋或牛肉，酸甜清凉。
northeast-stirred-sauce|东北鸡蛋酱||鸡蛋炒散后和大酱合炒，咸香浓，常用来蘸鲜菜、拌饭或夹菜包。
northeast-glutinous-bean-buns|东北粘豆包||黄米面或糯米面裹红豆馅蒸熟，贴盘面黏韧，常作为冬季面食。
liaoning-seaweed-buns|海菜包子||辽东沿海常见包馅含海菜，可搭猪肉或海鲜，发面皮兜住带海味的馅汁。
`,
  },
  {
    slug: "shanxi",
    name: "山西 · 杂粮、面食与晋商餐桌",
    rows: `
shanxi-knife-shaved-noodles|刀削面||面团持在手臂一侧，刀片削下面叶入开水，面条中厚边薄，常配肉臊。
shanxi-cat-ears|山西猫耳朵||小面片在手指下推卷成凹状，煮熟后容易兜住菜丁和卤汁。
shanxi-oat-tubes|莜面栲栳栳||莜麦面推薄卷成空筒，立在笼屉里蒸，吃时蘸醋、蒜或浇热臊。
shanxi-tijian|剔尖||软面团趴在盘或板边，用筷子逐条拨入沸水，条形一头一尾略尖。
shanxi-bowl-jelly|山西碗托||荞麦面糊在小碗中蒸成托，脱模切块后拌醋蒜，也可以炒着吃。
shanxi-millet-cold-cake|山西黄米凉糕||软黄米蒸熟压成片，层间可夹红枣或豆馅，冷后切块仍带黏性。
pingyao-beef|平遥牛肉||牛肉经盐腌和煮制，冷切后肉纹清楚，传统特色突出原料与盐味。
datong-mutton-offal|大同羊杂||羊杂切片入汤，常加土豆粉或粉条，碗中有软、脆、滑几类口感。
shanxi-immortals-broth|太原头脑||羊肉、山药和黄芪等煮出稠汤，白色汤底有面糊质地，常作冬日早食。
shanxi-oil-cake|晋北油糕||黄米面蒸后做皮包馅，再油炸出薄壳，粘、软与脆同时出现。
`,
  },
  {
    slug: "shaanxi",
    name: "陕西 · 关中、秦巴与陕北",
    rows: `
roujiamo|肉夹馍||烙馍剖口夹切碎的腊汁肉，馍的外壳保持干香，内部吸收肉汁。
biang-biang-noodles|油泼扯面||宽面手扯成带，铺葱蒜与辣椒面后泼热油，拌醋和盐味入口。
shaanxi-liangpi|陕西凉皮||淀粉浆蒸片切条后凉拌，常配面筋、醋、蒜和辣油，米皮也有自己的浆料。
shaanxi-lamb-paomo|羊肉泡馍||馍提前掰成小块，由厨师和肉汤煮过，馍粒应吸足汁而维持形状。
qishan-saozi-noodles|岐山臊子面||细面配酸辣臊汤与切细的肉和底菜，偏薄少量的面突出汤味。
yangling-dipping-noodles|杨凌蘸水面||长面条盛在面汤中，另碗放蒜辣蘸水，夹面入碗蘸食。
shaanxi-fenzheng-lamb|陕西粉蒸羊肉||羊肉拌调味粉蒸透，米粉吸收羊油和汤汁，小块吃起来松软咸香。
hanzhong-rice-noodles|汉中热面皮||米浆蒸薄片后趁热切条，浇配辣椒油的酱汁，比冷皮柔嫩。
shaanxi-zenggao|关中甑糕||糯米铺枣和豆等分层蒸，枣的甜和颜色慢慢渗入黏米。
hutou-paomo|葫芦头泡馍||用猪肠和骨汤作底，肠段与掰过的馍同煮，常搭辣酱与糖蒜。
shaanbei-yangyucaca|陕北洋芋擦擦||土豆擦丝后裹粉蒸熟，既可拌蒜汁，也可再炒，呈松散细丝。
shaanxi-guokui|关中锅盔||较厚的圆形面饼烙烤出硬壳，内部紧实，便于携带，也适合配汤。
`,
  },
  {
    slug: "northwest",
    name: "甘宁青新 · 西北面食与牧区",
    rows: `
lanzhou-beef-noodles|兰州牛肉面||现拉面配清牛肉汤、白萝卜和辣油，面粗细可选，葱蒜苗与香菜添绿。
xinjiang-big-plate-chicken|新疆大盘鸡||鸡块、土豆和辣椒烧在一盘，宽皮带面可蘸盘底浓汤。
uyghur-polo|新疆抓饭||米和胡萝卜、洋葱、羊肉用肉汤焖煮，掀锅时米粒带荤香。
xinjiang-nan|新疆烤馕||面坯拍压成圆形，戳花后贴高温馕坑壁烤熟，中部较薄而边缘有嚼劲。
uyghur-laghman|新疆拉条子||手拉面盛在盘里浇拌菜，常见番茄、辣椒和羊肉等，面条可单独夹起。
xinjiang-samsa|新疆烤包子||面皮包羊肉与洋葱，贴馕坑烤到焦黄，外馅之间能尝到肉汁。
xinjiang-lamb-skewers|新疆羊肉串||羊肉肥瘦间隔穿串火烤，孜然和辣椒留在外层，烤时羊脂为瘦肉带香。
xinjiang-pepper-chicken|新疆椒麻鸡||熟鸡拆拌花椒、辣椒和葱等，麻香在浸了汁的鸡丝表面较集中。
ningxia-hand-grab-lamb|宁夏手抓羊肉||羊肉带骨煮到易拆分，切开后保留清汤煮出的肉味，可蘸料手食。
qinghai-niangpi|青海酿皮||蒸成片的面皮切条凉拌，醋、辣椒油和蒜汁挂在滑韧表面。
gansu-hui-mianpian|西北烩面片||小片面现揪入汤中煮，与肉、番茄或菜同食，薄片吸附酸鲜汤味。
hexi-scrambled-dough|河西炒拨拉||羊杂或羊肉等在铁盘上翻炒，常加洋葱和香料，铁盘保温便于趁热吃。
`,
  },
  {
    slug: "yunnan",
    name: "云南 · 米线、菌菇与滇南",
    rows: `
crossing-bridge-noodles|过桥米线||米线与肉片、蔬菜等分盛，热汤承接配料，家庭做法需确保动物性食材彻底熟透。
yunnan-small-pot-noodles|小锅米线||单份米线与肉末、韭菜、腌菜在小锅里现煮，酸香与肉汤一起入口。
yunnan-steam-pot-chicken|汽锅鸡||蒸汽从陶锅中央通道进入后冷凝成汤，鸡肉及少量配料提供鲜味。
yunnan-rushen|乳扇||牛乳凝块拉成薄片晾干，可烤或炸，配玫瑰糖时带奶香和花香。
yunnan-xuanwei-ham|宣威火腿||猪后腿盐腌熟成，切片蒸食，或少量加入菌菇和蔬菜提鲜。
yunnan-erkuai|烧饵块||蒸熟的米舂成团再压片烤，趁热抹酱后可卷油条等馅。
yunnan-ham-mooncake|云腿月饼||酥松面皮包火腿丁和甜味调料，甜里有明显咸香，常在中秋吃。
yunnan-jidou-lianfen|丽江鸡豆凉粉||鸡豆磨浆煮浓后冷凝成块，可凉拌，也会切片热煎。
dai-pineapple-rice|菠萝紫米饭||紫糯米与菠萝等一起蒸，果香渗入米粒，常盛回挖空的果壳。
yunnan-dai-grilled-fish|傣味香茅烤鱼||鱼身夹或包香茅和香草后烤，草本香能从外皮进到鱼肉。
yunnan-tofu-skin|石屏豆腐||豆腐切块烤至表面微鼓焦黄，外壳包住软豆腐，常配蘸水。
yunnan-rice-rolls|滇南卷粉||薄米皮摊开卷包肉、菜或豆馅，既能作凉食，也能浇热卤。
`,
  },
  {
    slug: "guizhou-guangxi",
    name: "贵州与广西",
    rows: `
guizhou-sour-fish-soup|贵州酸汤鱼||用发酵米汤或红酸汤煮鱼，汤的酸味从底料来，吃时还可配蘸水。
guiyang-changwang-noodles|贵阳肠旺面||细蛋面配肥肠、血旺与脆哨，红汤把几类柔韧与酥脆口感连起来。
guiyang-silk-dolls|丝娃娃||薄面皮包多种切丝蔬菜，卷成小包后注入酸辣汁，一口吃进多层爽脆。
guizhou-sour-chili-pork|贵州糟辣椒炒肉||肉与发酵糟辣椒同炒，椒香、乳酸酸味和咸味同时留在肉片。
guizhou-potato-cakes|贵州洋芋粑||蒸土豆捣泥做小饼煎，皮面焦脆，搭配干辣椒粉仍有内层软糯。
liuzhou-luosifen|柳州螺蛳粉||米粉用螺蛳风味辣汤调味，加酸笋、腐竹或花生，酸笋提供鲜明气息。
guilin-rice-noodles|桂林米粉||圆米粉常先拌卤水、锅烧与酸豆角等，再按个人习惯添汤。
nanning-laoyou-noodles|南宁老友粉||米粉和酸笋、豆豉、蒜及肉等现煮，酸辣香在热汤里格外明显。
guangxi-oil-tea|恭城油茶||茶叶和姜等捶制熬汤，茶汤可配米花或小食，喝起来带茶涩和油香。
wuzhou-paper-wrapped-chicken|梧州纸包鸡||腌鸡块包在纸里炸熟，拆开纸后酱香随蒸汽冒出。
guangxi-five-color-rice|五色糯米饭||用不同植物色汁染糯米再蒸，各色米并盛，常见于广西节庆。
guangxi-lemongrass-duck|南宁柠檬鸭||鸭块烧后配腌柠檬等，鸭脂厚处有咸酸调料解腻。
`,
  },
  {
    slug: "hubei-henan",
    name: "湖北与河南 · 江汉、豫中",
    rows: `
wuhan-hot-dry-noodles|武汉热干面||碱面去水后趁热拌芝麻酱，常加萝卜丁，酱香附在每根略干的面上。
wuhan-three-fresh-doupi|武汉三鲜豆皮||绿豆等磨浆摊皮，铺糯米和肉笋等配料再煎切，脆壳包着黏米。
hubei-lotus-root-pork-soup|排骨藕汤||够粉糯的莲藕与排骨久煨，汤有藕的回甜，藕断面变得松软。
hubei-steamed-wuchang-fish|清蒸武昌鱼||团头鲂等武昌鱼按清蒸法熟制，整鱼保留清鲜，常用葱姜提香。
jingzhou-fish-cake|荆州鱼糕||鱼茸混蛋清或脂肪调浆，蒸成弹软厚糕，切片后可在汤菜中再加热。
mianyang-three-steams|沔阳三蒸||鱼、肉和菜可分别裹米粉清蒸，米粉吸汁并让同一技法产生多种口感。
xiantao-rice-dumpling|沔阳米团子||糯米粉团包馅后蒸食，外皮黏软，咸菜肉馅适合做点心。
xiangyang-beef-noodles|襄阳牛肉面||碱面配牛肉和辣汤，常加豆芽，红汤有牛油香和明显辣度。
henan-hulatang|胡辣汤||汤中常有面筋、木耳、胡椒与肉汤，糊状质地和胡椒辛香适合配早餐饼。
henan-huimian|河南烩面||宽面拉制后入羊骨汤，配海带、粉条等，汤中也能尝到面粉的味道。
kaifeng-soup-dumplings|开封灌汤包||薄皮馅中含肉冻或含汤拌料，蒸热后汤在包内融开。
luoyang-lianshu|洛阳连汤肉片||薄肉片汆熟后连略酸辣的汤端上桌，适合同水席其他带汤菜比较。
henan-steamed-dough-rolls|河南蒸面条||细面条与炒菜汤汁拌匀后蒸熟，收住汤汁，搭配豆角、肉等家常食材。
`,
  },
  {
    slug: "shanghai",
    name: "上海 · 本帮菜与城市点心",
    rows: `
shanghai-hongshaorou|本帮红烧肉||五花肉以酱油、糖等烧到软糯，深色稠汁连着皮和脂肪的光泽。
shanghai-shengjian|上海生煎||小包在平锅底煎并加水焖，上半部松软，底焦脆，有的馅内带很多汤。
shanghai-xiaolongbao|南翔小笼||细褶薄皮包肉馅蒸熟，汤留在皮内，吃时常搭配姜丝和醋。
shanghai-scallion-noodles|上海葱油拌面||葱段在油里慢煎出香，熟面拌葱油和酱油，咸鲜里有葱焦香。
shanghai-smoked-fish|上海熏鱼||鱼块炸后浸甜咸调味汁，常作为凉菜，有浓郁酱味和扎实外皮。
shanghai-drunken-crab|上海熟醉蟹||蒸熟蟹浸花雕酒等调味，冷后酒香从壳口散出，甜咸比例随店家变化。
shanghai-lion-head-muffin|鲜肉月饼||酥皮包猪肉馅热烤，趁热外皮会层层掉屑，馅汁更容易尝到。
shanghai-scallion-pancake|上海葱油饼||面团包进葱与油酥，煎烙并烘烤，吃到外层脆和折层香。
shanghai-fried-gluten|四喜烤麸||烤麸与香菇、木耳、花生等烧制，多孔烤麸能吸足甜咸汁。
shanghai-yanduxian|腌笃鲜||鲜肉、咸肉和春笋小火慢炖，咸肉为汤调味，鲜肉和嫩笋补足口感。
shanghai-pork-chop-rice-cake|排骨年糕||炸排骨配软年糕，甜面酱风味的汁把脆肉和糯米糕连在一起。
shanghai-grass-jelly|青团||糯米皮用植物汁染绿，包甜豆沙或咸馅蒸熟，多见于清明前后。
`,
  },
  {
    slug: "tibet-inner-mongolia",
    name: "青藏高原与内蒙古",
    rows: `
tibetan-tsampa|糌粑||青稞炒熟磨粉，食用时用酥油茶等捏成团，携带与即食都方便。
tibetan-po-cha|酥油茶||茶汤加酥油和盐搅打成乳浊液，喝时油脂和茶都能尝到。
tibetan-thukpa|藏式面汤||肉汤、蔬菜和面条在一碗里形成主餐，各地可用不同面形。
tibetan-sha-momo|藏式肉馅馍馍||小面皮包肉馅蒸熟，在高原及邻近地区沿不同语言流传。
tibetan-dre-si|人参果甜饭||米饭拌酥油等并加蕨麻，颗粒有不同香气和质地，常见于节庆。
inner-mongolia-milk-tea|内蒙古奶茶||砖茶或其他茶煮出茶汤后加奶，盐味常见，可放炒米或奶皮子。
inner-mongolia-milk-skin|奶皮子||牛奶加热后表面形成富含脂肪的厚膜，晾至定型，可配奶茶。
inner-mongolia-roast-whole-lamb|内蒙古烤全羊||整羊烤到表皮上色发香，宴席上分切共享，选料和翻烤影响均匀熟度。
inner-mongolia-shaomai|呼和浩特烧麦||薄捏皮包羊肉馅，顶端呈花形，常和砖茶一同出现在早餐馆。
inner-mongolia-fried-millet|蒙古族炒米||糜子经加工炒熟得疏松米粒，泡进奶茶后既有米香也保留些咬感。
`,
  },
  {
    slug: "hainan",
    name: "海南 · 岛屿与侨乡",
    rows: `
wenchang-chicken|文昌鸡||肉质细嫩的鸡以白切做法常见，斩件后用姜蒜或酸橘一类调味蘸吃。
hainan-chicken-rice|海南鸡饭||鸡汤、鸡油和香料入米饭，配白切鸡食用，与南洋鸡饭传统有关。
hainan-hainanfen|海南粉||细圆米粉配浓卤、花生等拌食，也有浇清汤的做法。
hainan-hou-an-noodles|后安粉||米粉盛入猪骨等煮出的汤，加瘦肉、粉肠等，常是热早餐。
hainan-baoluo-noodles|抱罗粉||较粗米粉拌浓卤配牛肉干、花生等，和较细海南粉对比可辨粉条密度。
hainan-coconut-chicken|椰子鸡||用椰子水或椰肉炖煮鸡块，轻甜汤汁保留椰香，适合配酸味蘸料。
hainan-qingbuliang|海南清补凉||豆类、米粒、凉粉等配料用冷椰奶或糖水调成甜品，口感丰富。
hainan-jiaji-duck|嘉积鸭||海南琼海传统鸭菜常白切分斩，鸭皮肥润，搭配姜蒜等味碟。
hainan-hele-crab|和乐蟹||青蟹蒸熟后拆吃，集中尝蟹肉和蟹黄，调味常在另碟。
`,
  },
  {
    slug: "taiwan",
    name: "台湾 · 夜市、眷村与家常",
    rows: `
taiwan-beef-noodles|台湾牛肉面||面配红烧或清炖牛肉汤和牛腱等部位，由咸辛酱汤到较清鲜版本都有。
taiwan-luroufan|卤肉饭||碎五花肉熬成带皮胶质的卤，少量浇在白饭顶，拌开后米粒都能带味。
taiwan-oyster-omelette|台湾蚵仔煎||蚵、蛋和淀粉糊煎在一起，多加叶菜并淋甜咸酱，糊底带软韧。
taiwan-three-cup-chicken|台式三杯鸡||鸡块以麻油、米酒和酱油烧到挂汁，末尾放九层塔，香叶的气味很鲜明。
taiwan-salt-pepper-chicken|盐酥鸡||鸡块腌好后裹粉炸，常跟九层塔一起，趁热撒胡椒盐。
taiwan-pineapple-cake|凤梨酥||酥松面点包酸甜凤梨馅，部分做法用冬瓜等配料调整内馅质地。
taiwan-pearl-milk-tea|珍珠奶茶||奶茶配煮到软弹的木薯粉圆，常以粗吸管喝，同时能吃到粉圆。
taiwan-da-chang-bao-xiao-chang|大肠包小肠||糯米肠烤热后切口夹香肠，配腌菜或蒜增脆，米肠充当外层。
taiwan-meatball|台湾肉圆||淀粉皮包肉馅，蒸或油泡后剪开浇酱，皮透明且黏韧。
taiwan-oyster-vermicelli|蚵仔面线||很细的面线煮成带稠度的羹，加入蚵仔，有时也另加卤大肠。
`,
  },
];
