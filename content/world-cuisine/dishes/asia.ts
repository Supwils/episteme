import type { DishCatalog } from "./format";

export const ASIAN_DISHES: DishCatalog = {
  japan: [
    {
      slug: "kanto",
      name: "关东与江户",
      rows: `
edomae-nigiri|江户前握寿司|江戸前握り寿司|醋饭握成长团，上面搭鱼贝。江户前传统也有腌渍、醋渍、煮熟的鱼料。
tokyo-soba|冷荞麦面|ざるそば|煮熟冲冷的荞麦面放在竹屉，临吃蘸少许冷汁，以感受荞麦香和面条的弹性。
ten-don|天丼|天丼|炸虾或蔬菜放在米饭上，浇甜咸的酱油汁，饭吸汁，面衣保持部分松脆。
tokyo-monja|文字烧|もんじゃ焼き|稀面糊加卷心菜等在铁板上拌炒，边烤边用小铲刮食半焦的糊底。
fukagawa-meshi|深川饭|深川めし|东京深川一带以蛤蜊入米饭，可浇煮蛤蜊的汤汁，也可和米同炊。
kanto-sukiyaki|关东寿喜烧|すき焼き|牛肉、豆腐与菜在酱油、糖、酒等合成的割下里烧煮，肉菜互相调味。
tsukudani|佃煮|佃煮|小鱼、昆布或贝肉用酱油和糖等浓煮，少量即可配饭，体现浓调味便于保存的历史。
oyakodon|亲子丼|親子丼|鸡肉和洋葱在出汁与酱油中煮，淋蛋液凝成薄层，再盖在白饭上。
`,
    },
    {
      slug: "kansai",
      name: "关西与濑户内",
      rows: `
osaka-okonomiyaki|大阪御好烧|お好み焼き|卷心菜、稠糊等拌好后煎成厚饼，另加猪肉等，以浓酱调味。
takoyaki|章鱼烧|たこ焼き|章鱼丁放在半球模面浆里边烙边转，形成外壳，内部保有湿润面糊感。
kushikatsu|炸串|串カツ|肉、鱼或菜穿小串裹面包屑炸制，酥皮连同食材一口入口。
kakinoha-zushi|柿叶寿司|柿の葉寿司|常用盐渍鲭鱼等配醋饭压好并包柿叶，食前揭叶，区别于即握即吃的形制。
kyoto-yudofu|京都汤豆腐|湯豆腐|豆腐用有昆布香的水温热，蘸酱油味汁等，从口感和温度体会豆腐本身。
kyoto-nishin-soba|鲱鱼荞麦面|にしんそば|甜咸炖鲱鱼放在热荞麦汤面中，鱼肉的深色酱香逐渐进入汤底。
kyoto-saikyo-yaki|西京烧|西京焼き|鱼以京都白味噌等腌过再烤，甜味噌易焦，火候合适时表面微黏焦香。
kansai-kitsune-udon|狐狸乌冬|きつねうどん|熟乌冬放入清汤，上面铺甜咸煮好的油豆腐，汤会从豆腐孔隙中流出。
funazushi|鲫鱼熟寿司|鮒ずし|琵琶湖一带的旧式发酵寿司，以盐渍鲫鱼和米饭熟成，味道明显酸浓。
hiroshima-okonomiyaki|广岛御好烧|広島お好み焼き|薄饼、卷心菜、肉与面逐层放上铁板，多配薄蛋皮，和大阪混拌做法形成对照。
sanuki-udon|赞岐乌冬|讃岐うどん|香川厚乌冬以紧实咬感著称，可浇汤、蘸汁或加生酱油等拌食。
shippoku-udon|香川什锦根菜乌冬|しっぽくうどん|萝卜、胡萝卜和切块油豆腐等用小鱼干出汁同煮，再把料和汤浇上熟乌冬。
ehime-tai-meshi|爱媛鲷鱼饭|鯛めし|爱媛有整鱼炊饭与鱼片拌饭等用法；同一个名称在不同地方对应不同的做法。
`,
    },
    {
      slug: "north",
      name: "北海道与东北",
      rows: `
ishikari-nabe|石狩锅|石狩鍋|鲑鱼和蔬菜在味噌汤里煮，鲑鱼头骨等也能提供汤味。
jingisukan|成吉思汗烤羊肉|ジンギスカン|羊肉在中央凸起的铁板上烤，边槽盛菜承接油汁，是北海道的代表性吃法。
hokkaido-soup-curry|札幌汤咖喱|スープカレー|香料汤通常较稀，配大块熟菜和肉，吃时用饭舀汤或分开吃。
sapporo-miso-ramen|札幌味噌拉面|札幌味噌ラーメン|味噌调厚汤，常配炒蔬菜和卷曲面条；寒冷地区也有其他拉面汤底。
aomori-senbei-jiru|青森仙贝汤|せんべい汁|专门耐煮的小麦仙贝折碎入肉菜汤，煮后软韧，和直接食用的脆饼口感不同。
akita-kiritanpo|秋田米棒锅|きりたんぽ鍋|捣过的米包在棒外烤，再切段入鸡汤，与芹菜等一同煮。
iwate-wanko-soba|岩手一口荞麦面|わんこそば|荞麦面分盛在许多小碗中，逐口添续是一种就餐形式，配菜可自行调味。
yamagata-imoni|山形芋煮|芋煮|芋头与肉或蔬菜大锅同煮，山形不同地区也有酱油风味和味噌风味。
sendai-gyutan|仙台牛舌|牛タン|牛舌切片后烤熟，常和麦饭、牛尾汤搭配，舌肉外焦内韧。
`,
    },
    {
      slug: "chubu",
      name: "中部 · 信州、北陆与名古屋",
      rows: `
nagoya-hitsumabushi|鳗鱼饭三吃|ひつまぶし|烤鳗鱼切小块盖饭，可先吃原味，再加葱芥，随后加热汤。
nagoya-miso-katsu|名古屋味噌猪排|味噌カツ|炸猪排浇以豆味噌为基础的深色酱汁，酥壳配咸甜浓味。
kishimen|名古屋扁面|きしめん|小麦面压成较宽薄的平条，常放入带出汁香的汤中配鱼片等。
shinshu-oyaki|信州烤包|おやき|小麦皮包叶菜、茄子等馅，可煎烙或蒸烤，常用于消化当季或腌存的蔬菜。
ho-to-noodles|甲州馎饦|ほうとう|粗宽生面直接下味噌汤与南瓜等煮，掉入汤中的粉使汤更稠。
toyama-masu-zushi|富山鳟寿司|ます寿司|鳟鱼与醋饭衬竹叶压成圆形，切成扇片，竹叶用于包裹。
ishikawa-jibuni|金泽治部煮|治部煮|鸭肉或鸡肉裹粉入调味汤煮，淀粉使表面滑润，并让汤汁略浓。
gifu-hoba-miso|朴叶味噌|朴葉味噌|味噌和葱、菇等放在干朴叶上烤，温热深香的糊常配米饭。
`,
    },
    {
      slug: "kyushu-okinawa",
      name: "九州与冲绳",
      rows: `
chawanmushi|茶碗蒸|茶碗蒸し|蛋液用出汁拉开，和小块配料一起轻蒸。成品是可以用勺挖起的咸鲜软凝乳。
hakata-tonkotsu|博多豚骨拉面|博多ラーメン|猪骨熬出乳白汤，配直细面，常可续一小份刚煮好的面。
hakata-motsunabe|博多内脏锅|もつ鍋|牛或猪内脏和韭菜、卷心菜等同锅，脂香会进入汤中。
nagasaki-champon|长崎杂烩面|ちゃんぽん|把猪肉、海鲜和蔬菜炒香，再同中式面条煮入汤。
miyazaki-chicken-nanban|宫崎鸡肉南蛮|チキン南蛮|炸过的鸡肉沾甜醋，常加塔塔酱，酸味和蛋酱同在。
kagoshima-satsuma-age|鹿儿岛炸鱼饼|さつま揚げ|鱼糜调味压型后炸，外层金黄，内部保有紧实弹性。
okinawa-goya-champuru|冲绳苦瓜炒什锦|ゴーヤーチャンプルー|苦瓜与岛豆腐、蛋等同炒，豆腐耐翻，蛋和肉能柔和苦瓜的味道。
okinawa-soba|冲绳面|沖縄そば|这类面多用小麦制成，猪肉和柴鱼汤料常见，配红姜也能平衡油脂。
okinawa-rafute|冲绳卤三层肉|ラフテー|五花肉用泡盛与糖、酱油等软煮，盛盘后每一层的咸甜和软度有别。
okinawa-sata-andagi|冲绳炸甜丸|サーターアンダギー|蛋糖小麦面糊揉成小团炸，开裂的外壳坚脆，里面紧实似蛋糕。
`,
    },
  ],
  korea: [
    {
      slug: "rice-and-noodles",
      name: "米饭与面",
      rows: `
bibimbap|韩式拌饭|비빔밥|米饭配分别调味的蔬菜、肉或蛋，吃前加辣酱拌匀，全州、晋州等有地方搭配。
gimbap|紫菜包饭|김밥|芝麻油等拌饭铺在紫菜上卷馅，切开可见腌萝卜、蛋和菜等彩色断面。
japchae|韩式杂菜|잡채|以甘薯淀粉粉丝和蔬菜、肉等拌炒，粉丝带光泽并留有韧度。
naengmyeon|朝鲜半岛冷面|냉면|韧面可盛在清凉汤中，也可加辛辣酱料拌食，各地用的面粉和汤底有别。
kongguksu|豆浆冷面|콩국수|小麦面浸在浓豆浆里，细滑汤汁带豆香，可撒黄瓜丝或芝麻。
tteokbokki|辣炒年糕|떡볶이|条状米糕在带辣椒酱的汁里煮至软韧，酱汁留在米糕表面，常搭鱼饼。
sujebi|手撕面汤|수제비|把薄面片随手揪入汤锅，外形不齐，出锅时偏软韧。
jajangmyeon|韩式炸酱面|짜장면|面条搭以春酱炒成的深色肉菜酱，韩国华侨饮食传统中演化出本地版本。
`,
    },
    {
      slug: "soups-and-banchan",
      name: "汤锅、小菜与炭烤",
      rows: `
baechu-kimchi|白菜泡菜|배추김치|盐渍大白菜涂抹辣椒等调味，发酵后酸辣有汁，熟成程度影响烹饪用途。
kkakdugi|萝卜块泡菜|깍두기|白萝卜切方块腌制，成品比薄片脆，常用来配汤饭。
doenjang-jjigae|大酱汤锅|된장찌개|发酵豆酱在小锅里给豆腐、菜或海产汤调味，豆香和咸味浓。
sundubu-jjigae|嫩豆腐锅|순두부찌개|软豆腐在辛香汤锅里保持团状，肉类、贝类或鸡蛋等按版本搭配。
samgyetang|参鸡汤|삼계탕|小鸡腹内填糯米、参、蒜等炖煮，汤偏清，米能吸进鸡汤。
seolleongtang|雪浓汤|설렁탕|牛骨和肉熬成浑白汤，可以少量加盐、葱和米饭食用。
haemul-pajeon|海鲜葱煎饼|해물파전|绿葱和海鲜淋面糊煎定型，边沿焦脆，配带醋酱油蘸食。
bulgogi|韩式腌烤牛肉|불고기|薄牛肉用酱油和带甜味的配料腌过再烤或炒，薄片很快上色。
galbi-gui|韩式烤牛排骨|갈비구이|牛肋排可用甜咸腌料处理后炭烤，贴骨的肉有不同口感。
bossam|生菜包白煮猪肉|보쌈|煮软的猪肉切片，用白菜或生菜包着吃，常加泡菜及酱。
`,
    },
  ],
  mongolia: [
    {
      slug: "pastoral",
      name: "草原乳食与肉食",
      rows: `
mongolian-buuz|蒙古蒸包|Бууз|面团包碎羊肉或牛肉等蒸制，捏褶常留小口，蒸熟的包皮兜住肉汁。
mongolian-khuushuur|蒙古炸肉馅饼|Хуушуур|薄面皮夹肉馅，折成半月炸香，外皮微脆。
mongolian-tsuivan|蒙古焖炒面|Цуйван|手切面搭肉和蔬菜一起用部分蒸气焖熟，成品面裹肉菜汁。
mongolian-aaruul|蒙古干乳酪|Ааруул|凝乳可经线切、压模或挤条成形再干燥，成品酸味和咀嚼感明显。
mongolian-milk-tea|蒙古奶茶|Сүүтэй цай|茶汤加奶与盐合煮，有些地方还加炒米或乳脂，可与其他乳食同桌。
mongolian-khorkhog|蒙古石烹羊肉|Хорхог|热石传热，羊肉和蔬菜放在容器里焖到软熟，肉汁与蒸气留在器内。
`,
    },
  ],
  vietnam: [
    {
      slug: "north",
      name: "北部",
      rows: `
pho-bo|越南牛肉粉|Phở bò|软米粉配牛肉和香料骨汤，生熟肉片的版本都有，生肉版本需注意彻底加热。
bun-cha|河内烤肉米粉|Bún chả|炭烤猪肉与米粉、香菜分放，甜酸咸鱼露蘸汁连起三者。
cha-ca-la-vong|河内香草鱼|Chả cá Lã Vọng|鱼块以姜黄等腌过煎食，莳萝与葱同锅，配米粉、花生和蘸酱。
banh-cuon|越式蒸米卷|Bánh cuốn|调好的米浆摊成极薄蒸皮，滑皮包碎肉和木耳，撒炸红葱。
xoi-xeo|绿豆糯米饭|Xôi xéo|黄色糯米饭上刨碎绿豆泥，再加油炸红葱，米粒间有细粉和脆片。
`,
    },
    {
      slug: "central-south",
      name: "中部与南部",
      rows: `
bun-bo-hue|顺化牛肉米粉|Bún bò Huế|圆米粉配香茅浓汤，虾酱和辣椒等能使汤味有别于北部牛肉粉。
mi-quang|广南面|Mì Quảng|扁米面只浇少量浓汤，常搭肉虾、花生、香草和脆米纸。
cao-lau|会安高楼面|Cao lầu|黄棕色韧面配叉烧风味猪肉、香草与脆面块，少量酱汁拌着吃。
banh-mi|越式夹馅面包|Bánh mì|脆壳面包夹肉、腌胡萝卜与白萝卜、香草，有的抹肝酱。
goi-cuon|越南鲜虾卷|Gỏi cuốn|软化米纸卷米粉、熟虾、肉与香草，佐蘸酱，米纸通常不油炸。
banh-xeo|越南煎饼|Bánh xèo|含姜黄的米浆在热锅发出响声，包虾肉、豆芽折合，用叶菜卷蘸汁吃。
hu-tieu|越南南部粿条|Hủ tiếu|清猪骨汤配细粉和肉、海鲜，也有把粉和汤分盛的干拌版本。
com-tam|越南碎米饭|Cơm tấm|蒸碎米搭烤排骨、腌菜和鱼露汁，小碎粒吸汁后仍可分辨。
`,
    },
  ],
  thailand: [
    {
      slug: "central",
      name: "中部与曼谷",
      rows: `
tom-yum|冬阴功|ต้มยำกุ้ง|虾汤用香茅、南姜和柑叶取香，以辣椒、鱼露和青柠调味，有澄清和浓汤版本。
pad-thai|泰式炒粉|ผัดไทย|泡软米粉急炒，酸角与鱼露调甜酸咸，加蛋、豆芽和花生碎。
gaeng-keow-wan|泰式绿咖喱|แกงเขียวหวาน|青椒香草膏在椰浆里煮成汁，鸡肉、茄子与罗勒等可各留本味。
pad-krapao|打抛肉|ผัดกะเพรา|绞肉或肉块与蒜辣椒及圣罗勒快炒，常配米饭和边缘脆的煎蛋。
mango-sticky-rice|芒果糯米饭|ข้าวเหนียวมะม่วง|热糯米吸入加盐糖的椰浆，搭成熟芒果，软糯、滑嫩与椰脂互相衬托。
tom-kha-gai|南姜椰汁鸡汤|ต้มข่าไก่|椰乳鸡汤用南姜、香茅和青柠调出草本香与酸感。
`,
    },
    {
      slug: "north-isaan-south",
      name: "北部、伊森与南部",
      rows: `
thai-khao-soi|泰北咖喱面|ข้าวซอย|鸡或牛肉椰浆咖喱汤配软蛋面，顶上另铺炸脆面，另有酸菜和青柠。
sai-ua|泰北香肠|ไส้อั่ว|猪肉馅混合香茅、柑叶和辣椒等灌肠后烤，切面可见细碎香料。
isaan-som-tam|青木瓜沙拉|ส้มตำ|青木瓜丝用钵轻捣并拌辣椒和酸咸汁，不同地方可加发酵鱼或虾干。
isaan-larb|伊森肉末沙拉|ลาบ|熟碎肉用青柠、香草、辣椒和焙米粉拌匀，常与糯米饭同食。
massaman-curry|玛莎曼咖喱|มัสมั่น|椰浆与丁香肉桂等香料炖肉和土豆，常带花生与微甜酸味。
gaeng-tai-pla|泰南鱼肚咖喱|แกงไตปลา|发酵鱼内脏调出辛咸的咖喱汤，常以蔬菜衬托强烈味道。
`,
    },
  ],
  indonesia: [
    {
      slug: "islands",
      name: "苏门答腊、爪哇与群岛",
      rows: `
rendang|仁当牛肉|Rendang|米南加保做法将牛肉、椰浆和香料慢煮至汁浓或近干，颜色变深并形成裹肉碎屑。
gado-gado|加多加多沙拉|Gado-gado|蔬菜、豆腐、蛋或米糕淋花生酱，里面软脆并存。
nasi-goreng-id|印尼炒饭|Nasi goreng|米饭和蒜、辣椒等快炒，甜酱油常令饭色转深，上面可放煎蛋。
sate-madura|马都拉沙嗲|Sate Madura|鸡肉等穿细串炭烤，常配磨碎花生和甜酱油调成的蘸料。
soto-ayam|印尼鸡汤|Soto ayam|姜黄、香茅等入鸡汤，盛以鸡丝、粉条或饭和蛋等配料。
tempe-mendoan|薄炸天贝|Tempe mendoan|中爪哇班尤马斯用薄片状天贝裹面快炸，豆粒轮廓仍可见，面衣带柔软口感。
banyumas-keripik-tempe|班尤马斯天贝脆片|Keripik tempe Banyumas|薄片天贝炸到干脆，折断处可看见大豆，常作装袋小食。
pempek|巨港鱼饼|Pempek|鱼茸和木薯淀粉做成鱼饼，煮或炸后配偏酸甜的黑色蘸汁。
rawon|爪哇黑牛肉汤|Rawon|把处理好的黑果仁用作调味和着色，牛肉汤深褐，常搭豆芽。
gudeg|日惹嫩菠萝蜜炖菜|Gudeg|嫩菠萝蜜用椰浆、糖和香料煮到软，在米饭餐中常与鸡蛋或其他咸菜一起吃。
balinese-lawar|巴厘什锦菜|Lawar|蔬菜与椰丝和香料拌合，可含碎肉，版本随社区或仪式而不同。
`,
    },
  ],
  "malaysia-singapore": [
    {
      slug: "hawker",
      name: "摊档与土生饮食",
      rows: `
nasi-lemak|椰浆饭|Nasi lemak|椰浆香米配参巴酱、炸小鱼、花生、黄瓜和蛋，亦有盛成香蕉叶包的早餐版本。
singapore-chicken-rice|新加坡海南鸡饭|Hainanese chicken rice|白切鸡配用鸡油和鸡汤调香的米饭，通常另附辣椒、姜或酱油调料。
char-kway-teow|炒粿条|Char kway teow|扁米粉在锅里和酱油、芽菜、蛋等快炒，摊档可加血蚶和腊肠。
assam-laksa|槟城亚参叻沙|Asam laksa|鱼汤以罗望子调酸，米粉与黄瓜丝、薄荷等同吃，常有虾膏香。
katong-laksa|加东叻沙|Katong laksa|短切米粉在香料椰浆汤中，可用勺吃，和酸鱼汤叻沙走向不同。
roti-canai|马来西亚拉茶饼|Roti canai|把油润面团摔展成薄层再折煎，层次松脆，配咖喱或豆汤。
singapore-chilli-crab|辣椒蟹|Chilli crab|整蟹分块在番茄辣酱里煮，蛋花让汁浓稠，常用馒头吸汁。
bak-kut-teh|肉骨茶|Bak kut teh|猪排骨煮成胡椒或药材香的汤，配油条或米饭，方言社群有不同汤型。
kaya-toast|咖椰吐司|Kaya toast|烤脆吐司夹椰奶蛋酱和冷黄油，常搭咖啡或半熟蛋早餐。
`,
    },
  ],
  philippines: [
    {
      slug: "archipelago",
      name: "家常、街食与节庆",
      rows: `
filipino-adobo|菲式醋炖肉|Adobo|醋、蒜、胡椒等炖肉，酱油在某些配方中提供咸味和深色。
filipino-adobong-puti|菲式浅色醋炖鸡|Adobong puti|鸡块用醋、蒜和胡椒煨熟，加盐调咸，汤汁呈浅色。
filipino-adobong-gata|菲式椰乳醋炖鸡|Adobong manok sa gata|鸡块带醋和蒜炖煮，再用椰乳调成较浅的醋汁，比科尔等地有这种做法。
sinigang|菲式酸汤|Sinigang|酸角等酸料煮鱼虾或猪肉，搭秋葵、叶菜和白饭，酸汤是核心。
kare-kare|花生酱炖牛尾|Kare-kare|牛尾或牛肚和蔬菜煮软，浓酱用花生等增稠，常配虾酱。
philippine-lechon|菲式烤全猪|Lechon|宴席上常见整猪旋烤，耳皮和腹侧皮的脆感各异，香料和配酱因地区而异。
sisig|铁板切碎猪肉|Sisig|猪脸或耳等先熟制后切小，拌洋葱和酸橘汁，铁盘上还会继续焦化。
pancit-bihon|菲式炒米粉|Pancit bihon|细米粉吸收肉菜汤汁后和卷心菜、胡萝卜等快炒，吃前可挤酸橘。
halo-halo|菲式什锦刨冰|Halo-halo|刨冰、奶和甜豆、果胶等分层入杯，食用时搅拌获得多种质地。
`,
    },
  ],
  "mekong-mainland": [
    {
      slug: "myanmar",
      name: "缅甸",
      rows: `
mohinga|缅甸鱼汤米粉|Mohinga|鱼和香茅煮出的稠汤浇米粉，常加脆炸配料作为早餐。
lahpet-thoke|缅甸发酵茶叶沙拉|Lahpet thoke|发酵茶叶拌脆豆、坚果、蒜等，涩、酸和脆口同时出现。
shan-noodles|掸邦米粉|Shan khao swè|米粉配以番茄烧成的禽肉或猪肉浇头，有带汤与干拌等版本。
`,
    },
    {
      slug: "cambodia-laos",
      name: "柬埔寨与老挝",
      rows: `
amok-trei|柬式椰香蒸鱼|Amok trei|鱼肉、椰浆与捣成的香料膏混合蒸，常用蕉叶托出柔软凝脂状成品。
nom-banh-chok|柬式鱼汁米粉|Nom banh chok|细米粉配鱼和香料煮成的绿酱汤，通常叠上新鲜蔬菜香叶。
lao-lap|老挝熟肉拌菜|ລາບ|熟肉或鱼剁碎拌烘米粉、香草、青柠和辣椒，常与手掰糯米饭一起吃。
tam-mak-hoong|老挝青木瓜拌菜|ຕໍາໝາກຫຸ່ງ|青木瓜丝放在臼中与酸味、辣椒和发酵鱼料捣拌，咸鲜突出。
`,
    },
  ],
  india: [
    {
      slug: "north",
      name: "北部 · 旁遮普、德里、克什米尔与北方邦",
      rows: `
murgh-makhani|黄油鸡|Murgh makhani|先烤鸡再回到番茄、黄油和奶油的汁中，炭香与乳脂酸甜同在。
dal-makhani|黄油黑豆炖煮|Dal makhani|整黑豆等长时间煮软，加入黄油、番茄等煨成稠汁，豆皮仍可辨认。
chole-bhature|鹰嘴豆配炸饼|Chole bhature|辛香鹰嘴豆配油炸膨起的大面饼，撕饼包豆。
sarson-da-saag|芥菜泥|Sarson da saag|芥菜等叶菜长煮碾碎，酥油香可压住青苦味，常配玉米粉饼。
makki-di-roti|旁遮普玉米饼|Makki di roti|玉米粉整成饼在铁板烙，与叶菜泥相配。饼没有小麦面筋，擀制手法不同。
palak-paneer|菠菜奶酪|Palak paneer|新鲜凝固奶酪块放入细磨菠菜酱，奶酪方块有轻微咬感，绿酱衬出奶味。
aloo-paratha|土豆馅烙饼|Aloo paratha|全麦面团卷入调味捣土豆，擀平后煎烙，可同酸奶或腌菜吃。
delhi-chaat|德里酸辣街食|Chaat|把炸脆面片、豆、薯、酸奶与酸角甜汁等在上桌前组合，湿汁和脆片各有作用。
awadhi-galouti-kebab|勒克瑙软绞肉饼|Galouti kebab|细绞肉拌香料、成薄饼煎制，轻咬便散，是阿瓦德烤肉传统中的一种。
kashmiri-rogan-josh|克什米尔红炖羊肉|Rogan josh|带香料和红亮油汁的炖羊肉，不同社群会用不同起香材料。
kashmiri-dum-aloo|克什米尔焖土豆|Dum aloo|小土豆先炸再入辛香的带汁底料焖，酱味附在略韧外壳上。
banarasi-tamatar-chaat|瓦拉纳西番茄街食|Tamatar chaat|烹软番茄和土豆拌入香辛汁，出锅时点炸脆面屑平衡软质。
punjabi-kadhi|旁遮普酸奶豆粉锅|Kadhi pakora|酸奶与鹰嘴豆粉煮成酸稠汁，加入炸蔬菜饼等配白饭。
kashmiri-yakhni|克什米尔酸奶羊肉|Yakhni|羊肉以酸奶和茴香等缓煮，比较温和的乳酸味保留在浅色酱汁里。
`,
    },
    {
      slug: "south",
      name: "南部 · 泰米尔、喀拉拉、卡纳塔克、安得拉与特伦甘纳",
      rows: `
dosa|南印度多萨薄饼|Dosa|米和去皮乌拉德豆磨浆发酵后摊烙，薄边脆，可包香料土豆或配椰子 chutney。
idli|南印度发酵米豆蒸糕|Idli|发酵米豆糊在圆模中蒸，留下气孔并做成海绵状小糕。
sambar|南印度酸角豆汤|Sambar|煮好的木豆加入蔬菜、酸角和香料，酸鲜豆汤常配米饭、蒸糕或薄饼。
rasam|南印度香料清汤|Rasam|酸角、番茄、胡椒等调清汤，质地通常比山巴豆汤稀，可单饮或拌饭。
vada|炸乌拉德豆圈|Medu vada|乌拉德豆磨成稠糊，打入空气并成圈炸到酥，里面松软，常配山巴豆汤。
uttapam|南印度厚米豆饼|Uttapam|发酵米豆糊摊成厚饼，葱、辣椒或番茄嵌入表面，中心比多萨柔软。
pongal-ven|南印度咸米豆粥|Ven pongal|米和去皮绿豆同煮到松软，加酥油、黑胡椒、腰果和小茴香。
kerala-appam|喀拉拉碗形米饼|Appam|米浆在弧底锅摇成薄边，中心厚软，常配椰浆炖菜。
kerala-puttu|喀拉拉竹筒米糕|Puttu|湿米粉与椰蓉分层蒸成圆柱，可配鹰嘴豆炖汁或香蕉。
avial|喀拉拉椰蓉拌蔬菜|Avial|多种切长块蔬菜煮到尚有质感，与椰蓉、咖喱叶及酸料拌合。
pazham-pori|喀拉拉炸熟蕉|Pazham pori|成熟大蕉纵切裹浆油炸，薄壳内有甜香软蕉肉，是常见茶点。
meen-moilee|喀拉拉椰奶炖鱼|Meen moilee|鱼片在椰乳、姜和绿辣椒等中轻煮，奶甜与香料留在较浅色的汁中。
hyderabadi-biryani|海得拉巴香料饭|Hyderabadi biryani|香料和肉与半熟长米分层封锅，蒸气令米、脂与香味相互渗透。
gongura-pachadi|安得拉酸叶酱|Gongura pachadi|带酸的玫瑰茄叶与干辣椒等制成浓味酱，少量拌饭便能调味。
bisi-bele-bath|卡纳塔克米豆菜饭|Bisi bele bath|米与豆、菜和香料共煮为稠软主餐，加酥油时口感更顺滑。
ragi-mudde|卡纳塔克指小米团|Ragi mudde|指小米粉入热水搅煮再揉成软团，以手掰下一口蘸菜汤。
neer-dosa|卡纳塔克薄米饼|Neer dosa|稀米浆在热锅形成薄软、有小孔的片饼，多见于西岸。
chettinad-pepper-chicken|切蒂纳德胡椒鸡|Chettinad pepper chicken|禽肉用现磨胡椒及其他香料炒或焖，辛香来自许多层次。
`,
    },
    {
      slug: "west",
      name: "西部 · 古吉拉特、拉贾斯坦、马哈拉施特拉与果阿",
      rows: `
dhokla|古吉拉特蒸糕|Dhokla|发酵的米豆糊蒸成方糕，淋芥子等调味。近似的 khaman 常用鹰嘴豆粉，也有把分瓣鹰嘴豆和米一起磨浆的做法。
thepla|香叶薄饼|Thepla|全麦面团混胡芦巴叶和香料后擀薄烙熟，常配腌菜或酸奶。
undhiyu|古吉拉特综合蔬菜煲|Undhiyu|小茄子、块根、豆荚等与香辛料合煮，部分版本加炸过的植蔬丸。
dal-baati-churma|拉贾斯坦豆汤烤饼组合|Dal baati churma|烤硬小麦团配豆汤，另有揉碎烤饼、酥油和糖制成的甜干粉。
gatte-ki-sabzi|鹰嘴豆粉卷咖喱|Gatte ki sabzi|鹰嘴豆粉揉成细卷煮熟，再切段入酸奶香辛汁。
vada-pav|孟买炸土豆包|Vada pav|面包夹裹鹰嘴豆粉浆炸成的土豆团，常抹蒜辣粉和酸甜汁。
pav-bhaji|孟买黄油蔬菜泥配面包|Pav bhaji|熟土豆蔬菜在铁板上压炒成泥，与黄油煎过的面包一起上桌。
misal-pav|马哈拉施特拉豆芽咖喱面包|Misal pav|豆芽或豆子煮辣汁，顶撒炸脆料和洋葱，用软面包蘸取。
goan-pork-vindaloo|果阿醋蒜炖猪肉|Vindaloo|醋和大蒜进入辣香料肉汁，在果阿形成与葡萄牙腌肉有关的地方做法。
goan-fish-curry|果阿椰浆鱼咖喱|Goan fish curry|鱼块煮入含椰浆与酸味材料的香辛汁，鲜鱼的细嫩衬出酸辣。
modak|椰糖馅蒸点|Modak|米粉皮捏褶包椰蓉和粗蔗糖蒸熟，常与象神节相关。
`,
    },
    {
      slug: "east-northeast",
      name: "东部与东北部 · 孟加拉、比哈尔、奥迪沙、阿萨姆",
      rows: `
shorshe-ilish|芥末蒸鲥鱼|Shorshe ilish|油脂较多的鲥鱼用鲜磨芥末调出辛香，两地孟加拉餐桌皆有不同版本。
bengali-shukto|孟加拉苦瓜炖菜|Shukto|苦瓜、土豆和其他菜炖成略苦的温润菜，一餐中可先吃。
kolkata-kathi-roll|加尔各答烤肉卷|Kathi roll|烤肉、洋葱等用烙饼卷住，部分做法把蛋贴在饼面烙熟。
mughlai-paratha|孟加拉馅蛋饼|Mughlai paratha|较薄的面皮内折蛋、菜或肉馅后煎成方形，分切能见蓬松蛋馅。
bengali-mishti-doi|甜凝乳|Mishti doi|煮浓调甜的乳品发酵成柔韧凝乳，传统陶器版本可吸走部分水分。
litti-chokha|比哈尔烤面团配捣蔬菜|Litti chokha|小麦面团包烘豆粉后烤，搭烤过压碎的茄子、土豆或番茄。
bihari-sattu-paratha|比哈尔炒豆粉馅饼|Sattu paratha|烘烤豆粉与香料调成略干的馅，包进面皮烙香。
odisha-dalma|奥迪沙豆菜炖煮|Dalma|豆和块状蔬菜一起煮，香料与酥油收尾，比单纯的豆汤多了蔬菜纹理。
odisha-chhena-poda|烤鲜奶酪糕|Chhena poda|新鲜酸凝奶酪加糖等烘烤，外壳焦糖化，内里略松柔。
assam-masor-tenga|阿萨姆酸鱼汤|Masor tenga|用番茄、酸果等给煎熟或炖煮的鱼调浅酸汤，常配白米饭。
assam-khar|阿萨姆碱汁菜|Khar|以传统碱性滤汁为特色，可配未熟木瓜等，味型与酸鱼汤形成对比。
naga-smoked-pork-bamboo|那加兰竹笋熏肉|Smoked pork with bamboo shoot|烟熏猪肉与酸香竹笋同煮，笋的气息和脂香并重。
`,
    },
  ],
  pakistan: [
    {
      slug: "punjab-sindh",
      name: "旁遮普与信德",
      rows: `
pakistan-nihari|巴基斯坦慢炖肉羹|Nihari|牛肉或羊肉以香料长炖，稠汤配馕，姜丝和回锅油常到最后才上桌。
sindhi-biryani|信德香料饭|Sindhi biryani|肉和长米分层焖，加辣椒、酸料和土豆是常见做法，形成较活泼的酸辣米香。
lahori-fried-fish|拉合尔炸鱼|Lahori fried fish|鱼片在香辛粉浆中裹好油炸，趁脆食用，鱼皮或鱼肉和粉壳层次清楚。
pakistan-haleem|巴基斯坦麦豆炖肉糊|Haleem|麦、豆和肉长煮后打散，纤维混入谷物糊，常以炸葱和柠檬收香。
`,
    },
    {
      slug: "pashtun",
      name: "普什图饮食",
      rows: `
chapli-kebab|普什图扁肉饼|Chapli kebab|调味绞肉压成薄大饼煎，表面焦脆而内里有肉汁。
peshawari-karahi|白沙瓦铁锅肉|Peshawari karahi|小块肉在深铁锅中用番茄及少量香辛料煮到汁收，出锅配烙面饼。
`,
    },
  ],
  bangladesh: [
    {
      slug: "delta",
      name: "三角洲与城市餐桌",
      rows: `
dhakai-kacchi|达卡羊肉焖香饭|Kacchi biryani|腌过的生羊肉铺底，与米分层封锅焖熟，炸洋葱和香辛料贯穿肉饭。
bhuna-khichuri|孟加拉米豆焖饭|Bhuna khichuri|稻米和豆先用油、香料炒过再焖，收干成米豆饭，常和蛋或肉搭配。
bangladesh-hilsa-fry|煎鲥鱼|Ilish bhaja|鱼片擦盐与姜黄等入油煎熟，鱼油带出香气，常配白饭。
bangladesh-panta-bhat|浸米饭|Panta bhat|剩饭以水浸泡而得，当地配咸辣小菜成一餐，也有节日用法。
bhorta|孟加拉捣拌菜|Bhorta|熟薯、茄子、鱼等捣碎后同芥末油、葱和辣椒拌食。
chitai-pitha|孟加拉圆形蒸米饼|Chitai pitha|稻米浆在特定小模或凹锅蒸烘，饼正面留微孔，可配甜酱或辣泥。
`,
    },
  ],
  "sri-lanka": [
    {
      slug: "island",
      name: "岛屿家常与街食",
      rows: `
sri-lanka-hoppers|斯里兰卡碗形米饼|Appa|发酵米浆和椰浆在弧锅中形成薄脆边，碗底厚软，也可烙蛋。
string-hoppers|斯里兰卡米线蒸团|Idiyappam|稻米团挤成细丝堆成片再蒸，手撕时吸取咖喱汁。
kottu-roti|斯里兰卡剁饼炒杂|Kottu roti|烙饼切碎与蔬菜、蛋、肉等在热板上剁炒，面块能吸薄层调味汁。
pol-sambol|辣椰丝拌菜|Pol sambol|新鲜椰丝和红葱辣椒、酸橘汁等捣拌，常配稻米或饼。
fish-ambul-thiyal|斯里兰卡酸焖鱼|Fish ambul thiyal|鱼块用干酸果和香料小火焖到收干，鱼肉外层酸辛浓香。
sri-lanka-parippu|斯里兰卡椰煮扁豆|Parippu|红扁豆煮成软糊，以椰浆调和浓稠度，末段加油煸香料。
sri-lanka-kiribath|斯里兰卡椰浆饭|Kiribath|米饭吸收椰浆后拢在浅盘里压平，稍定形就能切块，常配辣椒葱泥。家常与节庆餐桌都可见。
sri-lanka-pittu|斯里兰卡椰蓉蒸米糕|Pittu|湿润散开的米粉与椰蓉拌成细粒，可装入筒状模具蒸定形。掰开后仍有颗粒。
sri-lanka-pol-roti|斯里兰卡烙椰肉饼|Pol roti|面团拌入刨细的椰肉，轻压成厚些的圆饼再烙，断面有柔润椰丝。
sri-lanka-lunu-miris|斯里兰卡辣椒葱泥|Lunu miris|红葱和辣椒与盐等舂拌，有的加酸橘汁或马尔代夫鱼干。常伴椰浆饭。
`,
    },
  ],
  himalayas: [
    {
      slug: "nepal",
      name: "尼泊尔",
      rows: `
nepali-momo|尼泊尔馍馍|Momo|肉馅或菜馅在薄面皮中蒸熟，三角或圆褶都有，常蘸酸辣番茄调味。
dal-bhat|尼泊尔豆汤饭|Dal bhat|白饭和豆汤分别盛放，可配季节蔬菜、腌菜等把几类口感合在盘中。
sel-roti|尼泊尔甜米圈|Sel roti|微甜米浆在油中浇成环形，炸到脆壳，年节时常与乳品同吃。
`,
    },
    {
      slug: "bhutan",
      name: "不丹",
      rows: `
ema-datshi|不丹辣椒奶酪|Ema datshi|辣椒在奶酪中煮软，奶香与椒香合成拌饭用的浓汁。
kewa-datshi|不丹土豆奶酪|Kewa datshi|土豆切片同奶酪煮入味，奶酪溶入汤，辣椒作为调味或配菜。
jasha-maru|不丹辣鸡|Jasha maru|小块鸡肉和番茄、葱姜及辣椒煮出清稠汤汁，常搭米饭。
`,
    },
  ],
  turkiye: [
    {
      slug: "anatolia",
      name: "安纳托利亚与伊斯坦布尔",
      rows: `
turkish-manti|土耳其小馄饨|Mantı|小片面皮包绞肉捏合，煮熟后配蒜酸奶和辣椒油。
iskender-kebab|伊斯坎德烤肉|İskender kebap|旋烤肉薄片铺在切块面饼上，浇番茄汁和黄油，旁配酸奶。
imam-bayildi|橄榄油焖茄子|İmam bayıldı|剖开的茄子填炖洋葱、蒜和番茄，再用橄榄油焖至软，常放温吃。
lahmacun|土耳其薄肉饼|Lahmacun|薄面饼抹碎肉香料迅速入炉，表面微干，吃时卷香草和洋葱。
turkish-yufka|土耳其尤夫卡薄饼|Yufka|小麦面团擀成薄片，在金属板上烙熟。饼在柔软时可以叠放或卷起。
turkish-gozleme|土耳其奶酪薄馅饼|Peynirli gözleme|薄面片夹入白奶酪和欧芹，收边后两面烙熟，切开仍能辨认馅层。
turkish-pide|土耳其船形烤饼|Pide|面团顺长拉开，两端捏拢后入炉烤。中间可铺肉末、奶酪或蛋，两侧的面团鼓起。
simit|芝麻面包圈|Simit|拧成圈的面坯粘满芝麻烤，表层涩甜带焦香，常作街头早餐。
menemen|土耳其番茄炒蛋|Menemen|辣椒、番茄煮出汁后搅入蛋，得到适合面包蘸吃的软质蛋菜。
mercimek-corbasi|土耳其红扁豆汤|Mercimek çorbası|红扁豆煮软打成滑汤，常以柠檬和油辣椒点味。
turkish-baklava|土耳其果仁酥饼|Baklava|多层薄面皮与坚果烘酥后淋糖浆，脆度与吸入糖汁的程度可并存。
muhlama|黑海玉米奶酪糊|Mıhlama|玉米粉与黄油和当地会拉丝的奶酪同煮，常蘸面包当早餐。
`,
    },
  ],
  levant: [
    {
      slug: "levant",
      name: "黎凡特市场与家常",
      rows: `
hummus|鹰嘴豆泥|Ḥummuṣ|熟鹰嘴豆与芝麻酱、柠檬等磨滑，中央可淋橄榄油，常用饼蘸。
levantine-falafel|黎凡特炸豆丸|Falāfil|泡过的鹰嘴豆等磨拌香草和香料炸成丸，外脆内有豆粒感。
tabbouleh|香芹小麦沙拉|Tabbouleh|欧芹切碎，搭少许碎小麦、番茄、柠檬和橄榄油，绿叶多于谷粒。
fattoush|烤饼蔬菜沙拉|Fattoush|黄瓜、生菜等混烤脆或炸脆的饼块，漆树粉为酸味来源之一。
mujaddara|扁豆米饭|Mujaddara|扁豆与米或碎麦一起煮，深色焦甜洋葱放在上面。
palestinian-musakhan|巴勒斯坦漆树粉烤鸡饼|Musakhan|烤鸡与油炒洋葱和漆树粉放在面饼上，饼会吸鸡汁和带酸调味。
maqluba|倒扣米饭|Maqluba|把炸过的菜、肉和米分层焖煮，掀锅后倒扣可见上层蔬菜图案。
kibbeh|黎凡特碎麦肉枣|Kibbeh|碎麦混绞肉包馅，手捏成纺锤或铺成烤盘饼，各种做法有不同油脂感。
kanafeh|奶酪细面甜点|Kunafa|烘酥的细丝面或粗粒面包住融软奶酪，出炉淋糖浆增加湿润。
`,
    },
  ],
  iran: [
    {
      slug: "plateau",
      name: "波斯家常、宴饭与香草炖菜",
      rows: `
tahdig|伊朗锅巴|ته‌دیگ|沥过的米在锅中蒸熟，底部刻意烘出金黄硬壳，也可用薄饼或土豆铺底。
ghormeh-sabzi|香草炖肉|قرمه‌سبزی|煸香的香草与豆类、肉及干酸橘同煮，汁深绿，有酸与草本的并行香气。
fesenjan|核桃石榴炖菜|فسنجان|磨核桃给酱汁稠度，石榴浓缩汁调酸甜，常与禽肉及米饭相配。
zereshk-polo|伏牛花果干米饭|زرشک پلو|小粒酸果干在酥香的米饭上增加酸亮味，可配藏红花鸡。
kuku-sabzi|香草蛋饼|کوکو سبزی|切碎香草与蛋煎成深绿厚饼，外缘定型，切面仍以香草为主。
ash-reshteh|伊朗豆菜面汤|آش رشته|豆谷、香草和面条煮成浓汤，可加发酵乳料与薄荷油。
iranian-dizi|伊朗羊肉豆汤泥|دیزی|羊肉和豆煮烂后可先食汤，再将固体捣成泥配饼。
iranian-jujeh-kabab|藏红花烤鸡串|جوجه کباب|鸡肉用藏红花和酸味腌料调味后穿串烤，常配烤番茄和米饭。
`,
    },
  ],
  "arabian-peninsula": [
    {
      slug: "southern-gulf",
      name: "也门、阿曼与海湾",
      rows: `
yemeni-mandi|也门焖烤香料饭|مندي|长粒米与调味肉在传统炉中烹制，肉汁和烟香可落入饭中。
yemeni-saltah|也门石锅炖菜|سلتة|肉菜浓汤用石锅保热，上桌可添搅打起泡的胡芦巴配料。
saudi-kabsa|沙特卡卜萨香料饭|كبسة|肉菜或禽肉与香料入锅烹煮，米吸入汤汁，通常大盘分享。
gulf-machboos|海湾马奇布斯饭|مجبوس|调味长米搭禽鱼或肉，干酸橘焖入时味道带果酸和泥土气息。
omani-shuwa|阿曼地炉烤肉|شواء|以香料涂肉并包裹后在地炉慢烤，多见于节庆，大块肉软至容易分食。
`,
    },
  ],
  "central-asia": [
    {
      slug: "steppe-oasis",
      name: "草原与绿洲",
      rows: `
uzbek-plov|乌兹别克抓饭|Palov|米和羊肉、胡萝卜在一锅里按顺序烹，节庆和家常的配料、做量会变化。
uzbek-samsa|乌兹别克烤馅饼|Somsa|层叠面皮包肉或南瓜等馅，常贴炉壁烤，外壳酥香。
kazakh-beshbarmak|哈萨克面片炖肉|Бесбармақ|大片面烫煮配羊肉或马肉、洋葱以及煮肉的汤汁，用大盘盛食。
kyrgyz-boorsok|吉尔吉斯炸面块|Боорсок|小面块油炸至鼓起，用茶或发酵乳食搭配，节庆时也常共享。
kyrgyz-laghman|吉尔吉斯拉面|Лагман|长拉面上加肉菜浇汁，面饭馆中也能见到受中亚各地影响的不同做法。
`,
    },
  ],
  caucasus: [
    {
      slug: "mountains",
      name: "格鲁吉亚、亚美尼亚与阿塞拜疆",
      rows: `
georgian-khachapuri|格鲁吉亚奶酪饼|ხაჭაპური|面饼装咸奶酪后烤，阿扎尔式像小船，露出奶酪和蛋。
georgian-khinkali|格鲁吉亚汤饺|ხინკალი|捏褶厚柄下的饺肚包肉与汤汁，煮熟后手提柄先咬口喝汤。
georgian-lobio|格鲁吉亚豆炖菜|ლობიო|煮软豆子以洋葱、香草和核桃等调味，常配玉米饼或腌蔬。
armenian-lavash|亚美尼亚薄面饼|Լավաշ|拉成大薄片的面团贴炉壁烘熟，软时可以卷肉菜，干后可以回润。
armenian-ghapama|亚美尼亚塞米南瓜|Ղափամա|掏空的南瓜填米饭、果干等烤软，上桌切段可一同取食瓜肉与饭。
azeri-qutab|阿塞拜疆烙馅饼|Qutab|薄面皮包香草或肉后折成半月干烙，可撒酸味漆树粉。
`,
    },
  ],
};
