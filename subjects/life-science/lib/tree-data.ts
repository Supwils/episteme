import type { DeepReadingProps } from "../components/DeepReading";
import { PHYLOGENETIC_COLORS } from "./constants";

export type DomainPhylum = {
  name: string;
  nameEn: string;
  description: string;
  representativeSpeciesIds: string[];
};

export type DomainData = {
  id: "bacteria" | "archaea" | "eukaryota";
  name: string;
  nameEn: string;
  description: string;
  accent: string;
  characteristics: string[];
  keyPhyla: DomainPhylum[];
  representativeSpeciesIds: string[];
  evolutionarySignificance: string;
  deepReading: DeepReadingProps;
};

const DOMAINS: DomainData[] = [
  {
    id: "bacteria",
    name: "细菌域",
    nameEn: "Bacteria",
    description:
      "细菌广布在土壤、水体和其他生物体内。不同支系能通过光能、无机反应或有机物获取能量。",
    accent: PHYLOGENETIC_COLORS.bacteria,
    characteristics: [
      "遗传物质位于细胞内的拟核区域。细胞的结构和组分随类群而异。",
      "许多支系的细胞壁含肽聚糖，可为细胞提供机械支撑。",
      "有些参与分解与物质循环，也有些与动植物形成长期的共生联系。",
    ],
    keyPhyla: [
      {
        name: "变形菌门",
        nameEn: "Pseudomonadota",
        description: "也称 Proteobacteria。线粒体的祖先来自与 α-变形菌有关的一支。",
        representativeSpeciesIds: [],
      },
      {
        name: "厚壁菌门",
        nameEn: "Bacillota",
        description: "也称 Firmicutes。乳酸菌以及能形成内生孢子的许多细菌都在这一门内。",
        representativeSpeciesIds: [],
      },
      {
        name: "蓝细菌",
        nameEn: "Cyanobacteria",
        description: "用光能驱动氧气释放。部分细胞化石保留了参与光合作用的类囊体。",
        representativeSpeciesIds: ["cyanobacteria"],
      },
      {
        name: "放线菌门",
        nameEn: "Actinomycetota",
        description: "许多成员生活在土壤中，参与有机物分解，也有支系与植物根系共生。",
        representativeSpeciesIds: [],
      },
    ],
    representativeSpeciesIds: ["cyanobacteria", "deinococcus"],
    evolutionarySignificance:
      "蓝细菌相关谱系提供了持续的生物氧来源。另一支细菌参与真核细胞内共生，留下了我们的线粒体。岩层、细胞结构和基因亲缘分别提供了不同证据。",
    deepReading: {
      introduction:
        "比较细菌与古菌时，研究者可以从核糖体 RNA 和膜成分入手。细胞外形近似的微生物，其基础分子构造仍可能显示不同的祖先关系。",
      sections: [
        {
          title: "从膜到环境",
          content: [
            "澳大利亚约 17.5 亿年前的一些微体化石保留了成组的内部薄膜，研究解释为蓝细菌的类囊体。更早的积氧记录来自大气与沉积物的地球化学变化。",
            "两组证据的年代不同，分别标定了化石里可辨认的生产者和地球环境受到产氧活动影响的阶段。",
          ],
        },
      ],
      citations: [
        {
          id: "woese-fox-1977",
          authors: "Woese, C.R. & Fox, G.E.",
          year: 1977,
          title: "Phylogenetic structure of the prokaryotic domain: The primary kingdoms",
          journal: "Proceedings of the National Academy of Sciences",
          doi: "10.1073/pnas.74.11.5088",
        },
        {
          id: "demoulin-2024",
          authors: "Demoulin, C.F. et al.",
          year: 2024,
          title: "Oldest thylakoids in fossil cells directly evidence oxygenic photosynthesis",
          journal: "Nature",
          doi: "10.1038/s41586-023-06896-7",
        },
      ],
    },
  },
  {
    id: "archaea",
    name: "古菌域",
    nameEn: "Archaea",
    description:
      "古菌生活在海洋、土壤、沉积物和其他生物体内。一部分支系能适应热泉、高盐等特殊环境。",
    accent: PHYLOGENETIC_COLORS.archaea,
    characteristics: [
      "典型古菌细胞膜以醚键连接脂质的疏水部分与甘油骨架。",
      "部分转录与翻译机制和真核生物的相应机制有可辨认的同源关系。",
      "产甲烷及其他代谢途径分布在不同支系，参与沉积物和水体中的物质循环。",
    ],
    keyPhyla: [
      {
        name: "广古菌支系",
        nameEn: "Euryarchaeota",
        description: "传统分类中包含多支产甲烷和嗜盐古菌。不同基因组分类对其范围有所调整。",
        representativeSpeciesIds: [],
      },
      {
        name: "泉古菌相关支系",
        nameEn: "Thermoproteota",
        description: "包含一些嗜热类群。相关谱系的栖息地并不限于高温环境。",
        representativeSpeciesIds: [],
      },
      {
        name: "阿斯加德古菌",
        nameEn: "Asgard archaea",
        description: "其中的部分支系与真核宿主亲缘很近。洛基古菌和海姆达尔古菌是早期被辨认的代表。",
        representativeSpeciesIds: [],
      },
    ],
    representativeSpeciesIds: [],
    evolutionarySignificance:
      "1977 年的核糖体序列比较揭示古菌与细菌的区别。1990 年的三域分类正式给出三个域名。后来的多基因研究把真核宿主与阿斯加德相关古菌联系起来。",
    deepReading: {
      introduction:
        "研究者从海底沉积物等样本中辨认古菌基因组，再比较来自不同支系的同源基因，以约束真核宿主的位置。",
      sections: [
        {
          title: "阿斯加德古菌与真核宿主",
          content: [
            "有的研究把真核宿主放在海姆达尔古菌内部的一个分支旁，另有研究把分歧放在海姆达尔支系之外、仍与阿斯加德密切相连的位置。新增样本和选择哪些基因都会影响树的局部排列。",
            "细菌起源的线粒体提供了另一段祖先历史。图上的宿主分支提供亲缘位置，共生证据帮助解释为何真核细胞有多种来源的基因。",
          ],
        },
      ],
      citations: [
        {
          id: "woese-1990",
          authors: "Woese, C.R., Kandler, O. & Wheelis, M.L.",
          year: 1990,
          title:
            "Towards a natural system of organisms: proposal for the domains Archaea, Bacteria, and Eucarya",
          journal: "Proceedings of the National Academy of Sciences",
          doi: "10.1073/pnas.87.12.4576",
        },
        {
          id: "eme-2023",
          authors: "Eme, L. et al.",
          year: 2023,
          title: "Inference and reconstruction of the heimdallarchaeial ancestry of eukaryotes",
          journal: "Nature",
          doi: "10.1038/s41586-023-06186-2",
        },
        {
          id: "asgard-2025",
          authors: "Zhang, J. et al.",
          year: 2025,
          title: "Deep origin of eukaryotes outside Heimdallarchaeia within Asgardarchaeota",
          journal: "Nature",
          doi: "10.1038/s41586-025-08955-7",
        },
      ],
    },
  },
  {
    id: "eukaryota",
    name: "真核生物域",
    nameEn: "Eukarya",
    description:
      "真核细胞具有细胞核和多种膜性结构。真核生物既包括单细胞支系，也包括动物、植物、真菌等多细胞支系。",
    accent: PHYLOGENETIC_COLORS.eukaryota,
    characteristics: [
      "细胞核将基因组与细胞质分隔开来。",
      "细胞器和细胞骨架参与运输、分裂、摄食等过程。",
      "不同支系分别演化出了复杂的多细胞组织。",
    ],
    keyPhyla: [
      {
        name: "变形虫总群",
        nameEn: "Amoebozoa",
        description: "包括多种变形虫和黏菌，可见从单细胞运动到细胞聚集的多种方式。",
        representativeSpeciesIds: ["slime-mould"],
      },
      {
        name: "真菌",
        nameEn: "Fungi",
        description: "和动物同属后鞭毛生物。许多真菌通过菌丝扩展并吸收周围的养分。",
        representativeSpeciesIds: ["honey-fungus"],
      },
      {
        name: "原始质体生物",
        nameEn: "Archaeplastida",
        description: "红藻、绿植物和灰胞藻的质体与古老的蓝细菌共生有关。",
        representativeSpeciesIds: ["bangiomorpha", "archaeopteris"],
      },
      {
        name: "动物",
        nameEn: "Animalia",
        description: "包含滤食的海绵、拥有刺细胞的刺胞动物，以及众多两侧对称的分支。",
        representativeSpeciesIds: ["trilobite", "haikouichthys"],
      },
    ],
    representativeSpeciesIds: ["bangiomorpha", "honey-fungus", "haikouichthys"],
    evolutionarySignificance:
      "真核细胞的谱系历史同时包含古菌宿主与细菌内共生者。后来的初级质体起源于另一场涉及蓝细菌的内共生。不同谱系随后独立形成了多细胞结构。",
    deepReading: {
      introduction:
        "线粒体和细胞核中的许多序列保留了形成真核细胞的历史。把这些基因分别建树，有助于辨认它们可能来自不同的祖先。",
      sections: [
        {
          title: "细胞结构出现的次序",
          content: [
            "好些与骨架和膜运输有关的真核基因，在阿斯加德古菌中能找到同源序列。2026 年的基因复制定年研究提出，宿主中的部分基因家族在线粒体形成之前已扩展。",
            "一个基因家族可以比它今天承担的具体细胞功能更古老。观察外形、细胞结构和基因扩展，要分别考虑每项证据的时间约束。",
          ],
        },
      ],
      citations: [
        {
          id: "sagan-1967",
          authors: "Sagan, L. (Lynn Margulis)",
          year: 1967,
          title: "On the origin of mitosing cells",
          journal: "Journal of Theoretical Biology",
          doi: "10.1016/0022-5193(67)90072-9",
        },
        {
          id: "kay-2026",
          authors: "Kay, C.J. et al.",
          year: 2026,
          title: "Dated gene duplications elucidate the evolutionary assembly of eukaryotes",
          journal: "Nature",
          doi: "10.1038/s41586-025-09808-z",
        },
      ],
    },
  },
];

export function getAllDomains(): DomainData[] {
  return DOMAINS;
}

export function getDomainById(id: string): DomainData | undefined {
  return DOMAINS.find((domain) => domain.id === id);
}
