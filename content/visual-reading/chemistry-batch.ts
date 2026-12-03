import type { ArticlePlate } from "./types";

export const chemistryBatch = [
  {
    path: "/chemistry/concepts/why-bigleaf-hydrangeas-turn-blue",
    title: "怎么用两条光谱验证一片蓝色萼片？",
    instruction: "随图 2 把活细胞与重建色素配对。流程为读图示意。",
    kind: "结构对照",
    sources: [
      {
        label: "Yoshida 原始报告 · 图 2、表 2",
        href: "https://yamadazaidan.jp/wordpress/wp-content/uploads/2021/09/2001_yoshida.pdf#page=4",
      },
    ],
    steps: [
      {
        title: "只比较左边的蓝色样本",
        text: "沿同一波长轴看蓝色细胞与重建色素的两个宽峰。峰位和形状接近，说明模型能重建一部分物理特征。",
        media: {
          type: "pairs",
          items: [
            { label: "虚线", value: "蓝色细胞的吸收" },
            { label: "实线", value: "重建色素的吸收" },
          ],
        },
      },
      {
        title: "再换成红色对照",
        text: "右图在同一对照方式下换红色样本。光谱近似的组合可能有多种，表 2 的成分比例和细胞内测量还需一起解释。",
        media: {
          type: "flow",
          items: ["蓝色样本的谱形", "用红色样本复查方法", "用成分表排除等效解释"],
        },
      },
    ],
  },
  {
    path: "/chemistry/concepts/why-clear-tap-water-leaves-kettle-scale",
    title: "烧完水以后，为什么冷却阶段还在析垢？",
    instruction: "两根柱使用同一比例尺。数值根据图 8b 读出，均为约数。",
    kind: "原始数据",
    sources: [
      {
        label: "Al-Gailani 等 · 饮用水析垢研究图 8",
        href: "https://eprints.whiterose.ac.uk/id/eprint/158884/1/Inorganic_Mineral.pdf#page=11",
      },
    ],
    steps: [
      {
        title: "实测与模型分开读",
        text: "纵轴是冷却期析出量除以加热期析出量。两项在这次试验中都超过 1，模型对两阶段差别的估计偏大。",
        media: {
          type: "bars",
          max: 4,
          unit: "倍",
          rows: [
            { label: "实验 · 读图约值", value: 1.75 },
            { label: "模型 · 读图约值", value: 3.3 },
          ],
        },
      },
      {
        title: "析出来的东西去了哪里",
        text: "在设备表面收集的部分与留在液体中的颗粒要分别记录。测得的沉积质量还取决于采样位置。",
        media: {
          type: "pairs",
          items: [
            { label: "液体", value: "悬浮晶体或剩余溶解离子" },
            { label: "设备内壁", value: "留在表面的附着沉积" },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/concepts/why-sparkling-drinks-bubble-in-chains",
    title: "为什么第一颗气泡离开以后，原地还会冒出下一颗？",
    instruction: "用高速录像所见结构追一轮。流程图为示意。",
    kind: "机制示意",
    sources: [
      {
        label: "Liger-Belair 等 · 香槟纤维成核高速录像研究",
        href: "https://pubs.acs.org/doi/abs/10.1021/jp051650y",
      },
    ],
    steps: [
      {
        title: "先找储气的小腔",
        text: "中空纤维内保留少量气体。液体中的二氧化碳补进小腔，气泡便从同一个开口长出。",
        media: {
          type: "flow",
          items: ["液体中的二氧化碳", "已有气体的纤维小腔", "开口附近的气泡长大"],
        },
      },
      {
        title: "上升路线和发泡位置分开看",
        text: "气泡脱离后，若纤维内仍留气体，下一次发泡有了起点。泡串上方的空间间距还会受上升速度影响。",
        media: {
          type: "pairs",
          items: [
            { label: "杯壁附近", value: "看每次从哪里出泡" },
            { label: "泡串上方", value: "看上升速度和泡距" },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/concepts/why-road-salt-melts-ice-below-zero",
    title: "路面温度没变，为什么盐水还会再结冰？",
    instruction: "在手册图 16 上固定一条水平温度线，只追氯化钠。图解为平衡条件的示意。",
    kind: "机制示意",
    sources: [
      {
        label: "美国联邦公路管理局 · 盐水相图与图 16",
        href: "https://www.fhwa.dot.gov/publications/research/safety/95202/005.cfm",
      },
    ],
    steps: [
      {
        title: "先读共晶点的两个坐标",
        text: "约 −21 °C 与 23% 是氯化钠和水系统共晶条件的温度与质量分数。道路上能否及时形成盐水还取决于接触和来水情况。",
        media: {
          type: "pairs",
          items: [
            { label: "最低平衡温度", value: "约 −21 °C" },
            { label: "对应氯化钠质量分数", value: "约 23%" },
          ],
        },
      },
      {
        title: "保持温度，把组成向淡处移动",
        text: "融雪水加入后，原来能全为液体的混合物可能跨到冰与液体共存的区域。相图说明的是这个变化方向。",
        media: {
          type: "flow",
          items: ["已有液态盐水", "融雪稀释盐水", "同温下进入冰与液体共存区"],
        },
      },
    ],
  },
  {
    path: "/chemistry/concepts/acid-strength-is-not-concentration",
    title: "哪杯饮料的 pH 更低，哪杯却更难滴定到 7？",
    instruction: "只比较同一张实测表的 T 与 G 两列，分别读取两种测量。",
    kind: "原始数据",
    sources: [
      {
        label: "饮料酸度实测 · 表 2，初始 pH 与滴定量",
        href: "https://www.rde.ac/journal/view.php?number=729&view=citations#:~:text=Titratable%20acidity%20to%20pH%207.0",
      },
    ],
    steps: [
      {
        title: "比较起始 pH",
        text: "T 的起始 pH 更低。pH 用对数标度记录此刻的氢离子活度，两项相差 0.12，活度约相差 1.32 倍。",
        media: {
          type: "pairs",
          items: [
            { label: "T", value: "pH 2.73" },
            { label: "G", value: "pH 2.85" },
          ],
        },
      },
      {
        title: "换成同一个滴定终点",
        text: "到达 pH 7.0 时，G 需要更多碱。滴定量纳入了在滴定过程中继续提供质子的组分。",
        media: {
          type: "bars",
          max: 50,
          unit: "mmol/L",
          rows: [
            { label: "T 所需碱量", value: 41.66 },
            { label: "G 所需碱量", value: 46.66 },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/concepts/isotope-pattern-mass-spectrum-workshop",
    title: "一个氯为什么在质谱里留下相隔 2 的一对峰？",
    instruction: "先看实测峰的位置，再用近似丰度构造模型。模型柱以主峰为 100。",
    kind: "结构对照",
    sources: [
      {
        label: "NIST · 氯苯实测电子电离谱",
        href: "https://webbook.nist.gov/cgi/cbook.cgi?ID=C108907&Mask=200#Mass-Spec",
      },
      {
        label: "CIAAW · 氯同位素天然丰度区间",
        href: "https://ciaaw.org/chlorine.htm",
      },
    ],
    steps: [
      {
        title: "在 112 与 114 附近读谱",
        text: "把氯苯实测图放大到分子离子附近。两支相隔约 2 的峰可以同一个氯的两种同位素核对。",
        media: {
          type: "pairs",
          items: [
            { label: "主配对峰", value: "m/z 约 112" },
            { label: "较小配对峰", value: "m/z 约 114" },
          ],
        },
      },
      {
        title: "用近似天然丰度预测一次",
        text: "按 ³⁵Cl 与 ³⁷Cl 约 3∶1 简化，只考虑氯。实测谱还包含碳同位素和碎片，113、77 等位置另作判断。",
        media: {
          type: "bars",
          max: 100,
          unit: "%（模型主峰为 100）",
          rows: [
            { label: "³⁵Cl 对应峰", value: 100 },
            { label: "³⁷Cl 对应峰", value: 33 },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/concepts/chromatography",
    title: "同一张色谱里，哪一对相邻峰更难分开？",
    instruction: "从 Agilent 实验报告中各挑一对相邻峰。折返查看距离和分离度两个指标。",
    kind: "原始数据",
    sources: [
      {
        label: "Agilent 原始实验报告 5989-6268EN · 图 2 与表 3",
        href: "https://www.agilent.com/cs/library/applications/5991-1023EN.pdf#page=125",
      },
    ],
    steps: [
      {
        title: "从早出峰读到晚出峰",
        text: "图 2 叠合了六次进样。前一对的平均保留时间差 0.557 分钟，后一对差 0.261 分钟。",
        media: {
          type: "pairs",
          items: [
            { label: "对乙酰氨基酚 · 咖啡因", value: "0.784 → 1.341 分钟" },
            { label: "苯甲酸 · 水杨酸", value: "4.730 → 4.991 分钟" },
          ],
        },
      },
      {
        title: "用峰宽一起计算分离度",
        text: "方向和间距要同宽度一起读。六次叠图重合说明结果重复得好，末尾一对峰的分开程度仍比第一对小。",
        media: {
          type: "bars",
          max: 9,
          unit: "（无量纲）",
          rows: [
            { label: "前一对", value: 8.117 },
            { label: "后一对", value: 1.139 },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/concepts/photochemistry",
    title: "一道吸收峰变弱时，为什么还要去找另一道峰？",
    instruction: "跟随图 2a 比较同一样品照光前后。这里只转述吸收变化方向。",
    kind: "原始数据",
    sources: [
      {
        label: "Hada 等 · 原论文图 2a 以及图注",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6744564/#Fig2",
      },
    ],
    steps: [
      {
        title: "先固定两个观察波段",
        text: "300 nm 附近吸收变弱，450 nm 一带反向变强。一次照光改变了两个波段的相对表现。",
        media: {
          type: "pairs",
          items: [
            { label: "约 300 nm", value: "照光后吸收减弱" },
            { label: "约 450 nm", value: "照光后吸收增强" },
          ],
        },
      },
      {
        title: "再问吸收变化支持哪一级结论",
        text: "光谱支持构型组成发生变化。单凭这两处变化无法给出转化百分比，需要浓度与吸收系数等信息。",
        media: {
          type: "flow",
          items: ["比较两条谱线", "发现不同波段趋势相反", "结合模型判断构型变化"],
        },
      },
    ],
  },
  {
    path: "/chemistry/concepts/raoults-law",
    title: "压强变化怎么从毫米汞柱变成无单位的比例？",
    instruction: "读拉乌尔 1887 年表中的水样例。同温下以纯溶剂蒸气压作参照，流程为计算示意。",
    kind: "档案读图",
    sources: [
      {
        label: "拉乌尔 1887 年论文英译 · 公式和溶剂表",
        href: "https://web.lemoyne.edu/~giunta/raoult2.html",
      },
    ],
    steps: [
      {
        title: "先读两份压强",
        text: "纯溶剂与加入低挥发性溶质后的蒸气压要在同一温度下比较。两者相减是压力差，再除以纯溶剂压强才得相对下降。",
        media: {
          type: "flow",
          items: ["纯溶剂压强 f · 溶液压强 f′", "求压力差 f − f′", "除以 f 消去压强单位"],
        },
      },
      {
        title: "核对历史表对水给出的值",
        text: "原表把各溶剂换成同一个分子数口径。水一行印的是 0.0102，按表中列出的两个数复算约为 0.0103。",
        media: {
          type: "pairs",
          items: [
            { label: "原表给出的水样比例", value: "0.0102" },
            { label: "用表中数字复算", value: "0.185 ÷ 18 ≈ 0.0103" },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/methods/thermal-analysis",
    title: "同一块铟的熔化峰，为什么要读温度和面积？",
    instruction: "用 NIST 铟标准物质证书分开核对两个量。",
    kind: "原始数据",
    sources: [
      {
        label: "NIST SRM 2232a · 表 1 与 DSC 校准说明",
        href: "https://tsapps.nist.gov/srmext/certificates/2232a.pdf",
      },
    ],
    steps: [
      {
        title: "沿温度轴找相变起点",
        text: "温标校准读规范定义的外推起始温度。用峰顶位置替代这一点会改变读数。",
        media: {
          type: "pairs",
          items: [
            { label: "认证熔点", value: "156.5985 ± 0.0003 °C" },
            { label: "对应量", value: "温度轴上的位置" },
          ],
        },
      },
      {
        title: "取基线以上的峰面积",
        text: "峰面积关联试样吸收的能量。按质量归算得到熔化焓，适用于能量尺度校准。",
        media: {
          type: "pairs",
          items: [
            { label: "认证熔化焓", value: "28.58 ± 0.17 J/g" },
            { label: "对应量", value: "每克试样的相变能量" },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/methods/x-ray-crystallography",
    title: "盐的两条衍射线，为什么能指回同一条晶胞边？",
    instruction: "使用国家标准局 1953 年的氯化钠粉末衍射表。每条读数按对应晶面换算。",
    kind: "原始数据",
    sources: [
      {
        label: "NBS Circular 539 · 印刷第 43 页的 26 °C 序列",
        href: "https://nvlpubs.nist.gov/nistpubs/Legacy/circ/nbscircular539v2.pdf#page=47",
      },
    ],
    steps: [
      {
        title: "先抄下两个不同的面间距",
        text: "这两个读数描述晶体内不同方向的一组平行晶面。方向不同，面间距也不同。",
        media: {
          type: "pairs",
          items: [
            { label: "(111) 晶面", value: "3.258 Å" },
            { label: "(200) 晶面", value: "2.821 Å" },
          ],
        },
      },
      {
        title: "换算到同一条晶胞边",
        text: "立方晶胞取面间距乘指数平方和的平方根。两个结果受表中舍入影响，均约为 5.64 埃。",
        media: {
          type: "pairs",
          items: [
            { label: "(111)", value: "3.258 × √3 ≈ 5.643 Å" },
            { label: "(200)", value: "2.821 × 2 = 5.642 Å" },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/milestones/perrin-1909-brownian",
    title: "显微镜向上移同样远，佩兰的颗粒数怎样减少？",
    instruction: "用佩兰第 22 节四层相对浓度。最低一层归一化为 100。",
    kind: "原始数据",
    sources: [
      {
        label: "佩兰《布朗运动和分子实在性》 · 第 22 节原文",
        href: "https://fr.wikisource.org/wiki/Mouvement_brownien_et_r%C3%A9alit%C3%A9_mol%C3%A9culaire",
      },
    ],
    steps: [
      {
        title: "把四个焦面排成一列",
        text: "佩兰记录了半径约 0.212 微米的颗粒。四次取样高度每次相差 30 微米，相对浓度逐层减小。",
        media: {
          type: "bars",
          max: 100,
          unit: "（最低焦面为 100）",
          rows: [
            { label: "5 µm", value: 100 },
            { label: "35 µm", value: 47 },
            { label: "65 µm", value: 22.6 },
            { label: "95 µm", value: 12 },
          ],
        },
      },
      {
        title: "用后一层除以前一层",
        text: "三次比值都接近一半，差值却从 53 缩到 10.6。相同高度间隔下，这种读法显示近似指数型稀疏化。",
        media: {
          type: "pairs",
          items: [
            { label: "35 / 5 µm 两层浓度比", value: "0.47" },
            { label: "65 / 35 µm 两层浓度比", value: "约 0.48" },
            { label: "95 / 65 µm 两层浓度比", value: "约 0.53" },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/milestones/bunsen-kirchhoff-1860-cesium",
    title: "两条都叫天蓝色的线，为什么值得分开记录？",
    instruction: "把 NIST 中性铯表的两条现代波长换成纳米，再读线间差。",
    kind: "原始数据",
    sources: [
      {
        label: "本生与基尔霍夫 1860 年第一报告 · 英译原刊",
        href: "https://upload.wikimedia.org/wikipedia/commons/5/5a/London%2C_Edinburgh_and_Dublin_Philosophical_Magazine_and_Journal_of_Science_%28IA_londonedinburghd20lond%29.pdf#page=105",
      },
      {
        label: "NIST · 中性铯持续谱线表前两行",
        href: "https://physics.nist.gov/PhysRefData/Handbook/Tables/cesiumtable3.htm",
      },
    ],
    steps: [
      {
        title: "把埃换成纳米",
        text: "现代中性铯表首两行用埃作单位。换成纳米可以把两支线标到同一条可见光尺上。",
        media: {
          type: "pairs",
          items: [
            { label: "第一支 4555.28 Å", value: "455.528 nm" },
            { label: "第二支 4593.17 Å", value: "459.317 nm" },
          ],
        },
      },
      {
        title: "看间隔与共同起点",
        text: "两线间隔 3.789 nm。它们在现代谱表上都从 6s 基态出发，却通往不同上能级。颜色词无法记录这样的结构。",
        media: {
          type: "pairs",
          items: [
            { label: "共同下能级", value: "6s 基态" },
            { label: "可复算的线间隔", value: "459.317 − 455.528 = 3.789 nm" },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/milestones/mendeleev-periodic-law",
    title: "门捷列夫把更重的碲放在碘前面，原表怎样写？",
    instruction: "先按 1869 年的质量数读，再按相似元素的两行读。问号是原表的一部分。",
    kind: "档案读图",
    sources: [
      {
        label: "门捷列夫 1869 年期刊文本英译 · 原表转录",
        href: "https://web.lemoyne.edu/~giunta/mendeleev.html",
      },
    ],
    steps: [
      {
        title: "只按历史质量数走一遍",
        text: "原表记 Te 为约 128 后带问号，J 表示碘，为 127。照质量由小到大，两者顺序会是碘在前。",
        media: {
          type: "pairs",
          items: [
            { label: "碘 J", value: "127" },
            { label: "碲 Te", value: "128?" },
          ],
        },
      },
      {
        title: "再按原表的同族关系读",
        text: "原表让碲和氧、硫、硒相邻，碘接在氟、氯、溴后面。正是同族化学性质保留了与单纯称重排序不同的次序。",
        media: {
          type: "pairs",
          items: [
            { label: "含碲的一行", value: "O · S · Se · Te" },
            { label: "含碘的一行", value: "F · Cl · Br · J" },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/milestones/geim-novoselov-2004-graphene",
    title: "同一张石墨烯图上，为什么两个高度差不能混用？",
    instruction: "在原论文图 1C 上分别定位衬底、平展薄片和翻折处。",
    kind: "原始数据",
    sources: [
      {
        label: "Novoselov 等 2004 年原稿 · 图 1C 的 AFM 图和图注",
        href: "https://arxiv.org/pdf/cond-mat/0410550#page=4",
      },
    ],
    steps: [
      {
        title: "从衬底读到薄片",
        text: "先用二氧化硅作参照。原稿标平展区比衬底高 0.8 nm，这个量是图上该薄片的表观台阶。",
        media: {
          type: "pairs",
          items: [
            { label: "参考面", value: "深褐色二氧化硅衬底" },
            { label: "相邻平展区", value: "约高 0.8 nm" },
          ],
        },
      },
      {
        title: "只比较紧邻的折叠内外",
        text: "第二次把平展薄片作为参照，折起的一小段比它高约 0.4 nm。参照换了，两个数字并不矛盾。",
        media: {
          type: "pairs",
          items: [
            { label: "平展区相对衬底", value: "0.8 nm" },
            { label: "折叠区相对衬底", value: "1.2 nm" },
            { label: "折叠区相对平展区", value: "相差约 0.4 nm" },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/milestones/moseley-1913-xray-atomic-number",
    title: "铜和锌的谱线，怎样从波长表变成频率比较？",
    instruction: "用莫塞莱续篇表 I 的 Kα 谱线，先比较波长，再倒数与开方。比值均经舍入。",
    kind: "原始数据",
    sources: [
      {
        label: "莫塞莱 1914 年续篇原刊 · 刊页 708 表 I",
        href: "https://web.mit.edu/8.13/www/pdf_files/moseley-1913-high-freq-spectra-elements-part2.pdf#page=6",
      },
    ],
    steps: [
      {
        title: "读两种相邻元素的同一线族",
        text: "Kα 必须与 Kα 对读。表中从铜到锌，原子序数增加一，波长缩短。",
        media: {
          type: "pairs",
          items: [
            { label: "铜 Z = 29", value: "1.549 × 10⁻⁸ cm" },
            { label: "锌 Z = 30", value: "1.445 × 10⁻⁸ cm" },
          ],
        },
      },
      {
        title: "做一次倒数比较、一次开方",
        text: "更短的波长对应更高频率。把完整数据用频率平方根作纵轴时，才看得到莫塞莱用来识别整数间隔的趋势。",
        media: {
          type: "flow",
          items: ["锌对铜的频率比", "1.549 ÷ 1.445 ≈ 1.072", "频率平方根之比约 1.035"],
        },
      },
    ],
  },
  {
    path: "/chemistry/milestones/kroto-1985-buckminsterfullerene",
    title: "一个突出的质谱峰，离「足球形」还差哪一步证据？",
    instruction: "把 1985 年原刊图 1 中测到的信号与作者提出的几何分开。",
    kind: "档案读图",
    sources: [
      {
        label: "Kroto 等 1985 年原论文 · 图 1 与结构假说",
        href: "https://moodle2.units.it/pluginfile.php/842255/mod_resource/content/0/nature%20kroto.pdf#page=2",
      },
    ],
    steps: [
      {
        title: "先认两个团簇的质量位置",
        text: "按每个碳约 12 Da、离子带一个单位电荷计算，60 与 70 个碳的位置分别约为 720 与 840。图 1 用原子数标记横轴。",
        media: {
          type: "pairs",
          items: [
            { label: "C₆₀ 的近似 m/z", value: "60 × 12 = 720" },
            { label: "C₇₀ 的近似 m/z", value: "70 × 12 = 840" },
          ],
        },
      },
      {
        title: "看形状提议新增了什么",
        text: "作者用截角二十面体解释稳定的六十碳团簇：每个顶点放一个碳。峰支持质量，形状需要独立的结构证据。",
        media: {
          type: "pairs",
          items: [
            { label: "顶点上的碳", value: "60 个" },
            { label: "提议的面", value: "12 个五边形和 20 个六边形" },
          ],
        },
      },
    ],
  },
  {
    path: "/chemistry/milestones/faraday-electrolysis-laws",
    title: "法拉第一共读了两组体积，怎样看出电极形状的影响？",
    instruction: "只在各自同一组内比较。体积保留原刊的体积单位。",
    kind: "原始数据",
    sources: [
      {
        label: "法拉第博物馆 · 《电学实验研究》第七系列第 715 段",
        href: "https://museufaraday.tecnico.ulisboa.pt/Books/Experimental%20Researches%20in%20Electricity,%20Volume%201,%20by%20Michael%20Faraday.html#:~:text=An%20instrument%20with%20two%20wires%20evolved%2074.3",
      },
    ],
    steps: [
      {
        title: "第一组 · 看最高与最低",
        text: "从同一股电流下的三台仪器读到的数相近。金属丝与片状电极相差 1.05 体积单位。",
        media: {
          type: "pairs",
          items: [
            { label: "金属丝", value: "74.3" },
            { label: "片状电极", value: "73.25" },
            { label: "分别记录后相加", value: "73.65" },
          ],
        },
      },
      {
        title: "第二组 · 换一组再比较",
        text: "两台仪器这次读成同一个数。两次组内对照都更接近相同体积，组与组的总电量并未固定。",
        media: {
          type: "pairs",
          items: [
            { label: "金属丝", value: "55.3" },
            { label: "片状电极", value: "55.3" },
            { label: "分别记录后相加", value: "54.4" },
          ],
        },
      },
    ],
  },
] satisfies readonly ArticlePlate[];
