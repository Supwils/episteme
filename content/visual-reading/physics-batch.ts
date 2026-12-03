import type { ArticlePlate } from "./types";

export const physicsBatch = [
  {
    path: "/universe-physics/knowledge-base/电磁学--coulomb-law-electrostatics",
    title: "扭秤的旋钮转了 126°，为什么要用 144° 算力？",
    instruction: "对照库仑原刊第 573 页的第一次与第二次平衡。",
    kind: "档案读图",
    sources: [
      {
        label: "法国科学院 · 1785 年第一篇静电报告，p.573",
        href: "https://www.academie-sciences.fr/pdf/dossiers/Coulomb/Coulomb_pdf/Mem1785_p569.pdf#page=5",
      },
    ],
    steps: [
      {
        title: "在原表里圈出两种角度",
        text: "小球分开的角度用于估计距离。悬丝要承受的扭转还包括上端旋钮的转角，两项都要从原实验记录抄下。",
        media: {
          type: "image",
          id: "universe-physics-coulomb-torsion-record-1785",
          alt: "法国科学院所藏库仑 1785 年报告。原文记录小球角间距与旋钮读数。",
        },
      },
      {
        title: "把两项相加，再作同一次比较",
        text: "第二次小球角间距约减半，扭转从 36° 变成 144°。在这组近似下，力随距离缩短增至约四倍。",
        media: {
          type: "pairs",
          items: [
            { label: "第一次", value: "0°＋36°＝36°" },
            { label: "第二次", value: "126°＋18°＝144°" },
          ],
        },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/电磁学--法拉第与电磁感应",
    title: "原线圈还连着电池，副线圈为什么安静下来？",
    instruction: "按接通、稳定和断开的顺序读法拉第环形线圈的记录。",
    kind: "机制示意",
    sources: [
      {
        label: "英国皇家研究院 · 1831 年环形线圈藏品及实验说明",
        href: "https://www.rigb.org/explore-science/explore/collection/michael-faradays-ring-coil-apparatus",
      },
      {
        label: "法拉第实验手记 · 1831 年 8 月 29 日草图",
        href: "https://www.faradaysdiary.com/ws2/faraday.pdf#page=37",
      },
    ],
    steps: [
      {
        title: "接通和断开时各有一次偏转",
        text: "同一绕线方向下，电流刚接通时磁通增加，刚断开时磁通减小，副线圈的感应方向随之反转。",
        media: {
          type: "pairs",
          items: [
            { label: "接通", value: "磁通增加 · 指针向一侧偏" },
            { label: "断开", value: "磁通减少 · 指针向另一侧偏" },
          ],
        },
      },
      {
        title: "稳定电流维持磁通，却没有持续感应",
        text: "过渡结束后，原线圈仍有电流。副线圈收到的感应电动势取决于磁通变化率，稳定段的斜率是零。",
        media: { type: "flow", items: ["稳定电流", "磁通量进入平段", "感应电动势归零"] },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/电磁学--麦克斯韦方程组",
    title: "电学和光学各自测量，为什么会遇见相近的速度？",
    instruction: "并排读麦克斯韦 1865 年论文第 499 页的历史数值。",
    kind: "原始数据",
    sources: [
      {
        label: "麦克斯韦 1865 年原刊 · 第 499 页，式 72 后",
        href: "https://en.wikisource.org/wiki/Page:A_Dynamical_Theory_of_the_Electromagnetic_Field.pdf/41",
      },
    ],
    steps: [
      {
        title: "先看三个独立结果的尺度",
        text: "一项来自电学单位转换，另两项从光学实验来。这里按论文刊印数值转录，以千米每秒列出。",
        media: {
          type: "bars",
          max: 350000,
          unit: " km/s",
          rows: [
            { label: "韦伯与科尔劳施", value: 310740 },
            { label: "菲佐", value: 314858 },
            { label: "傅科", value: 298000 },
          ],
        },
      },
      {
        title: "沿两条互不依赖的取数路径回查",
        text: "电学记录用充放电确定单位比值，转镜法用光往返已知距离估计传播速度。理论预计两条路径应通向同一速度尺度。",
        media: {
          type: "pairs",
          items: [
            { label: "电学路径", value: "电容充放电 → 电学单位比值" },
            { label: "光学路径", value: "转镜角偏移 → 光的往返时间" },
          ],
        },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/电磁学--why-a-magnet-falls-slowly-through-copper",
    title: "同一根铜管里，两块磁铁叠放为什么落得最慢？",
    instruction: "读取 Levin 等原研究表 I 的实测速率，再看改变叠放数量时哪些量一起变。",
    kind: "原始数据",
    sources: [
      {
        label: "Levin、da Silveira 与 Rizzato · Table I、Figure 2 与式 13",
        href: "https://arxiv.org/pdf/physics/0603270#page=4",
      },
    ],
    steps: [
      {
        title: "先用原表找最低的一行",
        text: "两块那组是每秒 6.4 厘米。三块时速率又回升，表值对应论文所用的同一根导体管。",
        media: {
          type: "bars",
          max: 8,
          unit: " cm/s",
          rows: [
            { label: "一块", value: 7.4 },
            { label: "两块", value: 6.4 },
            { label: "三块", value: 7.2 },
          ],
        },
      },
      {
        title: "检查叠放改变了哪些量",
        text: "叠放增加重力，同时让磁通变化分布在更长的距离上。管壁产生涡电流，稳定速度取决于重力与制动力在哪里重新平衡。",
        media: { type: "flow", items: ["叠高磁铁", "重量与磁场空间分布同时变化", "新的终端速度"] },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/物理学--foucault-1851-pendulum",
    title: "巴黎的傅科摆为什么要约 31.8 小时才转一圈？",
    instruction: "按傅科报告的纬度关系，以 23.93 小时的恒星日计算地面方位。",
    kind: "机制示意",
    sources: [
      {
        label: "傅科 · 1851 年科学院报告，纬度正弦段",
        href: "https://fr.wikisource.org/wiki/D%C3%A9monstration_physique_du_mouvement_de_rotation_de_la_Terre_au_moyen_du_pendule",
      },
    ],
    steps: [
      {
        title: "从巴黎移到北极，方位变化快多少",
        text: "速度随纬度正弦变化。北极一恒星日转一圈，巴黎的正弦约为 0.754，转完同样角度自然要多等几小时。",
        media: {
          type: "bars",
          max: 36,
          unit: " h",
          rows: [
            { label: "北极", value: 23.93 },
            { label: "巴黎", value: 31.8 },
          ],
        },
      },
      {
        title: "把观察对象改成地面的方向标线",
        text: "地面标注摆锤每次经过的方位，连续读方位的缓慢偏移。赤道理想情况下偏移率为零，摆锤仍正常往复。",
        media: {
          type: "pairs",
          items: [
            { label: "锤子往返", value: "一次摆动的周期" },
            { label: "摆动面缓慢转向", value: "相对地面的方位变化率" },
          ],
        },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/电磁学--young-1801-interference",
    title: "同一种肥皂液，为什么薄膜上会浮现不同颜色？",
    instruction: "按杨的薄层实验区分两束反射光的路径，再改变膜厚或视角。",
    kind: "机制示意",
    sources: [
      {
        label: "Wellcome Collection · 托马斯·杨贝克里安演讲原刊，命题 VIII",
        href: "https://wellcomecollection.org/works/u5dr8rgg",
      },
    ],
    steps: [
      {
        title: "追踪走到薄膜前后的两路光",
        text: "一束从前表面直接返回，另一束穿过液膜、从后侧反射再出来。两路在眼睛前相遇，形成与波长有关的增强和减弱。",
        media: {
          type: "pairs",
          items: [
            { label: "路径一", value: "入射 → 前表面反射" },
            { label: "路径二", value: "入射 → 穿过薄膜 → 后表面反射 → 返回" },
          ],
        },
      },
      {
        title: "改变膜厚，换一组更亮的波长",
        text: "厚度改变光在膜内多走的路。斜着看也会改动光程，精确算颜色还须计入折射率与反射带来的相位变化。",
        media: { type: "flow", items: ["膜厚或视角变化", "两路相位差变化", "增亮的波长改变"] },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/原子物理--rutherford-1911-gold-foil",
    title: "金箔记录里的两行闪光数，怎样检验散射曲线的形状？",
    instruction: "把盖革与马斯登 1913 年同一组金箔观测放在一起，先比校正计数，再去掉角度因子。",
    kind: "原始数据",
    sources: [
      {
        label: "盖革与马斯登 · 1913 年原刊 p.610，表 II 金箔第 V、VI 列",
        href: "https://grundpraktikum.physik.uni-saarland.de/gpalt/Anleitungen/Ergaenzungen/J1_Papers/Rutherford%20-%20Geiger_Marsden.pdf#page=7",
      },
    ],
    steps: [
      {
        title: "60° 与 120° 相差约 9.2 倍",
        text: "表值已作背景等校正，小数来自换算。理论按半角正弦四次方的倒数预期这两角度的比值为 9。",
        media: {
          type: "bars",
          max: 500,
          unit: "（表中计数）",
          rows: [
            { label: "60°", value: 477 },
            { label: "120°", value: 51.9 },
          ],
        },
      },
      {
        title: "按半角归一化后回到相近的值",
        text: "分别乘上各自半角正弦的四次方，477 与 51.9 可化为近 30 的两个数。检验的是角度依赖，整体尺度还与实验条件有关。",
        media: {
          type: "pairs",
          items: [
            { label: "60° · 第 VI 列", value: "29.8" },
            { label: "120° · 第 VI 列", value: "29.0" },
          ],
        },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/原子物理--bohr-atom-model",
    title: "氦离子和氢的谱线系数，为什么相差略多于四倍？",
    instruction: "只比较含一个电子的体系和相同量子数跃迁。数字是按单电子模型复算的系数比。",
    kind: "结构对照",
    sources: [
      {
        label: "玻尔 · 1913 年《氦和氢的光谱》来信原件，第 231–232 页",
        href: "https://zenodo.org/records/1429570",
      },
    ],
    steps: [
      {
        title: "先让两种原子核都固定不动",
        text: "算跃迁能量时，核电荷从质子的 1 倍变成氦核的 2 倍，能量尺度按电荷平方变成 4 倍。",
        media: {
          type: "pairs",
          items: [
            { label: "氢", value: "核电荷 1 → 系数相对值 1" },
            { label: "单电子氦离子", value: "核电荷 2 → 系数相对值 4" },
          ],
        },
      },
      {
        title: "让电子和原子核绕共同质心运动",
        text: "把电子质量换成两体约化质量。核轻的氢修正较大，氦离子与氢的系数比就从 4 微升至约 4.00163。",
        media: {
          type: "flow",
          items: ["有限核质量", "用约化质量校正", "同级跃迁的系数比约 4.00163"],
        },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/原子物理--密立根油滴实验",
    title: "密立根为什么在图上画电荷的三分之二次幂？",
    instruction: "按 1913 年论文图 2 的坐标读截距与数据点，各自对应一次不同的运算。",
    kind: "档案读图",
    sources: [
      {
        label: "加州理工学院原文馆藏 · 密立根 1913 年论文，图 2、3 与表 XX",
        href: "https://authors.library.caltech.edu/records/sfc90-k2g07",
      },
    ],
    steps: [
      {
        title: "先用变换后的坐标检查线性",
        text: "横轴用压力与滴半径乘积的倒数，纵轴用未校正单位电荷的 2/3 次幂。这样可将滑移校正的尺寸效应写成直线。",
        media: {
          type: "pairs",
          items: [
            { label: "横轴", value: "1 /（压力 × 油滴半径）" },
            { label: "纵轴", value: "未校正电荷的 2/3 次幂" },
          ],
        },
      },
      {
        title: "从直线截距换回电荷单位",
        text: "把直线延伸至横轴为零，截距仍是三分之二次幂后的量。再取 3/2 次幂，才回到校正电荷的尺度。",
        media: { type: "flow", items: ["拟合直线", "读出横轴为零处的纵截距", "取 3/2 次幂"] },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/原子物理--compton-scattering-experiment",
    title: "康普顿图 4 里的两个角度，各属于哪一步？",
    instruction: "先定位固定的散射角，再把晶体分光计读出的位置变成波长。",
    kind: "档案读图",
    sources: [
      {
        label: "康普顿 1923 年原刊 · p.495，图 4",
        href: "https://isy.gitlab-pages.liu.se/icg/en/phd-courses/quantum_foundations/references/Compton1923.pdf#page=13",
      },
    ],
    steps: [
      {
        title: "90° 指定散射方向，横轴角度用于分光",
        text: "石墨旁的几何角度固定为 90°。方解石在之后的分光计中转动，扫描出的角度负责辨认各个波长。",
        media: {
          type: "pairs",
          items: [
            { label: "90°", value: "入射与散射光束的夹角" },
            { label: "横轴的角", value: "方解石晶面的掠射角" },
          ],
        },
      },
      {
        title: "用峰的位置估算位移",
        text: "两条峰位相差 0.022 埃，自由电子模型预期约 0.024 埃。原束与散射曲线使用的强度比例不同，读图重点是峰位。",
        media: {
          type: "pairs",
          items: [
            { label: "原束钼谱峰", value: "0.708 埃" },
            { label: "散射束移位峰", value: "0.730 埃" },
          ],
        },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/原子物理--franck-hertz-experiment",
    title: "汞电流曲线上的台阶，怎样与一条紫外谱线对上？",
    instruction: "用同一个能量尺度读电子碰撞和光谱记录。",
    kind: "档案读图",
    sources: [
      {
        label: "弗兰克与赫兹 · 巴塞罗那大学所藏 1914 年原工作",
        href: "https://www.ub.edu/hcub/hfq/sites/default/files/Franck-Hertz_20_1914_20Excitation_20by_20collisions%282%29.pdf",
      },
      {
        label: "NIST · 中性汞持续谱线表，2536.517 埃一行",
        href: "https://physics.nist.gov/PhysRefData/Handbook/Tables/mercurytable3.htm",
      },
    ],
    steps: [
      {
        title: "先把历史谱线标注换成纳米",
        text: "早期谱图把这条线标成 2537 埃。每纳米是 10 埃，换算后与 NIST 表中约 253.65 纳米的中性汞谱线相符。",
        media: {
          type: "pairs",
          items: [
            { label: "历史谱图", value: "2537 埃 ≈ 253.7 nm" },
            { label: "NIST 表", value: "2536.517 埃 ≈ 253.652 nm" },
          ],
        },
      },
      {
        title: "把波长和碰撞电压放到电子伏的标尺",
        text: "用光子的能量关系从波长得到约 4.89 eV，接近碰撞电流曲线的 4.9 V 间隔乘一个电子的电荷。两种观测辨认同一个能量差。",
        media: {
          type: "pairs",
          items: [
            { label: "光谱读法", value: "hc / λ ≈ 4.89 eV" },
            { label: "电流齿距", value: "一个电子跨约 4.9 V" },
          ],
        },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/量子物理--stern-gerlach-experiment",
    title: "看见银束分成两股之前，为什么要找一张无磁场底片？",
    instruction: "在原报告图 2 至 4 中，分别读束斑本身的宽度和新出现的分离。",
    kind: "档案读图",
    sources: [
      {
        label: "1922 年施特恩、盖拉赫报告 · 英译附原图，PDF 第 3–4 页",
        href: "https://arxiv.org/pdf/2301.11343#page=3",
      },
    ],
    steps: [
      {
        title: "图 2 提供未加场时的轮廓",
        text: "无磁场的银沉积本来就有宽度。图注说照片放大二十倍，原报告的狭条宽约 0.06 至 0.10 毫米。",
        media: {
          type: "pairs",
          items: [
            { label: "底片显示", value: "一条有宽度的沉积" },
            { label: "实际尺度", value: "约 0.06–0.10 mm" },
          ],
        },
      },
      {
        title: "图 3 至 4 再读两股的间距和不对称",
        text: "加场后有可辨的两支。接近强场的一支与另一支经历的梯度不同，要从分支位置进一步计算磁矩，还需知道场梯度与束速。",
        media: { type: "flow", items: ["底片记录沉积位置", "结合场梯度与束速", "再换算磁矩"] },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/量子物理--davisson-germer-experiment",
    title: "一条电流高峰，怎样辨认镍晶体表面的方向？",
    instruction: "按原论文图 9、10、11 逐次固定电压、极角和方位。",
    kind: "档案读图",
    sources: [
      {
        label: "戴维森与革末 · 1927 年论文图 9–11，PDF 第 12–13 页",
        href: "https://www.if.ufrj.br/~maximo/Lab-1_arquivos/Davisson-Germer_Diffraction-Electrons-1927.pdf#page=12",
      },
    ],
    steps: [
      {
        title: "先在两种扫描里找到同一个峰",
        text: "固定几何方位扫电压，在约 54 V 处找较强的信号。换成固定电压扫极角，同一现象落在约 50° 的曲线峰值。",
        media: {
          type: "pairs",
          items: [
            { label: "图 9 · 改电压", value: "强峰的电压约 54 V" },
            { label: "图 10 · 改极角", value: "强峰的极角约 50°" },
          ],
        },
      },
      {
        title: "让方位转一周，辨认三处峰",
        text: "把电压和极角固定，绕表面法线转满一周。有三个强峰大致隔开 120°，显示峰的位置会随晶体方向按规律重复。",
        media: {
          type: "flow",
          items: ["选定电压与极角", "绕表面法线转动", "三个近似等间隔的方向峰"],
        },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/量子物理--aspect-1982-bell",
    title: "测量装置在切换，哪一张图才量到两端的关联？",
    instruction: "对照 1982 年 12 月论文中的切换图、符合率图和最后的统计量。",
    kind: "档案读图",
    sources: [
      {
        label: "Aspect、Dalibard 与 Roger · 1982 年 12 月原刊图 3、4",
        href: "https://www2.unicamp.br/~chibeni/textosdidaticos/aspect-dalibard-roger-1982.pdf#page=3",
      },
    ],
    steps: [
      {
        title: "两路交替变亮，记录的是开关行为",
        text: "图 3 把两路光强放在同一时间轴上，一路增强时另一路减弱。最低点仍有残余光，可检查切换是否完全。",
        media: {
          type: "pairs",
          items: [
            { label: "横轴", value: "切换经过的时间" },
            { label: "纵轴", value: "两路装置光强" },
          ],
        },
      },
      {
        title: "改用相对角度，读重复检测的符合率",
        text: "图 4 的坐标换成两侧相对角度和归一化符合率。最后的不等式检验另用选定角度的运行，报告 S＝0.101 ± 0.020。",
        media: {
          type: "pairs",
          items: [
            { label: "图 4", value: "角度 → 同时检出关联" },
            { label: "选定角度的另两组运行", value: "S＝0.101 ± 0.020" },
          ],
        },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/热力学--why-water-can-skate-on-a-hot-surface",
    title: "水滴落到更热的表面，为什么可能反而活得更久？",
    instruction: "保持滴的初始大小和表面材料一致，只比较论文里的两种接触状态。",
    kind: "机制示意",
    sources: [
      {
        label: "Biance、Clanet 与 Quéré · Leidenfrost drops 原始研究，寿命曲线",
        href: "https://researchportal.ip-paris.fr/en/publications/leidenfrost-drops/",
      },
    ],
    steps: [
      {
        title: "水直接接触固体时，热流进得快",
        text: "可接触的水在热表面沸腾。改变温度时，先确定水滴和固体有没有分开，再读蒸发所需的时间。",
        media: {
          type: "flow",
          items: ["液滴接触固体", "热量直接传入液体", "接触沸腾区的寿命较短"],
        },
      },
      {
        title: "蒸气垫托起水滴，也改变热量经过的路",
        text: "稳定蒸气膜把液滴和固体隔开，热量先穿过蒸气层。形成这层之后继续增温，寿命仍有可能再变短。",
        media: { type: "flow", items: ["固体表面", "托起水滴的蒸气层", "隔层受热的液滴"] },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/热力学--carnot-cycle-and-heat-engines",
    title: "从 600 K 的热源拿走 200 J，最多能做多少功？",
    instruction: "用开尔文温标复算 600 K 与 300 K 之间的理想可逆热机。",
    kind: "机制示意",
    sources: [
      {
        label: "卡诺 · 1824 年原书，可逆过程与最大动力论证",
        href: "https://fr.wikisource.org/wiki/R%C3%A9flexions_sur_la_puissance_motrice_du_feu",
      },
      {
        label: "剑桥大学讲义 · 现代热机效率与卡诺循环",
        href: "https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S4.html",
      },
    ],
    steps: [
      {
        title: "绝对温度之比给出一半的上限",
        text: "以冷端温度除以热端温度得到 0.5。最大效率为 1 减此比值，算得 50%。",
        media: {
          type: "pairs",
          items: [
            { label: "热端", value: "600 K" },
            { label: "冷端", value: "300 K" },
            { label: "可逆热机效率", value: "1 − 300/600＝50%" },
          ],
        },
      },
      {
        title: "把取出的热量分到输出与冷端",
        text: "达到上限时，输入的 200 J 一半转为做功，另一半排向冷端。把两项相加可检查能量账闭合。",
        media: {
          type: "bars",
          max: 200,
          unit: " J",
          rows: [
            { label: "从热端吸收", value: 200 },
            { label: "输出功", value: 100 },
            { label: "排向冷端", value: 100 },
          ],
        },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/前沿物理--暗物质",
    title: "走到 NGC 2998 外侧，中心点质量模型为什么跟不上？",
    instruction: "先识别原表观测与插值，再和在 12 kpc 处对齐的简化模型比较。",
    kind: "原始数据",
    sources: [
      {
        label: "Rubin、Ford 与 Thonnard · 1980 年原论文第 478 页，表 2 的 NGC 2998",
        href: "https://articles.adsabs.harvard.edu/pdf/1980ApJ...238..471R#page=8",
      },
    ],
    steps: [
      {
        title: "先把观测、插值和假设标出来",
        text: "圆点是原表列值，24 与 26 kpc 的空心点对应原刊标注的插值。虚线从 12 kpc 的实测速度出发，按中心点质量模型向外计算。",
        media: {
          type: "image",
          id: "universe-physics-rubin-ngc-2998-rotation",
          alt: "NGC 2998 旋转曲线。实测圆点在外侧保持较高速度，点质量对照虚线下降。",
        },
      },
      {
        title: "同在 34 kpc，比较两个外侧速度",
        text: "实测约 209 km/s，点质量模型的估计约 121 km/s。差距显示该对照模型不足，估计额外质量还要把恒星盘与气体纳入。",
        media: {
          type: "bars",
          max: 240,
          unit: " km/s",
          rows: [
            { label: "原表列值", value: 209 },
            { label: "点质量模型", value: 121 },
          ],
        },
      },
    ],
  },
  {
    path: "/universe-physics/knowledge-base/物理学--引力波天文学",
    title: "两座探测站的波形，怎样对齐到同一次事件？",
    instruction: "按 GW150914 原论文图 1 区分原记录和经过对齐的叠图。",
    kind: "档案读图",
    sources: [
      {
        label: "LIGO/Virgo · GW150914 探测论文，图 1 与图注",
        href: "https://dcc.ligo.org/public/0122/P150914/014/LIGO-P150914_Detection_of_GW150914.pdf#page=2",
      },
      {
        label: "GWOSC · GW150914 原始数据入口",
        href: "https://gwosc.org/eventapi/html/GWTC-2.1-confident/GW150914/",
      },
    ],
    steps: [
      {
        title: "先比较台站所在的时间轴",
        text: "信号在 Livingston 先到，Hanford 约晚 6.9 毫秒。时间差包含两座台站间的传播信息。",
        media: {
          type: "pairs",
          items: [
            { label: "Livingston", value: "先接到信号" },
            { label: "Hanford", value: "约 6.9 ms 后接到" },
          ],
        },
      },
      {
        title: "叠放时平移时间并统一符号",
        text: "论文为便于看形状，移动后一站曲线的时间，且按仪器不同取向反转一条曲线。用同样频带处理再比较形状。",
        media: { type: "flow", items: ["选定相同频带", "按到达时间平移", "统一符号后叠放波形"] },
      },
    ],
  },
] satisfies readonly ArticlePlate[];
