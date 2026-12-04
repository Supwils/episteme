import type { DeepReadingProps } from "../components/DeepReading";
import { homoSapiensReading } from "./human-origins";

const DEEP_READING_DATA: Record<string, DeepReadingProps> = {
  trilobite: {
    introduction:
      "三叶虫是古生代海洋中最具代表性的节肢动物之一，从寒武纪早期出现到二叠纪末期灭绝，生存了近3亿年。它们的化石在全球各地被发现，是古生物学研究中最重要的模式生物之一。",
    sections: [
      {
        title: "形态与适应",
        content: [
          "三叶虫的身体分为头甲、胸甲和尾甲三部分，这也是其名称的由来。它们拥有复杂的复眼结构，由方解石晶体组成，是已知最早的视觉系统之一。不同种类的三叶虫眼睛结构差异巨大，反映了它们对不同光照环境的适应。",
          "三叶虫的外骨骼由几丁质和碳酸钙组成，能够在生长过程中蜕皮。这种外骨骼不仅提供了保护，还为肌肉提供了附着点，使它们能够在海底灵活移动。",
        ],
      },
      {
        title: "生态角色与多样性",
        content: [
          "三叶虫占据了多种生态位，从滤食者到掠食者，从浅海到深海都有分布。寒武纪时期，三叶虫是海洋中数量最丰富的大型生物之一，与奥陶纪的鹦鹉螺、志留纪的板足鲎共同构成了古生代海洋生态系统的基石。",
          "全球已发现超过20,000种三叶虫化石，它们的多样性变化与古生代的海平面升降、氧气含量变化和大灭绝事件密切相关。",
        ],
      },
    ],
    citations: [
      {
        id: "fortey-1990",
        authors: "Fortey, R.A.",
        year: 1990,
        title: "Trilobites",
        journal: "Natural History",
      },
      {
        id: "clarkson-1998",
        authors: "Clarkson, E.N.K.",
        year: 1998,
        title: "Invertebrate Palaeontology and Evolution",
        journal: "Chapman & Hall",
      },
      {
        id: "paterson-2011",
        authors: "Paterson, J.R. et al.",
        year: 2011,
        title: "Acute vision in the giant Cambrian predator Anomalocaris",
        journal: "Nature",
        doi: "10.1038/nature10216",
      },
    ],
  },
  "homo-sapiens": homoSapiensReading,
  megalodon: {
    introduction:
      "巨齿鲨是地球历史上最大的掠食性鲨鱼，生活在约2300万到360万年前。它的体型可达18米，咬合力估计超过10吨，是海洋生态系统中的顶级掠食者。",
    sections: [
      {
        title: "形态与捕食策略",
        content: [
          "巨齿鲨的身体构造极为强大，拥有厚实的锥形牙齿和巨大的颚部。其牙齿化石长度可达18厘米，边缘呈锯齿状，适合撕裂大型猎物的肉和骨骼。",
          "古生物学家通过牙齿形态和体型比例推断，巨齿鲨的咬合力是已知动物中最强的，能够轻易咬碎鲸鱼的肋骨。这种强大的捕食能力使它成为新生代海洋食物链的顶端。",
        ],
      },
      {
        title: "灭绝原因",
        content: [
          "巨齿鲨的灭绝与全球海水温度下降、鲸鱼迁徙模式改变以及大白鲨等新兴掠食者的竞争有关。约360万年前，巨齿鲨从化石记录中消失。",
          "最近的研究表明，巨齿鲨的灭绝可能与海洋生态系统的大规模重组有关。气候变化导致猎物分布改变，而巨齿鲨的巨大体型在能量获取效率上变得不再有利。",
        ],
      },
    ],
    citations: [
      {
        id: "pimiento-2016",
        authors: "Pimiento, C. & Clements, C.F.",
        year: 2016,
        title: "The Geographical Distribution of the Giant Shark Otodus megalodon",
        journal: "PLOS ONE",
        doi: "10.1371/journal.pone.0151012",
      },
      {
        id: "gottfried-1996",
        authors: "Gottfried, M.D. et al.",
        year: 1996,
        title: "Size, Skeletal Anatomy, and Growth of the Giant Shark Carcharocles megalodon",
        journal: "Great White Sharks: The Biology of Carcharodon carcharias",
      },
    ],
  },
  dunkleosteus: {
    introduction:
      "邓氏鱼是泥盆纪晚期（约3.6亿年前）海洋中的顶级掠食者，属于已灭绝的盾皮鱼类（Placodermi）。它的头部和胸部覆盖着厚重的骨质甲胄，是有颌脊椎动物早期演化中令人印象深刻的代表。",
    sections: [
      {
        title: "颌部与捕食方式",
        content: [
          "邓氏鱼没有真正的牙齿，取而代之的是颌骨边缘自我磨锐的骨质刃板（self-sharpening bony blades）。两片刃板像剪刀般咬合，足以剪断甲胄猎物。它还拥有四连杆机构（four-bar linkage）式的颌部，能在极短时间内张口，产生强大的吸力捕食。",
          "对其颌部力学的生物力学建模显示，邓氏鱼的咬合力在前端尖端可达数千牛顿，位列已知鱼类中最强之列（Anderson & Westneat, 2007），使其能够捕食包括其他盾皮鱼在内的带甲猎物。",
        ],
      },
      {
        title: "体型之争与灭绝",
        content: [
          "长期以来，邓氏鱼（Dunkleosteus terrelli）的体长估计高达6–10米，但这些数字基于头甲与全长的简单外推。2023年的一项研究改用现生鱼类的眼眶–体长关系重新估算，认为其体长更可能在约3.4米左右——仍是当时的庞然大物，但远小于早期想象（Engelman, 2023）。",
          "盾皮鱼类在泥盆纪末大灭绝（Hangenberg 事件）中全军覆没。它们曾是泥盆纪「鱼类时代」的霸主，却未能跨入石炭纪，生态位最终由软骨鱼类和硬骨鱼类接替。",
        ],
      },
    ],
    citations: [
      {
        id: "anderson-westneat-2007",
        authors: "Anderson, P.S.L. & Westneat, M.W.",
        year: 2007,
        title: "Feeding mechanics and bite force modelling of the skull of Dunkleosteus terrelli",
        journal: "Biology Letters",
        doi: "10.1098/rsbl.2006.0569",
      },
      {
        id: "engelman-2023",
        authors: "Engelman, R.K.",
        year: 2023,
        title:
          "A Devonian Fish Tale: A New Method of Body Length Estimation Suggests Much Smaller Sizes for Dunkleosteus terrelli",
        journal: "Diversity",
        doi: "10.3390/d15030318",
      },
    ],
  },
  tyrannosaurus: {
    introduction:
      "霸王龙（Tyrannosaurus rex）生活在白垩纪末期（约6800万–6600万年前）的北美洲，是有史以来最强大的陆生掠食者之一。它在恐龙时代的最后篇章中称霸，直到希克苏鲁伯撞击引发的大灭绝。",
    sections: [
      {
        title: "咬合力与捕食",
        content: [
          "霸王龙拥有粗壮的颅骨和锥形巨齿，咬合力估计高达约35,000–57,000牛顿，是已知陆生动物中最强的之一（Bates & Falkingham, 2012）。它能咬穿骨骼——粪化石中发现的碎骨证实了这一点。其双眼朝前，具备良好的立体视觉与深度感知。",
          "关于霸王龙是纯粹的掠食者还是食腐者曾有长期争论。当前共识认为它是机会主义的顶级掠食者：既主动捕猎，也不放过腐肉。愈合的咬痕化石表明它确实攻击活体猎物。",
        ],
      },
      {
        title: "生长、皮肤与羽毛之争",
        content: [
          "骨组织学研究显示，霸王龙在青少年期经历爆发式生长，每年可增重数百公斤，约20岁达到成体。它的成长曲线呈现典型的「青春期猛长」模式。",
          "尽管许多较小的暴龙类亲属披有原始羽毛，但2017年对霸王龙皮肤印痕的研究发现其体表大部分覆盖鳞片而非羽毛（Bell et al., 2017）——巨大的体型可能使散热比保温更重要，从而抑制了羽毛覆盖。",
        ],
      },
    ],
    citations: [
      {
        id: "bates-falkingham-2012",
        authors: "Bates, K.T. & Falkingham, P.L.",
        year: 2012,
        title: "Estimating maximum bite performance in Tyrannosaurus rex using multi-body dynamics",
        journal: "Biology Letters",
        doi: "10.1098/rsbl.2012.0056",
      },
      {
        id: "bell-2017",
        authors: "Bell, P.R. et al.",
        year: 2017,
        title:
          "Tyrannosauroid integument reveals conflicting patterns of gigantism and feather evolution",
        journal: "Biology Letters",
        doi: "10.1098/rsbl.2017.0092",
      },
    ],
  },
  smilodon: {
    introduction:
      "剑齿虎（Smilodon）是更新世（约250万–1万年前）美洲的标志性掠食者。它并非现代虎的近亲，而是猫科中已灭绝的剑齿虎亚科代表，以一对长达约18厘米的上犬齿闻名。",
    sections: [
      {
        title: "剑齿的用法与咬杀机制",
        content: [
          "剑齿虎的长犬齿侧向脆弱，无法承受挣扎猎物的扭力，因此它不能像现代大猫那样直接锁喉绞杀。生物力学研究表明，它先用异常粗壮的前肢将猎物按倒固定，再以精准的「剪切式咬杀」（canine shear-bite）切开猎物喉部的软组织，造成快速失血（McHenry et al., 2007）。",
          "与体型相近的狮子相比，剑齿虎的咬合力其实较弱——它的杀伤力来自犬齿的切割与前肢的制服力，而非颌部力量。这是一套高度特化、却也限制了猎物范围的捕食策略。",
        ],
      },
      {
        title: "社会行为与灭绝",
        content: [
          "美国洛杉矶拉布雷亚沥青坑（La Brea Tar Pits）出土了大量剑齿虎化石，许多个体带有愈合的重伤——这被一些学者解读为群体成员相互照料、剑齿虎可能营群居生活的证据（Carbone et al., 2009），但这一解释仍有争议。",
          "约1万年前，剑齿虎随更新世末大型动物群（megafauna）一同灭绝。气候剧变与大型猎物消失，叠加人类扩张的影响，被认为是其灭绝的主要原因——高度特化的捕食方式让它难以适应猎物结构的骤变。",
        ],
      },
    ],
    citations: [
      {
        id: "mchenry-2007",
        authors: "McHenry, C.R. et al.",
        year: 2007,
        title:
          "Supermodeled sabercat, predatory behavior in Smilodon fatalis revealed by high-resolution 3D computer simulation",
        journal: "PNAS",
        doi: "10.1073/pnas.0706086104",
      },
      {
        id: "carbone-2009",
        authors: "Carbone, C. et al.",
        year: 2009,
        title:
          "Parallels between playbacks and Pleistocene tar seeps suggest sociality in an extinct sabretooth cat, Smilodon",
        journal: "Biology Letters",
        doi: "10.1098/rsbl.2008.0526",
      },
    ],
  },
};

export function getDeepReading(speciesId: string): DeepReadingProps | undefined {
  return DEEP_READING_DATA[speciesId];
}
