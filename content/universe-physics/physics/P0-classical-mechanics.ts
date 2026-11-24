import type { TierContent } from "@/subjects/physics/lib/content";

const content: TierContent = {
  tier: "P0",
  name: { primary: "经典力学", latin: "Classical Mechanics" },
  tagline: "从质点的受力运动到流体与场的演化",
  whisper: "从苹果落地到月球绕行，同一套运动定律把天地连在一起。",

  dataCards: [
    {
      label: "万有引力常数",
      latinLabel: "G",
      value: "6.674 30(15) × 10⁻¹¹",
      hint: "N · m² / kg²，2022 CODATA，括号为末位标准不确定度",
    },
    { label: "标准重力加速度", latinLabel: "gₙ", value: "9.806 65", hint: "m / s²（约定值）" },
    { label: "Lagrangian", latinLabel: "L", value: "L = T − V", hint: "动能 − 势能" },
    {
      label: "Hamiltonian",
      latinLabel: "H",
      value: "H = Σ pᵢq̇ᵢ − L",
      hint: "通常的自然系统中等于 T + V；不显含时间时守恒",
    },
    {
      label: "驻定作用量",
      value: "δS = δ∫L dt = 0",
      hint: "Hamilton 原理：固定端点时一阶变分为零，不保证最小",
    },
    {
      label: "Kepler 第三定律",
      value: "T² ∝ a³",
      hint: "牛顿二体近似下，总质量相同时比较周期与半长轴",
    },
    {
      label: "Noether 定理",
      value: "对称 ⇒ 守恒",
      hint: "时间平移 ⇒ 能量；空间平移 ⇒ 动量；旋转 ⇒ 角动量",
    },
    { label: "二体约化质量", latinLabel: "μ", value: "m₁m₂ / (m₁+m₂)", hint: "把两体化为单体问题" },
    {
      label: "Reynolds 数",
      latinLabel: "Re",
      value: "ρ v L / μ",
      hint: "无量纲 · μ 在这里是流体的动力黏度",
    },
    {
      label: "Kolmogorov 标度",
      value: "E(k) ∝ k^(−5/3)",
      hint: "三维各向同性湍流惯性子区 · 1941",
    },
    {
      label: "Hohmann 转移 Δv",
      value: "≈ 3.93 km/s",
      hint: "约 200 km 圆形近地轨道 → GEO；共面双脉冲总量，未计倾角修正",
    },
    {
      label: "三体周期轨道",
      value: "13 条不同周期轨道",
      hint: "Šuvakov 与 Dmitrašinović，2013；按后续分类属 11 个新族，非当前总数",
    },
    {
      label: "Lorenz 吸引子参数",
      value: "σ=10, ρ=28, β=8/3",
      hint: "经典混沌 · 1963 · 蝴蝶效应",
    },
    {
      label: "Kolmogorov 耗散尺度",
      value: "η = (ν³/ε)^(1/4)",
      hint: "ν 为运动黏度；ε 为单位质量平均能量耗散率",
    },
  ],

  narrative: [
    {
      heading: "为什么绕地飞行也是下落",
      body: [
        "在 1687 年的《自然哲学的数学原理》中，牛顿把惯性、外力改变运动量和作用与反作用写成三条定律。用现代语言，对于惯性参考系内质量恒定的物体，合外力等于质量乘加速度，即 F = ma。月球明明一直受地球吸引，却没有径直落下，因为速度方向大致横着掠过地球，引力持续把它的轨迹向内弯折。速度大小可以近似恒定，速度向量仍然不断改变。",
        "把地球近似为球对称天体，略去卫星对地球运动的影响时，圆轨道的向心加速度 v²/r 等于 GM/r²，圆轨道速度便随半径按 1/√r 下降。椭圆轨道在近地点更快，远地点更慢。这个差别也解释霍曼转移的两次加速。由约 200 千米高的圆轨道抬高远地点，需要先加速约 2.45 km/s。到了地球同步圆轨道所在的半径，椭圆轨道上的卫星比当地圆轨道慢，还需加速约 1.48 km/s 才能圆化。数据卡的 3.93 km/s 只合计两次理想脉冲。",
        "应用牛顿力学时，还要交代参考系与精度。靠近地面的小范围内常把局部重力加速度视为常数，实际测值会随地点改变。在低速、弱引力条件下，牛顿近似往往足够。高速或强引力下则需要相对论描述。若同一过程的典型作用量与约化普朗克常数 ℏ 相当，波动与干涉一类量子效应也可能占主导。",
      ],
    },
    {
      heading: "从力到轨迹，再到相空间",
      body: [
        "Lagrange 在 1788 年的《Mécanique analytique》里系统发展了分析力学，强调用代数和广义坐标处理运动。现代写法中，许多保守系统可取 L = T − V；固定起止时刻和位置，真实轨迹满足作用量 S = ∫L dt 的一阶变分 δS = 0。这个 Hamilton 原理的条件是**驻定**，可能是局部最小，也可能是鞍点；它不要求路程最短。完整约束可以通过选择广义坐标处理，非完整约束则须另作分析。",
        "Hamilton 在 1834、1835 年的动力学论文中发展了这套方法。相空间把广义坐标 q 与共轭动量 p 一起使用；在通常的正则条件下，Hamilton 方程 dq/dt = ∂H/∂p、dp/dt = −∂H/∂q 描述一条相空间流线。这套语言后来成为量子理论的重要出发点：[q̂, p̂] = iℏ 与经典正则 Poisson 括号相呼应，但任意经典可观测量之间的括号不能一律精确替换成算符对易子。",
        "一根轻弹簧带着物块振动时，经过同一个位置可能朝左，也可能朝右。单有位置还不足以确定下一刻。将位置 q 与动量 p 一起画在图上，一次振动就画出一条椭圆。理想模型的哈密顿量 H = p²/(2m) + kq²/2 在这条椭圆上恒定，表示动能与弹性势能在周期内来回转换。换成受摩擦阻尼的物块后，机械能逐渐降低，图上的轨迹向中心收缩，原来的守恒模型已超出适用范围。",
      ],
    },
    {
      heading: "物理规律的对称性怎样给出守恒量",
      body: [
        "Emmy Noether 在 1918 年发表的第一定理，把作用量的连续全局对称性与运动方程成立时的守恒量联系起来。时间平移对称 ⇒ 能量守恒；空间平移 ⇒ 动量守恒；旋转 ⇒ 角动量守恒。在带电物质场的例子里，全局 U(1) 相位对称对应电荷流。",
        "例如忽略风阻并把重力取为竖直常量，一个飞行物不管在场地左边还是右边被同样抛出，都会服从相同的水平运动规律。把起点水平挪动，动能表达式与 mgz 势能都保持原样，因此水平动量守恒。沿竖直方向移动时，作用在物体上的重力仍然存在，竖直动量则会随时间改变。具体守恒的是哪个分量，要看相应的变换怎样作用于整个物理系统。",
        "Noether 定理也是量子场论（P7）的核心工具。这里必须区分全局对称与局部规范冗余：后者还涉及 Noether 第二定理、场方程之间的恒等式和约束，不能简单理解成每个规范参数都产生一个独立可观测守恒荷。量子理论还要检查反常等条件。",
      ],
    },
    {
      heading: "经典混沌 · 三体的非可积性 · KAM 定理",
      body: [
        "Poincaré 在三体问题研究中揭示了非可积性与复杂轨道结构。三体问题存在特殊的精确解和大量周期轨道，却没有像牛顿二体问题那样通用而简便的解析求解法。在混沌区域，初值误差会被迅速放大，使有限精度下的长期预报受到限制；这不等于所有三体轨道都混沌，也不等于未来完全不能计算。",
        "20 世纪 50–60 年代 Kolmogorov、Arnold、Moser 建立 KAM 理论：在足够光滑、非退化等条件下，可积 Hamilton 系统受到足够小的扰动后，许多非共振不变环面仍然存在。它说明规则运动怎样在扰动中存活；共振附近的复杂运动还需要其他工具分析，混沌区域也不保证随扰动强度单调扩大。",
      ],
    },
    {
      heading: "一滴流体怎样服从动量定律",
      body: [
        "把动量守恒应用于常密度、常黏度的不可压缩牛顿流体，在不计体积力时得到 ρ(∂_t u + u·∇u) = −∇p + μ∇²u，并须同时满足 ∇·u = 0。它是航空、血流和海洋建模的重要基础，具体应用还可能需要体积力、旋转或可压缩性等修正。三维光滑解能否在所有时间保持光滑，是 Clay 千禧难题之一。",
        "Reynolds 数 Re = ρvL/μ 衡量惯性与黏性的相对作用。低 Re 的缓慢流动常可近似为 Stokes 蠕流；高 Re 允许丰富的惯性效应，但转捩阈值取决于几何、扰动和边界条件。在充分发展的三维湍流中，Kolmogorov 1941 理论在局部各向同性等假设下预言惯性子区能谱 E(k) ∝ ε^(2/3) k^(−5/3)，耗散尺度为 η = (ν³/ε)^(1/4)。这是一套有适用条件的标度理论，不能照搬到所有二维、可压缩或磁流体湍流。",
      ],
    },
    {
      heading: "流体方程为何还有一个千禧难题",
      body: [
        "2000 年 Clay 数学研究所把三维不可压缩 Navier-Stokes 方程的存在与光滑性列为千禧难题。正式题目列出四个可证明的版本，包括在全空间或周期空间中证明符合指定条件的光滑初值存在全局光滑解，或在相应条件下构造光滑解失效的反例。是否可带外力、要求怎样的初值与衰减条件，要看所选版本。",
        "困难在于非线性对流与黏性耗散的竞争。约束总体能量，仍可能管不住速度在很小区域内变化得有多快。Leray 在 1934 年证明全空间的一类全局弱解存在。弱解将方程放进积分关系中表达，函数不需要每一点都拥有经典导数。求得弱解之后，仍须另外处理它的光滑性。",
        "数学奇点与流体模型的物理适用性是两个问题：即使证明某种奇点，也不能单凭这一结果断言需要什么新物理。Tao 于 2014 年发表预印本、2016 年正式刊出的工作，为一种修改了非线性项的「平均化」三维 Navier-Stokes 方程构造了有限时间爆破。它说明某些能量估计本身不足以解决问题，并没有证明原始 Navier-Stokes 方程发生爆破。",
      ],
    },
    {
      heading: "三体周期轨道 · 混沌中的规则岛屿",
      body: [
        "2013 年 Šuvakov 和 Dmitrašinović 数值找到了 13 条不同的等质量、零总角动量平面三体周期轨道，分属 11 个新族，并按拓扑结构分类。这是特定条件下的数值发现，不是三体问题全部解的计数，更不意味着所有这些轨道都稳定。",
        "周期轨道提供了理解复杂相空间的骨架。研究者既要检查数值闭合误差，也要分析扰动是否增长；一条漂亮的封闭轨迹和一套能长期稳定存在的运动，并不是同一个结论。从这里进入量子世界时，也应区分数学表示、近似方法和可观测预言，不能仅凭诠释名称就声称实验已经分辨了不同世界观。",
      ],
    },
    {
      heading: "经典场论 · Lagrangian 密度与 Noether 流",
      body: [
        "把离散坐标 q_i(t) 换成场 φ(x, t)，Lagrange 力学就升级为经典场论：作用量 S = ∫ ℒ(φ, ∂_μφ) d⁴x，欧拉-拉格朗日方程变成 ∂_μ(∂ℒ/∂(∂_μφ)) = ∂ℒ/∂φ。弹性介质的波动方程、Maxwell 电磁场、广义相对论都能装进同一个变分框架里。",
        "对作用量的连续全局对称性，Noether 第一定理给出在场方程成立时满足 ∂_μj^μ = 0 的**守恒流**。体积积分只有在边界没有净流出等条件下才是守恒荷。平直时空中的平移对称给出能量—动量张量，全局 U(1) 相位对称给出电荷流。标准模型进一步采用局部规范结构来组织相互作用；其中局部冗余、对称性破缺和量子反常都需要分别处理，不能压缩为「所有规范荷自动守恒」一句话。",
      ],
    },
  ],

  sources: [
    {
      label: "David Morin · Classical Mechanics，第 6 章：Lagrangian Method",
      url: "https://davidmorin.physics.fas.harvard.edu/sites/g/files/omnuum12331/files/2025-10/cmchap6.pdf",
      kind: "encyclopedia",
    },
    {
      label: "Hamilton · On a General Method in Dynamics（1834–1835 原文）",
      url: "https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Dynamics/",
      kind: "encyclopedia",
    },
    {
      label: "MIT 8.01 Classical Mechanics (OCW)",
      url: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/",
      kind: "encyclopedia",
    },
    {
      label: "Feynman Lectures · Vol I",
      url: "https://www.feynmanlectures.caltech.edu/I_toc.html",
      kind: "encyclopedia",
    },
    {
      label: "Noether · Invariant Variation Problems（1918 原文的 Tavel 英译）",
      url: "https://arxiv.org/abs/physics/0503066",
      kind: "paper",
    },
    {
      label: "Frisch 1995 · Turbulence (Kolmogorov legacy)",
      url: "https://www.cambridge.org/highereducation/books/turbulence/FD8C5E35E5F1CA850E017461942A59AC",
      kind: "encyclopedia",
    },
    {
      label:
        "Tao · Finite time blowup for an averaged three-dimensional Navier-Stokes equation（2014 / 2016）",
      url: "https://arxiv.org/abs/1402.0290",
      kind: "paper",
    },
    {
      label: "Ansys STK · Hohmann Transfer（两次脉冲与速度增量计算）",
      url: "https://help.agi.com/stk/12.7.1/Content/training/tq-hohmann.htm",
      kind: "agency",
    },
    {
      label: "David Tong · Quantum Field Theory，§1.3：Symmetries and Conservation Laws",
      url: "https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html",
      kind: "encyclopedia",
    },
    {
      label: "Gotay · On the Groenewold–Van Hove problem for R²ⁿ（1999）",
      url: "https://arxiv.org/abs/math-ph/9809015",
      kind: "paper",
    },
    {
      label: "Clay Mathematics Institute — Navier-Stokes Millennium Problem",
      url: "https://www.claymath.org/millennium/navier-stokes-equation/",
      kind: "agency",
    },
    {
      label: "Charles Fefferman · Navier-Stokes 存在与光滑性正式题目",
      url: "https://www.claymath.org/wp-content/uploads/2022/06/navierstokes.pdf",
      kind: "agency",
    },
    {
      label: "NIST · 2022 CODATA 万有引力常数",
      url: "https://physics.nist.gov/cuu/pdf/wall_2022.pdf",
      kind: "agency",
    },
    {
      label:
        "Šuvakov & Dmitrašinović 2013 — Three Classes of Newtonian Three-Body Planar Periodic Orbits",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.110.114301",
      kind: "paper",
    },
    {
      label: "Li 与 Liao 2017 · 依拓扑标准复核三体周期轨道族",
      url: "https://numericaltank.sjtu.edu.cn/three-body/2017-SCPMA-3body.pdf",
      kind: "paper",
    },
  ],

  markers: [
    {
      id: "newton-gravity",
      name: { primary: "万有引力", latin: "Universal Gravitation" },
      position: [-0.6, 0, -0.4],
      description:
        "F = G m₁m₂ / r²。牛顿 1687 年的「宇宙引擎」——同一个力既让苹果落地，也让月亮绕地。",
      data: [
        { label: "G", value: "6.674 × 10⁻¹¹" },
        { label: "年份", value: "1687" },
        { label: "互文", value: "T6 太阳系 · Kepler" },
      ],
      color: "var(--hw-gold)",
      size: 0.04,
    },
    {
      id: "lagrangian-action",
      name: { primary: "驻定作用量", latin: "Stationary Action" },
      position: [0.4, 0, 0.5],
      description:
        "δS = δ∫(T − V) dt = 0。固定端点下真实轨迹使作用量驻定，不保证是最小值，也不要求路程最短。它连接经典变分法与量子路径积分的驻相近似。",
      data: [
        { label: "历史前身", value: "Maupertuis 的作用量思想" },
        { label: "动力学发展", value: "Hamilton 1834–1835" },
        { label: "互文", value: "P4 量子 · 路径积分" },
      ],
      color: "var(--hw-blue)",
      size: 0.035,
    },
    {
      id: "kepler-laws",
      name: { primary: "Kepler 三定律", latin: "Kepler's Laws" },
      position: [0.7, 0, -0.1],
      description:
        "行星运动的椭圆轨道与等面积定律发表于 1609 年，周期定律发表于 1619 年。第三定律比牛顿 1687 年的《原理》早 68 年；在牛顿二体近似中，T²/a³ 还取决于两体总质量。",
      data: [
        { label: "椭圆", value: "焦点在中心天体" },
        { label: "T²∝a³", value: "周期定律" },
      ],
      color: "var(--hw-gold)",
      size: 0.03,
    },
    {
      id: "noether",
      name: { primary: "Noether 定理", latin: "Noether's Theorem" },
      position: [-0.5, 0, 0.6],
      description:
        "作用量的连续全局对称性对应运动方程成立时的守恒量。Noether 在 1918 年发表的这条定理，是从经典走到场论的一条线索。",
      data: [
        { label: "时间平移", value: "→ 能量" },
        { label: "空间平移", value: "→ 动量" },
        { label: "旋转", value: "→ 角动量" },
      ],
      color: "var(--hw-blue)",
      size: 0.032,
    },
    {
      id: "phase-space",
      name: { primary: "相空间", latin: "Phase Space" },
      position: [-0.2, 0, -0.7],
      description:
        "(q, p) 坐标系。每一个动力学态都是相空间里的一个点；时间演化是一条流线。后面量子力学的密度矩阵和经典力学的 Liouville 定理共用这个底子。",
      data: [
        { label: "Liouville", value: "相体积守恒" },
        { label: "辛流形", value: "现代几何视角" },
      ],
      color: "var(--hw-gold)",
      size: 0.028,
    },
    {
      id: "chaos",
      name: { primary: "经典混沌", latin: "Classical Chaos" },
      position: [0.1, 0, 0.8],
      description:
        "确定性动力学也能放大初值误差，限制有限精度下的长期预报。KAM 理论说明许多非共振不变环面怎样在足够小的扰动中存活，并非所有三体轨道都混沌。",
      data: [
        { label: "Lyapunov 指数", value: "最大指数 > 0：混沌的重要诊断" },
        { label: "KAM", value: "Kolmogorov-Arnold-Moser" },
      ],
      color: "var(--hw-red)",
      size: 0.025,
    },
  ],
};

export default content;
