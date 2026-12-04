import type { DeepReadingProps } from "../components/DeepReading";

export const humanOriginsSources = {
  jebelIrhoudFossils: {
    id: "hublin-2017",
    authors: "Hublin, J.-J. et al.",
    year: 2017,
    title: "New fossils from Jebel Irhoud, Morocco and the pan-African origin of Homo sapiens",
    journal: "Nature",
    doi: "10.1038/nature22336",
  },
  jebelIrhoudDate: {
    id: "richter-2017",
    authors: "Richter, D. et al.",
    year: 2017,
    title:
      "The age of the hominin fossils from Jebel Irhoud, Morocco, and the origins of the Middle Stone Age",
    journal: "Nature",
    doi: "10.1038/nature22335",
  },
  bizmouneShells: {
    id: "sehasseh-2021",
    authors: "Sehasseh, E. M. et al.",
    year: 2021,
    title: "Early Middle Stone Age personal ornaments from Bizmoune Cave, Essaouira, Morocco",
    journal: "Science Advances",
    doi: "10.1126/sciadv.abi8620",
  },
  misliyaJaw: {
    id: "hershkovitz-2018",
    authors: "Hershkovitz, I. et al.",
    year: 2018,
    title: "The earliest modern humans outside Africa",
    journal: "Science",
    doi: "10.1126/science.aap8369",
  },
  neanderthalGeneFlow: {
    id: "iasi-2024",
    authors: "Iasi, L. N. M. et al.",
    year: 2024,
    title:
      "Neanderthal ancestry through time: Insights from genomes of ancient and present-day humans",
    journal: "Science",
    doi: "10.1126/science.adq3010",
  },
};

export const homoSapiensReading: DeepReadingProps = {
  introduction:
    "在摩洛哥杰贝尔伊罗，早期智人的脸已经接近今天的人，脑颅却仍然较长。遗址记录了人类演化的一组性状和一个可以测量的年代。研究人类的起源，还要把这些骨骼与其他遗址的器物和不同年代的基因组分别比较。",
  sections: [
    {
      title: "头骨与伴生燧石",
      content: [
        "2017 年发表的研究把新的面骨、下颌等标本与早年发掘的头骨一起比较。部分面部和牙齿形态落在智人的变化范围内，脑颅仍保留较长、较低的轮廓。骨骼的各个部位留下了形态逐步改变的证据。",
        "同层的燧石在古人类用火时受热，先前积累的热释光信号随之重置。测量之后重新积累的信号，研究团队得到 31.5 ± 3.4 万年的加权年龄。方法测量的是燧石的受热年代，化石年代还依赖两者在地层中的关联。",
      ],
    },
    {
      title: "珠饰与早期扩散",
      content: [
        "摩洛哥比兹穆恩洞穴出土了穿孔海螺壳，其中一部分至少有 14.2 万年历史。研究者从孔口以及壳体表面的磨损，推断这些贝壳可能曾被穿系使用；器物本身无法为语言断代。",
        "地中海东岸米斯利亚洞穴的上颌骨被归入智人，相关测年约为 19.4 万至 17.7 万年前。这处化石说明，当代许多非洲以外人群的祖先大规模扩散之前，已有早期智人到达西亚。",
      ],
    },
    {
      title: "基因组中的相遇",
      content: [
        "用不同时期的基因组比较尼安德特人片段时，研究者观察到这些片段会随世代重组而变化。一项 2024 年的分析将大部分共享的尼安德特人基因流估计在距今约 5.05 万至 4.35 万年间。",
        "上颌化石和遗传片段回答不同的问题。化石支持某时某地已有智人，基因组则能检验哪些群体的祖先实际发生过基因交流。把两种记录并读，才能分开早期到访、种群延续和后来的扩散。",
      ],
    },
  ],
  citations: Object.values(humanOriginsSources),
};
