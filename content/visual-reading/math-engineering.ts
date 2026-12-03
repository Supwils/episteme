import type { ArticlePlate } from "./types";

export const mathEngineeringPlates = [
  {
    path: "/mathematics/paradoxes/simpsons-paradox",
    title: "伯克利招生人数该和哪条基准线相比？",
    instruction: "切换原论文的两张表，先看纳入哪些院系，再看预期录取人数怎样算。",
    kind: "原始数据",
    sources: [
      {
        label: "Bickel、Hammel 与 O’Connell · 1973 年秋季招生原表 1",
        href: "https://faculty.ucmerced.edu/jvevea/classes/Spark/readings/Bickel-Berkeley.pdf#page=2",
      },
      {
        label: "同一研究 · 分院系期望人数，表 3",
        href: "https://faculty.ucmerced.edu/jvevea/classes/Spark/readings/Bickel-Berkeley.pdf#page=5",
      },
    ],
    steps: [
      {
        title: "全校合并：以一条录取率做基准",
        text: "在全校 12,763 条申请记录中，女性实际录取 1,494 人。用全校总录取率乘女性申请数，期望约为 1,771.3 人。这个口径把各院系放进同一个录取池。",
        media: {
          type: "bars",
          max: 2000,
          unit: " 人",
          rows: [
            { label: "全校基准", value: 1771.3 },
            { label: "实际录取", value: 1494 },
          ],
        },
      },
      {
        title: "分院系：先算各院系再相加",
        text: "表 3 在 101 个招生单位中排除了 5 个只有一份申请的单位。先用其余单位各自的总录取率乘本单位女性申请数，再求和。这个口径下实际录取 1,493 人，比期望多 60.1 人。纳入范围与期望的算法都变了，比较结果本身不回答申请选择的原因。",
        media: {
          type: "bars",
          max: 2000,
          unit: " 人",
          rows: [
            { label: "分院系基准", value: 1432.9 },
            { label: "实际录取", value: 1493 },
          ],
        },
      },
    ],
  },
  {
    path: "/mathematics/paradoxes/coastline",
    title: "尺子缩短十倍，哪条海岸的读数变化更大？",
    instruction: "把每条岸线在较粗尺度下的估计长度各自记作 1。条形比较同一海岸随步长变化的倍数。",
    kind: "结构对照",
    sources: [
      {
        label: "曼德博 · 1967 年原论文，第 636–637 页与图 1",
        href: "https://gsp.humboldt.edu/OLM_2019/Courses/GSP_510/Articles/Mandelbrot1967.pdf#page=2",
      },
    ],
    steps: [
      {
        title: "英国西岸：沿原拟合线换小尺",
        text: "论文从理查森的数据估得维数约 1.25。把步长缩短十倍，沿作者的幂律拟合线复算，估计长度约增加到原来的 1.78 倍。",
        media: {
          type: "bars",
          max: 2,
          unit: " 倍",
          rows: [
            { label: "较粗步长", value: 1 },
            { label: "原步长的十分之一", value: 1.78 },
          ],
        },
      },
      {
        title: "南非海岸：同样换尺，增幅较小",
        text: "原论文给出的维数约为 1.02。用同一个换尺倍数，拟合值约为原来的 1.05 倍。两个比值无法判断哪条海岸本来更长，也无法确定潮汐和地图分辨率变化后的实际读数。",
        media: {
          type: "bars",
          max: 2,
          unit: " 倍",
          rows: [
            { label: "较粗步长", value: 1 },
            { label: "原步长的十分之一", value: 1.05 },
          ],
        },
      },
    ],
  },
  {
    path: "/mathematics/theorems/pythagorean-theorem",
    title: "把三个正方形换成长方形，面积还能相加吗？",
    instruction:
      "把 6、8、10 当作直角三角形的三条边。展开两种构造。图内数字是面积，比例使用同一组边长。",
    kind: "结构对照",
    sources: [
      {
        label: "欧几里得《几何原本》VI.31 · 命题、原图与证明",
        href: "https://www.euclids-elements.org/elements/books/bookVI/propositions/propVI31/",
      },
    ],
    steps: [
      {
        title: "三个长方形都用边长的一半作高",
        text: "形状相同，每个面积都是相应边长平方的一半。斜边上的 50 正好等于两条直角边上 18 与 32 的和。",
        media: { type: "triangle-areas", squareOnHypotenuse: false },
      },
      {
        title: "只把斜边上的长方形改成正方形",
        text: "两个小图形仍各用边长的一半作高，斜边上的高改为与底相等。斜边面积变成 100。原命题允许换形状，同一次证明仍要求三幅图按相同方式作成相似图形。",
        media: { type: "triangle-areas", squareOnHypotenuse: true },
      },
    ],
  },
  {
    path: "/engineering/energy/drake-landing-summer-heat-for-winter",
    title: "地下只取回 6% 的热，太阳能为什么还能供热过半？",
    instruction: "按项目报告逐一找到两只表的位置。百分比各有自己的分母，不能相加。",
    kind: "原始数据",
    sources: [
      {
        label: "Mesquita 等 · 德雷克兰丁十年运行报告，第 3.2 节与表 2",
        href: "https://proceedings.ises.org/conference/swc2017/papers/swc2017-0033-Mesquita.pdf#page=5",
      },
    ],
    steps: [
      {
        title: "孔群进出表：152 ÷ 2,610",
        text: "2007–08 年度，有 2,610 吉焦热量送入地下孔群，用于供暖的回热量约为 152 吉焦。因此报告写 6%，同时注明这个年度比例没有扣除地下跨年库存的变化。",
        media: {
          type: "bars",
          max: 3200,
          unit: " 吉焦",
          rows: [
            { label: "送入孔群", value: 2610 },
            { label: "孔群送回供暖", value: 152 },
          ],
        },
      },
      {
        title: "区域管网表：1,670 ÷ 3,040",
        text: "同年度还有约 1,520 吉焦太阳热从短期水罐直接进管网。连同孔群回热，报告按约 1,670 吉焦记太阳供热，约占全部管网来热的 55%。",
        media: {
          type: "bars",
          max: 3200,
          unit: " 吉焦",
          rows: [
            { label: "太阳热交付管网", value: 1670 },
            { label: "管网收到的热量合计", value: 3040 },
          ],
        },
      },
    ],
  },
  {
    path: "/engineering/materials/corrugated-cardboard-load-moves-through-edge",
    title: "四个角都保住了，纸箱开孔后还能承受多少竖向力？",
    instruction: "先辨认纸板剖面的楞轴，再看箱体四面中央开孔后的短时压缩实测。",
    kind: "原始数据",
    sources: [
      {
        label: "开放获取原论文 · 400 毫米组，表 4",
        href: "https://www.mdpi.com/1996-1944/16/2/597#:~:text=BCT%20results%20for%20different%20box%20dimensions",
      },
      {
        label: "McKee、Gander 与 Wachuta · 纸板边压试验原始报告",
        href: "https://repository.gatech.edu/server/api/core/bitstreams/17648daf-ab05-4e86-af1f-1eb669a9c20c/content",
      },
    ],
    steps: [
      {
        title: "从剖面认出哪一个方向叫「沿楞」",
        text: "两张面纸由起伏的芯纸撑开。看见切口的孔后，想象沿孔道走进纸板，这个方向是楞轴。配图为 AI 生成的结构示意。下一栏采用论文记录的整箱实测。",
        media: {
          type: "image",
          id: "engineering-corrugated-board-cross-section",
          alt: "单瓦楞纸板示意剖面，两张平直面纸夹着一张起伏的芯纸，波形之间形成贯通孔道",
        },
      },
      {
        title: "固定箱尺寸，只改变四面开孔率",
        text: "表 4 中这组箱子尺寸为 400 × 300 × 300 毫米，每种开孔设置平均十只箱的峰值力。开孔率以四侧壁的总面积为分母，上下摇盖不计入。",
        media: {
          type: "bars",
          max: 3000,
          unit: " 牛",
          rows: [
            { label: "无孔", value: 2652 },
            { label: "开孔 4%", value: 2537 },
            { label: "开孔 16%", value: 2291 },
            { label: "开孔 36%", value: 1657 },
            { label: "开孔 64%", value: 946 },
          ],
        },
      },
    ],
  },
  {
    path: "/engineering/materials/aluminum-can-body-one-piece",
    title: "罐侧没有接缝，凸起的罐口为什么还有一道卷边？",
    instruction: "在两幅工序示意中分别追踪罐身金属和罐盖金属，找到它们在哪一步相遇。",
    kind: "机制示意",
    sources: [
      {
        label: "美国环保署 · 两片式铝饮料罐流程，图 2-1（原报告 2-4 页）",
        href: "https://www.epa.gov/sites/default/files/2020-07/documents/metal-can_eia_neshap_proposal_07-2003.pdf#page=13",
      },
      {
        label: "美国 FDA · 金属食品容器双重卷封图解，图 1–2",
        href: "https://www.fda.gov/media/183739/download#page=4",
      },
    ],
    steps: [
      {
        title: "一片铝连续成形为罐侧和罐底",
        text: "圆坯先成浅杯，再拉伸并减薄杯壁。侧壁与底部从一开始是连续的一张金属，没有沿罐身高度补上一道纵向焊缝。",
        media: {
          type: "flow",
          items: ["铝片冲出圆坯", "圆坯拉成浅杯", "杯壁拉长、减薄", "敞口罐身与底保持一体"],
        },
      },
      {
        title: "盖件另做，两片在罐口互相咬合",
        text: "饮料从敞开的罐口灌装。随后，盖缘和罐口分别折回形成卷封。FDA 手册图 1 可对照盖钩、身钩与密封材料的位置。",
        media: {
          type: "flow",
          items: ["从敞口灌装", "放上独立罐盖", "折回盖缘和罐口", "两个钩在罐口搭接"],
        },
      },
    ],
  },
] satisfies readonly ArticlePlate[];
