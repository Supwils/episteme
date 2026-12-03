import type { ArticlePlate } from "./types";

export const naturalPlates = [
  {
    path: "/universe-physics/knowledge-base/光学--geometric-optics-and-lenses",
    title: "韦伯看见的十八个光点，怎样合成一颗星？",
    instruction: "沿 NASA 公开的两幅对准影像找同一颗星，再看重合之后还要校准什么。",
    kind: "原始数据",
    sources: [
      {
        label: "NASA · 2022 年 2 月 18 日镜段对准原图",
        href: "https://science.nasa.gov/blogs/webb/2022/02/18/webb-team-brings-18-dots-of-starlight-into-hexagonal-formation/",
      },
      {
        label: "NASA · 镜段对准、星像堆叠与分阶段调相",
        href: "https://science.nasa.gov/blogs/webb/2022/02/03/photons-incoming-webb-team-begins-aligning-the-telescope/",
      },
    ],
    steps: [
      {
        title: "找分散的星像",
        text: "十八片主镜都对着同一颗校准星。初始拼图里，各镜段的反射方向还有差别，因此探测器上出现十八个分散的像。",
        media: {
          type: "image",
          id: "universe-physics-webb-segment-mosaic",
          alt: "韦伯初始对准拼图，标注对应镜段的星像散落在视场各处。",
        },
      },
      {
        title: "把星像排成镜面的形状",
        text: "顺着图上的镜段编号看。工程团队把光点排在各自镜段所占的相对位置，后续调整时就能辨认是哪个镜段的像在移动。",
        media: {
          type: "image",
          id: "universe-physics-webb-hexagonal-array",
          alt: "十八个带编号的光点排列成与主镜镜段对应的六角形阵列。",
        },
      },
      {
        title: "位置重合之后继续校准",
        text: "星像堆叠把十八个像移到视场中央。不同镜段送来的波还要对齐相位，才能让各镜段共同形成一幅清晰的像。",
        media: { type: "flow", items: ["各星像聚焦", "叠到同一位置", "粗调与精调相位"] },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/太阳系--solar-structure-activity",
    title: "把太阳换一个滤镜，为什么会看见弧环？",
    instruction: "从左到右读取三幅 NASA 观测。在太阳边缘与盘面内各选一处当作比较坐标。",
    kind: "原始数据",
    sources: [
      { label: "NASA/SDO · 三个波段所在的原观测组合", href: "https://svs.gsfc.nasa.gov/11071" },
    ],
    steps: [
      {
        title: "在同一个太阳边缘找三种结构",
        text: "先在左图找光球暗斑，再沿中图日面边缘找突出的发射结构。右图的弧形亮环能延伸到盘面外，让较安静的日冕也有可辨认的轮廓。",
        media: {
          type: "image",
          id: "cosmology-sdo-three-wavelengths",
          alt: "左侧 4500 埃以盘面为主，中间 304 埃可见边缘突出物，右侧 171 埃可见日冕弧环。",
        },
      },
      {
        title: "按波长核对各图突出的部分",
        text: "304 埃和 171 埃都超出人眼可见范围，发布时为各通道着色。图上亮度反映通道接收的强度，解读时还要考虑滤镜响应与视线上的叠加。",
        media: {
          type: "pairs",
          items: [
            { label: "4500 埃", value: "主要见光球与暗斑" },
            { label: "304 埃", value: "突出色球、过渡区与日面边缘结构" },
            { label: "171 埃", value: "突出安静日冕及日冕环" },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/pioneers/charles-keeling",
    title: "同一年浓度在下降，为什么逐年的五月却在升高？",
    instruction: "比较莫纳罗亚同一站点的月均观测；ppm 表示干空气中的百万分摩尔比。",
    kind: "原始数据",
    sources: [
      {
        label: "NOAA GML · 莫纳罗亚原始月均资料",
        href: "https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.txt",
      },
      {
        label: "NOAA GML · 数据口径和下载入口",
        href: "https://gml.noaa.gov/ccgg/trends/data.html",
      },
    ],
    steps: [
      {
        title: "先找每一年的起伏",
        text: "看折线的三个锯齿，每个圆点是一项月均值。橙点固定在五月，使读者能沿着同一季节的位置比较年份。",
        media: {
          type: "image",
          id: "earth-science-mauna-loa-three-mays",
          alt: "莫纳罗亚 1980 至 1982 年的月均二氧化碳浓度，三年的五月标为橙点。",
        },
      },
      {
        title: "年内比较：1980 年五月到十月",
        text: "这两个点隔着几个月，读数下降了 5.31 ppm。换成另一对月份，测到的年内变化就可能不同。",
        media: {
          type: "pairs",
          items: [
            { label: "1980 年 5 月", value: "341.45 ppm" },
            { label: "1980 年 10 月", value: "336.14 ppm" },
          ],
        },
      },
      {
        title: "同季比较：三个五月",
        text: "固定月份后，两个年际间隔的读数合计上升 3.32 ppm。估计长期增长率还需要更长的记录和对季节起伏的处理。",
        media: {
          type: "pairs",
          items: [
            { label: "1980 年 5 月", value: "341.45 ppm" },
            { label: "1981 年 5 月", value: "343.04 ppm" },
            { label: "1982 年 5 月", value: "344.77 ppm" },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/substances/water",
    title: "把一千克水从约 4℃ 冷到 0℃，它会多占多少地方？",
    instruction: "先读水的密度峰值，再按 NIST 给出的脱气纯水公式比较体积。计算条件为 101,325 Pa。",
    kind: "数据复算",
    sources: [
      {
        label: "NISTIR 7383 · GLP 10 公式 1",
        href: "https://www.nist.gov/system/files/documents/pml/wmd/labmetrology/NISTIR_7383_20130424_20160123Rev.pdf#page=16",
      },
      { label: "Tanaka 等 · 纯水密度的实验拟合", href: "https://doi.org/10.1088/0026-1394/38/4/3" },
    ],
    steps: [
      {
        title: "看曲线在 3.98℃ 附近转向",
        text: "纵轴放大了接近冰点的一小段密度变化。曲线画的是由实验得到的拟合关系，图上连接的点可按同一公式复算。",
        media: {
          type: "image",
          id: "chemistry-water-density-near-four-degrees",
          alt: "脱气纯水的密度计算曲线，约在 3.98 摄氏度达到峰值。",
        },
      },
      {
        title: "量出两侧离峰值多远",
        text: "把峰值密度作为参照，从它减去各温度的密度。冷到 0℃ 会偏离峰值，升到 10℃ 也会偏离峰值，条形从零开始表示差值。",
        media: {
          type: "bars",
          max: 0.3,
          unit: "kg/m³",
          rows: [
            { label: "0℃", value: 0.132 },
            { label: "峰值温度", value: 0 },
            { label: "10℃", value: 0.272 },
          ],
        },
      },
      {
        title: "把密度差换算成一千克水的体积",
        text: "用同样的质量除以各自的密度，算出从 4℃ 降到 0℃ 时多约 0.132 mL。拖动温度滑块看体积差随温度改变。纵轴放大了这一小段变化。",
        media: { type: "water-density-range" },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/生态学--深海生态",
    title: "深海里回访四年多，怎么认出还是同一只章鱼？",
    instruction: "从原论文的疤痕标记核对个体身份，再用两次回访给孵化划出时间范围。",
    kind: "原始数据",
    sources: [
      {
        label: "Robison、Seibel 与 Drazen · 2014 年潜航研究",
        href: "https://doi.org/10.1371/journal.pone.0103437",
      },
      {
        label: "PLOS ONE · 原始潜航影像图 2（CC BY 4.0）",
        href: "https://doi.org/10.1371/journal.pone.0103437.g002",
      },
    ],
    steps: [
      {
        title: "循着椭圆在不同画面中辨认",
        text: "先看不同帧里的椭圆。它始终指向同一对腕之间的疤痕，箭头则补充标示其他可识别的疤痕。能追踪同一个体，分开的潜航记录才可以连起来读。",
        media: {
          type: "image",
          id: "life-science-graneledone-observed-scars",
          alt: "六次潜航的章鱼照片。椭圆圈出同一处腕间疤痕，第二幅可见部分卵囊。",
        },
      },
      {
        title: "沿回访日期划出能确认的范围",
        text: "论文从首次见到它守卵算到最后一次仍见它在场，报告护卵期为 53 个月。最后一次见到卵与发现空卵囊之间，才是孵化可落入的时间窗。",
        media: {
          type: "pairs",
          items: [
            { label: "2007 年 5 月", value: "首次看到这只章鱼守卵" },
            { label: "2011 年 9 月", value: "再次确认它和卵仍在原处" },
            { label: "2011 年 10 月", value: "岩壁只剩空卵囊" },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/public-health/how-flint-water-and-blood-records-converged",
    title: "换回原供水后，如何读弗林特儿童血铅记录？",
    instruction: "数据来自 2013 至 2016 年 CDC 历史监测。阈值为该研究采用的 5 µg/dL。",
    kind: "原始数据",
    sources: [
      {
        label: "CDC MMWR · Kennedy 等 2016 年报告表 1 至 3",
        href: "https://www.cdc.gov/mmwr/volumes/65/wr/mm6525e1.htm",
      },
    ],
    steps: [
      {
        title: "先看检测结果中有多少达到当年阈值",
        text: "换水前是 74 / 2408 次，换水早期为 84 / 1694 次，换水后期为 78 / 1990 次，换回后为 48 / 3330 次。分母是各时段检测次数，同一儿童可在不同阶段复测。",
        media: {
          type: "bars",
          max: 6,
          unit: "%",
          rows: [
            { label: "换水前", value: 3.1 },
            { label: "换水早期", value: 5 },
            { label: "换水后期", value: 3.9 },
            { label: "换回后", value: 1.4 },
          ],
        },
      },
      {
        title: "再看考虑年龄与季节后的估计",
        text: "以换水前作参照，换回后的调整比值比是 0.75，95% 置信区间为 0.51 至 1.12。区间跨过 1，资料允许换回后与换水前的比值相近。",
        media: {
          type: "image",
          id: "medicine-flint-blood-lead-odds",
          alt: "三个供水阶段相对于换水前的比值比。换回后调整值的区间跨过 1。",
        },
      },
    ],
  },
  {
    path: "/computer-science/concepts/why-screenshots-and-photos-compress-differently",
    title: "同一张截图，JPEG 省下的字节换来了什么？",
    instruction: "对照同一自绘画面经两种编码后的实际输出。文件大小与误差都只对应本例设置。",
    kind: "结构对照",
    sources: [
      { label: "W3C · PNG 第三版标准，第 9 节滤波", href: "https://www.w3.org/TR/png-3/#9Filters" },
      {
        label: "ITU-T T.81 · JPEG 系数量化，第 31 个 PDF 页面",
        href: "https://www.w3.org/Graphics/JPEG/itu-t81.pdf#page=31",
      },
    ],
    steps: [
      {
        title: "把视线放在文字与细线的边缘",
        text: "两个局部按同一倍率放大。右图文字外出现浅色起伏，红蓝细线也不再像左图那样清楚。解码后的实际像素把损失留在了可检查的位置。",
        media: {
          type: "image",
          id: "computer-science-png-jpeg-encoding-comparison",
          alt: "同一自绘截图的解码局部并排展示，左侧 PNG 边缘锐利，右侧低质量 JPEG 文字和细线周围有色阶。",
        },
      },
      {
        title: "再对照完整文件大小",
        text: "输入是 256×144 的 RGB 画面。PNG 使用级别 9，JPEG 质量参数为 15 并采用 4:2:0 色度采样。这个 JPEG 的字节数约为 PNG 的 21.3%。",
        media: {
          type: "bars",
          max: 6000,
          unit: "字节",
          rows: [
            { label: "PNG", value: 5141 },
            { label: "JPEG", value: 1094 },
          ],
        },
      },
      {
        title: "追到编码流程里的分岔",
        text: "PNG 逐行预测并保存可反解的差值。常用的有损 JPEG 将小块图像转换为频率成分，量化时降低系数精度，解码后可能失去部分细节。",
        media: {
          type: "pairs",
          items: [
            { label: "PNG", value: "逐行滤波 → 压缩差值 → 恢复像素" },
            { label: "有损 JPEG", value: "分块变换 → 系数量化 → 近似重建" },
          ],
        },
      },
    ],
  },
] satisfies readonly ArticlePlate[];
