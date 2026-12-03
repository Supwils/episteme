import type { ArticlePlate } from "./types";

export const additionalSciencePlates = [
  {
    path: "/universe-physics/knowledge-base/热力学--joule-1850-mechanical-equivalent",
    title: "焦耳表九的第一行，为什么有两个答案？",
    instruction: "先在原刊中找到 Water 一行，再用右边两列核对称量口径。图为 1850 年原刊节选。",
    kind: "档案读图",
    sources: [
      {
        label: "焦耳 1850 年原刊 · 印刷第 82 页表九",
        href: "https://www3.nd.edu/~powers/ame.20231/joule1850.pdf#page=23",
      },
    ],
    steps: [
      {
        title: "先横读同一行",
        text: "两列都是水摩擦系列。列头区分空气中称重与折算成真空称重的口径，桨轮实验仍在同一套装置里完成。",
        media: {
          type: "image",
          id: "universe-physics-joule-1850-table-ix",
          alt: "原刊表九，水摩擦行的空气列为 773.640，真空归算列为 772.692",
        },
      },
      {
        title: "把差值写到两列旁边",
        text: "空气中的浮力影响称量。用同一组数据更换称量口径，每个实验热单位的机械功估计相差 0.948 英尺磅，约为归算值的 0.12%。",
        media: {
          type: "pairs",
          items: [
            { label: "按空气中称重", value: "773.640 英尺磅" },
            { label: "按真空称重归算", value: "772.692 英尺磅" },
            { label: "同一行两列之差", value: "0.948 英尺磅" },
          ],
        },
      },
    ],
  },
  {
    path: "/cosmology/knowledge-base/宇宙学观测--eddington-1919-eclipse",
    title: "同一组日食底片，换一种比例尺会差多少？",
    instruction: "把索布拉尔天体照相镜的两次归算放在同一刻度上，再到原刊核对它们用的是什么底片。",
    kind: "原始数据",
    sources: [
      {
        label: "戴森等人原报告 · 印刷第 311 页方程",
        href: "https://astronomyforchange.org/wp-content/uploads/2021/06/DysonOriginalPaper_1919TSE_rsta.1920.0009.pdf#page=22",
      },
      {
        label: "同一报告 · 印刷第 312 页两种归算",
        href: "https://astronomyforchange.org/wp-content/uploads/2021/06/DysonOriginalPaper_1919TSE_rsta.1920.0009.pdf#page=23",
      },
    ],
    steps: [
      {
        title: "同一批底片的两种归算",
        text: "一套归算使用底片给出的表观比例尺差，另一套只算折射差与光行差带来的比例尺变化。报告把两项结果都折合到太阳边缘，两者差 0.59 角秒。",
        media: {
          type: "bars",
          max: 2,
          unit: "角秒",
          rows: [
            { label: "沿用表观比例尺差", value: 0.93 },
            { label: "采用折射差和光行差", value: 1.52 },
          ],
        },
      },
      {
        title: "回到底片方程",
        text: "原刊右侧的编号对应单张底片。第 15 张缺一颗用于计算的恒星，方程随之更改。图中的方程右端用测微螺旋的转数表示，归算后才能得到角秒。",
        media: {
          type: "image",
          id: "cosmology-1919-sobral-plate-equations",
          alt: "1920 年报告第 311 页原件节选，最右列为索布拉尔底片编号",
        },
      },
    ],
  },
  {
    path: "/earth-science/event-analyses/hunga-tonga-eruption-observation-2022",
    title: "同一只夏威夷浮标，为什么记录到两次波浪到达？",
    instruction:
      "先在同一只浮标上比较两次到达，再打开近岸验潮站的对照。条长用 1 月 15 日 08:00 UTC 后的分钟数。",
    kind: "原始数据",
    sources: [
      {
        label: "《Ocean Science》原始观测 · 图 4 与希洛段落",
        href: "https://os.copernicus.org/articles/19/517/2023/#F4",
      },
    ],
    steps: [
      {
        title: "离岸 51407 浮标",
        text: "图 4c 把海底压力换算成水位。沿地表传播的大气扰动驱动的先导波先到，约两小时后出现从海上传来的海啸波。时间依原论文图注。",
        media: {
          type: "bars",
          max: 240,
          unit: "分钟",
          rows: [
            { label: "先导波 · 08:54 UTC", value: 54 },
            { label: "海上传播波 · 约 10:54 UTC", value: 174 },
          ],
        },
      },
      {
        title: "岸边 1617760 验潮站",
        text: "希洛岸边另有一套记录。最先出现的水位信号在 09:28 UTC，且水位先向下偏离。研究者认为它很可能是绕岛传播、经近岸地形作用的自由波。",
        media: {
          type: "pairs",
          items: [
            { label: "先导水位信号", value: "09:28 UTC" },
            { label: "海上传播波", value: "约 11:37 UTC" },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/figures/lavoisier",
    title: "冰量热计有两处排水，哪一处能算热量？",
    instruction: "在 1789 年图版的剖面上先定位出口，再展开两条融水路径。箭头为读图示意。",
    kind: "档案读图",
    sources: [
      {
        label: "科学史研究所藏《化学纲要》 · 第 VI 图版",
        href: "https://digital.sciencehistory.org/works/v979v4270/viewer/sf2686060",
      },
      {
        label: "拉瓦锡《化学纲要》 · 第三部分第一章装置说明",
        href: "https://www.isnature.org/Files/Lavoisier1789-Traite_elementaire_de_chimie.htm",
      },
    ],
    steps: [
      {
        title: "三层腔体，两路排水",
        text: "图 3 画出放样品的内室、收取样品放热所融冰水的中层，以及隔开环境热的外层。一个出口在中轴，另一条水路从旁边引出。",
        media: {
          type: "image",
          id: "chemistry-lavoisier-ice-calorimeter-1789",
          alt: "冰量热计原版铜版图纵剖面。中轴下方和右侧各有一条出水路径",
        },
      },
      {
        title: "中层融水进测量账",
        text: "样品放出的热先到中层的冰。只要融水与外层隔离，就可以称这一路水，以估计样品放出的热。",
        media: {
          type: "flow",
          items: ["内室的样品放热", "中层冰融化", "从中轴收集并称重"],
        },
      },
      {
        title: "外层融水另排",
        text: "外层冰承担和环境交换热量的作用。两路水一旦混合，即使天平读得很准，也会把一部分环境影响当成样品放出的热。",
        media: {
          type: "flow",
          items: ["室内空气传热", "外层防护冰融化", "从侧边另行排出"],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/生态学--极地生态",
    title: "卫星拍到了冰裂开，怎样推断帝企鹅繁殖受影响？",
    instruction: "对照 Verdi Inlet 原始卫星影像与论文时间记录。黄圈标记群落粪迹像元。",
    kind: "档案读图",
    sources: [
      {
        label: "Fretwell 等 · 图 5 的 Copernicus Sentinel-2 原始影像",
        href: "https://www.nature.com/articles/s43247-023-00927-x/figures/5",
      },
      {
        label: "原论文 · Verdi Inlet 段与方法",
        href: "https://www.nature.com/articles/s43247-023-00927-x",
      },
    ],
    steps: [
      {
        title: "先找同一座海湾里的三个日期",
        text: "固定冰在第一帧连成一片，研究者用黄圈指出褐色的群落痕迹。对照后两帧岸线所在的位置，观察深色开水怎样进入原来的冰面。",
        media: {
          type: "image",
          id: "life-science-verdi-inlet-sentinel2-sequence",
          alt: "同一海湾三期卫星影像，上至下为 2022 年 10 月 21 日、10 月 28 日和 11 月 4 日",
        },
      },
      {
        title: "再把破裂日期与离巢窗口对齐",
        text: "研究组用固定冰破裂过早、随后附近找不到群落痕迹来约束判断。影像提供了时间和位置，结论是对繁殖的推断，无法逐只核实幼鸟。",
        media: {
          type: "pairs",
          items: [
            { label: "10 月 31 日至 11 月 4 日之间", value: "湾内固定冰破裂" },
            { label: "12 月初", value: "湾内固定冰已消散，附近未检出粪迹" },
            { label: "通常离巢期", value: "12 月到次年 1 月初" },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/figures/vesalius",
    title: "两张《人体的构造》卷首，怎样看出哪张晚了十二年？",
    instruction: "切换两份馆藏原件，每次看画面中央的骨架、左侧人物和骨架上方的题铭。",
    kind: "档案读图",
    sources: [
      {
        label: "惠康收藏 · 1543 年卷首",
        href: "https://wellcomecollection.org/works/jer774fh",
      },
      {
        label: "伊利诺伊大学芝加哥分校 · 1555 年卷首",
        href: "https://collections.carli.illinois.edu/digital/collection/uic_etp/id/9/",
      },
      {
        label: "密苏里大学馆藏 · 两版图像对读",
        href: "https://library.missouri.edu/specialcollections/exhibits/show/vesalius500/fabrica/a-tale-of-two-title-pages",
      },
    ],
    steps: [
      {
        title: "1543 年 · 长杆与帕多瓦",
        text: "中央骨架斜扶一根长杆。左侧攀柱人未着衣，骨架上方的题铭把作者介绍为帕多瓦的教师。先记这三个位置，再切换下一版。",
        media: {
          type: "image",
          id: "medicine-vesalius-title-page-1543",
          alt: "1543 年卷首木刻，骨架手持长杆，画面左侧有人攀柱，上方题铭印出帕多瓦",
        },
      },
      {
        title: "1555 年 · 镰刀与宫廷身份",
        text: "同一位置的骨架改持镰刀，攀柱人变为着衣人物，题铭列出的身份也包括查理五世的御医。卷首能辨别版次，正文的解剖观点还需要逐页对读。",
        media: {
          type: "image",
          id: "medicine-vesalius-title-page-1555",
          alt: "1555 年卷首木刻，骨架手中长杆带镰刀，攀柱人物已经着衣",
        },
      },
    ],
  },
  {
    path: "/computer-science/concepts/floating-point-and-ieee754",
    title: "三个数完全一样，换个括号为什么就丢了 1？",
    instruction:
      "两条路线都使用 10¹⁶、−10¹⁶ 和 1，按 binary64 最近偶数规则在每次加法后舍入。流程为可复算示例。",
    kind: "机制示意",
    sources: [
      {
        label: "Goldberg 原文 · 括号与舍入示例",
        href: "https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html",
      },
      {
        label: "Python 官方文档 · 浮点表示与计算误差",
        href: "https://docs.python.org/3/tutorial/floatingpoint.html",
      },
    ],
    steps: [
      {
        title: "先让两个大数抵消",
        text: "大数恰好互为相反数。先相加得到精确的 0，下一步加上的 1 也能精确表示。",
        media: {
          type: "flow",
          items: ["10¹⁶ + (−10¹⁶)", "中间值 0", "0 + 1 得 1"],
        },
      },
      {
        title: "先把 1 加进负数",
        text: "负的 10¹⁶ 向零方向的下一个可表示数相距 2。加 1 恰好到两点之间，最近偶数规则把它舍回 −10¹⁶。最后的大数再抵消，只剩 0。",
        media: {
          type: "flow",
          items: ["−10¹⁶ + 1", "舍入回 −10¹⁶", "10¹⁶ + (−10¹⁶) 得 0"],
        },
      },
    ],
  },
] satisfies readonly ArticlePlate[];
