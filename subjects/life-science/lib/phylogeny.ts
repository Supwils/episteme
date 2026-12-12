import { PHYLOGENETIC_COLORS } from "./constants";

type EvidenceLink = { title: string; href: string };

type Clade = {
  name: string;
  nameEn: string;
  summary: string;
  color?: string;
  evidence?: readonly EvidenceLink[];
};

/** Selected clades and canonical reader destinations. Fossils are evidence links
 * rather than terminal taxa, because many sit outside the living crown group. */
const CLADES = {
  luca: {
    name: "最后共同祖先",
    nameEn: "LUCA",
    color: "#a5a4a0",
    summary: "生命之树回溯到现生细胞生命的共同祖先。古老岩层和分子钟分别约束微生物活动与共祖年代。",
    evidence: [{ title: "最后共同祖先的年代证据", href: "/life-science/timeline/luca" }],
  },
  bacteria: {
    name: "细菌",
    nameEn: "Bacteria",
    color: PHYLOGENETIC_COLORS.bacteria,
    summary: "细菌的能量获取方式多样。蓝细菌释放氧气，一支 α-变形菌提供了真核细胞线粒体的祖先。",
    evidence: [{ title: "细菌域", href: "/life-science/tree/bacteria" }],
  },
  proteobacteria: {
    name: "变形菌门",
    nameEn: "Proteobacteria",
    summary: "这个细菌门也称 Pseudomonadota，包含从土壤到海洋的多种细菌。",
  },
  alphaproteobacteria: {
    name: "α-变形菌纲",
    nameEn: "Alphaproteobacteria",
    summary:
      "序列相似性将线粒体的祖先追溯到与 α-变形菌有关的一支。早期共生发生在真核共同祖先之前。",
    evidence: [{ title: "内共生与真核细胞", href: "/life-science/timeline/eukaryotes" }],
  },
  gammaproteobacteria: {
    name: "γ-变形菌纲",
    nameEn: "Gammaproteobacteria",
    summary: "这个纲包含大肠杆菌等多样支系，也有在海洋里利用还原硫化合物的细菌。",
  },
  firmicutes: {
    name: "厚壁菌门",
    nameEn: "Firmicutes",
    summary: "这个细菌门也称 Bacillota。乳酸菌和能形成内生孢子的许多支系都在其中。",
  },
  cyanobacteria: {
    name: "蓝细菌",
    nameEn: "Cyanobacteria",
    summary: "蓝细菌进行产氧光合作用。化石中的类囊体与岩层中的积氧信号为两种互补记录。",
    evidence: [
      { title: "蓝细菌化石", href: "/life-science/species/cyanobacteria" },
      { title: "大氧化事件", href: "/life-science/timeline/great-oxidation" },
    ],
  },
  actinobacteria: {
    name: "放线菌门",
    nameEn: "Actinobacteria",
    summary: "这个细菌门也称 Actinomycetota，包含多种参加有机质分解和共生的土壤细菌。",
  },
  archaea: {
    name: "古菌",
    nameEn: "Archaea",
    color: PHYLOGENETIC_COLORS.archaea,
    summary:
      "古菌普遍存在于海洋、土壤和沉积物。祖先关系的比较把真核细胞的宿主追溯到与阿斯加德古菌密切相关的支系。",
    evidence: [{ title: "古菌域", href: "/life-science/tree/archaea" }],
  },
  euryarchaeota: {
    name: "广古菌支系",
    nameEn: "Euryarchaeota",
    summary: "传统分类中的广古菌群含多种产甲烷和嗜盐的支系。不同分类数据库的分组范围有所变化。",
  },
  thermoproteota: {
    name: "泉古菌相关支系",
    nameEn: "Thermoproteota",
    summary: "这个大支系涵盖以泉古菌为代表的类群。它们的栖息地从高温泉到海洋和土壤。",
  },
  asgard: {
    name: "阿斯加德相关支系",
    nameEn: "Asgard-related lineage",
    summary:
      "这一带的古菌是已知和真核细胞宿主亲缘最近的群体。不同基因组合和取样下，推断出的具体姐妹群仍有差异。",
    evidence: [
      { title: "2025 年阿斯加德古菌亲缘研究", href: "https://doi.org/10.1038/s41586-025-08955-7" },
      { title: "2026 年宿主谱系基因研究", href: "https://doi.org/10.1038/s41586-025-09960-6" },
    ],
  },
  lokiarchaeota: {
    name: "洛基古菌",
    nameEn: "Lokiarchaeia",
    summary: "早期公布的阿斯加德成员之一。环境样本与后来的分离观察提供了基因组和细胞形态证据。",
  },
  heimdallarchaeia: {
    name: "海姆达尔古菌",
    nameEn: "Heimdallarchaeia",
    summary: "部分分析把真核宿主放在这一组的内部或附近。更多的古菌样本会改变对最接近分支的判断。",
    evidence: [
      { title: "2026 年古菌取样研究", href: "https://doi.org/10.1038/s41586-026-10128-z" },
    ],
  },
  eukaryota: {
    name: "真核生物",
    nameEn: "Eukarya",
    color: PHYLOGENETIC_COLORS.eukaryota,
    summary:
      "真核细胞的宿主有古菌亲缘，线粒体有细菌亲缘。本图的树枝展示宿主关系，两种成分共同参与了真核细胞的形成。",
    evidence: [
      { title: "真核生物域", href: "/life-science/tree/eukaryota" },
      { title: "追查真核细胞的出现", href: "/life-science/timeline/eukaryotes" },
      { title: "基因复制与真核细胞组装", href: "https://doi.org/10.1038/s41586-025-09808-z" },
    ],
  },
  amoebozoa: {
    name: "变形虫总群",
    nameEn: "Amoebozoa",
    summary: "包括多种自由生活的变形虫和黏菌，部分支系可聚集成多细胞结构。",
    evidence: [{ title: "黏菌", href: "/life-science/species/slime-mould" }],
  },
  opisthokonta: {
    name: "后鞭毛生物",
    nameEn: "Opisthokonta",
    summary: "动物、真菌及它们的一些单细胞近亲共享的祖先分支。",
  },
  fungi: {
    name: "真菌",
    nameEn: "Fungi",
    color: PHYLOGENETIC_COLORS.fungi,
    summary: "真菌通过吸收养分生长。担子菌和子囊菌是两个代表支系，还有许多更早分出的真菌支系。",
    evidence: [{ title: "奥氏蜜环菌", href: "/life-science/species/honey-fungus" }],
  },
  ascomycota: {
    name: "子囊菌门",
    nameEn: "Ascomycota",
    summary: "子囊菌有性孢子在子囊中形成，成员包括许多酵母、霉菌和地衣共生真菌。",
  },
  basidiomycota: {
    name: "担子菌门",
    nameEn: "Basidiomycota",
    summary: "担子产生有性孢子，蜜环菌以及许多熟知的蘑菇在这一支系内。",
    evidence: [{ title: "奥氏蜜环菌", href: "/life-science/species/honey-fungus" }],
  },
  archaeplastida: {
    name: "原始质体生物",
    nameEn: "Archaeplastida",
    color: PHYLOGENETIC_COLORS.plants,
    summary: "包括红藻、绿植物和灰胞藻。它们的初级质体源于蓝细菌相关支系的内共生。",
    evidence: [{ title: "绿色植物谱系研究", href: "https://doi.org/10.1038/s41586-019-1693-2" }],
  },
  rhodophyta: {
    name: "红藻",
    nameEn: "Rhodophyta",
    summary: "属于原始质体生物。拟红毛菜早期化石保留了不同部位的细胞排列。",
    evidence: [{ title: "拟红毛菜", href: "/life-science/species/bangiomorpha" }],
  },
  glaucophyta: {
    name: "灰胞藻",
    nameEn: "Glaucophyta",
    summary: "一个较小的初级质体支系，质体中可见细菌细胞壁成分的残留线索。",
  },
  greenPlants: {
    name: "绿植物",
    nameEn: "Viridiplantae",
    summary: "包括绿藻中的多个支系与陆生植物。这里只展开陆生植物的代表分支。",
  },
  landPlants: {
    name: "陆生植物",
    nameEn: "Embryophyta",
    summary: "陆生植物形成可由亲本组织保护的胚。早期孢子和较晚的完整植物化石记录了在陆地上的生活。",
    evidence: [{ title: "植物登陆的证据", href: "/life-science/timeline/plant-landing" }],
  },
  bryophytes: {
    name: "苔藓植物",
    nameEn: "Bryophytes",
    summary: "包括苔类、藓类和角苔类。它们的生活史可用来与维管植物比较。",
  },
  vascularPlants: {
    name: "维管植物",
    nameEn: "Tracheophyta",
    summary: "具有运输水分和养分的维管组织。石松类和真叶植物是现生维管植物的两个主要支系。",
  },
  lycophytes: {
    name: "石松类",
    nameEn: "Lycophyta",
    summary: "现生石松、卷柏和水韭与古老的石松类支系相关。石炭纪的部分石松类曾达到乔木尺度。",
    evidence: [{ title: "鳞木化石", href: "/life-science/species/lepidodendron" }],
  },
  euphyllophytes: {
    name: "真叶植物",
    nameEn: "Euphyllophyta",
    summary: "包含蕨类和种子植物。古蕨的木质结构和繁殖证据可帮助理解早期种子植物的近亲。",
    evidence: [{ title: "古蕨化石", href: "/life-science/species/archaeopteris" }],
  },
  ferns: {
    name: "蕨类",
    nameEn: "Monilophyta",
    summary: "包含今日的蕨类和木贼等，和种子植物共享比石松类更近的共同祖先。",
  },
  seedPlants: {
    name: "种子植物",
    nameEn: "Spermatophyta",
    summary: "裸子植物与被子植物都是种子植物的现生分支。",
  },
  gymnosperms: {
    name: "裸子植物",
    nameEn: "Gymnosperms",
    summary: "包括松柏、苏铁和银杏等，胚珠通常不包在心皮内部。",
  },
  angiosperms: {
    name: "被子植物",
    nameEn: "Angiosperms",
    summary: "开花植物的胚珠包在心皮里面。早白垩世地层保存了花和花粉的化石记录。",
    evidence: [{ title: "被子植物的早期记录", href: "/life-science/timeline/angiosperms" }],
  },
  animals: {
    name: "动物",
    nameEn: "Animalia",
    color: PHYLOGENETIC_COLORS.animals,
    summary:
      "海绵、栉水母、刺胞动物和两侧对称动物是本图选出的分支。动物根部的先后顺序仍有多个研究结果。",
    evidence: [
      { title: "埃迪卡拉生物群", href: "/life-science/timeline/ediacaran" },
      { title: "染色体连接与早期动物分支", href: "https://doi.org/10.1038/s41586-023-05936-6" },
    ],
  },
  porifera: {
    name: "海绵动物",
    nameEn: "Porifera",
    summary: "许多海绵依靠水在孔道中流过来滤食。海绵具有高度分化的细胞类型。",
  },
  ctenophora: {
    name: "栉水母",
    nameEn: "Ctenophora",
    summary: "许多栉水母利用成排的纤毛栉板运动。部分染色体数据支持它们是其余现生动物的姐妹群。",
  },
  cnidaria: {
    name: "刺胞动物",
    nameEn: "Cnidaria",
    summary: "水母、海葵和珊瑚都有能够发射刺丝的刺细胞。一个类群的成员可以有不同生活史。",
    evidence: [{ title: "灯塔水母", href: "/life-science/species/immortal-jellyfish" }],
  },
  bilateria: {
    name: "两侧对称动物",
    nameEn: "Bilateria",
    summary:
      "许多成员的身体有明确的前后、背腹和左右关系。晚埃迪卡拉纪的身体和移动遗迹提供了早期线索。",
    evidence: [{ title: "两侧对称动物的化石记录", href: "/life-science/timeline/first-bilateral" }],
  },
  protostomes: {
    name: "原口动物",
    nameEn: "Protostomia",
    summary: "包含蜕皮动物和螺旋动物两大支系，节肢动物和软体动物分别属于其中一支。",
  },
  ecdysozoa: {
    name: "蜕皮动物",
    nameEn: "Ecdysozoa",
    summary: "多个成员会在生长时蜕去外部覆盖层，节肢动物和线虫是其中两支。",
  },
  arthropods: {
    name: "节肢动物",
    nameEn: "Arthropoda",
    summary: "具有分节身体及关节化附肢。三叶虫保留了早期海洋节肢动物的外骨骼和复眼。",
    evidence: [{ title: "三叶虫", href: "/life-science/species/trilobite" }],
  },
  nematodes: {
    name: "线虫",
    nameEn: "Nematoda",
    summary: "成员分布在水体、土壤和其他生物体内。蜕皮和分子证据帮助它们在图上定位。",
  },
  spiralia: {
    name: "螺旋动物",
    nameEn: "Spiralia",
    summary: "包含软体动物、环节动物及其近亲。部分成员有螺旋式早期卵裂。",
  },
  molluscs: {
    name: "软体动物",
    nameEn: "Mollusca",
    summary: "包括螺、贝与头足类。章鱼和菊石展示了头足类内部身体与生活方式的差异。",
    evidence: [
      { title: "章鱼", href: "/life-science/species/octopus" },
      { title: "菊石", href: "/life-science/species/ammonite" },
    ],
  },
  annelids: {
    name: "环节动物",
    nameEn: "Annelida",
    summary: "多次重复的体节在许多成员中很明显，包括海洋中的沙蚕和淡水、陆地的蚯蚓等。",
  },
  ambulacraria: {
    name: "步带动物",
    nameEn: "Ambulacraria",
    summary: "包含半索动物和棘皮动物。棘皮动物成体常呈五辐对称，幼体仍可表现两侧对称。",
  },
  chordates: {
    name: "脊索动物",
    nameEn: "Chordata",
    summary: "包含头索、尾索与脊椎动物。脊索是在生命某个阶段出现的支撑结构。",
  },
  vertebrates: {
    name: "脊椎动物",
    nameEn: "Vertebrata",
    summary: "活着的支系包括圆口类和有颌类。澄江的海口鱼等化石提供了早期脊椎动物的眼区和肌节证据。",
    evidence: [{ title: "海口鱼化石", href: "/life-science/species/haikouichthys" }],
  },
  cyclostomes: {
    name: "圆口类",
    nameEn: "Cyclostomata",
    summary: "七鳃鳗和盲鳗是现生圆口类，保留了与有颌类对照的身体结构。",
  },
  jawedVertebrates: {
    name: "有颌脊椎动物",
    nameEn: "Gnathostomata",
    summary: "软骨鱼与硬骨脊椎动物都是现生有颌脊椎动物的支系。",
  },
  cartilaginousFishes: {
    name: "软骨鱼",
    nameEn: "Chondrichthyes",
    summary: "包括鲨、鳐和银鲛。许多骨骼结构以软骨为主，牙齿等硬组织更常留下化石。",
  },
  bonyVertebrates: {
    name: "硬骨脊椎动物",
    nameEn: "Osteichthyes",
    summary: "包含辐鳍类与肉鳍类。四足动物也是肉鳍支系的一部分。",
  },
  rayFinned: {
    name: "辐鳍鱼",
    nameEn: "Actinopterygii",
    summary: "包含多数现存的鱼类，许多成员的鳍由骨质鳍条支撑。",
  },
  lobeFinned: {
    name: "肉鳍脊椎动物",
    nameEn: "Sarcopterygii",
    summary: "现生腔棘鱼、肺鱼和四足动物都属于肉鳍支系。分支位置可用于理解鳍到肢的相关结构。",
    evidence: [
      { title: "腔棘鱼", href: "/life-science/species/coelacanth" },
      { title: "提塔利克鱼", href: "/life-science/species/tiktaalik" },
    ],
  },
  coelacanths: {
    name: "腔棘鱼支系",
    nameEn: "Actinistia",
    summary: "该支系有古老的化石记录，也有现存成员。肺鱼和四足动物共享比腔棘鱼更近的共同祖先。",
    evidence: [{ title: "腔棘鱼", href: "/life-science/species/coelacanth" }],
  },
  rhipidistia: {
    name: "肺鱼与四足支系",
    nameEn: "Rhipidistia",
    summary: "比较肺鱼、腔棘鱼与四足动物的基因组，支持肺鱼是四足动物最近的现生亲缘。",
    evidence: [
      { title: "肺鱼基因组与四足动物亲缘", href: "https://doi.org/10.1038/s41586-021-03198-8" },
    ],
  },
  lungfishes: {
    name: "肺鱼",
    nameEn: "Dipnoi",
    summary: "现生肺鱼有适用于呼吸空气的肺。它们的鳍和早期四足动物的肢可用来比较共同继承的结构。",
  },
  tetrapods: {
    name: "四足动物",
    nameEn: "Tetrapoda",
    summary: "现生分支包括两栖类和羊膜动物。较早的提塔利克鱼可用于比较头、颈、鳍与陆地支撑方式。",
    evidence: [{ title: "提塔利克鱼", href: "/life-science/species/tiktaalik" }],
  },
  amphibians: {
    name: "现生两栖类",
    nameEn: "Lissamphibia",
    summary: "包括蛙、蝾螈和蚓螈。各支系有不同的水陆生活史。",
    evidence: [{ title: "美西螈", href: "/life-science/species/axolotl" }],
  },
  amniotes: {
    name: "羊膜动物",
    nameEn: "Amniota",
    summary: "胚胎发育时具有羊膜。现生分支一边是哺乳类，另一边是包括鸟的蜥形类。",
  },
  sauropsids: {
    name: "蜥形类",
    nameEn: "Sauropsida",
    summary: "包括现生有鳞类、龟鳖、鳄和鸟，以及恐龙等灭绝支系。",
  },
  squamates: {
    name: "有鳞目",
    nameEn: "Squamata",
    summary: "蛇和多数所称的蜥蜴都属于有鳞目。这里省略了它的现生姊妹支系喙头目。",
  },
  archelosauria: {
    name: "龟鳖与主龙支系",
    nameEn: "Archelosauria",
    summary: "基因组比较支持龟鳖类与主龙类的亲缘较近。有鳞类位于另一支。",
    evidence: [{ title: "龟鳖类亲缘关系研究", href: "https://doi.org/10.1186/1741-7007-10-65" }],
  },
  turtles: {
    name: "龟鳖类",
    nameEn: "Testudines",
    summary: "龟和鳖的壳与肋骨等骨骼演化相连。分子结果给复杂形态提供了独立的亲缘证据。",
  },
  archosaurs: {
    name: "主龙类",
    nameEn: "Archosauria",
    summary: "鳄类和鸟是主龙类的现生代表，灭绝的翼龙与非鸟恐龙也在这条大分支内。",
    evidence: [{ title: "无齿翼龙", href: "/life-science/species/pteranodon" }],
  },
  crocodylians: {
    name: "鳄类",
    nameEn: "Crocodylia",
    summary: "鳄类的现生成员提供了与鸟类比较胚胎、呼吸及骨骼结构的材料。",
  },
  birds: {
    name: "现生鸟类",
    nameEn: "Aves",
    summary:
      "鸟类从兽脚类恐龙的一支演化而来。始祖鸟、孔子鸟等古鸟提供了现生鸟类共同祖先之前的形态证据。",
    evidence: [
      { title: "始祖鸟", href: "/life-science/species/archaeopteryx" },
      { title: "孔子鸟", href: "/life-science/species/confuciusornis" },
      { title: "羽毛怎样参与飞行", href: "/read/feathers-and-flight" },
    ],
  },
  mammals: {
    name: "哺乳类",
    nameEn: "Mammalia",
    summary: "现生哺乳类包括单孔类与兽类。二者在繁殖方式上有差异，都能分泌乳汁。",
  },
  monotremes: {
    name: "单孔类",
    nameEn: "Monotremata",
    summary: "鸭嘴兽和针鼹属于仍保留产卵繁殖的哺乳动物。",
    evidence: [{ title: "鸭嘴兽", href: "/life-science/species/platypus" }],
  },
  therians: {
    name: "兽类",
    nameEn: "Theria",
    summary: "现生兽类包括有袋类与胎盘类，两者以不同方式在体内支持胚胎发育。",
  },
  marsupials: {
    name: "有袋类",
    nameEn: "Marsupialia",
    summary: "多数在幼仔很小的时候分娩，随后提供长时间哺育。袋狼是已灭绝的有袋类捕食者。",
    evidence: [{ title: "袋狼", href: "/life-science/species/thylacine" }],
  },
  placentals: {
    name: "胎盘类",
    nameEn: "Placentalia",
    summary: "这一冠群包含现生的大部分哺乳动物。本图展开其中两个大支系，另有非洲兽类和异关节类等。",
    evidence: [{ title: "胎盘哺乳动物亲缘分析", href: "https://doi.org/10.1126/science.abl8189" }],
  },
  laurasiatheria: {
    name: "劳亚兽类",
    nameEn: "Laurasiatheria",
    summary: "包含翼手、食肉、奇蹄、鲸偶蹄等目。它们的体形和栖息地差异很大。",
  },
  bats: {
    name: "翼手目",
    nameEn: "Chiroptera",
    summary: "蝙蝠属于哺乳类，可以主动飞行。它们的翼由延长的手指和翼膜支撑。",
  },
  carnivorans: {
    name: "食肉目",
    nameEn: "Carnivora",
    summary: "包括猫科、犬科、熊科和鳍足类等。名称描述亲缘分组，成员的食物范围可以不同。",
  },
  perissodactyls: {
    name: "奇蹄目",
    nameEn: "Perissodactyla",
    summary: "马、貘和犀牛的近亲。始祖马等化石展示了早期马类的足趾和牙齿。",
    evidence: [{ title: "始祖马", href: "/life-science/species/hyracotherium" }],
  },
  cetartiodactyls: {
    name: "鲸偶蹄类",
    nameEn: "Cetartiodactyla",
    summary:
      "鲸属于包含河马和反刍类在内的大分支。早期鲸类的踝关节与耳骨分别留下亲缘和生活方式的证据。",
    evidence: [
      { title: "巴基鲸", href: "/life-science/species/pakicetus" },
      { title: "龙王鲸", href: "/life-science/species/basilosaurus" },
    ],
  },
  euarchontoglires: {
    name: "灵长总目",
    nameEn: "Euarchontoglires",
    summary: "包含灵长目、啮齿目和兔形目等分支。本图继续展开其中的灵长目。",
  },
  rodents: {
    name: "啮齿目",
    nameEn: "Rodentia",
    summary: "啮齿目前部有终生生长的门齿。松鼠、鼠类和河狸是不同支系。",
  },
  primates: {
    name: "灵长目",
    nameEn: "Primates",
    summary: "图中展开简鼻类和现生人猿中的代表分支。湿鼻类包含狐猴、懒猴及婴猴的近亲。",
  },
  strepsirrhines: {
    name: "湿鼻类",
    nameEn: "Strepsirrhini",
    summary: "包括狐猴以及懒猴、婴猴等。湿润的鼻部结构是这一类群的常见特征。",
  },
  haplorhines: {
    name: "简鼻类",
    nameEn: "Haplorhini",
    summary: "包括跗猴和类人猿类。牙齿、头骨与分子证据帮助研究者识别早期分支。",
  },
  tarsiers: {
    name: "跗猴类",
    nameEn: "Tarsiiformes",
    summary: "跗猴在简鼻类中与类人猿类较近。夜间活动的眼部形态记录了它们自己的适应历史。",
  },
  simians: {
    name: "类人猿类",
    nameEn: "Simiiformes",
    summary: "包含阔鼻类的美洲猴和狭鼻类。现生人类属于狭鼻类下的人猿总科。",
  },
  platyrrhines: {
    name: "阔鼻类",
    nameEn: "Platyrrhini",
    summary: "主要生活在美洲。桡指猴、卷尾猴与蜘蛛猴属于不同的分支。",
  },
  catarrhines: {
    name: "狭鼻类",
    nameEn: "Catarrhini",
    summary: "包含猴科和人猿总科，比阔鼻类共享更晚的共同祖先。",
  },
  oldWorldMonkeys: {
    name: "猴科",
    nameEn: "Cercopithecidae",
    summary: "主要分布在非洲和亚洲，包含猕猴、狒狒与多种叶猴。",
  },
  hominoids: {
    name: "人猿总科",
    nameEn: "Hominoidea",
    summary: "包含长臂猿科与人科。现生人科的成员包括猩猩、大猩猩、黑猩猩和智人。",
  },
  gibbons: {
    name: "长臂猿科",
    nameEn: "Hylobatidae",
    summary: "长臂猿科是人科的现生姐妹群。长臂与肩部结构与在林冠中移动相关。",
  },
  hominids: {
    name: "人科",
    nameEn: "Hominidae",
    summary: "人科还包括多种已经灭绝的人族支系。化石和基因数据约束的是共同祖先附近不同类型的证据。",
    evidence: [
      { title: "萨赫勒人猿", href: "/life-science/species/sahelanthropus" },
      { title: "南方古猿", href: "/life-science/species/australopithecus" },
      { title: "智人", href: "/life-science/species/homo-sapiens" },
    ],
  },
} as const satisfies Record<string, Clade>;

