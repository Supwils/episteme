import type { ArticlePlate } from "./types";

export const earthBatch = [
  {
    path: "/earth-science/event-analyses/oldham-1906-core",
    title: "一只计时器出故障，怎样继续使用这张历史走时表？",
    instruction: "对照奥尔德姆 1906 年记下的单站到时和分组统计。",
    kind: "档案读图",
    sources: [
      {
        label: "奥地利地质资料馆 · Oldham 1906 年原刊，第 461、473 页",
        href: "https://opac.geologie.ac.at/ais312/dokumente/Oldham_1906_Constitution.pdf#page=20",
      },
    ],
    steps: [
      {
        title: "先给异常读数和样本规模做标记",
        text: "原表区分疑问读数和分组均值。震中距约 90° 的第二类到达均值为 24.9 分钟，背后有 37 条记录。",
        media: {
          type: "image",
          id: "earth-science-oldham-1906-travel-times",
          alt: "奥尔德姆原刊第 473 页，表 II、III 列出震中距、到时和部分疑问读数。",
        },
      },
      {
        title: "给开普敦三次记录一并抄上可靠性",
        text: "约 150° 的三次记录集中在 45 分钟上下，其中首项旁注明计时器故障。把三个数的来源条件保留下来，再与约 90° 的分组比较。",
        media: {
          type: "pairs",
          items: [
            { label: "开普敦三次第二类到达", value: "44.6、45.7、45.5 分钟" },
            { label: "首项附注", value: "计时器发生故障" },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/climate-risks/compound-climate-risks",
    title: "桑迪来时验潮站读到四米多，天文潮贡献了多少？",
    instruction: "从 Battery 站原图取同一 UTC 时点，纵轴相对于平均较低低潮面。",
    kind: "原始数据",
    sources: [
      {
        label: "NOAA CO-OPS 桑迪原报告 · Battery 站图 54，PDF 第 45 页",
        href: "https://tidesandcurrents.noaa.gov/publications/Hurricane_Sandy_2012_Water_Level_and_Meteorological_Data_Report.pdf#page=45",
      },
    ],
    steps: [
      {
        title: "在三条曲线上划出同一个时刻",
        text: "2012 年 10 月 30 日 01:24 UTC，站点总水位达到 4.284 米，残差同一时刻是 2.866 米。用两个时刻各自的峰值相减会混入潮汐时序。",
        media: {
          type: "image",
          id: "earth-science-sandy-battery-tide",
          alt: "NOAA Battery 站桑迪期间原始水位图，包含实测水位、天文潮预测和残差。",
        },
      },
      {
        title: "把总水位扣去残差",
        text: "4.284 减 2.866 得 1.418 米，核对的是同一基准面的预测天文潮。推断积水怎样进街区，还要知道地面与排水口的高度和状态。",
        media: {
          type: "pairs",
          items: [
            { label: "实测水位", value: "4.284 m" },
            { label: "残差", value: "2.866 m" },
            { label: "预测潮位", value: "1.418 m" },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/event-analyses/san-francisco-1906",
    title: "一张围栏照片，能量出整条断层的错动吗？",
    instruction: "比较 USGS 保存的现场照片、地表测点和大地测量反演。",
    kind: "档案读图",
    sources: [
      {
        label: "USGS · 1906 年断层错移的原照、现场记录与测网解释",
        href: "https://earthquake.usgs.gov/earthquakes/events/1906calif/18april/offset.php",
      },
    ],
    steps: [
      {
        title: "顺着原围栏延伸线找两段对不上的地方",
        text: "博利纳斯这道围栏地震后错开约 8.5 英尺。照片记录了一处地表标记，无需把它假设成沿整条断层的代表值。",
        media: {
          type: "image",
          id: "earth-science-bolinas-fence-1906",
          alt: "吉尔伯特的 1906 年博利纳斯原照，木围栏在断层两侧错开。",
        },
      },
      {
        title: "换地点或深度，换一条比较尺度",
        text: "雷耶斯角另一个地表测点约 20 英尺，附近深处的约 24 英尺来自测网约束的地下位移估计。先对齐对象和地点再比数值。",
        media: {
          type: "pairs",
          items: [
            { label: "博利纳斯，照片和测量", value: "地表约 8.5 英尺" },
            { label: "雷耶斯角，另一个测点", value: "地表约 20 英尺" },
            { label: "历史大地测量反演", value: "附近深处约 24 英尺" },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/events/tohoku-2011",
    title: "海底陡坡抬高了，怎样区分垂直抬升和侧向滑动？",
    instruction: "在 JAMSTEC 原报告第 3 页对齐同一段震前、震后海床测深剖面。",
    kind: "原始数据",
    sources: [
      {
        label: "JAMSTEC · 2011 年海沟附近重复测深原剖面，第 3 页",
        href: "https://www.jamstec.go.jp/e/about/press_release/archive/2011/20111202.pdf#page=3",
      },
    ],
    steps: [
      {
        title: "用两次震前测量确定正常散布",
        text: "先比较 1999 和 2004 年的剖面。两次结果在研究区没有显著变化，可作为判断 2011 年偏移的对照。",
        media: {
          type: "pairs",
          items: [
            { label: "震前", value: "1999 与 2004：两个重复参照" },
            { label: "震后", value: "2011 年 3 月 22–23 日：新剖面" },
          ],
        },
      },
      {
        title: "保留坡形，找平移和抬升的组合",
        text: "在固定位置看见变高，可能只是原来较高的坡段平移过来。研究用整条起伏匹配，估计东南偏东约 50 米与向上 7–10 米的组合。",
        media: {
          type: "pairs",
          items: [
            { label: "沿海床水平位移", value: "约 50 m，东南偏东" },
            { label: "垂直抬升", value: "约 7–10 m" },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/concepts/ocean-acidification",
    title: "北冰洋退冰后，加同样多的碳为什么可能产生不同的 pH 变化？",
    instruction: "逐幅核对 Qi 等图 2 的水样与融水指标，分开交换面积和化学缓冲能力。",
    kind: "机制示意",
    sources: [
      {
        label: "Qi 等 · NOAA 馆藏西部北冰洋原始航次研究，图 2",
        href: "https://repository.library.noaa.gov/view/noaa/60198/noaa_60198_DS1.pdf",
      },
    ],
    steps: [
      {
        title: "把海冰和海水证据对到同一处海盆",
        text: "海冰面积来自遥感。pH、饱和度与融水比例用多次航次水样估计。位置对齐后，才能比较退冰带内几项量的共同变化。",
        media: {
          type: "pairs",
          items: [
            { label: "遥感", value: "海冰覆盖变化" },
            { label: "航次样本", value: "pH、文石饱和度、融水比例" },
          ],
        },
      },
      {
        title: "把两条可以同时存在的路径分开",
        text: "露出的海面更大，可改变与空气的碳交换。融水还改变海水碳酸盐体系的缓冲能力，改变相同碳输入所对应的响应。分解这些作用要借助模型。",
        media: {
          type: "pairs",
          items: [
            { label: "表面交换", value: "少冰 → 暴露的水面扩大" },
            { label: "缓冲变化", value: "融水 → 碳酸盐化学状态改变" },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/event-analyses/cascadia-1700-orphan-tsunami",
    title: "日本沿海记下的陌生海浪，怎样为北美断层定时？",
    instruction: "把当地记录钟点和跨洋传播时间分别标出，再回到北美现场证据。",
    kind: "档案读图",
    sources: [
      {
        label: "USGS Professional Paper 1707 · 日本沿海原始档案影像和传播分析",
        href: "https://pubs.usgs.gov/publication/pp1707",
      },
      {
        label: "USGS · 1700 年卡斯卡迪亚多地点海啸与变形模拟",
        href: "https://www.usgs.gov/publications/combining-multisite-tsunami-and-deformation-modeling-constrain-slip-distributions-1700",
      },
    ],
    steps: [
      {
        title: "先取日本档案的海浪时间和地点",
        text: "日本沿海多个地点留下进水记录，附近没有相应的强烈地震报告。把各地记录放到同一时区，才能跨地点比较到达顺序。",
        media: {
          type: "pairs",
          items: [
            { label: "档案直接记下", value: "各地进水时刻和地点" },
            { label: "用来回推的条件", value: "不同起点到日本的传播时间" },
          ],
        },
      },
      {
        title: "再把推测的震源日期与北美证据对上",
        text: "传播推算指向北美当地 1700 年 1 月 26 日。北美海岸沉降、沉积和树木记录从另一条证据链约束可行的事件窗口。",
        media: {
          type: "flow",
          items: ["日本到时档案", "扣除跨洋传播时间", "交叉核查北美地震与沉降记录"],
        },
      },
    ],
  },
  {
    path: "/earth-science/event-analyses/vine-matthews-magnetic-stripes",
    title: "洋脊附近的磁条带，为什么要到下一条测线上再认一遍？",
    instruction: "打开雷克雅内斯洋脊的航空实测图，在七条剖面中挑两条比较。",
    kind: "档案读图",
    sources: [
      {
        label: "EarthRef · Heirtzler 等 1966 年图 3 的七条航空实测剖面",
        href: "https://earthref.org/ERDA/244/",
      },
      { label: "EarthRef · 22 号磁异常测线和水深对照", href: "https://earthref.org/ERDA/240/" },
    ],
    steps: [
      {
        title: "从脊轴向外对照成串的正负异常",
        text: "一处峰值可能是局地影响。若多组异常在不同测线的相对位置和顺序相合，才适合当作可追踪的条带。",
        media: {
          type: "flow",
          items: ["在两条测线标出脊轴", "各自从轴向外记录正负异常", "核对是否多组连续对上"],
        },
      },
      {
        title: "给图上的位置和推得的年龄分列",
        text: "机载仪器取得沿测线的磁异常。要把距离转换成时间，还需磁极性年代和海底扩张率的对齐。",
        media: {
          type: "pairs",
          items: [
            { label: "测量", value: "位置和磁异常的正负" },
            { label: "模型", value: "扩张速度与对应年代" },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/event-analyses/hays-imbrie-shackleton-1976",
    title: "同一段 580 厘米的岩芯，怎么拥有两个不同的时间长度？",
    instruction: "只比较原论文 E49-18 岩芯的同一段深度，见表 2 与图 8。",
    kind: "档案读图",
    sources: [
      {
        label: "Hays、Imbrie 与 Shackleton · 1976 年原刊，表 2",
        href: "https://www2.atmos.umd.edu/~nigam/AOSC617/Hays.Imbrie.Shackelton.Orbital.theory.ice.age.Science.1976.pdf#page=4",
      },
    ],
    steps: [
      {
        title: "固定物理坐标，从 825 读到 1405 厘米",
        text: "两个方法都使用同一段 580 厘米的沉积物。争议发生在如何把岩芯深度放进过去时间的坐标中。",
        media: {
          type: "pairs",
          items: [
            { label: "样段上端", value: "825 cm" },
            { label: "样段下端", value: "1405 cm" },
            { label: "厚度", value: "580 cm" },
          ],
        },
      },
      {
        title: "换年代标尺后，比较经过的万年数",
        text: "两套标尺算出的时间分别为 18.9 和 17.8 万年。取同样厚度再除以时间，就会得到不同的沉积积累速度。",
        media: {
          type: "bars",
          max: 20,
          unit: " 万年",
          rows: [
            { label: "ELBOW", value: 18.9 },
            { label: "TUNE-UP", value: 17.8 },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/event-analyses/montecito-2018-why-burned-slopes-sent-boulders-downstream",
    title: "坡面冲出的土，有多少真正进了沟槽？",
    instruction: "把六片集水区作为一个收支边界，按 Alessio 等原论文表 2 复算。",
    kind: "原始数据",
    sources: [
      {
        label: "Alessio 等 · Montecito 泥石流原始调查，第 5.5 节表 2",
        href: "https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2021JF006108",
      },
    ],
    steps: [
      {
        title: "把细沟冲出的土扣掉沟缘重新沉积",
        text: "冲出 228100 立方米，其中 16200 立方米又留在边缘。剩下 211900 立方米计作细沟的净供应。",
        media: {
          type: "pairs",
          items: [
            { label: "细沟冲出", value: "228100 m³" },
            { label: "重新沉积", value: "16200 m³" },
            { label: "细沟净供应", value: "211900 m³" },
          ],
        },
      },
      {
        title: "再把坡面侵蚀带来的土加回来",
        text: "面蚀另供应 29242 立方米。相加后的坡面净入沟约 241142 立方米，其中细沟贡献约 88%。",
        media: {
          type: "bars",
          max: 250000,
          unit: " m³",
          rows: [
            { label: "细沟净供应", value: 211900 },
            { label: "面蚀供应", value: 29242 },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/event-analyses/pinatubo-eruption-observation-1991",
    title: "皮纳图博喷发后，怎样看出高空尘层扩散到了其他纬度？",
    instruction: "依次读 Self 等标出日期、纬度和光学厚度的卫星剖面以及同期照片。",
    kind: "档案读图",
    sources: [
      {
        label: "NASA NTRS 馆藏 Self 等调查 · 图 6 与 7",
        href: "https://ntrs.nasa.gov/api/citations/19990021520/downloads/19990021520.pdf#page=13",
      },
    ],
    steps: [
      {
        title: "沿时间方向追踪卫星图上的高值色带",
        text: "SAGE II 图 6 以纬度和日期排观测值。先找靠近热带的高值，再追到 1992 年初多处约达到 0.1 的纬带。",
        media: {
          type: "flow",
          items: ["沿纬度找热带高值", "沿日期追高值色带", "读色标的光学厚度"],
        },
      },
      {
        title: "对照照片里的条带，读它真正提供的证据",
        text: "航天飞机照片上有两层暗带，说明尘层当时的视觉结构。强度受观测角度等条件影响，光学厚度要从独立卫星测量取得。",
        media: {
          type: "pairs",
          items: [
            { label: "卫星剖面", value: "纬度、时间、光学厚度" },
            { label: "航天飞机照片", value: "当时可见高空层的纹理和位置" },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/event-analyses/mount-st-helens-1980-observation",
    title: "两种过程出现在同一帧，怎样分辨哪一个先发生？",
    instruction: "翻看罗森奎斯特原照，从北坡滑动到浅色爆发云。",
    kind: "档案读图",
    sources: [
      {
        label: "USGS · 罗森奎斯特现场照片序列及重建时标",
        href: "https://www.usgs.gov/media/images/sequence-mount-st-helens-photos-colossal-landslide-and-e",
      },
    ],
    steps: [
      {
        title: "跟住坡体前缘，再找喷发云在哪里",
        text: "先辨认松脱的山坡和背景，后面有些画面能同时看见滑坡与爆发云。连续追边界能辨别两件事如何先后进入画面。",
        media: {
          type: "flow",
          items: ["在早期帧找滑动后壁", "跟踪坡体前缘", "辨认浅色云追上它的画面"],
        },
      },
      {
        title: "区分照片顺序与精确到秒的过程日期",
        text: "图旁计时从地震起算，一些时标以震时和照片序列重建。先后可由照片判断，两个动作间隔还须核对记录和推算方法。",
        media: {
          type: "pairs",
          items: [
            { label: "照片直接支持", value: "画面变化的先后" },
            { label: "秒数的来源", value: "震时、序列与后续推算" },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/pioneers/marie-tharp",
    title: "两条测深航线之间没有数，萨普怎么画那片海底？",
    instruction: "到萨普的自述里分别找测线、补测与形态类比。",
    kind: "档案读图",
    sources: [
      {
        label: "Woods Hole 海洋研究所档案 · 萨普自述 Connect the Dots",
        href: "https://www.whoi.edu/who-we-are/about-us/people/awards-recognition/mary-sears-women-pioneers-in-oceanography-award/award-recipients/marie-tharp-biography/",
      },
    ],
    steps: [
      {
        title: "先把可以由船上的测深支撑的地形串起来",
        text: "Meteor 的数据能定位中脊和裂谷，Vema 第九航次补进赤道附近的记录。把这些线画到图上便能看出数据在哪里最密。",
        media: {
          type: "pairs",
          items: [
            { label: "Meteor 测深", value: "中脊脊顶、裂谷" },
            { label: "Vema 第九航次", value: "赤道附近的补测" },
          ],
        },
      },
      {
        title: "数据稀少处，区分形态类比和实测",
        text: "早期斯科舍海资料少，萨普在自述中提到参照加勒比一带的地形形态。后来的航线可以独立检验这种推断。",
        media: {
          type: "pairs",
          items: [
            { label: "测得的地形", value: "从已知航线定位" },
            { label: "跨越空白的地形", value: "按相似形态外推，等候独立核对" },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/processes/el-nino-enso",
    title: "两次都叫强厄尔尼诺，换一片海域，强弱怎么会反过来？",
    instruction: "固定冬季和 1981–2010 基准，比较 Zhang 等表 1 的区域海温异常。",
    kind: "原始数据",
    sources: [
      {
        label: "NOAA 馆藏 Zhang 等 2018 年原论文 · 表 1 两个强事件",
        href: "https://repository.library.noaa.gov/view/noaa/21974/noaa_21974_DS1.pdf#page=6",
      },
    ],
    steps: [
      {
        title: "先看热带太平洋的 Niño-3.4 区",
        text: "2015/16 冬季在这一广用指标略高。两段条形采用同一温度基准。",
        media: {
          type: "bars",
          max: 4,
          unit: " °C",
          rows: [
            { label: "1997/98", value: 2.4 },
            { label: "2015/16", value: 2.6 },
          ],
        },
      },
      {
        title: "改读南美近海的 Niño-1+2 区",
        text: "在贴近南美的区域，1997/98 明显更暖。两个海区的排序不同，所以比较事件强度时需要说明位置。",
        media: {
          type: "bars",
          max: 4,
          unit: " °C",
          rows: [
            { label: "1997/98", value: 3.6 },
            { label: "2015/16", value: 1.4 },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/processes/sea-level-three-rulers-casebook",
    title: "三种仪器的海平面账对不上，为什么还要查空气中的水汽？",
    instruction: "先看各设备的原始量，再查水汽订正前后的同段残差。",
    kind: "原始数据",
    sources: [
      {
        label: "Barnoud 等 · 2023 年 Ocean Science 原研究，表 1 和图 7",
        href: "https://os.copernicus.org/articles/19/321/2023/",
      },
    ],
    steps: [
      {
        title: "给三种仪器分配各自的物理量",
        text: "雷达测高估计海面高度，浮标温盐剖面估计密度贡献，重力卫星估计海洋质量变化。换成同域同段的毫米变化后才能结账。",
        media: {
          type: "pairs",
          items: [
            { label: "测高卫星", value: "雷达往返时间 → 海面高度" },
            { label: "海洋浮标", value: "温盐剖面 → 体积变化" },
            { label: "重力卫星", value: "时变重力 → 海洋增重" },
          ],
        },
      },
      {
        title: "比较水汽漂移订正前后的残差",
        text: "订正测高中的水汽延迟漂移后，2015–2018 年残差的均方根从 3.15 降至 2.46 毫米。这里是残差的典型大小，单位不含每年。",
        media: {
          type: "bars",
          max: 4,
          unit: " mm",
          rows: [
            { label: "订正前", value: 3.15 },
            { label: "订正后", value: 2.46 },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/climate-risks/urban-heat-risk-adaptation",
    title: "晚九点卫星量到了热，街上的空气也一定这么热吗？",
    instruction: "在 ECOSTRESS 原图上选一个街区，再用不同仪器问三次温度。",
    kind: "结构对照",
    sources: [
      {
        label: "NASA/JPL ECOSTRESS · 洛杉矶地区观测原图 PIA26651 与图注",
        href: "https://www.jpl.nasa.gov/images/pia26651-nasas-ecostress-captures-short-lived-heat-wave-in-la-area/",
      },
    ],
    steps: [
      {
        title: "先读卫星经过时，哪些地表仍热",
        text: "原图取自 2025 年 7 月 9 日当地约晚 8 点 45 分。圣费尔南多谷部分地表仍超过约 27℃，图色首先记录建筑和地面等表面的红外辐射。",
        media: {
          type: "pairs",
          items: [
            { label: "时间", value: "约 20:45 的一次过境" },
            { label: "测得的量", value: "以红外估计地表温度" },
          ],
        },
      },
      {
        title: "还原一个人从街上到室内的接触条件",
        text: "街道气象站可核查近地空气和风。室温记录能看住房是否还在蓄热。三类读数为夜间热环境提供不同证据。",
        media: {
          type: "pairs",
          items: [
            { label: "卫星", value: "屋顶、道路等表面的热" },
            { label: "街道气象站", value: "近地空气与风" },
            { label: "室内测量", value: "住宅里的实际温度" },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/processes/when-rain-on-snow-turns-into-a-flood",
    title: "同样是雨落到雪上，大流域为何更容易出现明显差别？",
    instruction: "在 Jones 与 Perkins 图 6 中，用相同降水量比较各流域单位面积洪峰。",
    kind: "原始数据",
    sources: [
      {
        label: "Jones 与 Perkins · 美国林务局存档原论文，图 6 与第 4.2 节",
        href: "https://www.fs.usda.gov/pnw/pubs/journals/pnw_2010_jones001.pdf#page=10",
      },
    ],
    steps: [
      {
        title: "对齐横轴降水量，再看拟合线间隔",
        text: "先在每张图分清普通降雨和雨落积雪。比较较小的 WS9、WS2、WS8 与较大的 Lookout、Blue 时，纵轴是单位面积洪峰。",
        media: {
          type: "pairs",
          items: [
            { label: "较小流域", value: "WS9、WS2、WS8" },
            { label: "较大流域", value: "Lookout、Blue" },
          ],
        },
      },
      {
        title: "分别在大小流域内解释极端事件",
        text: "研究记录里，超过十年重现期的罕见洪峰在大流域接近普通雨事件的两倍，小流域组差异较弱。解释还要看蓄雪分布和各支流汇流时间。",
        media: {
          type: "pairs",
          items: [
            { label: "较大流域的罕见峰值", value: "雨落雪相对普通雨近两倍" },
            { label: "较小流域", value: "组间差异较弱" },
          ],
        },
      },
    ],
  },
  {
    path: "/earth-science/processes/why-mexico-city-keeps-sinking-after-water-levels-stabilize",
    title: "两处黏土层厚度差二十米，地面沉降可能差多快？",
    instruction: "先沿 Chaussard 等图 3 的同一纵轴读速率，选择只改变厚度的当地回归。",
    kind: "原始数据",
    sources: [
      {
        label: "Chaussard 等 · 墨西哥城沉降原始研究，第 3.3 节图 3",
        href: "https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2020JB020648",
      },
    ],
    steps: [
      {
        title: "在图 a 找局部拟合线的斜率",
        text: "研究区黏土厚度每差约 1 米，拟合沉降率约差每年 3 毫米。图 c、e 分别比较其他土地或取水变量，横轴含义要跟着面板换。",
        media: {
          type: "pairs",
          items: [
            { label: "横轴", value: "以米计的黏土厚度" },
            { label: "共同纵轴", value: "以长度每年计的沉降速率" },
          ],
        },
      },
      {
        title: "在这个地区的回归范围内放大到二十米",
        text: "把斜率乘二十，得到每年约 60 毫米的差。要判断两个真实街区，还需核对各自地层、地下水变化及测量时段。",
        media: { type: "flow", items: ["差 20 m", "乘每米每年约 3 mm", "拟合速率差约 60 mm/年"] },
      },
    ],
  },
  {
    path: "/earth-science/processes/why-weather-radar-can-show-rain-on-a-dry-street",
    title: "雷达上绕城的一圈亮弧，为什么未必是地面强雨？",
    instruction: "沿同一方位对照反射率和相关系数，再问雷达采样离地有多高。",
    kind: "机制示意",
    sources: [
      {
        label: "美国国家气象局 · 双偏振雷达识别融化层与降水类型",
        href: "https://www.weather.gov/jan/dualpolupgrade-applications",
      },
      {
        label: "Ryzhkov 等 · 四场降雨的实测相关系数与融化层边界，图 16",
        href: "https://journals.ametsoc.org/view/journals/atot/39/5/JTECH-D-21-0130.1.xml",
      },
    ],
    steps: [
      {
        title: "先看反射率和相关系数怎样变化",
        text: "融雪混合物可能提高反射强度，也会让不同粒子的偏振回波一致性降低。把亮带与邻近普通降雨区的指标对比。",
        media: {
          type: "pairs",
          items: [
            { label: "反射率", value: "湿雪融化带常增强" },
            { label: "相关系数", value: "混合目标处可能下降" },
          ],
        },
      },
      {
        title: "将空中的扫描面与地面记录并排",
        text: "雷达波束离站越远，扫到的高度通常越高。环形亮带提示波束扫过融化层。要判断地面量到的降水，还需核对近地资料和雨量计。",
        media: {
          type: "flow",
          items: ["确认雷达扫过的高度", "用偏振判断是否穿过融化层", "核对地面实际雨量"],
        },
      },
    ],
  },
] satisfies readonly ArticlePlate[];
