import type { DomainId } from "@/lib/domain-identity";

export function domainHomeCoverId(domain: DomainId) {
  return `subject-home-${domain}`;
}

type DomainHomeCover = {
  alt: string;
  label: string;
  href: string;
  layout: "panorama" | "folio" | "study";
};

export const DOMAIN_HOME_COVERS: Record<DomainId, DomainHomeCover> = {
  "universe-physics": {
    layout: "panorama",
    alt: "浅水中的两个波源激起圆形波纹，波纹在中央重叠。",
    label: "两圈波纹相遇时会发生什么？",
    href: "/universe-physics/knowledge-base/光学--interference-and-diffraction",
  },
  cosmology: {
    layout: "panorama",
    alt: "一团金色星系周围出现弯曲的蓝色弧光，远处散布更微弱的星系。",
    label: "星系的引力怎样弯折远处的光？",
    href: "/cosmology/knowledge-base/引力透镜",
  },
  "earth-science": {
    layout: "panorama",
    alt: "浅灰和赭色的层状岩石向上拱起，褶皱在坡面的剖面上清晰可见。",
    label: "海底沉积的灰岩怎么到了珠峰？",
    href: "/earth-science/processes/orogeny-mountain-building",
  },
  chemistry: {
    layout: "study",
    alt: "深蓝背景下的一块透明晶体，光沿着几处棱边亮起。",
    label: "为什么衍射斑点能告诉我们晶体的结构？",
    href: "/chemistry/methods/x-ray-crystallography",
  },
  "life-science": {
    layout: "study",
    alt: "林下的一枚幼嫩蕨叶还卷成螺旋，后面的几枚叶片已向外展开。",
    label: "最早的陆生植物靠什么在陆地上站稳？",
    href: "/life-science/timeline/plant-landing",
  },
  medicine: {
    layout: "folio",
    alt: "窗光照在一杯自来水和几张空白记录纸上。",
    label: "弗林特的水样和血样指向了什么？",
    href: "/medicine/public-health/how-flint-water-and-blood-records-converged",
  },
  psychology: {
    layout: "study",
    alt: "木条组成的立方体立在桌上，灯光投下了棱边的影子。",
    label: "眼睛收到的信号和我们看到的形状一样吗？",
    href: "/psychology/phenomena/perception-physiology",
  },
  linguistics: {
    layout: "folio",
    alt: "扬声器旁，两条纸上的波形在起伏和疏密上各不相同。",
    label: "声音一直在变，听者怎么认出同一个音？",
    href: "/linguistics/sounds-and-signs/phonemes-and-sound-systems",
  },
  education: {
    layout: "folio",
    alt: "几张描图纸叠放在一起，上面是一座拱门逐步成形的铅笔草图。",
    label: "学生做了一半的作业，能告诉老师什么？",
    href: "/education/assessment-and-equity/formative-assessment-in-use",
  },
  sociology: {
    layout: "panorama",
    alt: "夜色中的公寓楼里，几扇亮着的窗让人看见聊天、读书和晾晒衣物。",
    label: "一个人能从身边的关系获得什么？",
    href: "/sociology/concepts/social-capital",
  },
  economics: {
    layout: "panorama",
    alt: "室内集市的两侧摆着深浅各异的蔬果，人们从中间的通道经过。",
    label: "同一座市场里的价格是怎么形成的？",
    href: "/economics/concepts/price-formation",
  },
  "political-science": {
    layout: "panorama",
    alt: "从高处俯视弧形议场，几位与会者在绿色座席之间交谈。",
    label: "为什么一张议会选票能同时撤换和选出总理？",
    href: "/political-science/institutions/germany-1982-constructive-no-confidence",
  },
  law: {
    layout: "study",
    alt: "窗光照过两册布面卷宗和旁边的一页插纸。",
    label: "以前的判决在什么时候约束现在的法官？",
    href: "/law/legal-traditions/stare-decisis",
  },
  "human-history": {
    layout: "folio",
    alt: "几张折叠的旧地图铺在档案桌上，一块小陶片放在纸边。",
    label: "沉船上的一只碗能帮助确定哪一个日期？",
    href: "/human-history/source-analyses/belitung-shipwreck-dated-bowl",
  },
  religion: {
    layout: "panorama",
    alt: "日光穿过几何木格，将一片明暗交错的光投向石地。",
    label: "同一个地方怎样成为圣地？",
    href: "/religion/religion-and-society/pilgrimage-and-sacred-space",
  },
  anthropology: {
    layout: "folio",
    alt: "考古探方的土壁露出多层沉积，一块陶片仍留在原有的位置。",
    label: "考古为什么要记录一片陶器周围的土？",
    href: "/anthropology/prehistory-and-archaeology/stratigraphy-and-context",
  },
  philosophy: {
    layout: "folio",
    alt: "两张空椅子彼此相对，两道窗光在安静的房间里交会。",
    label: "孔子与苏格拉底会怎样引导一场对话？",
    href: "/philosophy/dialogues/confucius-socrates",
  },
  arts: {
    layout: "panorama",
    alt: "画廊中一件泥塑立在矮台上，侧光在墙上投下另一道轮廓。",
    label: "光和位置一变，我们怎样认出同一件作品？",
    href: "/arts/foundations/seeing-and-perception",
  },
  literature: {
    layout: "folio",
    alt: "摊开的书页中升起一片靛蓝色的想象海岸，岸边有一点灯光。",
    label: "换一个叙述视角，读者眼前的世界会怎么变？",
    href: "/literature/narrative-basics/narrative-point-of-view",
  },
  mathematics: {
    layout: "study",
    alt: "蓝、灰、米白的几块纸片沿着直边拼在一起，形成一幅几何构图。",
    label: "把几片图形移一移，为什么能证明勾股关系？",
    href: "/mathematics/theorems/pythagorean-theorem",
  },
  "computer-science": {
    layout: "study",
    alt: "一排发光的小方块紧挨着铺在下方轨道上，上方另一条轨道弯向远处。",
    label: "取同样多的数据，为什么有时会慢很多？",
    href: "/computer-science/cache-locality-lab",
  },
  engineering: {
    layout: "folio",
    alt: "一座木制桥梁模型架在两端支座上，重块压在三角桁架上方。",
    label: "桥面承受的重量最后传到哪里？",
    href: "/engineering/civil/bridges",
  },
};