export type CladeId = keyof typeof CLADES;
export type PhylogenyModel = "lineage" | "classification";

export function treeSelectionHref(id: CladeId, model: PhylogenyModel = "lineage"): string {
  return `/life-science/tree?node=${encodeURIComponent(id)}${model === "classification" ? "&model=classification" : ""}#tree-chart`;
}

const DESCENDANTS: Partial<Record<CladeId, readonly CladeId[]>> = {
  luca: ["bacteria", "archaea"],
  bacteria: ["proteobacteria", "firmicutes", "cyanobacteria", "actinobacteria"],
  proteobacteria: ["alphaproteobacteria", "gammaproteobacteria"],
  archaea: ["euryarchaeota", "thermoproteota", "asgard"],
  asgard: ["lokiarchaeota", "heimdallarchaeia", "eukaryota"],
  eukaryota: ["amoebozoa", "opisthokonta", "archaeplastida"],
  opisthokonta: ["fungi", "animals"],
  fungi: ["ascomycota", "basidiomycota"],
  archaeplastida: ["rhodophyta", "glaucophyta", "greenPlants"],
  greenPlants: ["landPlants"],
  landPlants: ["bryophytes", "vascularPlants"],
  vascularPlants: ["lycophytes", "euphyllophytes"],
  euphyllophytes: ["ferns", "seedPlants"],
  seedPlants: ["gymnosperms", "angiosperms"],
  animals: ["porifera", "ctenophora", "cnidaria", "bilateria"],
  bilateria: ["protostomes", "ambulacraria", "chordates"],
  protostomes: ["ecdysozoa", "spiralia"],
  ecdysozoa: ["arthropods", "nematodes"],
  spiralia: ["molluscs", "annelids"],
  chordates: ["vertebrates"],
  vertebrates: ["cyclostomes", "jawedVertebrates"],
  jawedVertebrates: ["cartilaginousFishes", "bonyVertebrates"],
  bonyVertebrates: ["rayFinned", "lobeFinned"],
  lobeFinned: ["coelacanths", "rhipidistia"],
  rhipidistia: ["lungfishes", "tetrapods"],
  tetrapods: ["amphibians", "amniotes"],
  amniotes: ["mammals", "sauropsids"],
  sauropsids: ["squamates", "archelosauria"],
  archelosauria: ["turtles", "archosaurs"],
  archosaurs: ["crocodylians", "birds"],
  mammals: ["monotremes", "therians"],
  therians: ["marsupials", "placentals"],
  placentals: ["euarchontoglires", "laurasiatheria"],
  laurasiatheria: ["bats", "carnivorans", "perissodactyls", "cetartiodactyls"],
  euarchontoglires: ["rodents", "primates"],
  primates: ["strepsirrhines", "haplorhines"],
  haplorhines: ["tarsiers", "simians"],
  simians: ["platyrrhines", "catarrhines"],
  catarrhines: ["oldWorldMonkeys", "hominoids"],
  hominoids: ["gibbons", "hominids"],
};

