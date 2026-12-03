import type { DishCatalog } from "./format";

export const GLOBAL_DISHES: DishCatalog = {
  maghreb: [
    {
      slug: "morocco",
      name: "摩洛哥",
      rows: `
moroccan-chicken-tagine|摩洛哥腌柠檬鸡塔吉锅|Tajine de poulet|鸡肉、腌柠檬和橄榄用带锥盖的锅慢煮，柠檬皮的咸酸进入肉汁。
moroccan-pastilla|摩洛哥禽肉甜咸酥饼|Pastilla|薄皮叠夹禽肉、杏仁及香料，酥面常点糖粉，形成甜咸相间的层次。
harira|摩洛哥哈里拉汤|حريرة|番茄、豆、香草和碎面煮成稠汤，斋月开斋时常见，也可日常食用。
rfissa|摩洛哥鸡肉酱汁面饼|Rfissa|肉与扁豆、胡芦巴煮成汁，浇在撕开的薄饼上，饼将汤吸进折层。
zaalouk|摩洛哥茄子番茄拌酱|Zaalouk|烤煮软的茄子和番茄炒到近酱状，用橄榄油与香料调味，配面包。
`,
    },
    {
      slug: "couscous-and-neighbors",
      name: "粗麦粒传统与邻近餐桌",
      rows: `
maghreb-couscous|马格里布蒸粗麦粒|كسكس|粗麦粉制成小颗粒，湿润、蒸透和拨松可循环进行，常配带汤炖菜。
algerian-rechta|阿尔及利亚蒸细面|Rechta|蒸熟的细面配禽肉、鹰嘴豆与蔬菜煮成的汁，各种鲜味进入细面。
tunisian-brik|突尼斯酥炸蛋包|Brik|薄面皮折包蛋等馅后油炸，边缘紧贴成脆角，中心仍可较软。
tunisian-lablabi|突尼斯鹰嘴豆汤泡面包|Lablabi|滚热鹰嘴豆汤浇在撕好的陈面包上，常配蒜、孜然和辣酱。
tunisian-harissa|突尼斯哈里萨辣酱|هريسة|辣椒和蒜、香料压磨成糊，可作汤、炖锅和三明治的调味料。
mauritanian-mechoui|毛里塔尼亚烤羊肉|Méchoui|多用大块羊肉慢烤，外侧焦香，肉松软到可以手撕共享。
`,
    },
  ],
  egypt: [
    {
      slug: "nile",
      name: "尼罗河谷与城市餐桌",
      rows: `
egyptian-koshari|埃及豆面饭|Koshari|米、扁豆、面与鹰嘴豆分煮后叠盛，配酸番茄汁和炸洋葱。
ful-medames|埃及焖蚕豆|Ful medames|干蚕豆缓煮到肉质软，吃时挤柠檬、加油等，常作早餐。
egyptian-taameya|埃及炸蚕豆丸|Ta’ameya|泡蚕豆磨香草糊，拍形炸熟，切开常见绿色碎香叶。
egyptian-molokhia|埃及黄麻叶羹|Molokhia|菜叶切细煮成带黏性的汤，以热蒜和芫荽籽油收香。
egyptian-fattah|埃及醋蒜面包饭|Fattah|烘脆面包块与米饭、煮肉和醋蒜汁叠盘，部分节庆宴席会制作。
egyptian-aish-baladi|埃及乡村面饼|Aish baladi|麦面制成的圆饼表面常带麦麸，撕开可见口袋状夹层，能包软豆或炸蚕豆饼。
egyptian-om-ali|埃及玛丽烤奶点|Umm Ali|酥皮碎或面饼块浸甜奶，与坚果、果干焗到表面微焦。
`,
    },
  ],
  "ethiopia-eritrea": [
    {
      slug: "horn",
      name: "非洲之角高地与城市",
      rows: `
ethiopian-injera|因杰拉发酵薄饼|Injera|以苔麸等谷粉发酵后单面烙成软饼，密集小孔适合蘸取浓炖汁，也常垫在共享盘底。
doro-wat|埃塞俄比亚辣炖鸡|Doro wat|久炒洋葱与 berbere 香料煨鸡，部分做法加煮鸡蛋，稠汁适合蘸饼。
misir-wat|红扁豆酱炖|Misir wat|红扁豆煮化后和油炒香料合成厚酱，能盛成小堆放在因杰拉上。
shiro|豆粉香料炖酱|Shiro|烘豆粉经汤煮成柔滑浓酱，浓稠度可按同食主食调整。
ethiopian-tibs|埃塞俄比亚煎炒肉块|Tibs|肉切小块与洋葱、青椒等煎炒，有干香和留汁等餐馆做法。
eritrean-zigni|厄立特里亚辣炖肉|Zigni|洋葱、番茄、香料与肉在锅内煨浓，常与发酵薄饼一同端出。
eritrean-ga-at|厄立特里亚谷物粥团|Ga’at|谷粉煮成厚团，中央挖凹放加香料的脂肪，掰外缘蘸吃。
ethiopian-firfir|因杰拉拌料|Firfir|把饼撕碎与辣汁拌热，让旧饼吸收调味并转成一份独立餐食。
`,
    },
  ],
  "west-africa": [
    {
      slug: "senegambia-ghana",
      name: "塞内冈比亚与加纳",
      rows: `
ceebu-jen|塞内加尔鱼饭|Ceebu jën|鱼、米和蔬菜顺序用同一调味液烹，常用一大盘合盛。
senegal-yassa|塞内加尔柠檬洋葱炖鸡|Yassa poulet|烤或煎香的鸡再与大量洋葱、柠檬等调味炖成汁，配米饭。
senegal-mafe|塞内加尔花生酱炖菜|Mafé|花生糊给煮软的肉、薯和菜形成浓厚底汁，和素米饭相配。
ghanaian-waakye|加纳豆饭|Waakye|米与豇豆共煮，常用染色叶材使饭呈暗红，可搭蛋、肉和辣酱。
ghanaian-kenkey|加纳发酵玉米团|Kenkey|发酵玉米团包叶烹熟，咬感扎实略酸，常与辣椒汁和鱼同食。
ghanaian-banku|加纳班库面团|Banku|发酵玉米和木薯面团加水煮搅成软团，掰小口蘸汤或酱。
`,
    },
    {
      slug: "nigeria-and-neighbors",
      name: "尼日利亚、贝宁与邻近地区",
      rows: `
jollof-rice|西非乔洛夫饭|Jollof rice|用番茄、椒和香料底煨熟米粒，各地米种与焦底香的追求不同。
nigerian-egusi|尼日利亚瓜籽浓汤|Egusi soup|磨瓜籽使汤浓而有碎粒，常与肉、鱼或叶菜同煮，用主食团舀吃。
nigerian-moin-moin|尼日利亚蒸豆糕|Moin moin|豇豆泥调味后包叶或装容器蒸熟，糕能切开，有的加鱼蛋。
nigerian-akara|西非炸豆团|Akara|去皮豆磨浆搅入空气后油炸，香脆壳里是松软湿润豆心。
nigerian-suya|西非花生香料烤肉串|Suya|薄肉穿串后蘸带花生香的干辛料烤，叠上切洋葱等生菜。
west-african-fufu|西非捣根茎主食团|Fufu|把熟木薯、山药或大蕉按地方做法捣成团，掰取小口配汤羹。
`,
    },
    {
      slug: "cote-divoire",
      name: "科特迪瓦",
      rows: `
ivoirian-attieke|科特迪瓦发酵木薯粒|Attiéké|木薯发酵后加工成细粒蒸熟，蓬松略酸，常伴烤鱼、鲜菜。
ivoirian-garba|科特迪瓦木薯粒配炸鱼|Garba|发酵木薯制成的 attiéké 配炸鱼块，常有碎洋葱与辣椒，见于阿比让街头；有些摊用的木薯颗粒较粗且黏。
`,
    },
  ],
  "east-africa": [
    {
      slug: "inland-coast",
      name: "高地与斯瓦希里海岸",
      rows: `
east-africa-ugali|东非乌加里玉米团|Ugali|玉米粉入热水不断搅成密实主食，可以用一块捏起炖菜和汤酱。
kenyan-nyama-choma|肯尼亚炭烤肉|Nyama choma|整块山羊或牛肉慢烤后切分共享，常配乌加里和生拌番茄洋葱。
kenyan-githeri|肯尼亚玉米豆炖菜|Githeri|玉米粒和豆煮熟同吃，可再炒洋葱和薯类，成品保持两种谷豆口感。
kenyan-sukuma-wiki|肯尼亚炒绿叶菜|Sukuma wiki|切细叶菜和油爆洋葱、番茄等软炒，经典搭配是玉米面团。
zanzibar-pilau|桑给巴尔香料焖饭|Pilau|丁香、豆蔻等香料随肉汤进入稻米，部分版本放肉或土豆。
tanzanian-mchuzi-wa-samaki|坦桑尼亚椰汁鱼|Mchuzi wa samaki|煎熟鱼块放进椰浆番茄酱中回煨，常配米饭或玉米面团。
east-african-mandazi|东非炸面点|Mandazi|微甜面团切成小块油炸，部分配方用椰乳和豆蔻，常与茶同食。
ugandan-matoke|乌干达蒸捣青蕉|Matoke|青大蕉放叶包蒸软再压捣，淀粉质地厚，适合配豆或坚果汤。
`,
    },
  ],
  "central-africa": [
    {
      slug: "congo-and-coast",
      name: "刚果河流域与喀麦隆",
      rows: `
congolese-pondu|刚果木薯叶炖菜|Pondu|合规处理后细磨的木薯叶经长时间炖熟，加棕榈油或鱼类调味。
congolese-moambe|棕榈果酱炖鸡|Poulet à la moambé|肉鸡与浓稠棕榈果酱同煮，常配米饭或木薯类主食。
cameroonian-ndole|喀麦隆苦叶花生炖菜|Ndolé|处理过的苦叶同磨花生煮浓，常搭虾或肉，以蒸芭蕉或木薯相配。
cameroonian-koki|喀麦隆蕉叶蒸豆糕|Koki|豇豆磨碎混棕榈油，包入叶里蒸熟，熟豆糕带浅红黄颜色。
`,
    },
  ],
  "southern-africa": [
    {
      slug: "south",
      name: "南部高原与海岸",
      rows: `
south-african-pap|南非玉米粉粥|Pap|玉米粉加水烧煮，可煮软也可煮至微粒松散，搭肉汁或蔬菜。
south-african-bobotie|开普香料肉泥焗蛋|Bobotie|调味碎肉煮熟再铺蛋奶层烤，果干或果酱可带甜香。
south-african-bunny-chow|德班咖喱面包盒|Bunny chow|掏空白面包块填豆或肉咖喱，撕下的面包可蘸酱。
south-african-boerewors|南非盘形香肠|Boerewors|较粗碎肉以芫荽籽等调香，灌成盘曲长肠，经火烤熟后分段。
zimbabwean-sadza|津巴布韦玉米面团|Sadza|玉米粉慢煮到面团状，佐叶菜、肉或汤，捏开可舀汁。
mozambican-matapa|莫桑比克木薯叶炖菜|Matapa|合规处理的木薯叶配椰乳和花生等煮熟，常与米或木薯主食同吃。
`,
    },
  ],
  mexico: [
    {
      slug: "central",
      name: "墨西哥中部与市集",
      rows: `
corn-tortilla|墨西哥玉米薄饼|Tortilla de maíz|碱处理玉米磨成湿面团，压扁后在干铁板烙，热饼软至可弯折。
tacos-al-pastor|墨西哥旋烤猪肉塔可|Tacos al pastor|腌猪肉成柱旋烤后削薄片，填玉米饼，可配菠萝、葱与香菜。
chilaquiles|玉米脆片浸酱|Chilaquiles|炸脆饼片快速拌红酱或绿酱，按煮制时间留不同脆度，可加鸡或蛋。
mexican-tamales|墨西哥包叶蒸玉米团|Tamales|玉米面团包辣肉、豆或甜馅，裹苞叶或蕉叶蒸，去叶后食用。
pozole|墨西哥大粒玉米汤|Pozole|处理过的大玉米粒熬汤至裂花，加猪肉等鲜料，上桌另配碎菜、萝卜或酸橘。
tlacoyo|墨西哥豆馅厚玉米饼|Tlacoyo|玉米面团包豆馅压成椭圆厚饼烙熟，可另放仙人掌或酱。
tacos-de-canasta|墨西哥篮装蒸热塔可|Tacos de canasta|薄饼包土豆或豆等馅，密排入篮保热，饼皮吸进带调料的油香。
torta-de-chilaquiles|脆片酱三明治|Torta de chilaquiles|把浇酱玉米片夹进软面包，可加鸡肉，将早餐碟菜变成可手持便餐。
quesadilla-central-mexico|墨西哥折叠夹馅饼|Quesadilla|玉米饼或面粉饼对折夹馅烙或炸，墨西哥城等地也有不夹奶酪的版本。
puebla-chiles-en-nogada|普埃布拉核桃酱酿椒|Chiles en nogada|绿辣椒填肉果馅后覆浅色核桃汁，并散撒石榴籽。
pollo-mole-poblano|普埃布拉莫莱酱鸡|Pollo con mole poblano|辣椒、香料和种籽等磨成深色酱，配禽肉上桌，巧克力只是部分配方中的一味。
hidalgo-pastes|伊达尔戈烤馅饼|Paste de Real del Monte|伊达尔戈矿镇的面皮对折成半圆，地方档案收录土豆、肉末、辣椒与土荆芥馅和另加辫边的做法。
`,
    },
    {
      slug: "oaxaca-south",
      name: "瓦哈卡、尤卡坦与南部",
      rows: `
mole-negro|瓦哈卡黑莫莱酱|Mole negro|烘焦辣椒和多种香料、种籽一起磨煮，深色汁裹肉，苦甜、辛香和烘烤香并存。
tlayuda|瓦哈卡大张烤玉米饼|Tlayuda|大薄饼烤得偏硬，抹豆泥等并配奶酪和肉，有敞放或对折吃法。
memela|瓦哈卡小厚玉米饼|Memela|小张厚玉米饼在铁板烙，烙后可捏起边，抹豆泥和辣椒汁。
sopa-de-guia|瓦哈卡瓜藤尖汤|Sopa de guías|嫩南瓜藤、花和玉米等入汤，有时加小玉米面团，尝得到多种新鲜蔬菜质地。
cochinita-pibil|尤卡坦蕉叶焖猪肉|Cochinita pibil|橘酸料和胭脂树籽等腌猪肉，用蕉叶包焖，拆散后加腌红葱。
sopa-de-lima|尤卡坦酸柑汤|Sopa de lima|禽肉清汤以当地香酸柑调味，顶放玉米饼脆条。
papadzules|尤卡坦南瓜籽酱蛋卷|Papadzules|玉米饼包碎熟蛋，与浓南瓜籽酱及少量番茄汁搭配。
panuchos|尤卡坦炸豆馅饼|Panuchos|玉米饼剖入豆泥后煎炸，再放肉和腌菜，外脆芯软。
poc-chuc|尤卡坦酸汁烤猪肉|Poc chuc|切薄猪肉用酸橙等调味后烤，舟般的肉片常同鲜番茄酱和腌葱吃。
`,
    },
    {
      slug: "pacific-north",
      name: "西部、北部和海岸",
      rows: `
birria|哈利斯科香辣炖肉|Birria|羊肉或其他肉用辣椒香料焖炖出汁，可当汤肉食，也可把蘸热汁饼煎成夹肉饼。
carnitas|米却肯猪脂慢煮肉|Carnitas|猪肉以脂肪和少量液体长煮，肉能拆丝，外层可收火焦脆。
torta-ahogada|瓜达拉哈拉浸酱肉包|Torta ahogada|用耐浸的硬面包夹肉，倒番茄和辣椒汁浸至软而仍能抬起。
sonoran-flour-tortilla|索诺拉小麦薄饼|Tortilla de harina|油润小麦团擀展成大薄片烙，成品柔韧，适合折卷碎肉或豆。
machaca|墨西哥北部干牛肉丝|Machaca|风干咸肉捶松成细丝，复炒后可搭蛋和小麦饼。
baja-fish-taco|下加州炸鱼塔可|Taco de pescado|鱼条裹浆炸熟，放饼上搭卷心菜丝、酸鲜白酱和柑汁。
sinaloa-aguachile|锡那罗亚辣汁虾|Aguachile|虾、酸橘和青辣椒组合成冷菜，生制版本的酸汁不能代替充分烹调。
`,
    },
  ],
  "united-states": [
    {
      slug: "south",
      name: "南部、德州与路易斯安那",
      rows: `
louisiana-gumbo|路易斯安那浓汤|Gumbo|海鲜或鸡肉与辛香料同煮，可用炒面糊、秋葵或 filé 粉调稠。
jambalaya|路易斯安那什锦焖饭|Jambalaya|稻米与肉、熏肠或海产同锅收汤，调味底随卡津、克里奥尔等传统而变。
southern-shrimp-grits|美南虾仁玉米糊|Shrimp and grits|虾急煎后放在煮软的粗玉米糊上，煎锅汁增添咸香。
texas-smoked-brisket|德州烟熏胸肉|Texas smoked brisket|牛胸以缓慢烟热烤熟，表层形成深色硬壳，里面切开保留肉汁。
carolina-pulled-pork|卡罗来纳手撕烤猪|Pulled pork|猪肉慢熏至易拆，拌入带醋或其他风味的汁，州内也有不同调味。
southern-cornbread|美南玉米面包|Cornbread|玉米面糊用热铸铁锅烤出脆底，糖、粉和脂肪的用法因地区与家庭而异。
`,
    },
    {
      slug: "east-west",
      name: "沿海、城市与移民餐馆",
      rows: `
new-england-clam-chowder|新英格兰蛤蜊浓汤|New England clam chowder|蛤蜊和土豆煮入奶质汤底，可加咸肉，暖食时汤与软薯共同增稠。
maine-lobster-roll|缅因龙虾卷|Lobster roll|烤软面包夹冷龙虾沙拉，常用蛋黄酱拌肉；邻州有热黄油版本。
new-york-bagel|纽约贝果|New York bagel|成圈面团先以热水短煮再烤，产生有光泽的皮与紧实内芯。
chicago-deep-dish|芝加哥深盘披萨|Deep-dish pizza|深盘饼壳围住奶酪、肉菜和浓番茄汁，食用时常用刀叉分切。
california-cioppino|旧金山番茄海鲜锅|Cioppino|混合鱼虾贝蟹在带酒的番茄锅中煮熟，用面包接汤。
navajo-fry-bread|北美原住民炸面饼|Frybread|小麦面团油炸成饼，可配甜料或豆肉，其历史关联迁徙和配给政策。
hawaiian-poke|夏威夷切块鱼拌料|Poke|鱼切成块与海盐、海藻、坚果等佐料拌和，也有含酱油与芝麻的现代版本。
`,
    },
  ],
  canada: [
    {
      slug: "east-and-west",
      name: "魁北克、大西洋与原住民餐桌",
      rows: `
quebec-poutine|魁北克奶酪肉汁薯条|Poutine|热薯条撒奶酪凝块后淋肉汁，凝块保留爽弹咬感。
quebec-tourtiere|魁北克肉馅派|Tourtière|猪肉及其他肉馅用香料调味后包酥皮烤，地区间馅与派的深度有区别。
montreal-smoked-meat|蒙特利尔烟熏牛肉三明治|Montreal smoked meat|腌熏牛胸蒸热后厚切，夹黑麦面包，常涂芥末。
canadian-butter-tart|加拿大黄油糖挞|Butter tart|酥壳装黄油糖浆蛋馅烤定型，有流心和较厚实的烘焙做法。
atlantic-fish-and-brewis|纽芬兰鳕鱼泡干面包|Fish and brewis|盐鳕鱼和硬饼复水后同热食，常加煎肥肉碎及油脂调味。
canadian-bannock|加拿大便烤面饼|Bannock|简单小麦面团可烤、煎或油炸，现行做法与多种原住民及殖民史叙事有关。
`,
    },
  ],
  caribbean: [
    {
      slug: "islands",
      name: "大安的列斯与英语加勒比",
      rows: `
jamaican-jerk-chicken|牙买加香料烟烤鸡|Jerk chicken|鸡肉用多香果、辣椒和葱香料腌过后烤，传统烟料可以增加烟香。
jamaican-ackee-saltfish|牙买加阿开果配盐鳕鱼|Ackee and saltfish|合规食用的阿开果肉与解盐鱼、洋葱等轻炒，果瓣质地柔松。
jamaican-rice-and-peas|牙买加椰浆米豆饭|Rice and peas|米与豆在椰浆、百里香等调味下焖熟，可搭烤肉或炖菜。
puerto-rican-mofongo|波多黎各捣炸青蕉|Mofongo|青大蕉炸软后与蒜等捣成团，可配带汁炖肉、虾或汤。
cuban-ropa-vieja|古巴番茄炖牛肉丝|Ropa vieja|煮软牛肉拆丝回番茄椒汁中煨，常和米饭、豆类盛盘。
haitian-griot|海地酸香炸猪肉|Griot|猪肉以酸味和辛香料调味煮软，再经油炸出外壳，常配辣腌菜。
trinidad-doubles|特立尼达双饼咖喱豆|Doubles|两张小软炸饼托住咖喱鹰嘴豆，再按口味添罗望子等调味或辣汁。
trinidad-aloo-pie|特立尼达炸土豆饼|Aloo pie|调味土豆泥用面皮包紧再炸，熟饼可剖开加蘸汁。
trinidad-pholourie|特立尼达炸豌豆面团|Pholourie|瓣豌豆与面料调成稠糊，逐个炸成带气孔的小圆团，常蘸罗望子汁。
`,
    },
  ],
  "central-america": [
    {
      slug: "isthmus",
      name: "中美洲地峡",
      rows: `
salvadoran-pupusa|萨尔瓦多夹馅厚玉米饼|Pupusa|揉软玉米团包奶酪、豆或肉馅烙熟，常用酸辣卷心菜配食。
guatemalan-pepian|危地马拉烘籽炖菜|Pepián|烘过的瓜籽芝麻、椒和番茄等磨汁，炖肉和菜，烧烤香留在稠汁中。
guatemalan-kakik|危地马拉红汤火鸡|Kak’ik|火鸡炖于带番茄、香草和红色调料的汤，可配米或玉米蒸团。
honduran-baleada|洪都拉斯折叠豆饼|Baleada|柔韧小麦薄饼抹折叠黑豆泥、奶酪和奶油，还可夹熟蛋等。
costa-rica-gallo-pinto|哥斯达黎加米豆炒饭|Gallo pinto|已煮熟的豆与米用洋葱、椒等同炒，常与蛋同吃早餐。
nicaragua-nacatamal|尼加拉瓜蕉叶蒸玉米团|Nacatamal|玉米面裹猪肉、米和蔬菜等，用蕉叶包后长蒸，馅料彼此借味。
panama-sancocho|巴拿马鸡根茎汤|Sancocho|鸡肉和山药类根茎同炖，刺芫荽提供清鲜香，常配米饭。
`,
    },
  ],
  "peru-andes": [
    {
      slug: "peru",
      name: "秘鲁海岸与高地",
      rows: `
peruvian-ceviche|秘鲁柑汁鱼|Ceviche|鱼块拌柑汁、盐、椒和红洋葱，常见配菜为薯和玉米。酸味不会替代充分烹调。
lomo-saltado|秘鲁快炒牛肉|Lomo saltado|牛肉条和番茄洋葱用酱油等高热快炒，常同薯条、米饭一起上桌。
aji-de-gallina|秘鲁辣椒鸡丝酱|Ají de gallina|鸡丝拌入黄辣椒和泡软面包等煮成的乳稠汁，浇饭或配薯。
causa-limena|利马夹馅土豆糕|Causa limeña|土豆泥以柑汁和黄辣椒调味，叠入鸡沙拉、鱼或油润果泥类馅。
papa-a-la-huancaina|万卡约式奶酪辣酱土豆|Papa a la huancaína|熟土豆浇鲜奶酪与黄椒磨成的稠汁，常冷食配蛋和橄榄。
peruvian-anticuchos|秘鲁烤牛心串|Anticuchos|牛心切块以醋与辣椒腌过炭烤，出炉常配玉米和土豆。
peruvian-pachamanca|秘鲁高地石烤宴|Pachamanca|以加热石块在地炉中蒸烤肉、薯与玉米，开炉时多人共同取食。
`,
    },
    {
      slug: "bolivia-andes",
      name: "玻利维亚高地与城市",
      rows: `
bolivian-saltena|玻利维亚带汁馅饼|Salteña|面皮包带香料与肉的湿馅烤熟，顶部捏花边以保汤汁。
bolivian-sopa-de-mani|玻利维亚花生汤|Sopa de maní|磨花生与蔬菜和肉同煮成浓汤，可加面或在顶铺炸薯条。
bolivian-silpancho|玻利维亚薄肉排饭|Silpancho|肉排或碎肉拍薄后裹屑煎，铺在米饭和薯片上，顶加蛋。
`,
    },
  ],
  brazil: [
    {
      slug: "bahia",
      name: "巴伊亚与东北部",
      rows: `
acaraje|巴伊亚炸豆包|Acarajé|豇豆浆在棕榈油中炸成松脆豆团，剖开加入虾、浓酱等配料。
bahia-abara|巴伊亚蕉叶蒸豆糕|Abará|黑眼豇豆糊调红棕榈油，有的加干虾。拢在蕉叶中蒸熟，拆开后能看见湿润细密的切面。
bahia-moqueca|巴伊亚椰乳炖鱼|Moqueca baiana|鱼与椒、番茄及椰乳、棕榈油同煨，橙红油香留在汤面。
vatapa|巴伊亚虾和坚果酱|Vatapá|面包、虾、椰乳和花生腰果等熬成浓酱，可配米饭或填进炸豆包。
brazil-baiao-de-dois|巴西东北豆饭|Baião de dois|豇豆与米合煮，可放咸肉、凝乳和香草，饭粒与豆各有软度。
`,
    },
    {
      slug: "southeast-amazonia",
      name: "东南部与亚马孙河流域",
      rows: `
feijoada|巴西黑豆炖肉|Feijoada|黑豆同多种猪肉缓炖，由肉类咸香给豆调味，常搭米饭、叶菜和木薯粉。
pao-de-queijo|米纳斯奶酪面包球|Pão de queijo|木薯淀粉、蛋和奶酪做成小球烤，外壳微硬，内部略黏韧。
farofa|巴西炒木薯粉|Farofa|干木薯粉加脂与配料炒到松散，常撒在肉汁或黑豆边增加干脆感。
brasil-tacaca|亚马孙酸木薯虾汤|Tacacá|经合规处理的木薯酸汁盛入碗中，搭淀粉糊、干虾与有微麻感的叶菜。
brigadeiro|巴西炼乳可可球|Brigadeiro|炼乳与可可等收煮至能搓球，外滚巧克力碎，常作庆生日甜点。
`,
    },
  ],
  "southern-cone": [
    {
      slug: "pampas-pacific",
      name: "南部草原与太平洋沿岸",
      rows: `
argentinian-asado|阿根廷烤肉宴|Asado|肉置炭火上缓烤分切，各部位不同的脂肪留香，进食也常是聚会。
argentinian-empanada|阿根廷半月馅饼|Empanada|薄面折包肉或奶酪菜馅并捏封边，可烤或炸，省份之间有不同内馅。
argentinian-locro|阿根廷玉米豆肉炖锅|Locro|玉米、豆、南瓜和肉慢煮成厚汤，部分节庆日上桌。
uruguayan-chivito|乌拉圭牛排三明治|Chivito|薄牛排夹入面包，叠火腿、蛋与蔬菜等，层数可随餐馆变化。
chilean-pastel-de-choclo|智利玉米糊烤肉派|Pastel de choclo|磨碎甜玉米做厚顶烤焦，底层可见绞肉、洋葱和鸡肉等。
chilean-curanto|智利奇洛埃地炉宴|Curanto|贝、肉和薯类排在热石上用叶盖蒸烤，也有以锅完成的做法。
chilean-completo|智利全配热狗|Completo|软面包和肠外堆番茄、酸菜等，一些常见变式再加鳄梨泥。
`,
    },
  ],
  "northern-andes": [
    {
      slug: "andes-coast",
      name: "北安第斯与加勒比沿岸",
      rows: `
arepa|北安第斯玉米饼|Arepa|玉米面团压成圆饼煎烤，可夹肉或奶酪，厚薄和吃法依各地而变。
ajiaco-bogotano|波哥大阿希亚科汤|Ajiaco santafereño|不同土豆与鸡、玉米同煮至部分化入汤，guascas 香草带来特殊香味。
bandeja-paisa|哥伦比亚派萨拼盘|Bandeja paisa|大盘并放米、豆、肉、脆猪皮、鸡蛋、大蕉等，按食客取用搭配。
venezuelan-pabellon|委内瑞拉手撕牛肉米豆拼盘|Pabellón criollo|手撕炖肉、黑豆与白饭分放，有时加入煎甜蕉以供甜咸对照。
venezuelan-hallaca|委内瑞拉蕉叶包馅蒸玉米团|Hallaca|玉米面包咸味肉馅，裹蕉叶捆扎煮熟，常在圣诞时制作。
ecuadorian-encebollado|厄瓜多尔洋葱木薯鱼汤|Encebollado|金枪鱼类与木薯煮成热汤，生腌红洋葱与柑汁在碗中增加清酸。
ecuadorian-llapingachos|厄瓜多尔奶酪土豆饼|Llapingachos|熟土豆泥包奶酪后拍圆煎，软芯和焦壳相配。
`,
    },
  ],
  "australia-new-zealand": [
    {
      slug: "australasia",
      name: "澳大利亚与新西兰",
      rows: `
australia-meat-pie|澳大利亚便携肉馅派|Meat pie|单人酥壳包碎牛肉和稠肉汁，通常趁热拿着吃。
australia-damper|澳大利亚旷野速面包|Damper|简配小麦面团可用灰火或烤炉烘熟，常与旅行、牧场历史相联系。
anzac-biscuit|澳新燕麦饼干|Anzac biscuit|燕麦与椰蓉等用糖浆和苏打成团烤，烘烤程度决定松脆或略韧。
pavlova|澳新蛋白霜甜点|Pavlova|蛋白与糖长时间低温烘出脆壳软心，配奶油和鲜果；归属说法有争议。
maori-hangi|毛利地炉烹饪|Hāngī|热石放在地穴，食材覆盖后以蓄热和蒸气慢熟，常用于多人共享。
new-zealand-boil-up|新西兰毛利煮肉菜|Boil-up|带骨肉与绿叶菜及块根一起煮，部分版本加面团，整锅可分食。
`,
    },
  ],
  "pacific-islands": [
    {
      slug: "polynesia-melanesia",
      name: "波利尼西亚与美拉尼西亚",
      rows: `
samoan-palusami|萨摩亚椰汁嫩芋叶|Palusami|充分熟制的芋叶包调味椰乳在炉中焖蒸，叶软，乳汁仍能保留浓感。
samoan-oka|萨摩亚椰乳酸汁鱼|Oka|切方鱼拌椰乳、柑汁和鲜菜，有生制版本，酸汁不会替代彻底加热。
fijian-kokoda|斐济椰乳鱼拌菜|Kokoda|传统可用柑汁浸鱼再拌椰乳和切碎配菜，奶汁给酸味增加厚度。
fijian-lovo|斐济地炉烹饪|Lovo|肉、鱼和根茎包叶后放热石坑内焖熟，出炉带叶香，常用于集体餐。
tahitian-poisson-cru|大溪地椰乳拌鱼|Poisson cru|鲜鱼丁配酸橘和椰乳、黄瓜等凉拌，薄汁同时带鲜酸与奶香。
vanuatu-laplap|瓦努阿图蕉叶蒸烤根茎糕|Laplap|擦碎薯芋等做厚团并加椰浆，裹叶置地炉烹熟。
`,
    },
  ],
};
