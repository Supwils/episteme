import type { ArticlePlate } from "./types";

export const medicineBatch = [
  {
    path: "/medicine/public-health/what-dublin-coal-ban-mortality-studies-agreed-on",
    title: "禁煤后黑烟平均少了七成，最呛的日子怎样变了？",
    instruction: "读都柏林禁令前后各五年的监测值，再从平均数切换到分布上端。",
    kind: "原始数据",
    sources: [
      {
        label: "Dockery 等，HEI 原始报告表 5 与图 12",
        href: "https://www.healtheffects.org/system/files/Dockery-176.pdf#page=40",
      },
    ],
    steps: [
      {
        title: "把禁令前后各五年放在同一刻度",
        text: "都柏林监测到的黑烟均值从每立方米 50.4 微克降到 15.0 微克。用差值 35.4 除以禁令前的均值，降幅约为 70%。",
        media: {
          type: "bars",
          max: 60,
          unit: "μg/m³",
          rows: [
            { label: "禁令前五年", value: 50.4 },
            { label: "禁令后五年", value: 15 },
          ],
        },
      },
      {
        title: "再看排在最上端的两条线",
        text: "图 12 中，禁令后第 90 和第 95 百分位都约为此前同一百分位的四分之一。均值说明总体空气怎么变，仍可由分位数核对原先污染最重的日子有无缓解。",
        media: {
          type: "pairs",
          items: [
            { label: "平均浓度", value: "禁令后约为此前的 30%" },
            { label: "第 90、第 95 百分位", value: "禁令后约为此前的 25%" },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/public-health/why-chicago-heat-deaths-clustered-indoors",
    title: "为什么同一场热浪，在两份登记里能数出三种死亡数字？",
    instruction: "先读法医认证数，再用两个时间窗口比较研究者估算的超额死亡。",
    kind: "数据复算",
    sources: [
      {
        label: "CDC，图 1 的库克县同期死亡认证",
        href: "https://www.cdc.gov/mmwR/PDF/wk/mm4431.pdf",
      },
      {
        label: "Whitman 等，表 2 的芝加哥居民七天与整月超额死亡估计",
        href: "https://ajph.aphapublications.org/doi/pdf/10.2105/AJPH.87.9.1515#page=3",
      },
    ],
    steps: [
      {
        title: "先分清谁在为个案归类",
        text: "同期报告记录，库克县法医于 7 月 11 日至 27 日认证了 465 例热相关死亡。认证关注每一例的死因证据。超额死亡研究则先确定芝加哥市本应出现的死亡人数，再用实际总数减去它。",
        media: {
          type: "pairs",
          items: [
            { label: "死亡认证", value: "库克县，逐案判断，465 例" },
            { label: "超额估计", value: "芝加哥市，实际总数减背景预期" },
          ],
        },
      },
      {
        title: "把七天窗口拉长到整月",
        text: "7 月 14–20 日的超额数为 739，整个 7 月为 696。该月其余日期的差值合计为 −43，研究估计的超额数便随观察窗拉长而减少。",
        media: {
          type: "table",
          caption: "同一芝加哥市研究中的超额估计",
          headings: ["窗口", "超额死亡"],
          rows: [
            ["7 月 14–20 日", "739"],
            ["7 月整月", "696"],
            ["其余日期合计（差额）", "−43"],
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/public-health/why-an-nhs-waiting-list-counts-pathways",
    title: "740 万条路径和 630 万名患者，为什么同在一份等候月报？",
    instruction: "从英格兰 NHS 同一月末的两种口径入手。第一步的人物是计数示意，第二步是月报原数。",
    kind: "原始数据",
    sources: [
      {
        label: "NHS England，2025 年 8 月 RTT 月报摘要、脚注及表 2",
        href: "https://www.england.nhs.uk/statistics/wp-content/uploads/sites/2/2025/10/Aug25-RTT-SPN-Publication-PDF-454K-71939.pdf",
      },
    ],
    steps: [
      {
        title: "让同一个人的两次转诊并排",
        text: "假设一个人同时等待眼科和骨科治疗。月底两条符合定义的转诊都还开放，按路径数两条，按独立患者数一人。",
        media: {
          type: "pairs",
          items: [
            { label: "待办事项", value: "眼科 1 条＋骨科 1 条＝2 条路径" },
            { label: "独立患者", value: "两条记录来自同一人＝1 人" },
          ],
        },
      },
      {
        title: "在月报中核对单位",
        text: "2025 年 8 月末，全国约有 740 万条未完成路径，月报根据可用的患者标识估计涉及约 630 万人。表 2 的 61.0% 在 18 周内以路径为单位，不能改称独立患者比例。",
        media: {
          type: "table",
          caption: "2025 年 8 月末英格兰 NHS 公布值",
          headings: ["指标", "数值"],
          rows: [
            ["未完成路径", "约 740 万条"],
            ["涉及患者", "估计约 630 万人"],
            ["不超过 18 周", "61.0% 的未完成路径"],
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/public-health/how-flour-fortification-showed-up-in-birth-records",
    title: "面粉强化后看到脊柱裂减少，为什么两套登记的降幅不同？",
    instruction: "取 CDC 监测表中脊柱裂的两行。沿各自一行比较前后，再到脚注检查病例是怎么找来的。",
    kind: "数据复算",
    sources: [
      {
        label: "Williams 等，CDC 1995–2011 年分层监测表及脚注",
        href: "https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6401a2.htm",
      },
    ],
    steps: [
      {
        title: "分别在每一行做减法",
        text: "强化前后，含产前查找的监测项目从每万活产 6.5 降至 4.0，不含产前查找的从 4.3 降至 3.4。各自在同一登记条件下比较，减幅分别为 2.5 和 0.9。",
        media: {
          type: "table",
          caption: "每万活产对应的脊柱裂监测病例数",
          headings: ["项目", "强化前", "强化后合计"],
          rows: [
            ["含产前查找", "6.5", "4.0"],
            ["不含产前查找", "4.3", "3.4"],
          ],
        },
      },
      {
        title: "比较两个分子究竟能找到谁",
        text: "含产前查找的项目更容易纳入未以活产结束的病例。两组由不同地区的监测项目构成，两行相减会同时混入查找方式和地区差异。",
        media: {
          type: "pairs",
          items: [
            { label: "共同分母", value: "使用活产数标准化" },
            {
              label: "分子来源",
              value: "项目地区和产前病例查找方式都可能不同",
            },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/public-health/what-london-low-speed-zones-changed",
    title: "伦敦低速区的伤害减少，隔壁道路接走了多少？",
    instruction: "跟着原论文图 1 和表 2 先找街段，再读区内与相邻道路的估计值。",
    kind: "原始数据",
    sources: [
      {
        label: "Grundy 等，伦敦街段图 1 与全伤亡比较表 2",
        href: "https://researchonline.lshtm.ac.uk/4370/1/bmj.b4469.pdf#page=4",
      },
    ],
    steps: [
      {
        title: "先在地图上标三种路段",
        text: "作者用警方记录和街段位置，把低速区内部、紧邻街段和伦敦其余路段分开。低速区启动有先后，用每个街段的实施时间比较附近伤亡是否增加。",
        media: {
          type: "pairs",
          items: [
            { label: "区内道路", value: "受低速区措施影响的街段" },
            { label: "紧邻道路", value: "最直接可检验伤亡转移的位置" },
            { label: "其余道路", value: "用于估计伦敦共同变化" },
          ],
        },
      },
      {
        title: "把估计方向和不确定度并排",
        text: "调整背景趋势后，区内和相邻路段的全伤亡数都下降。论文没有观察到总体伤亡转移到邻路的迹象。这里统计警方记录的伤亡人数，每次出行的风险需要另外的暴露数据。",
        media: {
          type: "table",
          caption: "表 2 的全伤亡降幅与 95% 置信区间",
          headings: ["道路", "估计降幅", "95% 置信区间"],
          rows: [
            ["低速区内", "41.9%", "36.0–47.8%"],
            ["紧邻低速区", "8.0%", "4.4–11.5%"],
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/public-health/how-a-checkbox-changed-maternal-mortality-records",
    title: "勾选框提示近期妊娠，为什么调查还要留一个「未核实」？",
    instruction: "沿四州试点图 2 走过匹配和补查。条形只包括最初未匹配到产科记录的 212 份证明。",
    kind: "原始数据",
    sources: [
      {
        label: "Catalano 等，四州 2016 年死亡证明核对图 2",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7056489/#F2",
      },
    ],
    steps: [
      {
        title: "先把能连到原记录的证明挑出来",
        text: "研究同时查存在妊娠勾选或可链接产科证明的 467 份死亡证明。255 份链接到出生或胎儿死亡证明，另 212 份只有勾选线索，进入人工核实。",
        media: {
          type: "pairs",
          items: [
            {
              label: "匹配到产科证明",
              value: "235 份出生证明＋20 份胎儿死亡证明",
            },
            { label: "只有勾选线索", value: "212 份，继续向病历与签发者求证" },
          ],
        },
      },
      {
        title: "用第三种结果保留证据空白",
        text: "人工核实后，有 80 份确认近期妊娠，97 份确认没有，35 份仍无法确认。这些状态只说明是否核实妊娠，统计孕产妇死因还需要日期和死因证据。",
        media: {
          type: "bars",
          max: 100,
          unit: "份",
          rows: [
            { label: "确认近期妊娠", value: 80 },
            { label: "确认没有", value: 97 },
            { label: "无法确认", value: 35 },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/public-health/what-the-oregon-medicaid-lottery-revealed",
    title: "医保使人们多去了 0.41 次急诊，这个「次」是怎么数的？",
    instruction: "先将波特兰地区抽签研究的急诊次数放在同一尺度，再换到是否住院的分类。",
    kind: "数据复算",
    sources: [
      {
        label: "Taubman 等，原论文表 2、表 4 的急诊记录",
        href: "https://pup-assets.s3.amazonaws.com/public/resources/9780691152844/Taubman-Reading-2-263.full_.pdf#page=3",
      },
    ],
    steps: [
      {
        title: "每位参加者可以贡献多次访问",
        text: "18 个月的记录中，对照组每人平均 1.02 次急诊。利用抽签导致的参保差异，作者估算医保使次数平均增加 0.41，约为对照均值的四成。",
        media: {
          type: "pairs",
          items: [
            { label: "对照组实际均值", value: "1.02 次／人" },
            { label: "参保影响估计", value: "增加 0.41 次／人" },
            { label: "相对对照均值", value: "0.41÷1.02≈40%" },
          ],
        },
      },
      {
        title: "追到急诊之后去哪里",
        text: "把每趟访问按结果拆开，增长主要来自急诊处理后未住院的访问。对于急诊后住院的访问，研究未检出明确增加。这项分组能定位服务变化，判断某次就诊是否必要还需个案资料。",
        media: {
          type: "pairs",
          items: [
            { label: "急诊后未住院", value: "研究检出使用次数增加" },
            { label: "急诊后住院", value: "没有检出统计上明确的增加" },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/public-health/what-a-hospital-readmission-rate-can-see",
    title: "住院少了、留观多了，能说明同一批回院被重新分类吗？",
    instruction: "并排对照两个全国比例，再把观察单位切换到单家医院。",
    kind: "原始数据",
    sources: [
      {
        label: "Zuckerman 等，2007–2015 年队列的双趋势与医院层比较",
        href: "https://pubmed.ncbi.nlm.nih.gov/26910198/",
      },
    ],
    steps: [
      {
        title: "把两类记录放在同一张时间表",
        text: "研究观察再入院项目指定病种。2007 至 2015 年，再入院率下降，留观率上升。只看全国汇总，两条趋势可以让人提出重新分类的假设。",
        media: {
          type: "table",
          caption: "项目指定病种出院后的两类记录",
          headings: ["记录", "2007 年", "2015 年"],
          rows: [
            ["再入院", "21.5%", "17.8%"],
            ["留院观察", "2.6%", "4.7%"],
          ],
        },
      },
      {
        title: "问同一家医院的两条线是否联动",
        text: "作者进一步对照各医院的变化，未找到留观增幅与再入院降幅之间的显著关系。全国两条曲线由不同医院共同汇成，继续追查改分类需要能接起同一患者的返回记录。",
        media: {
          type: "flow",
          items: ["找每家医院的留观变化", "找同一家医院的再入院变化", "检验两种变化是否相关"],
        },
      },
    ],
  },
  {
    path: "/medicine/public-health/how-interpretation-changes-a-pediatric-emergency-visit",
    title: "电话和视频口译的结果，为什么要先看最初分派？",
    instruction: "对照随机试验的诊断理解结果和实际使用记录。两项结局各用自己的问卷分母。",
    kind: "原始数据",
    sources: [
      {
        label: "Lion 等，儿科急诊口译试验图 2 和表 2",
        href: "https://jamanetwork.com/journals/jamapediatrics/fullarticle/2463124",
      },
    ],
    steps: [
      {
        title: "按原分派计算谁能复述主要诊断",
        text: "在提供诊断理解资料的家长中，视频安排组 85/114 能正确说出诊断，电话安排组 52/87。条形显示第一个结局，计算仍采用原来的安排。",
        media: {
          type: "bars",
          max: 100,
          unit: "%",
          rows: [
            { label: "视频安排组", value: 74.6 },
            { label: "电话安排组", value: 59.8 },
          ],
        },
      },
      {
        title: "对照有没有临时换过渠道",
        text: "两组均有人改用另一种渠道。在报告渠道使用的家长中，视频安排组 106/114 常用或总用分配方式，电话安排组 68/86。实际使用可帮助理解交叉，诊断理解保留原分派才能维持随机比较。",
        media: {
          type: "pairs",
          items: [
            { label: "视频安排组", value: "106/114 常用或总用分配方式" },
            { label: "电话安排组", value: "68/86 常用或总用分配方式" },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/events/framingham-heart-study",
    title: "只翻住院册，早期弗雷明汉队列会漏掉哪些心肌梗死？",
    instruction: "查 1961 年 NIH 公报第四页右栏。先分全体事件，再进入未住院一栏。",
    kind: "档案读图",
    sources: [
      {
        label: "1961 年《NIH Record》第 4 页，六年随访早期报告",
        href: "https://nihrecord.nih.gov/sites/recordNIH/files/pdf/1961/NIH-Record-1961-05-23.pdf#page=4",
      },
    ],
    steps: [
      {
        title: "从 88 名出现心肌梗死的男性数起",
        text: "按当时的六年随访，88 人中有 39 人未住院，约占 44%。其余 49 人可由总计减出。只靠住院资料，首先就会少掉这 39 人。",
        media: {
          type: "bars",
          max: 88,
          unit: "人",
          rows: [
            { label: "住院（差额）", value: 49 },
            { label: "未住院", value: 39 },
          ],
        },
      },
      {
        title: "进入未住院的 39 人这一栏",
        text: "公报估计，其中约一半猝死，另约两成梗死直到常规复查心电图才被发现。前者需要死亡资料线索，后者来自定期随访，两类比例都以 39 人为分母。",
        media: {
          type: "pairs",
          items: [
            { label: "约一半", value: "未住院者中发生猝死" },
            { label: "另约两成", value: "未住院者中由例行心电图发现" },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/events/british-doctors-study",
    title: "同一吸烟队列里，死亡率的相对差距为什么会扩大？",
    instruction: "对照英国男性医生研究表 4 的两个年代，用同一行的两组死亡率计算比值。",
    kind: "数据复算",
    sources: [
      {
        label: "Doll 等，50 年随访报告表 4 和年代比较",
        href: "https://www.bmj.com/content/bmj/328/7455/1519.abridgement.pdf#page=6",
      },
    ],
    steps: [
      {
        title: "先读同岁段的两组死亡率",
        text: "表 4 比较活到 70 岁的男性医生在 70–89 岁的年龄标准化死亡率。后一个十年，终生不吸烟者的率约为前一个十年的一半，持续吸烟者的率没有同幅下降。",
        media: {
          type: "table",
          caption: "70–89 岁男性年龄标准化死亡率（每千名）",
          headings: ["观察期", "持续吸烟", "终生不吸"],
          rows: [
            ["1951–1961", "92.9", "80.1"],
            ["1991–2001", "113.1", "39.9"],
          ],
        },
      },
      {
        title: "只用同一行计算死亡率比",
        text: "前一行 92.9÷80.1 约为 1.16，后一行 113.1÷39.9 约为 2.83。相对差距随两边的死亡率一起变化，较低的参照率也会扩大比值。",
        media: {
          type: "pairs",
          items: [
            { label: "1951–1961 的率比", value: "约 1.16" },
            { label: "1991–2001 的率比", value: "约 2.83" },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/events/lind-1747-scurvy",
    title: "接受柑橘的两位水手，林德给他们记了同一种好转吗？",
    instruction: "翻看《坏血病论》第一版印刷页 191–196。沿试验起始日期找到两人的结局原文。",
    kind: "档案读图",
    sources: [
      {
        label: "James Lind Library，1753 年版原件第 191–196 页扫描",
        href: "https://www.jameslindlibrary.org/lind-j-1753/#key-passages",
      },
    ],
    steps: [
      {
        title: "在原件上找日期和比较单位",
        text: "林德从 1747 年 5 月 20 日写起，记下 12 名水手，两人一组，比较六种不同处理。循着柑橘一组往下翻，会找到六天这一处时间刻度。",
        media: {
          type: "flow",
          items: ["1747 年 5 月 20 日", "12 人分 6 组", "沿柑橘组找到第 6 天"],
        },
      },
      {
        title: "把两句结局各放到一张卡",
        text: "一人到第六天已能恢复当班；另一人的恢复在同类病人中最好，后来负责照看其他病人。两句写的是船上实际能力，对后者也只按书中给出的程度记录。",
        media: {
          type: "pairs",
          items: [
            { label: "第一位", value: "第 6 天能恢复当班" },
            { label: "第二位", value: "好转较多，随后照看其他病人" },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/events/landsteiner-1901-abo",
    title: "把 A 和 O 的血清与红细胞互换，表里的凝集符号会怎样？",
    instruction: "跟着兰德施泰纳演讲的历史表格交换行和列。表里的符号只描述该表观察的凝集现象。",
    kind: "档案读图",
    sources: [
      {
        label: "兰德施泰纳 1930 年诺贝尔演讲第 235 页凝集矩阵",
        href: "https://www.nobelprize.org/uploads/2018/06/landsteiner-lecture.pdf#page=2",
      },
    ],
    steps: [
      {
        title: "固定血清作行，红细胞作列",
        text: "先从 O 型血清那一行走到 A 型红细胞一列，表中是加号。再从 A 型血清一行走到 O 型红细胞一列，结果是横线。",
        media: {
          type: "table",
          caption: "1930 年历史表摘录：+ 为凝集，— 为无凝集",
          headings: ["血清", "O 型红细胞", "A 型红细胞"],
          rows: [
            ["O 型", "—", "+"],
            ["A 型", "—", "—"],
          ],
        },
      },
      {
        title: "到同页左栏查找血清的凝集素",
        text: "演讲表列出 O 型血清含两种凝集素，A 型血清含其中一种。交换行列时，能遇到的凝集素和细胞表面标记也随之改变。由此能解释两种组合为什么读出不同符号。",
        media: {
          type: "pairs",
          items: [
            { label: "血清一侧", value: "决定有哪些凝集素参与" },
            { label: "红细胞一侧", value: "决定有无可被识别的表面标记" },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/trial-analyses/sprint-blood-pressure-target-trial",
    title: "SPRINT 心衰数据为何在主动干预和后续观察之间换了方向？",
    instruction: "按研究终报表 1、2 的两个时间窗读取心衰事件。比率以人年为单位。",
    kind: "原始数据",
    sources: [
      {
        label: "SPRINT 终报，表 1 和 2 的两阶段心衰数据",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9907774/",
      },
    ],
    steps: [
      {
        title: "在主动干预期内按人年比较",
        text: "研究团队主动维持两套降压目标时，强化组首次心衰 68 例，标准组 105 例。换成人年率后，强化组更低。",
        media: {
          type: "bars",
          max: 1.5,
          unit: "例／百人年",
          rows: [
            { label: "强化组", value: 0.45 },
            { label: "标准组", value: 0.7 },
          ],
        },
      },
      {
        title: "观察期仍沿用原分组，但照护已改变",
        text: "交还日常照护后，原强化组记录 32 例，原标准组 13 例，人年率的方向也变了。观察期只纳入主动干预结束时未被记录为已死亡的人，仍按最初的随机分组比较。",
        media: {
          type: "bars",
          max: 1.5,
          unit: "例／百人年",
          rows: [
            { label: "原强化组", value: 1.42 },
            { label: "原标准组", value: 0.59 },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/trial-analyses/cast-arrhythmia-suppression-trial",
    title: "药能抑制早搏，为什么 CAST 仍要另数死亡和骤停？",
    instruction: "先找随机前进入比较的人，再用 1989 年预报告复算两种试验药合并组的事件比例。",
    kind: "数据复算",
    sources: [
      {
        label: "CAST 调查组，1989 年预报告的随机人群与主要事件",
        href: "https://pubmed.ncbi.nlm.nih.gov/2473403/",
      },
    ],
    steps: [
      {
        title: "区分进入试验的一次筛选与随后结局",
        text: "在预报告的日期截点，2,309 人进入初始阶段，1,727 人出现符合要求的心律失常抑制并被随机分组。前一个数字记参加者，后一个数字记能进入随机比较的人。",
        media: {
          type: "flow",
          items: [
            "2,309 人进入初始阶段",
            "观察心律失常是否受到抑制",
            "1,727 人达到要求并被随机分组",
          ],
        },
      },
      {
        title: "给严重事件换上它自己的分母",
        text: "预报告合并两种试验药后的比较有 730 名试验用药者和 725 名安慰剂使用者。心律失常死亡或非致死心脏骤停分别为 33 和 9，约占各组的 4.5% 与 1.2%。",
        media: {
          type: "table",
          caption: "预报告中的心律失常死亡或非致死骤停",
          headings: ["随机组", "发生事件／人数", "占比"],
          rows: [
            ["两种试验药合并", "33／730", "4.5%"],
            ["安慰剂", "9／725", "1.2%"],
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/trial-analyses/select-semaglutide",
    title: "SELECT 的心血管结局与停用试验药，为什么要分两张表读？",
    instruction: "对照 SELECT 的原始事件计数与不良事件导致永久停用。百分比使用两个原试验分组。",
    kind: "数据复算",
    sources: [
      {
        label: "Lincoff 等，SELECT 原报告表 2 及安全性结果",
        href: "https://www.nejm.org/doi/full/10.1056/NEJMoa2307563",
      },
    ],
    steps: [
      {
        title: "把主要复合结局化成容易核对的比例",
        text: "主要结局是心血管死亡、非致死心肌梗死或非致死卒中的首次发生。试验组 569/8,803 约为 6.5%，安慰剂组 701/8,801 约为 8.0%。两个原始分数相差约 1.5 个百分点。",
        media: {
          type: "bars",
          max: 20,
          unit: "%",
          rows: [
            { label: "司美格鲁肽组", value: 6.5 },
            { label: "安慰剂组", value: 8 },
          ],
        },
      },
      {
        title: "换到试验药永久停用这个结局",
        text: "因不良事件永久停用试验药的比例分别为 16.6% 和 8.2%。同一个人可以进入不同结局的计数，两个百分比差值各自描述不同经历。",
        media: {
          type: "bars",
          max: 20,
          unit: "%",
          rows: [
            { label: "司美格鲁肽组", value: 16.6 },
            { label: "安慰剂组", value: 8.2 },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/trial-analyses/womens-health-initiative-hormone-trial",
    title: "WHI 延长随访里，乳腺癌和髋部骨折为何要逐行看？",
    instruction: "打开延长随访报告图 4，固定原来的雌孕联合比较。两种结局都用自随机起的合计随访。",
    kind: "原始数据",
    sources: [
      {
        label: "Manson 等，WHI 延长随访原报告图 4",
        href: "https://research.fredhutch.org/content/dam/research/kooperberg/publications/2013manson.pdf#page=8",
      },
    ],
    steps: [
      {
        title: "沿原图找到代表两组相同的竖线",
        text: "在同一份合计随访中，浸润性乳腺癌的危险比（HR）在竖线 1 的右侧，髋部骨折在左侧。两行都沿用最初的雌孕联合方案与安慰剂分组。",
        media: {
          type: "table",
          caption: "雌孕联合比较的合计随访",
          headings: ["结局", "危险比（HR）", "95% 置信区间"],
          rows: [
            ["浸润性乳腺癌", "1.28", "1.11–1.48"],
            ["髋部骨折", "0.81", "0.68–0.97"],
          ],
        },
      },
      {
        title: "把危险比和绝对差分别读",
        text: "危险比描述两组在随访过程中的相对差别。图 4 还给出同一时期的绝对差，可用每万人年多或少发生多少例来比较。",
        media: {
          type: "pairs",
          items: [
            { label: "浸润性乳腺癌", value: "每万人年多 9 例" },
            { label: "髋部骨折", value: "每万人年少 5 例" },
          ],
        },
      },
    ],
  },
  {
    path: "/medicine/technologies/hounsfield-1971-emi-ct",
    title: "早期 CT 拍到信号之后，要经过什么才能让人看见影像？",
    instruction: "到英国科学博物馆的馆藏照片和部件目录中沿编号查找。箭头为概念示意，概括设备分工。",
    kind: "档案读图",
    sources: [
      {
        label: "英国科学博物馆集团，藏品 1980-811 照片与部件目录",
        href: "https://collection.sciencemuseumgroup.org.uk/objects/co134790/emi-ct-brain-scanner",
      },
    ],
    steps: [
      {
        title: "在原物照片上圈出扫描机和病床",
        text: "藏品照片中带圆孔、与病床相接的部件负责采集。点开部件目录，再找编号 Pt2 的计算机和 Pt3 的磁带记录装置，就能看到采集后还有怎样的记录和计算环节。",
        media: {
          type: "pairs",
          items: [
            { label: "Pt1／2", value: "脑部扫描机和病床" },
            { label: "Pt2", value: "计算机" },
            { label: "Pt3", value: "磁带记录与存储装置" },
          ],
        },
      },
      {
        title: "沿目录再找观看设备和相机",
        text: "编号 Pt10 是观察设备和相机。读完这组实物，便能沿着采集、记录、重建和查看，分辨早期 CT 系统的各项功能。",
        media: {
          type: "flow",
          items: ["获取扫描信号", "记录与计算重建", "用观看装置显示", "用相机留下影像"],
        },
      },
    ],
  },
] satisfies readonly ArticlePlate[];
