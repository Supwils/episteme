import type { DishCatalog } from "./format";

export const EUROPEAN_DISHES: DishCatalog = {
  france: [
    {
      slug: "provence",
      name: "普罗旺斯与地中海岸",
      rows: `
ratatouille|普罗旺斯炖蔬菜|Ratatouille|茄子、西葫芦、辣甜椒和番茄炖至软润，蔬菜可分别煎软再合锅。
bouillabaisse|马赛鱼汤|Bouillabaisse|数种当地鱼入香辛汤煮，鱼与汤可分上，另备蒜辣蛋黄酱式的 rouille。
aioli-provencal|普罗旺斯蒜油餐|Grand aïoli|蒜与油制成稠酱，也可加蛋黄帮助乳化，和焯煮蔬菜、鱼及蛋同食。
salade-nicoise|尼斯沙拉|Salade niçoise|生菜蔬与橄榄、蛋等合盛，鱼料常有凤尾鱼或金枪鱼，版本差异明显。
socca|尼斯鹰嘴豆饼|Socca|鹰嘴豆粉与水、橄榄油烤成大型薄饼，趁热切片撒胡椒吃。
pan-bagnat|尼斯圆面包装菜|Pan bagnat|圆面包切开浸橄榄油，夹入番茄、熟蛋、鱼和黑橄榄等，合上压实后可携带。
pissaladiere|尼斯洋葱扁饼|Pissaladière|饼面铺很久煸软的洋葱、凤尾鱼与黑橄榄，咸鱼和甜葱彼此衬托。
pieds-paquets|马赛羊肚包|Pieds paquets|羊肚包裹调味馅，与羊蹄和酒汁慢煨，肚包吸汁而仍成形。
daube-provencale|普罗旺斯葡萄酒炖牛肉|Daube provençale|牛肉在当地酒和香草中久煨，有些版本用橙皮或橄榄安放清香和咸味。
`,
    },
    {
      slug: "burgundy-lyon",
      name: "勃艮第与里昂",
      rows: `
boeuf-bourguignon|勃艮第红酒炖牛肉|Bœuf bourguignon|先煎牛肉块，再用红酒与香料缓炖。蘑菇、培根和小洋葱常另外处理再合锅。
coq-au-vin|红酒炖鸡|Coq au vin|煎香鸡块进入酒汤久煮，适合把结实鸡肉炖软，后段可加蘑菇。
oeufs-en-meurette|勃艮第红酒水波蛋|Œufs en meurette|水波蛋浇由红酒、葱和培根等煨成的深色酱，常配烤面包。
escargots-bourgogne|勃艮第蒜香蜗牛|Escargots de Bourgogne|处理后的蜗牛放回壳或烤盘穴，填欧芹蒜黄油加热，面包含住汤汁。
gougeres|勃艮第奶酪泡芙|Gougères|奶酪拌入烫面团后烘烤，水蒸气撑开球状空腔，表面有咸奶香。
lyonnaise-salad|里昂沙拉|Salade lyonnaise|带苦味的叶菜配培根、脆面包和水波蛋，带酸汁能平衡脂香。
quenelles-lyonnaises|里昂鱼肉丸|Quenelles de brochet|梭鱼茸等制成椭圆软丸，轻煮后可配甲壳鲜汁烘烤。
tablier-de-sapeur|里昂面包屑牛肚|Tablier de sapeur|牛肚用白酒腌后裹屑炸至金黄，韧心和脆面是吃点。
`,
    },
    {
      slug: "paris-north-east",
      name: "巴黎、北部与阿尔萨斯",
      rows: `
baguette|法式长棍面包|Baguette|醒发后的长条面团入炉膨胀，斜划口引导表面张开，出炉后薄脆壳围住带不规则气孔的面包心。
croissant|可颂|Croissant|酵母面团与黄油经擀折形成薄层，醒发和烘烤让内部膨胀，成品外壳酥、切面常可见蜂窝状空隙。
onion-soup-gratinee|法式洋葱汤|Soupe à l’oignon gratinée|切片洋葱慢炒变棕甜，配肉汤烹煮，顶层面包和奶酪焗焦。
croque-monsieur|奶酪火腿烤三明治|Croque-monsieur|吐司夹火腿与奶酪，表面可再覆白酱与芝士焗出脆边。
alsatian-choucroute|阿尔萨斯酸菜炖肉|Choucroute garnie|发酵卷心菜用酒、香辛料煮热，配腌熏肉、香肠和土豆。
tarte-flambee|阿尔萨斯薄烤饼|Tarte flambée|薄面抹酸奶油或白奶酪等，加洋葱与腌肥肉条进高热炉。
quiche-lorraine|洛林咸蛋馅饼|Quiche lorraine|酥皮包脂润的蛋奶馅，培根或咸猪肉带来局部咸香。
potjevleesch|北法醋香冷肉冻|Potjevleesch|几种浅色肉用带酸汤慢煮后冷凝，肉块由透明肉冻包裹。
paris-brest|巴黎布雷斯特泡芙|Paris-Brest|轮形烤泡芙壳切开夹果仁焦糖奶油，坚果酥片与顺滑馅中和。
`,
    },
    {
      slug: "atlantic-southwest",
      name: "布列塔尼、诺曼底、西南与山区",
      rows: `
breton-galette|布列塔尼荞麦薄饼|Galette bretonne|荞麦糊在平板摊薄，放火腿、奶酪与蛋后折边，角部容易烤脆。
kouign-amann|布列塔尼黄油糖酥饼|Kouign-amann|黄油和糖折进面团烤，面层因蒸气分开，外缘积聚焦糖。
norman-moules|诺曼底奶油贻贝|Moules à la normande|贻贝用苹果酒或白酒等蒸开，再加奶油合汁，壳外常连香草。
norman-apple-tart|诺曼底苹果挞|Tarte normande|苹果片入挞皮，淋奶油蛋液烤到凝结，果肉烤后仍保留形状。
cassoulet|法国西南白豆炖肉|Cassoulet|白豆炖到软，和鸭腿、香肠等一起烘烤，上层逐渐形成焦壳。
confit-de-canard|油封鸭腿|Confit de canard|盐腌鸭腿低温在鸭脂中煮软，吃前可把皮重新煎脆。
bordelaise-canele|波尔多可露丽|Canelé|细蛋奶糊进条纹模高热烤，外面颜色焦深，中心留软润的酒香。
alpine-tartiflette|萨瓦奶酪焗土豆|Tartiflette|土豆与洋葱、火腿类配料排盘，顶上铺 Reblochon 奶酪焗化。
aligot|奶酪拉丝土豆泥|Aligot|土豆泥加当地新鲜奶酪等趁热拌，成品由稠泥牵出柔韧长丝。
toulouse-sausage|图卢兹香肠|Saucisse de Toulouse|调味猪肉灌成较粗的香肠，可煎烤或加入白豆锅，切口见肉粒。
`,
    },
  ],
  italy: [
    {
      slug: "north",
      name: "北部 · 皮埃蒙特、伦巴第、威尼托与艾米利亚",
      rows: `
risotto-milanese|米兰藏红花烩饭|Risotto alla milanese|米粒边搅边添汤，熟时留轻微米芯，藏红花给奶油状米浆带颜色。
ossobuco|米兰炖牛膝|Ossobuco|带骨牛膝厚片煎香后入酒汤慢炖，中央骨髓与肉各有口感。
risotto-nero|威尼斯墨鱼汁烩饭|Risotto al nero di seppia|墨鱼墨汁给烩米染黑并添海味，墨鱼肉另成细小软韧块。
polenta|意大利玉米糊|Polenta|玉米粉逐渐煮稠，可以趁软配汁，也可冷却切块煎烤。
vitello-tonnato|金枪鱼酱冷切小牛肉|Vitello tonnato|冷小牛肉切薄并覆金枪鱼酱，常加酸豆，使细嫩肉带海味。
bagna-cauda|皮埃蒙特热蒜鱼酱|Bagna càuda|大量蒜与腌凤尾鱼在油里加热制成蘸料，放在桌上供蔬菜蘸吃。
pesto-trofie|热那亚青酱细扭面|Trofie al pesto|扭结短面拌罗勒、松子和奶酪等做成的生香酱，可加土豆与豆角。
focaccia-genovese|热那亚佛卡夏|Focaccia genovese|较薄的面饼用指头压坑，橄榄油和盐水积在坑中，烤后形成亮薄壳。
tagliatelle-ragu|博洛尼亚肉酱宽面|Tagliatelle al ragù|鲜蛋面配慢炖肉酱，宽薄的面能抓住碎肉和较稠韧的汁。
tortellini-in-brodo|意式小环饺清汤|Tortellini in brodo|薄面折卷成环，里面包肉馅或奶酪，以清热肉汤上桌。
erbazzone|艾米利亚叶菜酥饼|Erbazzone|两层薄面之间放切碎叶菜与干酪，烤好后切方块吃。
sarde-in-saor|威尼斯酸甜沙丁鱼|Sarde in saor|煎炸沙丁鱼配醋煮洋葱冷放，部分版本加松子和葡萄干。
`,
    },
    {
      slug: "central",
      name: "中部 · 托斯卡纳、拉齐奥及周边",
      rows: `
carbonara|卡邦尼蛋酱面|Pasta alla carbonara|蛋、硬羊奶酪和煎猪颊肉的油脂拌热面，使汁呈丝滑状态。
cacio-e-pepe|黑胡椒羊奶酪面|Cacio e pepe|硬干酪、面汤与胡椒拌成薄乳状酱，调温不当会出现奶酪团。
gricia|罗马猪颊肉羊奶酪面|Pasta alla gricia|腌猪颊肉煎出脂香，与面汤、羊奶酪和胡椒合拌，焦肉粒留在面上。
amatriciana|阿马特里切番茄面|Pasta all’amatriciana|猪颊肉煎出油后和番茄、硬羊奶酪配面，浓番茄裹住方粒肉。
saltimbocca|罗马火腿小牛肉|Saltimbocca alla romana|小牛肉薄片搭鼠尾草和生火腿快煎，锅底可带少量白葡萄酒汁。
carciofi-alla-romana|罗马炖朝鲜蓟|Carciofi alla romana|剥除粗层的蓟苞填薄荷等香草，整颗放入带油水分中焖软。
carciofi-alla-giudia|罗马犹太式炸朝鲜蓟|Carciofi alla giudia|整蓟苞油炸后掰开层瓣，外瓣花状展开并变脆。
ribollita|托斯卡纳豆菜面包汤|Ribollita|卷心叶菜、白豆与旧面包煮软，再加热时汤更稠，有时近炖菜。
bistecca-fiorentina|佛罗伦萨大牛排|Bistecca alla fiorentina|厚切带骨牛排用高热烤出深色表面，切开时里外熟度差距明显。
panzanella|托斯卡纳面包沙拉|Panzanella|回润的旧面包吸进番茄汁和油醋，与生葱或香草一起凉食。
porchetta|意式香草烤猪肉卷|Porchetta|猪肉配茴香等香料卷起慢烤，外皮焦脆，中心可见卷层。
`,
    },
    {
      slug: "south-islands",
      name: "南部 · 坎帕尼亚、普利亚、西西里与撒丁",
      rows: `
pizza-napoletana|那不勒斯披萨|Pizza napoletana|手工推开面团，保留隆起的边缘，极热烤炉令薄中心和软韧饼边迅速成形。
spaghetti-vongole|蛤蜊意面|Spaghetti alle vongole|开壳蛤蜊的汁与油和面汤经搅拌挂在面上，常加少量蒜与欧芹。
melanzane-parmigiana|焗番茄奶酪茄子|Parmigiana di melanzane|熟茄子与番茄汁、奶酪等叠层烤，吸汁的茄肉仍可切片。
sfogliatella|那不勒斯贝壳酥|Sfogliatella|细折面层包住奶酪与粗麦粉等内馅，壳像打开的贝，烤后有细脆纹。
orecchiette-cime-di-rapa|普利亚芜菁叶耳朵面|Orecchiette con cime di rapa|中凹的耳状面与带轻苦味的嫩菜同煮或拌炒，蒜与鳀鱼可提鲜。
burrata|布拉塔奶酪|Burrata|纤维状鲜奶酪和奶油包在软奶酪袋内，切开稠馅会缓缓流出。
sicilian-arancini|西西里炸饭团|Arancini|调味熟米包炖肉或其他馅形成圆球或尖锥，裹屑后炸脆。
sicilian-caponata|西西里酸甜茄菜|Caponata|炸软茄子拌番茄、醋、橄榄和酸豆等，温吃冷吃皆可，酸甜贯穿油润底料。
pasta-alla-norma|西西里茄子番茄面|Pasta alla Norma|茄子炸好放进番茄面，撒咸味羊乳清奶酪，保留不同质地。
cannoli|西西里乳酪卷|Cannoli|小麦薄壳卷管炸脆，吃前填甜乳清奶酪，避免久放回软。
sardinian-culurgiones|撒丁岛编褶馅面|Culurgiones|饺形鲜面常填土豆、奶酪与薄荷，封边捏成穗纹。
fregola-con-arselle|撒丁岛蛤蜊烘粗麦珠|Fregola con arselle|略烘烤的粗麦粒在蛤蜊汁中煮到可咬，焦谷香与海味相叠。
`,
    },
  ],
  iberia: [
    {
      slug: "spain",
      name: "西班牙",
      rows: `
paella-valenciana|巴伦西亚大锅米饭|Paella valenciana|短米在宽浅锅中吸汤，地方传统常配鸡、兔和豆，锅底可形成焦层。
gazpacho-andaluz|安达卢西亚番茄冷汤|Gazpacho andaluz|生番茄与橄榄油、醋等打匀后冷吃。黄瓜可同打，也可切丁配上，有些做法加泡软的面包调稠度。
salmorejo|科尔多瓦稠番茄冷汤|Salmorejo|番茄和较多面包打成绵稠冷汤，常配蛋碎与火腿。
spanish-tortilla|西班牙土豆蛋饼|Tortilla de patatas|土豆用油煮软后与蛋煎成厚饼，切面保留土豆片的层叠。
pulpo-a-feira|加利西亚章鱼|Polbo á feira|煮软的章鱼切轮，撒辣椒粉、粗盐和橄榄油，传统可配熟土豆。
fabada-asturiana|阿斯图里亚斯白豆炖菜|Fabada asturiana|大白豆和腌肉、血肠等慢炖，豆熟软但尽量保住整形。
bacalao-al-pil-pil|巴斯克鳕鱼乳化汁|Bacalao al pil pil|加热鳕鱼后以鱼析出的胶质和橄榄油摇成稠汁。
churros-con-chocolate|油炸面条配热巧克力|Churros con chocolate|带棱面条炸成脆壳，趁热蘸稠巧克力饮。
`,
    },
    {
      slug: "portugal",
      name: "葡萄牙",
      rows: `
bacalhau-a-bras|葡萄牙鳕鱼丝炒蛋|Bacalhau à Brás|解盐鳕鱼丝和炸细薯丝拌进蛋液加热，常配黑橄榄和欧芹。
caldo-verde|葡萄牙绿菜马铃薯汤|Caldo verde|土豆煮碎成汤底，加切细的叶菜，部分版本用香肠增鲜。
portuguese-cataplanta|葡萄牙蛤蜊铜锅|Cataplana de amêijoas|贝类、蔬菜和调味料放入合盖圆锅，蒸气与贝汁一起集中。
pasteis-de-nata|葡式蛋挞|Pastéis de nata|卷酥皮托奶香蛋馅，高温烤出焦色斑点，馅心仍软。
francesinha|波尔图肉馅三明治|Francesinha|夹多种熟肉的面包盖融化奶酪，浇上热的咸香酱汁。
`,
    },
  ],
  "britain-ireland": [
    {
      slug: "islands",
      name: "不列颠、爱尔兰与移民街区",
      rows: `
fish-and-chips|炸鱼薯条|Fish and chips|白鱼裹粉浆炸成脆壳，粗薯条配盐和麦芽醋或豌豆泥。
yorkshire-pudding|约克郡布丁|Yorkshire pudding|蛋奶面糊进热油模再高温烤，膨成凹碗，用来接烤肉汁。
scotch-egg|苏格兰蛋|Scotch egg|煮蛋外包香肠肉和面包屑，油炸后可冷切作为便食。
cornish-pasty|康沃尔肉馅饼|Cornish pasty|半圆酥皮包牛肉、薯类与洋葱，烤熟时汁水留在厚捏边内。
haggis|哈吉斯|Haggis|羊内脏与燕麦、脂和香料装袋煮熟，松散谷肉混合物常配根菜泥。
irish-stew|爱尔兰炖肉|Irish stew|羊肉、土豆和洋葱煨到软，土豆的淀粉给汤提供一定稠度。
irish-soda-bread|爱尔兰苏打面包|Soda bread|苏打粉与酸乳反应使面团膨起，略密实的切片适合蘸汤。
colcannon|爱尔兰叶菜土豆泥|Colcannon|热土豆泥混软煮卷心菜或羽衣甘蓝，常在中心放黄油融开。
british-tikka-masala|英式香料奶酱烤鸡|Chicken tikka masala|烤鸡块放入带番茄和奶油的香辛汁里；起源的单一地点说法有争议。
sticky-toffee-pudding|椰枣太妃布丁|Sticky toffee pudding|含椰枣的软糕出炉浇糖与奶油酱，糕吸汁后仍有孔隙。
`,
    },
  ],
  germanic: [
    {
      slug: "germany",
      name: "德国",
      rows: `
sauerbraten|德国酸腌炖肉|Sauerbraten|肉经带醋腌液入味后缓炖，汤汁可以用带甜的配料平衡酸味。
spaetzle|施瓦本蛋面|Spätzle|较湿蛋面糊刮入沸水煮成不规则小条，可拌干酪或配肉汁。
maultaschen|施瓦本方馅面|Maultaschen|薄面皮包肉和菠菜等做成大方饺，可煮汤也可切片煎。
currywurst|柏林咖喱香肠|Currywurst|熟肠切段后加番茄型酱和咖喱粉，常搭脆薯条。
swabian-roast-onions|德式焦葱烤牛排|Zwiebelrostbraten|煎牛排上放油煎脆葱，配锅汁和面，葱香与肉香分得开。
black-forest-cake|黑森林蛋糕|Schwarzwälder Kirschtorte|巧克力蛋糕、奶油与酸樱桃夹层，常以樱桃蒸馏酒调味。
`,
    },
    {
      slug: "austria-switzerland",
      name: "奥地利与瑞士",
      rows: `
wiener-schnitzel|维也纳炸小牛排|Wiener Schnitzel|拍薄的小牛肉裹蛋液与面包屑炸熟，面衣可微鼓而松脆。
apfelstrudel|奥地利苹果卷|Apfelstrudel|极薄面皮卷酸甜苹果馅烤酥，内馅会放让汁水不过量的配料。
austrian-kaiserschmarrn|奥地利撕片松饼|Kaiserschmarrn|厚煎蛋面糊熟后撕成不规则片，撒糖粉，可配李子酱。
swiss-fondue|瑞士奶酪火锅|Fondue au fromage|融奶酪以葡萄酒等调成汁，用叉持面包蘸食。
roesti|瑞士土豆煎饼|Rösti|土豆擦成粗丝压成厚饼，两面煎出壳，内部仍软。
raclette|瑞士刮融奶酪|Raclette|把加热熔软的奶酪面层刮到土豆等配菜上，可加腌小黄瓜。
`,
    },
  ],
  nordic: [
    {
      slug: "north",
      name: "斯堪的纳维亚、芬兰与冰岛",
      rows: `
smorrebrod|丹麦开面三明治|Smørrebrød|黑麦面包上敞放腌鱼、肉或蔬菜等，靠铺层组织油脂、酸与脆。
swedish-meatballs|瑞典肉丸|Köttbullar|细绞肉加湿面包等搅匀成丸煎熟，常配奶油汁和越橘酱。
gravlax|腌三文鱼|Gravlax|三文鱼经盐、糖和莳萝腌渍后薄切，常佐芥末莳萝酱。
faarikaal|挪威卷心菜炖羊肉|Fårikål|羊肉和卷心菜以胡椒缓煮，蔬菜的甜味进入较清汤汁。
karjalanpiirakka|卡累利阿米馅饼|Karjalanpiirakka|擀薄的黑麦等外壳边缘起褶，包米粥烘烤，可抹蛋黄油。
lohikeitto|芬兰鲑鱼奶汤|Lohikeitto|鲑鱼块和土豆入奶油汤，临上桌撒莳萝增加草本气息。
icelandic-plokkfiskur|冰岛鱼薯炖团|Plokkfiskur|熟白鱼、熟土豆和洋葱揉在奶香白汁里，用于消化零碎块料。
`,
    },
  ],
  "central-europe": [
    {
      slug: "central-east",
      name: "中欧与东欧",
      rows: `
polish-pierogi|波兰馅饺|Pierogi|面皮包土豆鲜奶酪、酸菜或果馅，水煮后可煎香或加洋葱。
polish-bigos|波兰酸菜炖肉|Bigos|酸菜和鲜卷心菜与多种肉品慢炖，汁浓但仍有卷心叶丝。
gulyas|匈牙利牧人炖汤|Gulyás|肉块、土豆及红椒粉等煮成红色炖汤，口感可介于汤和炖菜之间。
chicken-paprikash|匈牙利红椒粉炖鸡|Paprikás csirke|鸡肉在红椒香汁中焖煮，常加酸奶油形成浓而柔酸的酱。
czech-svickova|捷克根菜奶油汁牛肉|Svíčková|牛肉配根菜泥与奶油调出的酱，切片后用面团吸汁。
ukrainian-borscht|乌克兰红菜汤|Борщ|常用甜菜给汤色，卷心菜、根菜、豆和汤底随家厨版本而变。
ukrainian-pampushky|乌克兰蒜香小面包|Пампушки з часником|发面揉成小团并排烤至连在一起，出炉刷蒜、油和莳萝，掰开配红菜汤。
ukrainian-varenyky|乌克兰水饺|Вареники|面皮包薯泥、嫩乳酪或果馅，煮制后以酸奶油等佐食。
romanian-sarmale|罗马尼亚卷心菜肉卷|Sarmale|腌卷心菜叶包肉米馅炖熟，酸叶和咸馅分层，常配玉米糊。
`,
    },
  ],
  russia: [
    {
      slug: "european-russia",
      name: "欧洲俄罗斯与节庆餐桌",
      rows: `
russian-shchi|俄罗斯卷心菜汤|Щи|鲜卷心菜或酸包菜在汤中煮软，土豆和肉汤增厚口感，碗边可添酸奶油。
russian-rassolnik|酸黄瓜珍珠麦汤|Рассольник|把盐水腌黄瓜切片下汤，珍珠麦提供软韧颗粒，汤可用肉或内脏煮底。
russian-ukha|俄罗斯清鱼汤|Уха|鱼和蔬菜入澄亮汤中煮熟。加入鱼头、骨或多鱼种，会让汤底各有浓淡。
russian-okroshka|俄罗斯切丁冷汤|Окрошка|黄瓜、根菜、熟蛋等切粒后用酸奶类汁或格瓦斯调凉，适合热天即食。
russian-solyanka|俄罗斯酸咸肉汤|Солянка|肉汤中放腌菜、熏肉等，常加柠檬片或橄榄，清酸在浓汤中仍然可辨。
russian-blini|俄罗斯薄煎饼|Блины|面糊摊在热锅。薄饼叠起可保软，卷前可搭酸奶油、甜酱或咸料。
russian-kulebyaka|俄罗斯长条酥皮馅饼|Кулебяка|面皮包鱼、米、白菜等馅并烤，部分做法把几种熟馅分层排入。
russian-olivier|俄式奥利维耶沙拉|Салат Оливье|熟土豆、腌菜、鸡蛋等切小丁拌蛋黄酱，节庆餐桌上常用熟肉或熟肠。
`,
    },
    {
      slug: "siberia-and-grains",
      name: "西伯利亚饺子与谷物家常",
      rows: `
russian-pelmeni|西伯利亚肉馅饺子|Пельмени|小麦薄皮包拌肉，折后掐住两角煮熟，常加酸奶油、黄油或醋。
russian-buckwheat-kasha|荞麦粒粥饭|Гречневая каша|烘香荞麦籽粒经水煮软，可作更松散的配饭，与蘑菇、黄油等同食。
russian-syrniki|俄式奶渣煎饼|Сырники|鲜奶渣混少量蛋和粉团小饼，煎出浅褐壳后佐果酱或酸奶油。
russian-medovik|蜂蜜薄层蛋糕|Медовик|多张烘好的蜜香薄面饼抹乳脂馅叠放，略放使硬片变软，切面仍清晰见层。
`,
    },
  ],
  "greece-balkans": [
    {
      slug: "aegean-balkans",
      name: "爱琴海与巴尔干",
      rows: `
greek-moussaka|希腊茄肉焗层|Μουσακάς|软茄子、肉酱和白汁铺层烘烤，稍放凉以后切面更完整。
spanakopita|希腊菠菜菲达酥饼|Σπανακόπιτα|多张薄皮夹菠菜与咸奶酪烤，起酥层包住水分较足的绿馅。
greek-dolmades|葡萄叶饭卷|Ντολμάδες|葡萄叶裹带香草的米饭，有无肉版本，叶子常提供轻微酸涩。
greek-souvlaki|希腊烤串|Σουβλάκι|小块肉串以热火烤焦香，可随饼或沙拉配酱食用。
cevapi|巴尔干烤肉条|Ćevapi|碎肉搓短棒炭烤，常夹饼加生洋葱，可搭奶皮酱。
balkan-burek|巴尔干卷层饼|Burek|薄面皮裹肉或菜等，绕成卷或排盘烘烤，各地对馅与名称的用法有别。
banitsa|保加利亚奶酪薄皮卷|Баница|菲洛薄皮裹咸奶酪和蛋烘烤，脆边围着软滑咸馅。
shopska-salata|保加利亚田园沙拉|Шопска салата|番茄、黄瓜和椒切块顶撒细碎白奶酪，酸汁使口味清爽。
`,
    },
  ],
};