const CLASSIFICATION: Partial<Record<CladeId, readonly CladeId[]>> = {
  luca: ["bacteria", "archaea", "eukaryota"],
  asgard: ["lokiarchaeota", "heimdallarchaeia"],
};

export type PhylogenyNode = Clade & {
  id: CladeId;
  color: string;
  parent: CladeId | null;
  children: readonly CladeId[];
};

export function getPhylogeny(model: PhylogenyModel): ReadonlyMap<CladeId, PhylogenyNode> {
  const nodes = new Map<CladeId, PhylogenyNode>();

  function visit(id: CladeId, parent: CladeId | null, inheritedColor: string) {
    const clade: Clade = CLADES[id];
    const children =
      (model === "classification" ? CLASSIFICATION[id] : undefined) ?? DESCENDANTS[id] ?? [];
    const color = clade.color ?? inheritedColor;
    nodes.set(id, { ...clade, id, parent, children, color });
    for (const child of children) visit(child, id, color);
  }

  visit("luca", null, "#a5a4a0");
  return nodes;
}

export function cladePath(
  nodes: ReadonlyMap<CladeId, PhylogenyNode>,
  id: CladeId
): PhylogenyNode[] {
  const path = [];
  let node = nodes.get(id);
  while (node) {
    path.push(node);
    node = node.parent ? nodes.get(node.parent) : undefined;
  }
  return path.reverse();
}
