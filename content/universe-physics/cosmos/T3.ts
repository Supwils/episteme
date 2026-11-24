import type { TierContent } from "@/subjects/physics/lib/content";

const content: TierContent = {
  tier: "T3",
  name: { primary: "本星系群", latin: "Local Group" },
  tagline: "我们这个「双星系」邻里",
  whisper: "银河系和仙女星系正在靠近，众多矮星系分布在两者周围。",
  dataCards: [
    {
      label: "邻里尺度",
      latinLabel: "Extent",
      value: "约数Mpc",
      hint: "成员范围与边界定义有关",
    },
    {
      label: "2012成员名录",
      latinLabel: "Historical census",
      value: "73个矮成员",
      hint: "McConnachie明确/很可能成员；另计MW/M31，非当前总数",
    },
    {
      label: "总质量量级",
      latinLabel: "Mass",
      value: "数×10¹² M⊙",
      hint: "含暗物质；依动力学方法与模型",
    },
    {
      label: "MW ↔ M31",
      latinLabel: "MW–Andromeda",
      value: "约780 kpc",
      hint: "McConnachie 2012 编录的日心距离为 783±25 kpc",
    },
    {
      label: "相对径向速度",
      latinLabel: "v_rad (M31)",
      value: "约−110 km/s",
      hint: "van der Marel 等 2012 换算到银河系参考系",
    },
    {
      label: "并合预报",
      latinLabel: "MW–M31 future",
      value: "取决于轨道与质量",
      hint: "同以 100 亿年为窗口，2025 与 2026 模型得出不同概率",
    },
    {
      label: "测横向运动",
      latinLabel: "Proper motion",
      value: "HST + Gaia",
      hint: "天空中的微小角位移与卫星引力影响轨道预报",
    },
    {
      label: "零速度半径",
      latinLabel: "Zero-velocity radius",
      value: "0.96±0.03 Mpc",
      hint: "2009球对称模型与30个邻近星系样本",
    },
    {
      label: "本地空洞",
      latinLabel: "Local Void",
      value: "数十Mpc尺度",
      hint: "与本地薄片毗邻的低密度区域，尺度随方向而变",
    },
    {
      label: "GSE并合",
      latinLabel: "GSE merger",
      value: "约100亿年前",
      hint: "Helmi等2018；Gaia DR2与化学/年龄证据",
    },
    {
      label: "薄片取样厚度",
      latinLabel: "Local Sheet slice",
      value: "SGZ=0±1.5 Mpc",
      hint: "Tully2008的选取切片；总厚度3Mpc",
    },
  ],
  narrative: [
    {
      heading: "两个主要质量中心，还有孤立的近邻",
      body: [
        "银河系和 M31 是本星系群的两个主要质量中心，分别伴随许多矮卫星，外缘也有较孤立的矮星系。M33 是第三个主要旋涡星系。观测给出 M33 与 M31 的现今距离和速度范围，重建两者的束缚关系及过去近掠史还需要估计暗物质晕的质量，并在引力模型中推算轨道。",
        "McConnachie 2012 汇编了距太阳约 3 Mpc 以内的 100 个邻近星系，银河系和 M31 另计。目录将其中 73 个列为明确或很可能属于本星系群的成员。这个数字描述的是当年的成员目录，普查半径则界定了当时比较群内外星系的范围。",
      ],
    },
    {
      heading: "靠近的速度怎样变成轨道预测",
      body: [
        "光谱给出的 M31 日心径向速度约为 −300 km/s。van der Marel 等 2012 年扣除太阳运动后，得到相对银河系的径向分量为 −109.3±4.4 km/s，负号表示正在靠近。横向运动来自另一种测量。Sohn 等在间隔约 5 至 7 年的哈勃图像上，把 M31 的恒星位置与背景星系比较。随后研究者校正星系内部运动和太阳运动，得到质心横向速度的估计。在 780 kpc 的距离上，20 km/s 的横向速度只相当于每年约 5.4 微角秒。",
        "Sawala 等 2025 年让 M31 的自行、星系质量等初始量在各自的不确定范围内变化，并考虑 M33 和大麦哲伦云的影响。约一半模拟在 100 亿年内达到并合判据。Wu 等 2026 年用更新的 M31 自行估计得到约九成，达到判据的样本中并合时间中位数约 65 亿年。两组都用两座星系中心三维相距小于 20 kpc 作为模拟中的判据。这样的比例描述在指定输入下有多少轨道越过同一道距离门槛，自行校准会改变结果。",
      ],
    },
    {
      heading: "矮星系的恒星运动留下什么信息",
      body: [
        "本群的矮星系形态包括矮椭球和矮不规则。对一些处于近似动力学平衡的矮椭球，天文学家用恒星速度的离散程度估计半光半径内的质量，也就是包含约一半星光的区域内有多少质量，往往得到远高于可见恒星质量的数值。双星自身的轨道运动能够增大测得的速度分散，外部潮汐也可能破坏平衡，所以质量估计需要同时说明测量区间和动力学假设。",
        "人马座矮椭球正被银河系潮汐剥离。Majewski 等在近红外全天图中，用一批明亮的巨星描出环绕银河的潮汐臂，其平面相对银河盘明显倾斜。脱离矮星系的恒星沿轨道逐步散开，位置与速度共同记录了沿途受到的引力。大麦哲伦云的扰动和银河势随时间变化都会影响这种重建。",
      ],
    },
    {
      heading: "天图上有多少矮卫星能被发现",
      body: [
        "比较模拟和星表时有两层筛选。第一层发生在星系形成阶段，质量很小的暗物质亚晕可能没有保留足够气体形成可见恒星。第二层发生在望远镜端，具有同样总亮度的两座矮星系，如果一座的恒星分得更散，往往更难从前景星中辨认出来。",
        "Drlica-Wagner 等 2020 年用相同方法搜索了 DES 与 Pan-STARRS1 约 2.5 万平方度的高银纬区域，找回多数已知且在相近深度可见的矮卫星。他们还把已知亮度、大小、距离与天区的模拟卫星叠加到巡天数据，统计搜寻程序能找回多少。这样得到的检出概率可以应用到模型预测的星表，再与望远镜实际看见的对象比较。",
      ],
    },
    {
      heading: "恒星运动和化学成分记录了什么",
      body: [
        "恒星保留了形成时气体中部分元素的相对丰度。光谱中的 [α/Fe] 比较镁等 α 元素相对铁的富集程度。部分 Ia 型超新星在成星后延迟一段时间补充铁，因此较低的 [α/Fe] 可以反映较慢的富集过程。解释这条线索还要考虑不同爆发的元素产额，以及气体流入和流出。",
        "Helmi 等 2018 年把 Gaia DR2 的恒星运动与光谱、年龄线索结合，辨认出约 100 亿年前 Gaia–Enceladus 吸积事件的残骸。内晕的一批恒星同时呈现相近的运动特征和区别于银河厚盘的丰度序列。研究者据此将这批恒星与祖星系联系起来，并讨论这次遭遇怎样加热早期银河盘。Gaia DR3 又为约 3380 万颗恒星提供了径向速度，测定元素丰度对光谱有额外的质量要求。",
      ],
    },
    {
      heading: "本地薄片的运动来自哪些方向",
      body: [
        "本星系群及若干近邻位于本地薄片。Tully 等 2008 年以超星系赤道面为中心，在上下各 1.5 Mpc、合计 3 Mpc 的切片中展示这片近邻结构。切片厚度是画图时的取样范围。",
        "在 Tully 等的分析中，远离本地空洞的约 259 km/s 与指向室女座的约 185 km/s 先合成近处约 323 km/s 的运动。把归于更远结构的约 455 km/s 再按方向加进去，得到本地薄片相对宇宙微波背景约 631 km/s。合速度指向银经约 270°、银纬约 +27°。空洞方向上的分量由附近星系的距离和速度推得，反映周围物质分布不均时不同方向的引力作用。",
      ],
    },
    {
      heading: "附近的哈勃流在哪里转向",
      body: [
        "把周围星系的距离和径向速度都换到本群质心参考系，可以估计平均径向流在多远处由向内转为向外。在球对称模型中，径向速度为零的位置就是当前的零速度半径 R₀，此处向内的本动抵消了背景膨胀。个别星系仍可能有明显的切向运动，真实速度场也会随方向改变。",
        "Karachentsev 等 2009 年拟合了 30 座邻近星系的距离与速度，得到 R₀=0.96±0.03 Mpc，再用物质密度参数 Ωₘ=0.24 的平直宇宙模型推得本群质量 (1.9±0.2)×10¹² M⊙。前一个数字来自拟合的速度转向，后一个还依赖把转向半径换成质量所采用的宇宙学模型。",
      ],
    },
  ],
  sources: [
    {
      label: "McConnachie2012 · 近邻矮星系、成员口径与Table2距离",
      url: "https://arxiv.org/abs/1204.1562",
      kind: "paper",
    },
    {
      label: "Sohn等2012 · HST首次测M31自行",
      url: "https://arxiv.org/abs/1205.6863",
      kind: "paper",
    },
    {
      label: "van der Marel 等 2012 · M31 速度向量与太阳运动改正",
      url: "https://arxiv.org/abs/1205.6864",
      kind: "paper",
    },
    {
      label: "Sawala等2025 · 银河系–M31并合并非确定",
      url: "https://doi.org/10.1038/s41550-025-02563-1",
      kind: "paper",
    },
    {
      label: "Wu等2026 · 更新自行输入下的并合模型与敏感性",
      url: "https://arxiv.org/abs/2603.22863",
      kind: "paper",
    },
    {
      label: "Helmi等2018 · Gaia–Enceladus并合证据",
      url: "https://arxiv.org/abs/1806.06038",
      kind: "paper",
    },
    {
      label: "Drlica-Wagner等2020 · DES/PS1卫星选择函数",
      url: "https://arxiv.org/abs/1912.03302",
      kind: "paper",
    },
    {
      label: "Wolf 等 2010 · 半光半径内的动力学质量估计",
      url: "https://arxiv.org/abs/0908.2995",
      kind: "paper",
    },
    {
      label: "Lockman 等 2012 · M31 与 M33 之间的中性氢观测",
      url: "https://arxiv.org/abs/1205.5235",
      kind: "paper",
    },
    {
      label: "Karachentsev等2009 · Local Group周围哈勃流",
      url: "https://arxiv.org/abs/0811.4610",
      kind: "paper",
    },
    {
      label: "Tully等2008 · 本地空洞与本动矢量分解",
      url: "https://arxiv.org/abs/0705.4139",
      kind: "paper",
    },
    {
      label: "Gaia合作组2023 · DR3数据内容与巡天性质",
      url: "https://doi.org/10.1051/0004-6361/202243940",
      kind: "paper",
    },
    {
      label: "Hirata 等 1987 · Kamiokande-II 的 SN 1987A 事例",
      url: "https://doi.org/10.1103/PhysRevLett.58.1490",
      kind: "paper",
    },
    {
      label: "Putman等2003 · Magellanic Stream及周围HI结构",
      url: "https://arxiv.org/abs/astro-ph/0209127",
      kind: "paper",
    },
    {
      label: "Majewski等2003 · 人马座矮星系与潮汐臂轨道平面",
      url: "https://arxiv.org/abs/astro-ph/0304198",
      kind: "paper",
    },
  ],
  // Illustrative positions use heliocentric galactic directions and rounded distances.
  // The Milky Way is drawn at the origin; this is not a precise Galactocentric orbit map.
  markers: [
    {
      id: "milky-way",
      name: { primary: "银河系", latin: "Milky Way" },
      position: [0, 0, 0],
      description:
        "太阳所在的带棒旋涡星系，明亮恒星盘直径约 30 kpc，全系恒星数约为千亿量级。下一档 T4 展示银河系内部。",
      data: [
        { label: "明亮恒星盘直径", value: "约 30 kpc" },
        { label: "恒星数估计", value: "约 10¹¹" },
        { label: "下钻", value: "T4" },
      ],
      color: "#fff0c4",
      size: 0.018,
    },
    {
      id: "andromeda",
      name: { primary: "仙女星系 / M31", latin: "Andromeda Galaxy" },
      // galacticToScene(121.17°, -21.57°, 780 kpc)
      position: [-0.376, -0.287, 0.621],
      description:
        "本群两大主要星系之一。McConnachie 2012 编录的日心距离为 783±25 kpc。它相对银河系沿视线靠近，径向速度约 −110 km/s。两座星系未来的最小间距还受 M31 横向运动、各星系质量和近邻卫星牵引影响。",
      data: [
        { label: "日心距离", value: "约 780 kpc" },
        { label: "轨道预报", value: "依模型与自行输入" },
        { label: "银河系参考系径向速度", value: "约 −110 km/s" },
      ],
      color: "#ffe0b8",
      size: 0.024,
    },
    {
      id: "triangulum",
      name: { primary: "三角座星系 / M33", latin: "Triangulum Galaxy" },
      // galacticToScene(133.6°, -31.3°, 809 kpc), McConnachie 2012 Table 2
      position: [-0.476, -0.42, 0.501],
      description:
        "本群第三个主要旋涡星系。McConnachie 2012 编录的日心距离为 809±22 kpc。射电观测在 M31 与 M33 之间发现了中性氢气体，气体结构的成因和 M33 的近掠史仍取决于自行观测和对引力及气体运动的建模。",
      data: [
        { label: "日心距离", value: "约 810 kpc（2012 编录）" },
        { label: "与M31关系", value: "需轨道模型检验" },
        { label: "类型", value: "SA(s)cd" },
      ],
      color: "#d8e1ff",
      size: 0.016,
    },
    {
      id: "lmc",
      name: { primary: "大麦哲伦云", latin: "Large Magellanic Cloud" },
      // galacticToScene(280.5°, -32.9°, 50 kpc)
      position: [0.008, -0.027, -0.041],
      description:
        "银河系明亮的近邻卫星，距离约 50 kpc，具有棒状恒星结构。这里的超新星 SN 1987A 同时留下光学观测与中微子信号。Kamiokande-II 团队报告在约 13 秒内记录到 11 个与中微子暴相符的电子事例，为研究核心坍缩提供了来自恒星内部的信号。",
      data: [
        { label: "距离", value: "50 kpc" },
        { label: "主要结构", value: "棒状恒星结构" },
        { label: "标志事件", value: "SN 1987A" },
      ],
      color: "#ffc88a",
      size: 0.011,
    },
    {
      id: "smc",
      name: { primary: "小麦哲伦云", latin: "Small Magellanic Cloud" },
      // galacticToScene(302.8°, -44.3°, 64 kpc)
      position: [0.025, -0.045, -0.039],
      description:
        "银河系近邻卫星，距离约 64 kpc。麦哲伦气桥连接它和大麦哲伦云，麦哲伦星流则从两云背后延伸到更大片天区。气体的分布和速度同时保留了星系引力与气体相互作用的痕迹。",
      data: [
        { label: "距离", value: "64 kpc" },
        { label: "相关结构", value: "气桥与长气体流" },
        { label: "气体桥", value: "Magellanic Bridge" },
      ],
      color: "#ffc88a",
      size: 0.009,
    },
    {
      id: "sagittarius-dsph",
      name: { primary: "人马座矮椭球", latin: "Sagittarius dSph" },
      // galacticToScene(5.6°, -14.1°, 26 kpc)
      position: [0.025, -0.006, 0.002],
      description:
        "距离约 26 kpc 的银河系矮卫星，正被潮汐剥离。人马座恒星流沿一片相对银河盘倾斜的平面绕行。星流的位置和速度把同一次吸积的不同阶段连起来，也为银河引力势提供了观测约束。",
      data: [
        { label: "距离", value: "26 kpc" },
        { label: "类型", value: "dSph" },
        { label: "状态", value: "正在解体" },
      ],
      color: "#ffd7a0",
      size: 0.008,
    },
    {
      id: "local-sheet",
      name: { primary: "本地薄片", latin: "Local Sheet" },
      // Roughly in-plane between Local Group and the Virgo / Centaurus direction,
      // offset perpendicular to the MW–M31 axis so it reads as a sheet, not a point.
      position: [0.45, 0.05, -0.15],
      description:
        "本星系群及若干近邻所在的薄片状结构。Tully 等 2008 年用超星系赤道面上下各 1.5 Mpc 的切片展示周围星系。远离本地空洞、指向室女座与更远结构的贡献按方向相加，得到相对宇宙微波背景的运动。这个标记代表一片延展的区域。",
      data: [
        { label: "展示切片", value: "SGZ=0±1.5Mpc（2008）" },
        { label: "本动", value: "多尺度矢量叠加" },
        { label: "2008 年估计的合速度", value: "约 631 km/s（微波背景参考系）" },
      ],
      color: "#9ec8ff",
      size: 0.022,
    },
    {
      id: "gse-debris",
      name: { primary: "Gaia-Sausage-Enceladus 化石", latin: "GSE Merger Debris" },
      // Placed close to MW (the debris lives in the inner halo), slightly offset.
      position: [0.02, 0.035, 0.018],
      description:
        "Gaia DR2 的恒星运动、丰度和年龄线索指向银河系约 100 亿年前的一次吸积。Helmi 等将祖星系称为 Gaia–Enceladus，Gaia–Sausage 这个名称则强调相关晕星的高径向速度分散。残骸分布在银河内晕，图上标记用来定位条目。",
      data: [
        { label: "并合时间", value: "≈ 8–10 Gyr ago" },
        { label: "祖星系恒星质量", value: "约 6×10⁸ M⊙（Helmi 等 2018 年化学模型）" },
        { label: "发现", value: "Gaia DR2 (Helmi 2018)" },
      ],
      color: "#ffaf78",
      size: 0.012,
    },
  ],
  relatedArticles: [
    { href: "/cosmology/knowledge-base/星系形成与演化", title: "星系形成与演化" },
    { href: "/cosmology/knowledge-base/星系天文学--galaxy-clusters", title: "星系团" },
    { href: "/cosmology/knowledge-base/星系天文学--dwarf-galaxies", title: "矮星系" },
  ],
};

export default content;
