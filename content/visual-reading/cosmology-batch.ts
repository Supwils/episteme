import type { ArticlePlate } from "./types";

export const cosmologyBatch = [
  {
    path: "/cosmology/knowledge-base/太阳系--planetary-moons",
    title: "喷流全叠在一张照片里，怎样找出它们从哪儿喷出？",
    instruction: "读卡西尼原照片的亮束，再用来自不同方向的重复观测理解定位结果。",
    kind: "原始数据",
    sources: [
      {
        label: "NASA 卡西尼原图 PIA11688 · 图注与整套南极成像调查",
        href: "https://science.nasa.gov/photojournal/bursting-at-the-seams-the-geyser-basin-of-enceladus/",
      },
    ],
    steps: [
      {
        title: "沿明亮地平线找细长光束",
        text: "相机把沿视线的散射光记在同一平面。几条看似从同一点升起的亮束，可能在照片前后不同深度。",
        media: {
          type: "image",
          id: "cosmology-cassini-enceladus-jets",
          alt: "卡西尼观察的土卫二南极地平线上升起多股窄喷流，部分互相重叠。",
        },
      },
      {
        title: "换角度交会，再数有几束能复原",
        text: "整套调查找到 101 个喷流，其中 100 个可追到四条裂隙，98 个的三维几何得到复原。每个数字对应一种可从图像得到的结论。",
        media: {
          type: "pairs",
          items: [
            { label: "辨认", value: "101 个喷流" },
            { label: "找到裂隙位置", value: "100 个" },
            { label: "得到三维几何", value: "98 个" },
          ],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/太阳系--asteroid-belt",
    title: "两个撞击坑叠在一起，谁的坑缘被截断了？",
    instruction: "沿黎明号灶神星地形图中的白线看交界处。颜色代表测算高程。",
    kind: "原始数据",
    sources: [
      {
        label: "NASA 黎明号原图 PIA15665 · 灶神星南极两撞击盆地",
        href: "https://science.nasa.gov/photojournal/south-polar-impacts/",
      },
    ],
    steps: [
      {
        title: "沿两道白线走到交会处",
        text: "看较年轻的 Rheasilvia 坑缘怎样切过 Veneneia。旧坑还有可追踪的圆弧，一部分已经被第二次撞击覆盖。",
        media: {
          type: "image",
          id: "cosmology-dawn-vesta-overlapping-basins",
          alt: "灶神星南极高程图，用白线标出较新的 Rheasilvia 覆盖部分旧 Veneneia。",
        },
      },
      {
        title: "把先后顺序与年份估计分开",
        text: "坑缘相交直接支持 Veneneia 先出现。给出约多少年前，还要统计后来落在各坑表面的较小撞击坑并使用年代模型。",
        media: {
          type: "pairs",
          items: [
            { label: "相对先后", value: "旧坑的边缘被新坑切断" },
            { label: "绝对年代", value: "小坑统计加撞击年代模型" },
          ],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/太阳系--juno-gravity-and-jupiter-deep-winds",
    title: "朱诺号没有钻进云层，怎样探到向下延伸的木星风？",
    instruction: "一条证据链从云顶照片出发，另一条从飞船的无线电信号出发。",
    kind: "机制示意",
    sources: [
      {
        label: "NASA/JPL · 朱诺号 2018 年木星重力和喷流深度结果",
        href: "https://www.jpl.nasa.gov/news/nasa-juno-finds-jupiters-jet-streams-are-unearthly/",
      },
      { label: "Kaspi 等 · 木星喷流深度的原研究", href: "https://doi.org/10.1038/nature25793" },
    ],
    steps: [
      {
        title: "把云顶可见量与飞船可测量并排",
        text: "移动的云纹给出云顶风，射电频率的小偏移则显示飞船加减速。飞船的加减速可用来求木星不完全南北对称的引力。",
        media: {
          type: "pairs",
          items: [
            { label: "照片序列", value: "跟踪云纹，估计表面风速" },
            { label: "多普勒跟踪", value: "测飞船运动，反演引力分布" },
          ],
        },
      },
      {
        title: "试不同的深度，比较哪条预测吻合",
        text: "模型把云顶风向下延伸，并让速度随深度衰减。延伸约 3000 千米的流动能较好解释观测，数值是反演尺度。",
        media: {
          type: "flow",
          items: ["假设风向深处衰减", "计算密度变化造成的引力项", "用朱诺号数据选较相符的深度"],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/太阳系--hyakutake-ion-tail-far-from-the-comet",
    title: "飞船附近没看见彗核，怎么知道穿过了彗尾？",
    instruction: "分开读尤利西斯号的磁场记录、粒子成分和事后轨迹。",
    kind: "机制示意",
    sources: [
      {
        label: "NASA/JPL · 尤利西斯号穿越百武彗星尾的任务记录",
        href: "https://www.jpl.nasa.gov/news/strangers-in-the-night-ulysses-spacecraft-meets-a-comet/",
      },
      {
        label: "Jones、Balogh 与 Horbury · 原始磁场分析",
        href: "https://doi.org/10.1038/35007011",
      },
    ],
    steps: [
      {
        title: "同一个时段，两种仪器各看到什么",
        text: "磁场方向的序列符合穿过彗星离子尾的预期，粒子仪器同一时段又记录到异常离子。单看一种仪器，判据都较弱。",
        media: {
          type: "pairs",
          items: [
            { label: "磁力计", value: "磁场方向随穿越出现有序变化" },
            { label: "粒子仪", value: "出现偏离普通太阳风的成分" },
          ],
        },
      },
      {
        title: "把局部观测沿太阳风路径追溯",
        text: "同时核对飞船、太阳和彗星的当时方位。几何关系支持物质来自距离约五亿千米的百武彗星，照片中可见的范围只是其中一部分。",
        media: {
          type: "flow",
          items: ["彗星释放物质", "电离后随太阳风向外", "远处飞船穿过并测量"],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/系外行星--51-pegasi-b-1995",
    title: "飞马座 51 的速度基线移动，怎样排查仪器也在漂移？",
    instruction: "对读发现论文图 2、3 的目标恒星记录与共同零点。",
    kind: "档案读图",
    sources: [
      {
        label: "Mayor 与 Queloz · 1995 年原刊，图 2 和图 3",
        href: "https://wwelsh.sdsu.edu/CLASSES/ASTR510/PAPERS/Mayor-Queloz_51Peg.pdf#page=2",
      },
    ],
    steps: [
      {
        title: "换成同一速度单位，再比两条基线",
        text: "图 3a 用 87 颗比较星建立仪器共同零点，图 3b 给目标恒星的基线。先把千米每秒换成米每秒，再看同一日期是否一起动。",
        media: {
          type: "pairs",
          items: [
            { label: "比较星群", value: "仪器零点 · m/s" },
            { label: "飞马座 51", value: "目标星的基线 · km/s" },
          ],
        },
      },
      {
        title: "只把短周期相合当作独立一条线索",
        text: "四期光谱留出各自基线，再按约 4.23 天的周期折叠。多期信号能重新对上相位，便支持信号持续存在。",
        media: {
          type: "flow",
          items: ["分期调整速度基线", "按 4.23 天折叠到同一周期", "比较各期相位是否重合"],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/系外行星--trappist-1-transit-timing-planet-masses",
    title: "凌星早到了几分钟，天文学家怎样把它变成质量线索？",
    instruction: "先读固定周期预报，再读 Agol 等的多行星模型和剩余偏差。",
    kind: "机制示意",
    sources: [
      {
        label: "Agol 等 · TRAPPIST-1 原论文图 2 与附录 D 表 14",
        href: "https://arxiv.org/html/2010.01074v2#:~:text=Observed%20transit%20times%20with%20uncertainties",
      },
    ],
    steps: [
      {
        title: "先给每次遮光留一个预报时刻",
        text: "从同一行星的光变凹口估计中心时刻。用固定平均周期外推后，出现成串的早到和晚到，说明预报遗漏了随时间变化的扰动。",
        media: {
          type: "flow",
          items: ["量凹口中心", "减去固定周期预报", "检查偏差是否随轨道有规律起伏"],
        },
      },
      {
        title: "改成多行星模型，再读剩下的误差",
        text: "改变质量会改变引力拉扯以及多颗行星的预报时刻。行星 b 的两次观测说明，即使用联合模型，不同记录的残差和误差仍需逐次比较。",
        media: {
          type: "pairs",
          items: [
            { label: "第 0 次", value: "实测早约 3.73 分钟，观测误差约 1.02 分钟" },
            { label: "第 8 次", value: "实测与预报差约 1.2 秒，观测误差约 14.7 秒" },
          ],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/宇宙学观测--leavitt-1912-period-luminosity",
    title: "勒维特表里，为什么亮星的星等数字反而更小？",
    instruction: "从 1912 年表 1 的两端找周期和最大亮度，再看图 2 的横轴。",
    kind: "档案读图",
    sources: [
      {
        label: "哈佛天文台 1912 年第 173 号通报 · 表 1 与图 2",
        href: "https://articles.adsabs.harvard.edu/pdf/1912HarCi.173....1L",
      },
    ],
    steps: [
      {
        title: "沿两行读周期和最亮时的星等",
        text: "两颗变星在 25 颗样本的两个周期端点，低星等表示更亮。此处展示的是原刊读数。",
        media: {
          type: "pairs",
          items: [
            { label: "编号 1505", value: "周期约 1.25 天 · 最亮 14.8 等" },
            { label: "编号 821", value: "周期约 127 天 · 最亮 11.2 等" },
          ],
        },
      },
      {
        title: "横轴换成周期的对数，点列更接近直线",
        text: "同在小麦哲伦云的一组变星可用来比较相对亮度。把关系拿去量远方之前，还需用独立距离给它定出零点。",
        media: {
          type: "flow",
          items: ["逐星读取周期和亮度", "绘制星等对周期对数", "以已知距离样本标定零点"],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/宇宙学观测--slipher-1912-nebular-redshifts",
    title: "三座台站对同一星系测出不同速度，都能支持哪一个结论？",
    instruction: "读取斯莱弗 1917 年表 II 中 NGC 1068 的观测结果。",
    kind: "原始数据",
    sources: [
      {
        label: "斯莱弗 · 1917 年 Nebulae 原刊，表 II 第 406 页",
        href: "https://www.roe.ac.uk/~jap/slipher/slipher_1917.pdf#page=4",
      },
    ],
    steps: [
      {
        title: "先看正负号，再比较三个数的跨度",
        text: "表中三项都为正，说明谱线向红端偏。最大与最小相差约 335 km/s。",
        media: {
          type: "bars",
          max: 1200,
          unit: " km/s",
          rows: [
            { label: "原表 +1100 项", value: 1100 },
            { label: "原表 +765 项", value: 765 },
            { label: "原表 +910 项", value: 910 },
          ],
        },
      },
      {
        title: "回到各台站的谱线选择",
        text: "三个值来自不同团队、仪器与谱线组合。一项组间跨度可以提示检查线的身份和定标，不能当作单台仪器的一倍标准差。",
        media: {
          type: "pairs",
          items: [
            { label: "共同读法", value: "三项速度方向一致" },
            { label: "进一步核查", value: "明暗谱线、定标与重复测量" },
          ],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/宇宙学观测--hubble-1929-velocity-distance",
    title: "哈勃表里每行同样计算，远处四行为什么更能改变斜率？",
    instruction: "依 1929 年表 1 按等权且强制过原点的现代演算看分母。",
    kind: "档案读图",
    sources: [
      {
        label: "哈勃 · 1929 年 PNAS 原刊，第 168–169 页表 1",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC522427/?page=2",
      },
    ],
    steps: [
      {
        title: "最远四行给距离平方总和的一半以上",
        text: "四行都取 2.0 Mpc，每行给分母加 4 Mpc²；相加为 16，约为 29.52 的 54%。",
        media: {
          type: "bars",
          max: 30,
          unit: " Mpc²",
          rows: [
            { label: "最远四行", value: 16 },
            { label: "表内其余行", value: 13.52 },
          ],
        },
      },
      {
        title: "看公式哪里放大了远点的影响",
        text: "这个固定原点的复算中，分子累加距离乘速度，分母累加距离平方。更远的点对这些和的影响更大，此处是为了说明样本的证据结构。",
        media: {
          type: "pairs",
          items: [
            { label: "分子", value: "各行 距离 × 速度 的总和" },
            { label: "分母", value: "各行 距离² 的总和" },
          ],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/宇宙学观测--lmc-distance-from-eclipsing-binaries",
    title: "远方两颗星看成一个光点，为什么还能用来量距离？",
    instruction: "从同一颗恒星的实际半径和角直径出发，回查 2019 年食双星测距。",
    kind: "机制示意",
    sources: [
      {
        label: "Pietrzyński 等 · 2019 年原研究，图 1、表 1 与距离结果",
        href: "https://arxiv.org/abs/1903.08096",
      },
    ],
    steps: [
      {
        title: "分别找实际大小和看起来的大小",
        text: "两次掩食的亮度和轨道速度可用来求实际半径。从颜色和亮度得到的表面亮度关系，则换算恒星在天上张开的角直径。",
        media: {
          type: "pairs",
          items: [
            { label: "实际直径", value: "由光变和双星速度求出" },
            { label: "角直径", value: "通过同类巨星的表面亮度标定" },
          ],
        },
      },
      {
        title: "把星系的倾斜和误差一起放回去",
        text: "二十套双星的位置和距离并不全同。论文拟合星系几何后得到约 49.59 kpc，分别报告统计误差与系统误差。",
        media: {
          type: "pairs",
          items: [
            { label: "距离", value: "49.59 kpc" },
            { label: "统计不确定度", value: "0.09 kpc" },
            { label: "系统不确定度", value: "0.54 kpc" },
          ],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/宇宙学观测--cobe-firas-1990",
    title: "同一幅微波光谱里，银河前景为什么在高波数很显眼？",
    instruction: "并读 FIRAS 全数据研究表 4 的两行，单位均为千央斯基每球面度。",
    kind: "原始数据",
    sources: [
      {
        label: "Fixsen 等 · COBE FIRAS 全数据原论文，表 4",
        href: "https://arxiv.org/pdf/astro-ph/9605054#page=29",
      },
      {
        label: "NASA LAMBDA · FIRAS 仪器和全天光谱产品",
        href: "https://lambda.gsfc.nasa.gov/product/cobe/firas_overview.html",
      },
    ],
    steps: [
      {
        title: "两档波数下，先比银河分量",
        text: "表中银极前景从约 20 增到 221，约差一个量级。它属于扣除时用到的模型分量。",
        media: {
          type: "bars",
          max: 240,
          unit: " kJy/sr",
          rows: [
            { label: "7.26 cm⁻¹", value: 20 },
            { label: "15.43 cm⁻¹", value: 221 },
          ],
        },
      },
      {
        title: "再筛出已经扣过背景的残差",
        text: "两行残差没有随着前景升高同样增大。整段频谱是否偏离模型，还要考虑频点之间的校准误差和关联。",
        media: {
          type: "pairs",
          items: [
            { label: "7.26 cm⁻¹", value: "残差约 +13，统计误差约 12" },
            { label: "15.43 cm⁻¹", value: "残差约 −19，统计误差约 19" },
          ],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/宇宙学观测--bullet-cluster-2006",
    title: "子弹星系团两道边缘都发亮，怎样认出哪一道是激波？",
    instruction: "同读钱德拉两条切面里的密度和压力，并和引力透镜证据区分。",
    kind: "原始数据",
    sources: [
      {
        label: "Markevitch 等 · 子弹星系团早期钱德拉原论文，图 2、4",
        href: "https://arxiv.org/pdf/astro-ph/0110468#page=4",
      },
      { label: "Clowe 等 · 2006 年弱透镜原研究", href: "https://arxiv.org/abs/astro-ph/0608407" },
    ],
    steps: [
      {
        title: "同时用温度核查亮边的两侧",
        text: "两道边缘都能拟合出密度跃变。冷锋两侧压力近于连续，激波则使气体受压并升温，压力明显跳升。",
        media: {
          type: "pairs",
          items: [
            { label: "冷锋", value: "密度约跳 3.8 倍 · 压力大致接上" },
            { label: "激波", value: "密度约跳 3.2 倍 · 压力有跃变" },
          ],
        },
      },
      {
        title: "用另一套观测寻找引力质量峰",
        text: "X 射线切面可重建热气体的边缘。背景星系形变提供弱透镜信号，用来推断投影质量的峰位，两类地图能定位合并时彼此偏移的成分。",
        media: {
          type: "pairs",
          items: [
            { label: "X 射线", value: "热气体的亮度与光谱" },
            { label: "弱引力透镜", value: "由背景星系形变反推投影质量" },
          ],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/多信使天文学--event-horizon-telescope",
    title: "M87* 的亮处换了方向，为什么环的直径仍能重复量到？",
    instruction: "对比 EHT 合作组的 2017 年和 2018 年实测重建。",
    kind: "档案读图",
    sources: [
      {
        label: "EHT 合作组 · 2018 年复测对照、原图与论文入口",
        href: "https://eventhorizontelescope.org/M87-one-year-later-proof-of-a-persistent-black-hole-shadow",
      },
    ],
    steps: [
      {
        title: "沿亮环量一圈共同的尺寸",
        text: "两次独立观测的环直径都在约 42 微角秒量级。看不同重建方法的估计范围，比比较一张图上最亮的像素更稳定。",
        media: {
          type: "pairs",
          items: [
            { label: "2017 年", value: "约 42 微角秒的环" },
            { label: "2018 年", value: "仍约 42 微角秒" },
          ],
        },
      },
      {
        title: "再转到光最集中的方位",
        text: "亮处方位随气体和辐射分布变化，约从 180° 移到 215°。尺寸与亮处方向属于两个不同的可测量。",
        media: {
          type: "pairs",
          items: [
            { label: "亮区方向", value: "约 180° → 约 215°" },
            { label: "环的大小", value: "两年内在估计区间内相符" },
          ],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/致密天体--s2-extra-redshift-near-the-galactic-black-hole",
    title: "扣掉理论以后，哪一张 S2 图会留下近心点的额外红移？",
    instruction: "核对 Do 等原论文图 2C 和图 3 分别从谱线读数中减去了什么。",
    kind: "档案读图",
    sources: [
      {
        label: "Do 等 · 2019 年 S0-2 原论文图 2C、图 3",
        href: "https://arxiv.org/pdf/1907.10731#page=19",
      },
    ],
    steps: [
      {
        title: "只扣牛顿轨道时还留下一段近心点信号",
        text: "图 3 用同一拟合的牛顿部分作参照，近心时留下额外红移。较强引力与运动引起的时钟效应共同进入这一段曲线。",
        media: { type: "flow", items: ["谱线测量", "减去牛顿预测", "近心点附近留有额外红移"] },
      },
      {
        title: "扣完整模型后换了一个检查问题",
        text: "图 2C 扣掉含额外红移的联合轨道预测。剩下的量检验模型解释到什么程度，两个残差图因此可以同时成立。",
        media: {
          type: "pairs",
          items: [
            { label: "图 3", value: "检查额外频移是否出现" },
            { label: "图 2C", value: "检查加入频移后还剩多少结构" },
          ],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/宇宙学观测--eisenstein-2005-bao",
    title: "把红移样本分两段，哪一种峰还应该出现在差不多的距离？",
    instruction: "在 Eisenstein 等原论文图 4 中辨认实点与空心点。",
    kind: "档案读图",
    sources: [
      {
        label: "Eisenstein 等 · 2005 年 SDSS 原研究，图 4 分样本检查",
        href: "https://arxiv.org/pdf/astro-ph/0501171#page=6",
      },
    ],
    steps: [
      {
        title: "在同一横轴位置对照两组点",
        text: "实点来自较低红移，空心点来自较高红移。两组都在约 100 h⁻¹ Mpc 的尺度可辨星系相关函数的隆起，高红移组较嘈杂。",
        media: {
          type: "pairs",
          items: [
            { label: "实点", value: "红移 0.16–0.36" },
            { label: "空心点", value: "红移 0.36–0.47" },
          ],
        },
      },
      {
        title: "追到横轴距离的来源",
        text: "巡天记录的是天空方向和红移。把它们换成三维距离需要参照宇宙模型，峰位置随后可检验这一距离换算。",
        media: {
          type: "flow",
          items: ["记录方向与红移", "在参照模型中换算间距", "数不同间距上的星系对"],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/多信使天文学--sn1987a-neutrinos-before-visible-light",
    title: "中微子事例先出现，为什么这不直接决定两种信号的传播速度？",
    instruction: "读 SN 1987A 两座探测器的事例数，再对照星内逃逸与观测时钟。",
    kind: "原始数据",
    sources: [
      {
        label: "Hirata 等 · Kamiokande-II 原始报告，摘要与表 I",
        href: "https://doi.org/10.1103/PhysRevLett.58.1490",
      },
      { label: "Bionta 等 · IMB 原始报告", href: "https://doi.org/10.1103/PhysRevLett.58.1494" },
    ],
    steps: [
      {
        title: "先固定两座探测器各自的事例定义",
        text: "日本报告摘要选了 11 个事例，表 I 还另列一条低能记录。美国 IMB 有 8 个事例，统计须带上各自的能量门槛。",
        media: {
          type: "pairs",
          items: [
            { label: "Kamiokande-II", value: "摘要 11 个事例" },
            { label: "IMB", value: "8 个事例" },
          ],
        },
      },
      {
        title: "把出发差与飞行差放在两条轴上",
        text: "中微子较早逃出塌缩核心，可见光增亮需等冲击传播到外层附近。到达时刻还受首次能见记录影响；两种信号的发出时间不能设成相同。",
        media: {
          type: "flow",
          items: ["核心塌缩产生中微子", "冲击向外传播", "地面观测到可见增亮"],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/宇宙学观测--hulse-taylor-b1913",
    title: "把脉冲星的自行固定成旧值，为什么距离拟合反而变差？",
    instruction: "对比 Deller 等对同一组甚长基线观测做的自由和固定自行拟合。",
    kind: "原始数据",
    sources: [
      {
        label: "Deller 等 · PSR B1913+16 甚长基线原研究，第 IV.4 节及图 5",
        href: "https://arxiv.org/html/1806.10265#S4.SS4",
      },
    ],
    steps: [
      {
        title: "固定自行后，看约化卡方改变多少",
        text: "将自行锁定为计时研究的数值以后，约化卡方从约 4.7 增为 25.6。两组数来自对同一组基线数据的不同约束。",
        media: {
          type: "bars",
          max: 30,
          unit: "",
          rows: [
            { label: "自由拟合", value: 4.7 },
            { label: "固定自行", value: 25.6 },
          ],
        },
      },
      {
        title: "在天空位置曲线上分出趋势和摆动",
        text: "自行造成长期趋势，地球绕日产生年度视差摆动。设置其中一个值错误，另一项也会跟着偏；固定自行后的最佳视差约 0.04 mas。",
        media: {
          type: "pairs",
          items: [
            { label: "自行", value: "长期的方向偏移" },
            { label: "视差", value: "观测位置随地球公转来回摆动" },
          ],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/宇宙学观测--why-distant-supernovae-fade-more-slowly",
    title: "地球过了十天，远处超新星的光谱老了几天？",
    instruction: "以原论文 SN 2001go 为例，比较红移预测和光谱年龄的增长率。",
    kind: "原始数据",
    sources: [
      {
        label: "Blondin 等 · Ia 型超新星光谱年龄原研究，表 3 与图 8",
        href: "https://arxiv.org/pdf/0804.3595#page=9",
      },
    ],
    steps: [
      {
        title: "先用红移算两只钟的比值",
        text: "SN 2001go 的红移是 0.552。把地球上的十天除以 1.552，预期源端大约经过 6.44 天。",
        media: { type: "flow", items: ["地球时钟 10 天", "除以 1＋0.552", "源端约 6.44 天"] },
      },
      {
        title: "再让多张光谱自己报时",
        text: "原研究从光谱匹配得到年龄增长率每一天 0.652±0.062 天。换算成十天约为 6.52±0.62 天，与红移预测相容。",
        media: {
          type: "pairs",
          items: [
            { label: "红移预测", value: "约 6.44 天" },
            { label: "光谱匹配", value: "约 6.52 ± 0.62 天" },
          ],
        },
      },
    ],
  },
] satisfies readonly ArticlePlate[];
