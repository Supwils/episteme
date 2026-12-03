import type { ArticlePlate } from "./types";

export const engineeringBatch = [
  {
    path: "/engineering/civil/benthemplein-a-square-that-stores-rain",
    title: "同一座广场，为什么有三个蓄水池？",
    instruction: "依次看浅池和深池服务的汇水范围。容量是三池合计。",
    kind: "机制示意",
    sources: [
      {
        label: "鹿特丹市政府｜广场与蓄水容量",
        href: "https://www.rotterdam.nl/benthemplein",
      },
      {
        label: "设计团队 De Urbanisten｜三个蓄水池的分工",
        href: "https://www.urbanisten.nl/work/benthemplein",
      },
    ],
    steps: [
      {
        title: "下雨就能工作",
        text: "普通降雨汇入两个较浅的池子。它们接收广场紧邻区域的来水，晴天可以恢复活动用途。",
        media: {
          type: "flow",
          items: ["附近屋顶和地面", "广场排水沟", "两座浅池"],
        },
      },
      {
        title: "持续降雨启用深池",
        text: "更长时间的降雨会启用深池。它承担更大汇水范围的来水，三座池可储约 170 万升。",
        media: {
          type: "flow",
          items: ["更大汇水范围", "持续降雨", "深池启用", "全广场容量约 1,700 立方米"],
        },
      },
    ],
  },
  {
    path: "/engineering/civil/tallwood-building-returns-after-sway",
    title: "木楼震后回正，楼梯经历了什么？",
    instruction: "先读震动过程中的峰值，再读试验后的残余变形。层间位移角以百分数表示。",
    kind: "原始数据",
    sources: [
      {
        label: "Sorosh 等｜楼梯研究 §4.1，图 6–7、表 7",
        href: "https://onlinelibrary.wiley.com/doi/10.1002/eqe.4376",
      },
      {
        label: "Pei 等｜结构试验与残余层间位移",
        href: "https://doi.org/10.1061/JSENDH.STENG-13752",
      },
    ],
    steps: [
      {
        title: "摇得最厉害时",
        text: "MID91 试验中，楼梯论文记录第 6.0 层的层间位移角峰值。这个比值用相邻两层的相对移动除以层高。",
        media: {
          type: "pairs",
          items: [
            {
              label: "第 6.0 层峰值",
              value: "2.22%",
            },
            {
              label: "对应相对位移",
              value: "74 毫米",
            },
          ],
        },
      },
      {
        title: "摇完以后",
        text: "结构研究在试验序列中未检出残余层间位移。楼梯研究同时记录了个别扶手断裂，因此还要单独检查构件。",
        media: {
          type: "pairs",
          items: [
            {
              label: "整楼残余层间位移",
              value: "在试验中未检出",
            },
            {
              label: "楼梯局部",
              value: "有扶手断裂记录",
            },
          ],
        },
      },
    ],
  },
  {
    path: "/engineering/energy/austin-light-roof-two-way-metering",
    title: "屋顶少晒热 42°F，楼里少用了多少电？",
    instruction: "先找温度测点，再读同一建筑的气象归一化用电估算。",
    kind: "原始数据",
    sources: [
      {
        label: "Konopacki 与 Akbari｜原始项目报告，图 4.1 和表 5.1",
        href: "https://escholarship.org/content/qt2rr380k5/qt2rr380k5_noSplash_bb044db9d8d6d60089efaff1504f7279.pdf#page=21",
      },
    ],
    steps: [
      {
        title: "看热在哪里降下来",
        text: "图 4.1 的平均日曲线峰值在屋面下降 42°F，保温层下方下降 9°F。屋面读数与保温层下方读数来自不同测点。",
        media: {
          type: "pairs",
          items: [
            {
              label: "屋面从深色到浅色",
              value: "168°F → 126°F",
            },
            {
              label: "保温层下方",
              value: "104°F → 95°F",
            },
          ],
        },
      },
      {
        title: "再看归一化用电量",
        text: "表 5.1 将改造前后放在可比条件下。两行的日用电估算相差 355 千瓦时，论文给出的差值不确定度为 ±41 千瓦时。",
        media: {
          type: "bars",
          max: 3500,
          unit: "千瓦时／日",
          rows: [
            {
              label: "改造前",
              value: 3343,
            },
            {
              label: "改造后",
              value: 2988,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/engineering/energy/compressed-air-plant-energy-beyond-the-motor",
    title: "管线压力更稳，为什么能省电？",
    instruction: "把生产端压力与控制目标区分开。项目报告的节电量包含整套改造。",
    kind: "原始数据",
    sources: [
      {
        label: "美国能源部｜压缩空气项目原始案例，第 2–4 页",
        href: "https://www.osti.gov/servlets/purl/1215952#page=2",
      },
    ],
    steps: [
      {
        title: "用气端曾经上下波动",
        text: "改造前压力随生产状态显著变化。改造后，控制系统根据生产端的压力读数调整供气。",
        media: {
          type: "pairs",
          items: [
            {
              label: "改造前的生产管线",
              value: "85–120 psig",
            },
            {
              label: "改造后生产端读数",
              value: "85 ± 2 psig",
            },
          ],
        },
      },
      {
        title: "把节电量放回整个系统",
        text: "控制、管路、维护与漏气治理同时改善后，案例报告年节电约 90 万千瓦时。根据报告汇总数字无法单独算出传感控制的贡献。",
        media: {
          type: "flow",
          items: [
            "生产端压力反馈",
            "按需求调节供气",
            "管路与泄漏治理",
            "全项目约省 90 万千瓦时／年",
          ],
        },
      },
    ],
  },
  {
    path: "/engineering/energy/heat-pump-boundary-casebook",
    title: "为什么同一台热泵算出了两个 COP？",
    instruction: "用同一场地的报告口径比较。COP 是供热量与输入电量之比，没有单位。",
    kind: "原始数据",
    sources: [
      {
        label: "NREL｜现场热泵监测报告 §5.2.1、表 11",
        href: "https://www.nrel.gov/docs/fy23osti/84745.pdf#page=55",
      },
    ],
    steps: [
      {
        title: "先画出电表边界",
        text: "第 8 个场地的压缩机供热部分和整套设备分别核算。整套设备运行时，辅助电阻供热也占用电量。",
        media: {
          type: "pairs",
          items: [
            {
              label: "压缩机供热部分",
              value: "按该部分输出与用电计算",
            },
            {
              label: "整套供热系统",
              value: "一起计算辅助加热的输出和用电",
            },
          ],
        },
      },
      {
        title: "扩大边界，季节结果下降",
        text: "同一监测场地的季节 COP 从 3.5 变为 2.4。报告讨论了除霜和设定温度恢复时的辅助供热，具体数值对应这处场地。",
        media: {
          type: "bars",
          max: 4,
          unit: "COP",
          rows: [
            {
              label: "压缩机供热部分",
              value: 3.5,
            },
            {
              label: "整套供热系统",
              value: 2.4,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/engineering/foundations/measurement-and-tolerance",
    title: "限值是 100，为什么示例在约 107 才作判定？",
    instruction: "按国际计量联合委员会给出的教学算例读。速度单位为千米／小时。",
    kind: "数据复算",
    sources: [
      {
        label: "JCGM 106:2012｜§8.3.3 教学示例",
        href: "https://www.bipm.org/documents/20126/2071204/JCGM_106_2012_E.pdf/fe9537d2-e7d7-e146-5abb-2649c3450b25#page=32",
      },
    ],
    steps: [
      {
        title: "读数自带一段不确定性",
        text: "示例设定速度读数的相对标准不确定度为 2%。要以单侧 99.9% 的水平判定超过 100，先看读数对应的下界。",
        media: {
          type: "pairs",
          items: [
            {
              label: "技术限值",
              value: "100 千米／小时",
            },
            {
              label: "相对标准不确定度",
              value: "2%",
            },
            {
              label: "正态模型下的单侧系数",
              value: "约 3.09",
            },
          ],
        },
      },
      {
        title: "由下界反推仪器读数",
        text: "用读数乘以 1－2% × 3.09 得到下界。下界恰为 100 时，读数约 106.6，示例取整为 107。",
        media: {
          type: "flow",
          items: ["仪器读数", "扣除单侧不确定度", "下界与 100 比较", "反推约 106.6"],
        },
      },
    ],
  },
  {
    path: "/engineering/foundations/pump-acceptance-forensics",
    title: "换泵之后，每抽同一体积的水用了多少电？",
    instruction: "第一步比较单位体积电耗。第二步将换泵贡献放到整个项目的年度电量中。",
    kind: "原始数据",
    sources: [
      {
        label: "美国能源部｜离心污水泵改造原始案例，第 3 页",
        href: "https://www.energy.gov/sites/default/files/2014/05/f16/case_study_sewage_pump.pdf#page=3",
      },
    ],
    steps: [
      {
        title: "把水量统一，再比较电耗",
        text: "案例用每百万美制加仑归一化。改造前后的流量与总扬程也不同，这组数字反映现场运行组合。",
        media: {
          type: "bars",
          max: 600,
          unit: "千瓦时／百万美制加仑",
          rows: [
            {
              label: "改造前",
              value: 580,
            },
            {
              label: "改造后",
              value: 325,
            },
          ],
        },
      },
      {
        title: "年度节电怎么算",
        text: "案例将年节电量中的 17,643 千瓦时归于泵效率改善，合计还包括其他系统调整。",
        media: {
          type: "bars",
          max: 35000,
          unit: "千瓦时／年",
          rows: [
            {
              label: "泵效率改善",
              value: 17643,
            },
            {
              label: "项目总节电",
              value: 31875,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/engineering/machines/shewhart-control-chart",
    title: "点都在控制限内，为什么还会亮灯？",
    instruction: "先看单点规则，再看中心线同侧的序列。图中概率用独立且两侧等可能的教学模型。",
    kind: "结构对照",
    sources: [
      {
        label: "NIST 工程统计手册｜§6.3.2 Shewhart 与 WECO 规则",
        href: "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm",
      },
    ],
    steps: [
      {
        title: "控制限先看单点",
        text: "常用三标准差规则检查有没有单个点越过上下控制限。八个点可以全部在限内，同时都跑到中心线同一侧。",
        media: {
          type: "pairs",
          items: [
            {
              label: "越过三标准差控制限",
              value: "逐个观察点的位置",
            },
            {
              label: "连续八点在中心线同侧",
              value: "观察一段数据的位置关系",
            },
          ],
        },
      },
      {
        title: "固定八点窗口的两种走法",
        text: "在假定的独立模型中，八点全在上方和全在下方各有一种，对应固定窗口内约 0.78%。连续滚动监控会检查多个重叠窗口。",
        media: {
          type: "flow",
          items: ["八个独立点", "全上方或全下方", "2 × (1/2)⁸", "固定窗口概率约 0.78%"],
        },
      },
    ],
  },
  {
    path: "/engineering/machines/ball-screws-rolling-warm-positioning",
    title: "滚珠丝杠连续转四小时，液压腔压力涨了多少？",
    instruction: "初始压力为 1.1 MPa。图中是研究团队记录的四小时压力相对起点的倍数。",
    kind: "原始数据",
    sources: [
      {
        label: "NSK 研发团队｜进给驱动调整装置 §3.1，图 8 与图 10",
        href: "https://www.nsk.com/tools-resources/research-and-development/technical-review/2026/nsk-feed-drive-adjuster/",
      },
    ],
    steps: [
      {
        title: "对比同一起点的两种液压腔",
        text: "团队让装置在试验条件下连续运行。腔内加入中空弹性件时，液压对持续运行的响应减弱。",
        media: {
          type: "bars",
          max: 2,
          unit: "倍初始压力",
          rows: [
            {
              label: "起点",
              value: 1,
            },
            {
              label: "仅有工作液，四小时",
              value: 1.6,
            },
            {
              label: "加入中空弹性件，四小时",
              value: 1.1,
            },
          ],
        },
      },
      {
        title: "压力曲线只回答一件事",
        text: "压力表监测液压腔。丝杠轴向位置需要另一种测量，单看压力倍数无法换算加工件的位置误差。",
        media: {
          type: "pairs",
          items: [
            {
              label: "腔内液压",
              value: "看压力表读数",
            },
            {
              label: "丝杠轴向位移",
              value: "看位移测量读数",
            },
          ],
        },
      },
    ],
  },
  {
    path: "/engineering/machines/interlocking-brick-contact-geometry",
    title: "积木错开半格，哪几处还能夹住？",
    instruction: "从专利图 4 到图 7 找凸点、筒壁和侧壁，观察它们如何形成接触。",
    kind: "档案读图",
    sources: [
      {
        label: "Christiansen｜美国专利 US3005282A，图 4–7 与权利要求",
        href: "https://patents.google.com/patent/US3005282A/en",
      },
      {
        label: "美国专利图页｜两种错位方向",
        href: "https://patentimages.storage.googleapis.com/a7/70/0c/197bc84bc9afaf/US3005282.pdf#page=1",
      },
    ],
    steps: [
      {
        title: "将圆拆成两个零件",
        text: "图上的小凸点来自一块积木外表面，空心筒来自另一块的内部。翻看结构剖图，可以找到筒的外缘与积木内侧壁。",
        media: {
          type: "pairs",
          items: [
            {
              label: "小凸点",
              value: "一块积木外表面",
            },
            {
              label: "空心筒的外缘与盒体内壁",
              value: "另一块内部的接触位置",
            },
          ],
        },
      },
      {
        title: "顺长边和横向各错一次",
        text: "专利分别绘制了两种叠法。换方向后，凸点仍可以插入内部可用的间隙，并在周围表面形成夹持。",
        media: {
          type: "flow",
          items: ["确定叠放方向", "找重合范围里的凸点", "定位筒壁或侧壁", "观察剩余接触位置"],
        },
      },
    ],
  },
  {
    path: "/engineering/frontiers/hubble-primary-mirror-1990",
    title: "同一座星系，为什么星点从成团变成尖点？",
    instruction: "打开 NASA 原档并排看两幅 M100 图。日期和相机模式来自图档说明。",
    kind: "档案读图",
    sources: [
      {
        label: "NASA / STScI｜M100 修理前后原始双幅图及观测说明",
        href: "https://science.nasa.gov/asset/hubble/pictures-of-galaxy-m100-with-hubbles-old-and-new-optics/",
      },
      {
        label: "NASA｜主镜调查报告与成因记录",
        href: "https://ntrs.nasa.gov/citations/19910003124",
      },
    ],
    steps: [
      {
        title: "找到同一段旋臂",
        text: "先用星系核心和旋臂找到相近位置。旧图里亮星的光晕更宽，新图可以区分更多互相靠近的亮点。",
        media: {
          type: "pairs",
          items: [
            {
              label: "旧光路，1993 年 11 月 27 日",
              value: "第一代相机，广域模式",
            },
            {
              label: "新光路，1993 年 12 月 31 日",
              value: "第二代相机，高分辨模式",
            },
          ],
        },
      },
      {
        title: "分开读修正光路和成像设置",
        text: "主镜调查记录球差。维修更换的相机带有补偿光学，观测模式也同时变化，因此这一对图适合观察修复效果和细节变化。",
        media: {
          type: "flow",
          items: ["主镜光路缺陷", "补偿光学", "不同相机采样", "并排观察 M100"],
        },
      },
    ],
  },
  {
    path: "/engineering/frontiers/mars-climate-orbiter-1999",
    title: "一个单位标签，怎么把同一笔冲量改变了 4.45 倍？",
    instruction: "先按国际单位换算，再沿事故调查记录找产生数据和读取数据的边界。示例取 1 作换算。",
    kind: "数据复算",
    sources: [
      {
        label: "NASA 事故调查委员会｜第一阶段报告，第 17 页，单位不一致",
        href: "https://discovery.larc.nasa.gov/pdf_files/MCO_report_2.pdf#page=17",
      },
    ],
    steps: [
      {
        title: "两个相同的数字，量值不同",
        text: "磅力秒与牛顿秒都是冲量单位。将 1 磅力秒换算为牛顿秒应得到约 4.45，直接当作 1 牛顿秒会把量值缩小。",
        media: {
          type: "pairs",
          items: [
            {
              label: "生产端的 1 磅力秒",
              value: "约 4.45 牛顿秒",
            },
            {
              label: "消费端若直接读作 1 牛顿秒",
              value: "实际只有正确值的约 22.5%",
            },
          ],
        },
      },
      {
        title: "双方程序各自都能读文件",
        text: "调查组追踪到生成小冲量文件的一端和导航建模端使用了不同单位。对同一物理量做端到端的量纲核对，才有机会发现这种接口差异。",
        media: {
          type: "flow",
          items: [
            "计算推进器小冲量",
            "写入地面交换文件",
            "导航模型按规范读取",
            "核对双端单位与量值",
          ],
        },
      },
    ],
  },
  {
    path: "/engineering/frontiers/tacoma-narrows-and-the-textbook-error",
    title: "桥面在上下起伏，还是在左右扭转？",
    instruction: "对照美国国会图书馆档案，盯住同一横截面的两侧桥面。",
    kind: "档案读图",
    sources: [
      {
        label: "美国国会图书馆 HAER｜竖向振动到扭转的历史记录",
        href: "https://tile.loc.gov/storage-services/master/pnp/habshaer/wa/wa0400/wa0453/data/wa0453data.pdf#page=7",
      },
      {
        label: "美国国会图书馆 HAER｜1940 年 11 月 7 日影像档案",
        href: "https://www.loc.gov/pictures/item/wa0453.photos.370520p/",
      },
    ],
    steps: [
      {
        title: "两侧同向起伏",
        text: "早段记录描述桥面上下运动。想象从同一横截面看向桥面，两侧在同一时刻同向升降。",
        media: {
          type: "pairs",
          items: [
            {
              label: "左侧桥面",
              value: "向上时",
            },
            {
              label: "同一截面的右侧",
              value: "也向上",
            },
          ],
        },
      },
      {
        title: "两侧转向相反",
        text: "历史记录随后描述了扭转。对着同一截面看，一边在上时另一边在下。实际运动沿桥跨也有节点，需要连续影像观察。",
        media: {
          type: "pairs",
          items: [
            {
              label: "左侧桥面",
              value: "升高",
            },
            {
              label: "同一截面的右侧",
              value: "降低",
            },
          ],
        },
      },
    ],
  },
  {
    path: "/engineering/frontiers/comet-water-tank-fatigue",
    title: "水箱里的第 1,830 个循环，为什么要加上服役飞行？",
    instruction: "对照英国调查报告与 FAA 的官方档案。区分原型复现条件和事故客机。",
    kind: "原始数据",
    sources: [
      {
        label: "英国调查报告｜G‑ALYP 事故调查原文",
        href: "https://www.faa.gov/sites/faa.gov/files/2022-10/G-ALYP_Report_0.pdf",
      },
      {
        label: "美国 FAA｜调查飞机与水箱循环记录",
        href: "https://www.faa.gov/lessons_learned/transport_airplane/accidents/G-ALYV",
      },
    ],
    steps: [
      {
        title: "先补上已经飞过的循环",
        text: "G‑ALYU 入水箱之前已累计约 1,230 次飞行，之后经历约 1,830 次水箱增压循环。档案把两部分合计为约 3,060 次。",
        media: {
          type: "bars",
          max: 3200,
          unit: "次循环",
          rows: [
            {
              label: "服役飞行",
              value: 1230,
            },
            {
              label: "水箱增压",
              value: 1830,
            },
            {
              label: "合计",
              value: 3060,
            },
          ],
        },
      },
      {
        title: "两架飞机的起裂位置不同",
        text: "水箱试验的 G‑ALYU 在前部逃生舱口附近起裂。调查认定坠海的 G‑ALYP 最可能在机身顶部无线电导航设备的开口附近起裂。",
        media: {
          type: "pairs",
          items: [
            {
              label: "G‑ALYU 水箱试验",
              value: "前部逃生舱口附近",
            },
            {
              label: "G‑ALYP 事故飞机",
              value: "顶部无线电导航设备开口附近",
            },
          ],
        },
      },
    ],
  },
  {
    path: "/engineering/frontiers/i35w-minneapolis-2007",
    title: "一张旧照片能证明连接板承载够吗？",
    instruction: "先看照片能提供的线索，再看工程复核要加入的载荷资料。",
    kind: "档案读图",
    sources: [
      {
        label: "美国 NTSB｜I‑35W 调查报告，图 19 与表 6",
        href: "https://www.ntsb.gov/investigations/AccidentReports/Reports/HAR0803.pdf#page=78",
      },
      {
        label: "美国 NTSB｜调查报告，第 143–144 页照片讨论",
        href: "https://www.ntsb.gov/investigations/AccidentReports/Reports/HAR0803.pdf#page=160",
      },
    ],
    steps: [
      {
        title: "照片能留下变形线索",
        text: "事故调查组回看往年照片，查找特定位置的板件是否已经出现面外变形。某些位置的角度或清晰度使判断受限。",
        media: {
          type: "pairs",
          items: [
            {
              label: "变形形状",
              value: "可从部分旧照片观察",
            },
            {
              label: "一张照片不够清楚的位置",
              value: "需要其他时间或角度的证据",
            },
          ],
        },
      },
      {
        title: "承载复核要回到尺寸与载荷",
        text: "施工载荷、原设计和历年改造共同决定复核条件。报告分别讨论裂后取证、历史照片与结构分析。",
        media: {
          type: "flow",
          items: ["图纸和实测板件尺寸", "记录改造及施工载荷", "复核结构承载", "与现场变形证据对照"],
        },
      },
    ],
  },
  {
    path: "/engineering/frontiers/millennium-bridge-2000",
    title: "为什么给同一座人行桥加了两种阻尼装置？",
    instruction: "比对设计团队论文与项目工程师说明。两种装置根据安装处的运动方式工作。",
    kind: "结构对照",
    sources: [
      {
        label: "Dallard 等｜伦敦千禧人行桥，竣工后改造设计报告",
        href: "https://www.istructe.org/journal/volumes/volume-79-%28published-in-2001%29/issue-22/the-london-millennium-footbridge/",
      },
      {
        label: "英国皇家工程院 Ingenia｜项目工程师复盘",
        href: "https://www.ingenia.org.uk/articles/stabilising-the-london-millennium-bridge",
      },
    ],
    steps: [
      {
        title: "有相对移动，就能耗散能量",
        text: "黏滞阻尼器跨接两个会相对移动的部分。相对速度产生阻力，振动的部分能量被装置耗散。",
        media: {
          type: "flow",
          items: ["桥面与支承相对移动", "推动黏滞阻尼器", "装置耗散振动能量"],
        },
      },
      {
        title: "对准某种振动，再让配重参与",
        text: "调谐质量阻尼器使用可运动的配重。配重频率匹配某个振动模态，桥面运动就能由这套质量和阻尼装置吸收一部分。",
        media: {
          type: "flow",
          items: ["确定需要抑制的振动模态", "匹配配重和弹性元件", "让阻尼耗散配重运动的能量"],
        },
      },
    ],
  },
] satisfies readonly ArticlePlate[];
