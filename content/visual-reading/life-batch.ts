import type { ArticlePlate } from "./types";

export const lifeBatch = [
  {
    path: "/life-science/knowledge-base/进化专题--how-bumblebees-detect-floral-electric-fields",
    title: "熊蜂的感觉毛挪得更少，为什么反而转得更多？",
    instruction: "用同一次静电场测试切换两把尺子。条形采用论文实测均值，随后对照角度和神经记录。",
    kind: "原始数据",
    sources: [
      {
        label: "Sutton 等，直流电场下的机械响应段与图 6",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4932954/",
      },
    ],
    steps: [
      {
        title: "先用微米尺量尖端",
        text: "在带电熊蜂的同一类实验中，触角尖端平均移动 1.2 微米，感觉毛尖端只移动 0.14 微米。只看位移，会挑中触角。",
        media: {
          type: "bars",
          max: 1.2,
          unit: "μm",
          rows: [
            { label: "触角尖端", value: 1.2 },
            { label: "感觉毛尖端", value: 0.14 },
          ],
        },
      },
      {
        title: "把尺子转到毛根",
        text: "短毛的尖端虽挪得少，毛根却转过约十一倍的角度。研究者在另一组记录中观察到，静电场拨动感觉毛时伴随神经活动增加。角度和神经活动是两种独立记录。",
        media: {
          type: "pairs",
          items: [
            { label: "触角平均偏转", value: "约 0.0033°" },
            { label: "感觉毛平均偏转", value: "约 0.037°" },
            { label: "再查图 6", value: "感觉毛受刺激时放电增加" },
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/进化专题--how-fossil-feathers-preserve-color-clues",
    title: "一根化石羽毛里，哪一段还能留下颜色线索？",
    instruction: "打开原论文图 1，对照同一根羽毛的深浅两带，再看现代羽毛。卡片是观察位置的提示。",
    kind: "档案读图",
    sources: [
      {
        label: "Vinther 等，图 1a–d 化石羽毛与现生黑鸟对照",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2610093/",
      },
    ],
    steps: [
      {
        title: "沿同一根羽毛横着比",
        text: "先在图 1a 找到交替的深、浅条带。深带的扫描电镜图能看到密集的长形颗粒，浅带则以岩石表面的羽枝印痕为主。",
        media: {
          type: "pairs",
          items: [
            { label: "图 1b 深条带", value: "密集、细长的微米级颗粒" },
            { label: "图 1c 浅条带", value: "羽枝印痕，缺少同样的有机残余" },
          ],
        },
      },
      {
        title: "把尺子放到现代羽毛旁",
        text: "图 1b 和 1d 的比例尺都为 1 微米。比较轮廓和排列，再用它们在化石深带的分布作为补充证据。这组对照支持保留下来的是含黑色素结构，羽毛其余区域的活体色泽仍待判断。",
        media: {
          type: "flow",
          items: ["核对 1 微米比例尺", "比对现代黑鸟羽毛中长形颗粒", "回到化石深浅带的位置"],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/进化专题--how-seals-follow-a-wake-with-their-whiskers",
    title: "水里还有尾迹，海豹就还能辨认方向吗？",
    instruction: "条形摘自一只港海豹的选择实验。再把行为结果与水流图分开读。",
    kind: "原始数据",
    sources: [
      {
        label: "Wieskotten 等，图 3 方向判断与图 4–5 的流场",
        href: "https://www.researchgate.net/publication/44668475_Hydrodynamic_determination_of_the_moving_direction_of_an_artificial_fin_by_a_harbour_seal_Phoca_vitulina",
      },
    ],
    steps: [
      {
        title: "等几秒再让海豹判断",
        text: "遮挡视觉后，研究者让港海豹判断人工鳍的运动方向。随着尾迹变老，选对方向的比例总体下降。延时 35 秒时仍高于随机水平。",
        media: {
          type: "bars",
          max: 100,
          unit: "%",
          rows: [
            { label: "5 秒后", value: 93.7 },
            { label: "20 秒后", value: 87.5 },
            { label: "35 秒后", value: 70.6 },
          ],
        },
      },
      {
        title: "看见流场与读出方向是两件事",
        text: "从 40 秒起，行为结果难以和随机选择区分。流场仪器却在 50 秒时仍测到尾迹；残留的水流可以很弱，判断方向还要利用流动的空间差异。",
        media: {
          type: "pairs",
          items: [
            { label: "行为检验", value: "35 秒是这只海豹最后一档显著结果" },
            { label: "仪器检验", value: "50 秒的尾迹仍能测量" },
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/进化专题--what-early-whale-ankles-reveal-about-kinship",
    title: "一副早期鲸的骨架，怎样同时留下行走和游泳的证据？",
    instruction: "顺着论文图 2 的骨架，从骨盆读到趾骨。卡片概括标本可见结构和研究者的功能推断。",
    kind: "档案读图",
    sources: [
      {
        label: "Lambert 等，Peregocetus 标本骨架图 2 与图 S4",
        href: "https://www.sciencedirect.com/science/article/pii/S0960982219302209",
      },
    ],
    steps: [
      {
        title: "沿地面承重的路径找骨头",
        text: "骨盆与骶骨牢固相接，股骨保有韧带附着处，指趾末端还留有小蹄。把这些结构放在一条支撑线上，才能理解作者为什么说这只早期鲸能在陆地站立和行走。",
        media: {
          type: "flow",
          items: ["带小蹄的指趾", "完整而可承重的后肢", "骶骨与骨盆相接"],
        },
      },
      {
        title: "沿推水的表面再读一遍",
        text: "图 2 还能找到长趾和扁平趾骨，研究者据此提出有蹼、后足参与划水；尾椎的形状则支持尾部参与推进。骨架给这些动作提供线索，软组织外形要另找证据。",
        media: {
          type: "pairs",
          items: [
            { label: "长而扁的趾骨", value: "支持后足有较大的推水面积" },
            { label: "尾椎形状", value: "支持尾部参与推进，尾鳍外形有待核实" },
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/植物生物学--how-redwoods-supply-their-highest-leaves",
    title: "海雾来的时候，红杉水流为什么会反向？",
    instruction: "顺着水流箭头读现场现象，再比较论文用来定量的两种分母。箭头为方向示意。",
    kind: "原始数据",
    sources: [
      {
        label: "Burgess 与 Dawson，红杉雾水研究的液流与同位素结果",
        href: "https://research-repository.uwa.edu.au/en/publications/the-contribution-of-fog-to-the-water-relations-of-sequoia-semperv/",
      },
    ],
    steps: [
      {
        title: "把树梢当成进水的一端",
        text: "蒸腾时，木质部运输一般朝向树冠。研究者在浓雾中测到相反方向的液流，向土壤方向的峰值约为最大蒸腾流速的 5–7%。这个百分比量的是速率。",
        media: {
          type: "flow",
          items: ["雾水沉积在叶片", "水从叶面进入", "记录到朝土壤方向的反向液流"],
        },
      },
      {
        title: "再问叶里的水有多少来自雾",
        text: "同位素分析显示，叶片现有的水最多约 6% 能追溯到上一夜雾水。叶龄和原有含水状况都会影响结果，把两项百分比放在一起时先核对各自分母。",
        media: {
          type: "pairs",
          items: [
            { label: "液流峰值 5–7%", value: "以最大蒸腾流速为基准" },
            { label: "叶水来源最多约 6%", value: "以取样时的整份叶水为基准" },
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/植物生物学--what-trees-recover-before-autumn-leaves-fall",
    title: "秋叶掉落前，原来的一克氮还能留下多少？",
    instruction: "从 Hoch 等表 1 取室外条件下绢毛红瑞木的数据，先比单位面积的叶氮，再对照比例。",
    kind: "原始数据",
    sources: [
      {
        label: "Hoch 等，表 1 的野生型及花青素缺失植株",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC281624/",
      },
    ],
    steps: [
      {
        title: "衰老前后，同用一平方米作分母",
        text: "两类叶子起点并不完全一样。比较同一类叶子前后的单位面积氮量，可以看到落叶时花青素缺失组每平方米还留着约 0.40 克氮。",
        media: {
          type: "table",
          caption: "室外绢毛红瑞木叶片的单位面积氮量（g/m²）",
          headings: ["植株", "衰老前", "衰老后"],
          rows: [
            ["野生型", "0.92", "0.19"],
            ["花青素缺失组", "1.02", "0.40"],
          ],
        },
      },
      {
        title: "把差额除以各自起点",
        text: "野生型 (0.92−0.19)÷0.92 约等于 79%，缺失组 (1.02−0.40)÷1.02 约等于 61%。这是该研究的室外分组结果。同表的低压力条件下，两组氮回收率接近。",
        media: {
          type: "bars",
          max: 100,
          unit: "%",
          rows: [
            { label: "室外野生型", value: 79 },
            { label: "室外缺失组", value: 61 },
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/植物生物学--why-raindrops-roll-dirt-off-lotus-leaves",
    title: "同样接近圆球的水滴，为什么在荷叶上更好拉开？",
    instruction: "读同一张原始表里的角度和拉脱力。角度描述滴形，力描述叶面抓得多牢。",
    kind: "原始数据",
    sources: [
      {
        label: "Ensikat 等，表 1 植物叶面接触角与水滴黏附力",
        href: "https://www.beilstein-journals.org/bjnano/articles/2/19",
      },
    ],
    steps: [
      {
        title: "先在侧面量水滴的轮廓",
        text: "静态接触角依叶面接触处的切线读取。荷叶 163°，芋叶 165°，两种叶面上的水滴都接近球形，光看角度很难分出谁抓住水滴更牢。",
        media: {
          type: "pairs",
          items: [
            { label: "荷叶静态接触角", value: "163°" },
            { label: "芋叶静态接触角", value: "165°" },
          ],
        },
      },
      {
        title: "沿脱离方向再量一次",
        text: "荷叶拉脱力 8–18 微牛，芋叶 28–55 微牛。接触角相近时，拉脱力仍能相差明显。表格里的两个范围是各自的实测记录。",
        media: {
          type: "table",
          caption: "同一研究中的水滴黏附力范围",
          headings: ["叶面", "黏附力"],
          rows: [
            ["荷叶", "8–18 μN"],
            ["芋叶", "28–55 μN"],
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/生态学--how-sea-otters-slowed-salt-marsh-erosion",
    title: "海獭回来后，怎样判断河岸是因它们回来才变稳？",
    instruction: "顺着实地排除实验走一遍，再过一遍多条潮沟的调查。箭头标出研究者检验的因果路径。",
    kind: "机制示意",
    sources: [
      {
        label: "Hughes 等 · 图 2–3、扩展数据图 5",
        href: "https://pubmed.ncbi.nlm.nih.gov/38297171/",
      },
    ],
    steps: [
      {
        title: "在相邻的潮沟样地限制进入",
        text: "研究者在五条潮沟比较海獭能进入与不能进入的样地。他们记录洞居蟹密度，并测量根系生物量和沉积物体积密度，检验沟缘变弱的机制。",
        media: {
          type: "flow",
          items: ["海獭可进入或被隔开", "比较洞居蟹密度", "称量根系，测沉积物体积密度"],
        },
      },
      {
        title: "把范围从样地放大到多条潮沟",
        text: "研究者用历史影像估算海獭回归前后的沟缘退缩速度，也比较不同潮沟的蟹密度。海獭回归较多的潮沟边缘退缩变慢，现场的蟹密度也较低。",
        media: {
          type: "pairs",
          items: [
            { label: "跨时间", value: "对照回归前后的沟缘退缩速度" },
            { label: "跨地点", value: "比较不同潮沟的海獭和蟹密度" },
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/生理学--how-frigatebirds-sleep-while-flying",
    title: "军舰鸟睡着时还能飞，但飞行中究竟睡多久？",
    instruction: "条形采用原研究图 4a 的配对样本均值，下一步把百分比换到同一时间基准。",
    kind: "数据复算",
    sources: [
      {
        label: "Rattenborg 等，图 4a 的飞行及陆上睡眠时间占比",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4976198/",
      },
    ],
    steps: [
      {
        title: "先用脑电记录确定什么时候睡着",
        text: "研究依据脑电等信号划分睡眠时段，再比较同一配对样本飞行和落地时各有多少时间在睡。飞行中睡眠确实出现，但记录占比远低于陆上。",
        media: {
          type: "bars",
          max: 100,
          unit: "%",
          rows: [
            { label: "飞行中", value: 2.89 },
            { label: "陆地上", value: 53.28 },
          ],
        },
      },
      {
        title: "给两种环境相同的 24 小时",
        text: "把 24 小时这个共同分母乘以两个占比，分别得到约 42 分钟与 12 小时 47 分钟。这样便于理解差距；实际分母是各环境的记录时间。",
        media: {
          type: "pairs",
          items: [
            { label: "1,440 分钟 × 2.89%", value: "约 42 分钟" },
            { label: "1,440 分钟 × 53.28%", value: "约 767 分钟" },
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/生理学--how-wood-frogs-survive-partial-freezing",
    title: "一只林蛙到底熬过了怎样的冬天？",
    instruction: "分开读阿拉斯加深冬的藏身处温度和春季重访。数字源自当地野外记录。",
    kind: "原始数据",
    sources: [
      {
        label: "Larson 等，阿拉斯加自然越冬点的微气候与存活记录",
        href: "https://pubmed.ncbi.nlm.nih.gov/24737762/",
      },
    ],
    steps: [
      {
        title: "最低温要看蛙躲着的地方",
        text: "研究人员沿蛙的落脚点找到越冬藏身处，在那里的记录器读到越冬期平均约 −6.3°C。不同藏身处的最低值分布在 −18.1°C 到 −8.9°C。",
        media: {
          type: "pairs",
          items: [
            { label: "藏身处平均温度", value: "约 −6.3°C" },
            { label: "各处最低值范围", value: "−18.1°C 至 −8.9°C" },
          ],
        },
      },
      {
        title: "再把冷季记录和春天重访对上",
        text: "论文估计这些蛙连续冻结平均约 193 天。追踪的 18 只在春季全部存活。温度由藏身处微气候记录得来，春季存活来自对个体的实际重访。",
        media: {
          type: "flow",
          items: ["定位自然越冬点", "记录越冬微气候", "春季重访：18 只存活"],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/生态学--迁徙",
    title: "两张鲸尾照片，能证明一头鲸游了多远？",
    instruction: "在论文图 1 比对两张野外照片，再读研究者如何用地点算距离下限。",
    kind: "档案读图",
    sources: [
      {
        label: "Stevick 等，图 1 的照片识别与最短可行路线",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3061163/",
      },
    ],
    steps: [
      {
        title: "先确认两地遇到的是同一头鲸",
        text: "打开图 1，沿两张照片中尾鳍边缘的缺口从左比到右，再比腹面色块。研究者用这些特征配对了 1999 年巴西与 2001 年马达加斯加的记录。",
        media: {
          type: "pairs",
          items: [
            { label: "1999 年巴西", value: "第一次尾鳍照片" },
            { label: "2001 年马达加斯加", value: "匹配的尾鳍缺口和色斑" },
          ],
        },
      },
      {
        title: "给两端画一条可通行的最短线",
        text: "计算要绕过南非厄加勒斯角和马达加斯加最南端的圣玛丽角。这样得到超过 9,800 公里的下限。两次照片之间的实际停留点与路线没有留下连续记录。",
        media: {
          type: "flow",
          items: [
            "巴西记录点",
            "绕过非洲和马达加斯加南端",
            "马达加斯加记录点",
            "距离下限超过 9,800 公里",
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/生态系统--珊瑚礁",
    title: "一次热浪后，34% 降到 20% 量的是哪一层变化？",
    instruction: "对照大堡礁 110 个礁区重访的活珊瑚覆盖数据，切换百分点与相对变化。",
    kind: "数据复算",
    sources: [
      {
        label: "Hughes 等，扩展数据图 3 的 110 个礁区两次调查",
        href: "https://repository.library.noaa.gov/view/noaa/17695/noaa_17695_DS1.pdf",
      },
    ],
    steps: [
      {
        title: "给同一批礁区做两次覆盖调查",
        text: "2016 年 3 月与 11 月，研究者对 110 个礁区调查活珊瑚覆盖。取这些礁区覆盖率的中位数，读到 34% 和 20%。",
        media: {
          type: "bars",
          max: 100,
          unit: "%",
          rows: [
            { label: "3 月中位覆盖", value: 34 },
            { label: "11 月中位覆盖", value: 20 },
          ],
        },
      },
      {
        title: "在读数后写出分母",
        text: "两次中位数相差 14 个百分点，相对于 3 月的中位数约减少 41%。研究另用礁区分区和面积信息估计整个大堡礁的损失，两个统计量各自回答不同尺度的问题。",
        media: {
          type: "pairs",
          items: [
            { label: "34 − 20", value: "14 个百分点" },
            { label: "14 ÷ 34", value: "3 月中位数的约 41%" },
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/scientists/mendel",
    title: "565 株都来自圆豌豆，为什么有两种后代表现？",
    instruction: "重读孟德尔原文第五页的第一组实验，跟踪种子、植株和下一批种子三个计数单位。",
    kind: "档案读图",
    sources: [
      {
        label: "孟德尔原文馆藏译本，第 5 页第一组实验",
        href: "https://www.mendelianum.cz/images/files/Mendel-paper-1866-english.pdf#page=5",
      },
    ],
    steps: [
      {
        title: "看同为圆种长成的两类植株",
        text: "研究者从圆种出发得到 565 株。观察下一批种子，193 株只结圆种，372 株会结出圆种和皱种。条形计数的单位是植株。",
        media: {
          type: "bars",
          max: 565,
          unit: "株",
          rows: [
            { label: "只结圆种", value: 193 },
            { label: "结圆种和皱种", value: 372 },
          ],
        },
      },
      {
        title: "把约 2∶1 与 3∶1 放回各自那一行",
        text: "372÷193 约为 1.93，用来比较两类植株。原文约 3∶1 的数字则描述后一类植株所结的圆、皱种子。两种比例的对象换了一层。",
        media: {
          type: "pairs",
          items: [
            { label: "植株之间", value: "372∶193，约 2∶1" },
            { label: "会分离的植株所结种子", value: "圆种∶皱种约 3∶1" },
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/morgan-1910-white-eye",
    title: "为什么果蝇遗传图的 57.6 和实测的 37.6% 都能成立？",
    instruction: "先从原论文表 3 复绘图里找到 B–M 的两种统计，再看双交换为何可能漏计。",
    kind: "档案读图",
    sources: [
      {
        label: "Sturtevant 1913 年论文，图 1、表 3 与双交换一节",
        href: "https://tglab.princeton.edu/wp-content/uploads/2011/09/SturtevantMapPaper.pdf",
      },
    ],
    steps: [
      {
        title: "在 B–M 这一行找两个记号",
        text: "圆点 37.6% 来自看两端性状的后代计数。方块 57.6 则是按相邻标记累加得到的图距。图是原表数据的重绘。",
        media: {
          type: "image",
          id: "life-science-sturtevant-linkage-table",
          alt: "Sturtevant 表 3 的果蝇连锁数据复绘。B–M 实测重组率 37.6%，分段累加图距 57.6。",
        },
      },
      {
        title: "在两端之间加一个标记",
        text: "若两处各发生一次交换，两端搭配有时会回到原样。此时只数两端会漏掉这一事件，中间标记却可能仍见到换位。能否看到，要看标记落在哪里。",
        media: {
          type: "flow",
          items: ["记录原来的两端搭配", "两处各发生一次交换", "两端恢复原搭配", "中间标记仍可改变"],
        },
      },
    ],
  },
  {
    path: "/life-science/knowledge-base/calvin-benson-14c-path",
    title: "光合作用实验里，一种产物的占比降低，标记量还能增加吗？",
    instruction: "先对照 1954 年正式论文的两种纵轴，再用示意数字练习恢复份额里的实际量。",
    kind: "数据复算",
    sources: [
      {
        label: "Bassham 等，1954 年发表稿图 2 总量及图 4 百分比分布",
        href: "https://pubs.acs.org/jacsat/article/76/7/1760/1232171/The-Path-of-Carbon-in-Photosynthesis-XXI-The",
      },
    ],
    steps: [
      {
        title: "找出纵轴何时从量换成百分比",
        text: "论文的图 2 追踪固定的总标记读数，随观测时间增加。图 4 追踪磷酸甘油酸等物质各占总读数多少。看曲线之前，先找两幅图各自的计量单位。",
        media: {
          type: "pairs",
          items: [
            { label: "图 2", value: "已固定的总标记读数" },
            { label: "图 4", value: "某种产物占总标记读数的百分比" },
          ],
        },
      },
      {
        title: "把占比乘回当时的总量",
        text: "用一组示意数试算。总量从 100 变成 150，占比从七成降到六成，乘积仍从 70 增至 90。因此占比的趋势需要和总量图一起读。",
        media: {
          type: "table",
          caption: "换算示意数字",
          headings: ["时刻", "总读数", "产物占比", "产物标记量"],
          rows: [
            ["较早", "100", "70%", "70"],
            ["较晚", "150", "60%", "90"],
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/species/honeybee",
    title: "侦察蜂分散到五个巢箱，蜂群为什么更晚开始起飞准备？",
    instruction: "读同一蜂群的两次表现，再用另一次汇总检查局部数量与全群舞动。",
    kind: "原始数据",
    sources: [
      {
        label: "Seeley 与 Visscher，图 1–2 与表 2 的巢箱试验",
        href: "https://www.researchgate.net/publication/225491722_Quorum_sensing_during_nest-site_selection_by_honeybee_swarms",
      },
    ],
    steps: [
      {
        title: "从第一段跳舞量到强鸣振",
        text: "图 1 中的第二蜂群在单巢箱条件下从开始跳舞到强鸣振用了 79 分钟，五巢箱条件下则为 244 分钟。强鸣振是准备起飞的观察指标。",
        media: {
          type: "bars",
          max: 260,
          unit: "分钟",
          rows: [
            { label: "一个巢箱", value: 79 },
            { label: "五个巢箱", value: 244 },
          ],
        },
      },
      {
        title: "把整群的舞蹈和单箱侦察蜂分开计数",
        text: "第二蜂群的五巢箱试验中，所有箱外加起来曾超过 35 只侦察蜂，但任一单箱外的记录都不超过 10 只。两种条件下蜂团都有强烈摇摆舞，鸣振更晚的那一场，侦察蜂主要差在空间分布。",
        media: {
          type: "pairs",
          items: [
            { label: "把五个巢箱合计", value: "曾超过 35 只侦察蜂" },
            { label: "逐个巢箱找最高数", value: "各箱都未超过 10 只" },
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/species/slime-mould",
    title: "黏菌过桥越走越快，怎么判断它熟悉的是哪一种信号？",
    instruction: "沿原论文的重复、换线索和对照三阶段读行为，图上的箭头概括比较关系。",
    kind: "机制示意",
    sources: [
      {
        label: "Boisseau 等，图 2 的通行时间与测试阶段结果",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4855389/",
      },
    ],
    steps: [
      {
        title: "连续遇到同一种线索",
        text: "黏菌最初对有回避性的桥通行缓慢。连续遇到同一线索以后，其中一组跨桥时间缩短到早期约一半。单看速度还无法分辨是熟悉了线索，还是普遍减少回避。",
        media: {
          type: "flow",
          items: ["首次遇到桥上的线索", "继续遇到相同线索", "比较跨桥时间"],
        },
      },
      {
        title: "在测试日换另一种线索",
        text: "论文观察到，遇到练习中熟悉的线索时回避降低；换成另一种时，仍能看到回避行为。换线索的结果支持改变与特定经历有关。",
        media: {
          type: "pairs",
          items: [
            { label: "熟悉的线索", value: "回避反应减弱" },
            { label: "未遇过的线索", value: "仍保留回避反应" },
          ],
        },
      },
    ],
  },
  {
    path: "/life-science/species/naked-mole-rat",
    title: "裸鼹鼠长寿研究里，记录消失和动物死亡怎样分开？",
    instruction: "读原论文图 1 的两类记录和高龄区仍在观察的个体。卡片说明颜色与统计含义。",
    kind: "档案读图",
    sources: [
      {
        label: "Ruby 等，图 1a 的死亡及右删失事件",
        href: "https://elifesciences.org/articles/31157/figures#fig1",
      },
    ],
    steps: [
      {
        title: "先查退出记录用了哪种颜色",
        text: "图 1a 用粉红记录已知死亡，用紫色记录右删失。右删失表示只知道个体至少活到最后观测，之后可能因转出等原因停止记录。",
        media: {
          type: "pairs",
          items: [
            { label: "粉红死亡事件", value: "观察到死亡日期" },
            { label: "紫色右删失", value: "此后不再观测，保留此前存活的信息" },
          ],
        },
      },
      {
        title: "走到图右侧，数还有多少个体可跟踪",
        text: "高龄区只剩很少个体提供数据。相近的死亡事件数在不同年龄下可能代表很不一样的风险，每段都要用当时仍在风险集合中的个体作分母。",
        media: {
          type: "flow",
          items: ["数该年龄还在观察的个体", "记该段实际死亡", "判断分母足不足以稳定估计"],
        },
      },
    ],
  },
] satisfies readonly ArticlePlate[];
