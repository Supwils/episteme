import type { ArticlePlate } from "./types";

export const psychologyBatch = [
  {
    path: "/psychology/experiments/stroop-1935",
    title: "同一个冲突色词，读字和报颜色各慢了多少？",
    instruction: "依次选择两项原实验。每一项保留自己的对照条件，统计单位均为每 100 项的秒数。",
    kind: "原始数据",
    sources: [
      {
        label: "Stroop 1935｜实验 I、实验 II 原文及表 I、III",
        href: "https://psychclassics.yorku.ca/Stroop/",
      },
    ],
    steps: [
      {
        title: "读字：用黑字作对照",
        text: "要求读颜色词时，黑字和冲突色词用的是相同文字。70 名学生读 100 项，换成冲突颜色后平均多用 2.3 秒，原文判断差异不可靠。",
        media: {
          type: "pairs",
          items: [
            {
              label: "黑字的色名",
              value: "只读字",
            },
            {
              label: "颜色不符的色名",
              value: "仍读字，平均多 2.3 秒",
            },
          ],
        },
      },
      {
        title: "报色：用同色方块作对照",
        text: "另一组 100 名学生依次说出墨色。色块变成冲突的文字后，报告时间平均增加 47.0 秒。表 III 使用了未纠正错误的用时校正。",
        media: {
          type: "bars",
          max: 120,
          unit: "秒／100 项",
          rows: [
            {
              label: "报实心色块颜色",
              value: 63.3,
            },
            {
              label: "报冲突色词墨色",
              value: 110.3,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/loftus-car-crash-1974",
    title: "改一个碰撞动词，会改变哪两种回答？",
    instruction: "表 1 记录当时的速度估计。表 2 来自另一项实验，统计一周后的碎玻璃回答。",
    kind: "原始数据",
    sources: [
      {
        label: "Loftus 与 Palmer 1974｜两项实验，表 1 和表 2",
        href: "https://bpb-us-e2.wpmucdn.com/faculty.sites.uci.edu/dist/c/571/files/2024/08/LoftusPalmer_ReconstructionAuto_JVLVB1974.pdf#page=3",
      },
    ],
    steps: [
      {
        title: "当场估计速度",
        text: "问句换动词，影片中的碰撞事件保持相同。这里选出表 1 中最强与最弱措辞的两项平均值。",
        media: {
          type: "bars",
          max: 45,
          unit: "英里／小时",
          rows: [
            {
              label: "猛撞",
              value: 40.8,
            },
            {
              label: "接触",
              value: 31.8,
            },
          ],
        },
      },
      {
        title: "一周后报告碎玻璃",
        text: "第二项用的影片实际没有碎玻璃。三组各 50 人，曾听过「猛撞」问句的组有 16 人说有，未被问车速的组也有 6 人说有。",
        media: {
          type: "bars",
          max: 50,
          unit: "人，共 50 人／组",
          rows: [
            {
              label: "猛撞",
              value: 16,
            },
            {
              label: "撞",
              value: 7,
            },
            {
              label: "未问车速",
              value: 6,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/ebbinghaus-1885",
    title: "重学省了 583 秒，为什么节省率不直接除以 1,081？",
    instruction: "按第七章原表 I 的 19 分钟条件复算。原数据来自艾宾浩斯对自己的重复测试。",
    kind: "数据复算",
    sources: [
      {
        label: "Ebbinghaus 1885｜原著英译第七章，§27 与表 I",
        href: "https://psychclassics.yorku.ca/Ebbinghaus/memory7.htm",
      },
      {
        label: "莱比锡大学｜德文第七章原表",
        href: "https://home.uni-leipzig.de/wundtbriefe/wwcd/opera/ebbing/memory/Gdaecht7.htm",
      },
    ],
    steps: [
      {
        title: "先从两个计时里找到差值",
        text: "19 分钟条件重复了 12 次。原表记下两次学到可无误复述的耗时，取列平均相减可得到 583 秒。",
        media: {
          type: "bars",
          max: 1100,
          unit: "秒",
          rows: [
            {
              label: "初学平均",
              value: 1081,
            },
            {
              label: "重新学会平均",
              value: 498,
            },
          ],
        },
      },
      {
        title: "把最后的无误复述从分母扣掉",
        text: "作者估计八组材料的最后两次无误复述共用 85 秒。拿列均值复算是 58.5%，原表逐次计算再平均得 58.2%。",
        media: {
          type: "flow",
          items: ["初学平均 1,081 秒", "扣除 85 秒", "分母 996 秒", "583 ÷ 996 ≈ 58.5%"],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/baddeley-1966",
    title: "词只写在卡片上，为什么读音相似仍容易记错？",
    instruction: "看同一实验里的词表对照。百分比按整串词顺序全对计，听词和看词由不同样本完成。",
    kind: "原始数据",
    sources: [
      {
        label: "Baddeley 1966｜原刊，实验 2 与 3",
        href: "https://doi.org/10.1080/14640746608400055",
      },
      {
        label: "Baddeley 本人论文集｜原论文重印第 11–13 页",
        href: "https://namdu.uz/media/Books/pdf/2024/07/30/NamDU-ARM-12275-Exploring_Working_Memory.pdf?raw=1",
      },
    ],
    steps: [
      {
        title: "听到词时，把发音和拼写分开",
        text: "第二项让 17 名参与者听三套词表。音近和形近分别挑词，这样可以观察两类相似性各自对应的平均成绩。",
        media: {
          type: "bars",
          max: 100,
          unit: "%",
          rows: [
            {
              label: "发音相似",
              value: 36.5,
            },
            {
              label: "拼写相似",
              value: 55.8,
            },
            {
              label: "对照",
              value: 63.5,
            },
          ],
        },
      },
      {
        title: "只看词卡，改用另一组对照",
        text: "第三项有 10 位参与者，词只用打印卡片展示。音近词仍明显更难按序写回，这支持参与者在保留词序时也可能用到发音。",
        media: {
          type: "bars",
          max: 100,
          unit: "%",
          rows: [
            {
              label: "发音相似",
              value: 1.7,
            },
            {
              label: "对照",
              value: 58.3,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/glanzer-cunitz-1966",
    title: "把时间加在词与词之间，和加在表末，影响的是哪一段？",
    instruction: "随实验在图 1、图 2 之间切换。两图各有自己的词表和参与者，横轴都是词的呈现位置。",
    kind: "结构对照",
    sources: [
      {
        label: "Glanzer 与 Cunitz 1966｜实验 1、2 原刊扫描，图 1–2",
        href: "https://meghnaspsychportfolio.wordpress.com/wp-content/uploads/2016/01/glanzer-cunitz-1966-serial-position-memory.pdf#page=4",
      },
    ],
    steps: [
      {
        title: "把新词来得更慢",
        text: "同样每六秒到一个新词，其间留白或再播同一个词。呈现变慢后的可辨差异集中在前十五位，最后五位的比较未达到显著。",
        media: {
          type: "pairs",
          items: [
            {
              label: "操作位置",
              value: "词表播放期间",
            },
            {
              label: "主要检出差异的区段",
              value: "第 1–15 位",
            },
          ],
        },
      },
      {
        title: "词表播完之后才计数",
        text: "词表最后一个词保持相同位置，写答案前增加出声计数。图 2 中，计数 30 秒后末端峰消退，分段比较在第 11–15 位检出差异。",
        media: {
          type: "pairs",
          items: [
            {
              label: "操作位置",
              value: "词表结束后",
            },
            {
              label: "主要检出差异的区段",
              value: "第 11–15 位",
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/godden-baddeley-1975",
    title: "词在哪学、在哪测，哪一个组合回忆得最多？",
    instruction: "两张图固定学习地点，各比较两种测试地点。同一原实验计平均答出的词数。",
    kind: "原始数据",
    sources: [
      {
        label: "Godden 与 Baddeley 1975｜原刊第 328 页，表 1",
        href: "https://doi.org/10.1111/j.2044-8295.1975.tb01468.x",
      },
      {
        label: "Murre 2021｜原始复验与原实验数据对照，图 1",
        href: "https://storage.prod.researchhub.com/uploads/papers/2021/12/12/rsos.200724_icSk0e5.pdf#page=5",
      },
    ],
    steps: [
      {
        title: "先固定在陆上学习",
        text: "在陆上学过的词，陆上测试时平均回忆 13.5 个，水下测试时为 8.6 个。",
        media: {
          type: "bars",
          max: 15,
          unit: "词，组内均值",
          rows: [
            {
              label: "陆上学习 → 陆上测试",
              value: 13.5,
            },
            {
              label: "陆上学习 → 水下测试",
              value: 8.6,
            },
          ],
        },
      },
      {
        title: "再把学习地点换到水下",
        text: "水下学的词，水下测试成绩较高。较新的复验没有检出同样的地点配对效应，结合设计差异看这一对照的适用范围。",
        media: {
          type: "bars",
          max: 15,
          unit: "词，组内均值",
          rows: [
            {
              label: "水下学习 → 陆上测试",
              value: 8.4,
            },
            {
              label: "水下学习 → 水下测试",
              value: 11.4,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/peterson-peterson-1959",
    title: "倒数前多留三秒，倒数后能多记住多少？",
    instruction: "看第二项实验的 18 秒填充条件。百分比按三个辅音是否全部回忆正确计。",
    kind: "原始数据",
    sources: [
      {
        label: "Peterson 与 Peterson 1959｜第二项实验，表 1",
        href: "https://psych.hanover.edu/classes/Cognition/papers/Peterson%20%26%20Peterson%201959.pdf#page=5",
      },
    ],
    steps: [
      {
        title: "先看被要求出声重复的人",
        text: "只改变开始倒数前的准备时段。到 18 秒的倒数结束，留三秒准备的条件高出 20 个百分点。",
        media: {
          type: "bars",
          max: 100,
          unit: "%",
          rows: [
            {
              label: "无准备时间",
              value: 14,
            },
            {
              label: "可重复三秒",
              value: 34,
            },
          ],
        },
      },
      {
        title: "换到没有准备指令的一组",
        text: "无指令组仍可自行使用准备时段，三秒条件比零秒条件高 15 个百分点。两种增量相差 5 个百分点，判断组间增益差还需要直接检验。",
        media: {
          type: "bars",
          max: 100,
          unit: "%",
          rows: [
            {
              label: "无准备时间",
              value: 15,
            },
            {
              label: "给三秒，无重复指令",
              value: 30,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/shepard-metzler-1971",
    title: "同一形状隔着更多角度，判断时间怎么变？",
    instruction: "依次读原文图 1 的题型和图 2 的角度曲线。曲线汇总判断为同一形状且答对的试次。",
    kind: "结构对照",
    sources: [
      {
        label: "Shepard 与 Metzler 1971｜原刊图 1–2",
        href: "https://facultypsy.hope.edu/psychlabs/exp/rotate/readings/ShepardMetzler_1971.pdf#page=2",
      },
    ],
    steps: [
      {
        title: "先分辨两种题型",
        text: "同一个立体可以在纸面内转，也可以在深度方向转。镜像配对局部很像，但整体无法仅靠旋转重合。",
        media: {
          type: "pairs",
          items: [
            {
              label: "同一形状的不同朝向",
              value: "刚体转动可重合",
            },
            {
              label: "互为镜像",
              value: "刚体转动无法重合",
            },
          ],
        },
      },
      {
        title: "找角度对时间的影响",
        text: "在正确认出同形的试次里，角度差越大，平均判断时间近似线性增加。两类旋转的斜率给出的粗略估计为每秒转约 60°，取自这一批形状和受试者。",
        media: {
          type: "flow",
          items: ["正确识别同一形状", "按角度差分组", "观察平均反应时斜率", "粗估约 60°／秒"],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/sternberg-1966",
    title: "记忆列表多三个数字，按键大约会慢多少？",
    instruction: "用原文第 653 页两种实验的线性拟合复算。图里的两条估计针对各自样本的平均反应时。",
    kind: "数据复算",
    sources: [
      {
        label: "Sternberg 1966｜Science 第 653 页，图 1–2 的拟合",
        href: "https://www.ucg.ac.me/skladiste/blog_10209/objava_71030/fajlovi/Sternberg.pdf#page=2",
      },
    ],
    steps: [
      {
        title: "先识别斜率在算什么",
        text: "参与者看见测试数字后，按键回答它在不在刚记住的集合中。每多一项所增加的平均反应时间，来自集合长度和反应时的拟合。",
        media: {
          type: "pairs",
          items: [
            {
              label: "每次可换的集合",
              value: "37.9 毫秒／项",
            },
            {
              label: "试段内固定的集合",
              value: "38.3 毫秒／项",
            },
          ],
        },
      },
      {
        title: "集合从一项变成四项",
        text: "两项实验分别得到约 114 和 115 毫秒的额外时间。这两个值来自各自斜率乘以三；单次反应会有波动。",
        media: {
          type: "bars",
          max: 130,
          unit: "毫秒，拟合增量",
          rows: [
            {
              label: "可换集合",
              value: 113.7,
            },
            {
              label: "固定集合",
              value: 114.9,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/sperling-1960",
    title: "只说一行，怎么估算刚才看到了多少字母？",
    instruction: "原始研究用随机提示抽样。看每次实际报出的范围，再看如何折算整张阵列。",
    kind: "数据复算",
    sources: [
      {
        label: "Sperling 1960｜作者公开原刊，实验 3 与结果摘要",
        href: "https://sites.socsci.uci.edu/~whipl/staff/sperling/PDFs/Sperling_PsychMonogr_1960.pdf#page=7",
      },
    ],
    steps: [
      {
        title: "图消失之后才知道要报哪行",
        text: "三行四列的字母曝光 50 毫秒，消失时的高、中或低音指定行。12 个字母材料中，所指定一行平均约报对 3.03 个。",
        media: {
          type: "flow",
          items: ["短暂显示 3 行各 4 个字母", "字母消失", "用音高临时指定一行", "每次只交一行答案"],
        },
      },
      {
        title: "把三行各自的预期正确数相加",
        text: "部分报告折算的 9.1 项来自抽样，整报的 4.3 项是要求说出所有所见时的实际平均。两根柱子对应不同报告任务。",
        media: {
          type: "bars",
          max: 12,
          unit: "项，整阵列口径",
          rows: [
            {
              label: "整报实际答对",
              value: 4.3,
            },
            {
              label: "部分报告折算",
              value: 9.1,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/simons-levin-1998",
    title: "十二人遇到换人，为什么有人会数出四人也有人数出七人？",
    instruction: "跟着实验二的提问顺序读。同一组 12 人，报告人数取决于如何处理直接提示之后的回答。",
    kind: "数据复算",
    sources: [
      {
        label: "Simons 与 Levin 1998｜第 647–648 页，实验 2",
        href: "https://gwern.net/doc/psychology/cognitive-bias/illusion-of-depth/1998-simons.pdf#page=4",
      },
    ],
    steps: [
      {
        title: "先问有没有发生异常",
        text: "施工服条件下，研究者遮挡正在交谈的人，再让另一人接过对话。被笼统询问时，4 人能报告换了人。",
        media: {
          type: "pairs",
          items: [
            {
              label: "先给宽泛问题",
              value: "有 4／12 人报告换人",
            },
            {
              label: "分母",
              value: "仍是这 12 位路人",
            },
          ],
        },
      },
      {
        title: "再把换人这件事告诉对方",
        text: "另有三人在研究者点明换人后声称发现，却无法描述两人的差别。若合并这类事后回答，计数会升到 7 人。",
        media: {
          type: "bars",
          max: 12,
          unit: "人，同一组共 12 人",
          rows: [
            {
              label: "仅计透露前的报告",
              value: 4,
            },
            {
              label: "再计透露后的三人",
              value: 7,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/posner-1980",
    title: "方向线索猜对省了 17 毫秒，猜错又花了多少？",
    instruction: "用中性提示作共同基线。三个平均反应时来自波斯纳团队同年论文实验 2 的表 1。",
    kind: "数据复算",
    sources: [
      {
        label: "Posner、Snyder 与 Davidson 1980｜实验 2，表 1",
        href: "https://psych.hanover.edu/classes/Cognition/Papers/posner%201980.pdf#page=7",
      },
      {
        label: "Posner 1980｜《注意的定向》图 1–2",
        href: "https://www2.psychology.uiowa.edu/faculty/hollingworth/prosem/SCAN_Posner_1980.pdf",
      },
    ],
    steps: [
      {
        title: "位置不同，发现目标后按同一个键",
        text: "实验里目标出现在哪边都按同一个键。只给无方向线索时，平均反应时 266 毫秒可作为基线。",
        media: {
          type: "bars",
          max: 320,
          unit: "毫秒",
          rows: [
            {
              label: "线索有效",
              value: 249,
            },
            {
              label: "线索中性",
              value: 266,
            },
            {
              label: "线索无效",
              value: 297,
            },
          ],
        },
      },
      {
        title: "把 48 毫秒拆成两段",
        text: "有效与无效相差 48 毫秒。与中性分开比较时，可分别观察来自猜对提示的收益和猜错的代价。",
        media: {
          type: "pairs",
          items: [
            {
              label: "有效收益",
              value: "266 − 249 = 17 毫秒",
            },
            {
              label: "无效代价",
              value: "297 − 266 = 31 毫秒",
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/festinger-carlsmith-1959",
    title: "一美元组的评分差，主要出现在哪一道问题？",
    instruction: "将原表 1 的两个访谈题并排看。兴趣以 0 为中性，对任务能力的认识采用 0–10 分。",
    kind: "原始数据",
    sources: [
      {
        label: "Festinger 与 Carlsmith 1959｜第 207 页，表 1",
        href: "https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Motivation/required_reading/3Festinger_Carlsmith_1959_Cognitive_consequences_of_forced_compliance.pdf#page=5",
      },
    ],
    steps: [
      {
        title: "先看觉得任务有多有趣",
        text: "分析保留三组各 20 人。一美元组的访谈兴趣均值比对照组高 1.80 分。分数来自访谈当下。",
        media: {
          type: "pairs",
          items: [
            {
              label: "未受付费委托的对照组",
              value: "−0.45 分",
            },
            {
              label: "一美元组",
              value: "+1.35 分",
            },
            {
              label: "二十美元组",
              value: "−0.05 分",
            },
          ],
        },
      },
      {
        title: "再看报告对任务能力了解了多少",
        text: "两个报酬组都经历了对外介绍任务。改问对自己任务能力的认识，三个均值接近，其中一美元组均值略低。",
        media: {
          type: "bars",
          max: 10,
          unit: "分",
          rows: [
            {
              label: "对照组",
              value: 3.08,
            },
            {
              label: "一美元组",
              value: 2.8,
            },
            {
              label: "二十美元组",
              value: 3.15,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/darley-latane-1968",
    title: "同一个六人条件，何时统计会得到 31% 或 62%？",
    instruction:
      "用图 1 的两处时点读同一批人的累计报告，人数含参与者自己、录音当事人与其他假定听者。",
    kind: "原始数据",
    sources: [
      {
        label: "Darley 与 Latané 1968｜第 380 页，表 1 和图 1",
        href: "https://moodle2.units.it/pluginfile.php/723204/mod_resource/content/2/Darley_Latane.pdf#page=4",
      },
    ],
    steps: [
      {
        title: "声音中断时先计一次",
        text: "在模拟讨论里，研究者记录单个参与者是否离开房间报告。六人条件的 13 名参与者中，声音中断时约有 4 人已报告。",
        media: {
          type: "pairs",
          items: [
            {
              label: "观察时点",
              value: "模拟发作声音中断",
            },
            {
              label: "已经报告",
              value: "4／13，约 31%",
            },
          ],
        },
      },
      {
        title: "等到六分钟结束再读曲线",
        text: "后续报告会加在先前计数上。该条件累计约 8 人报告，研究者就同一组同时留下了快慢与最终比例。",
        media: {
          type: "bars",
          max: 13,
          unit: "人",
          rows: [
            {
              label: "声音中断时",
              value: 4,
            },
            {
              label: "六分钟结束时累计",
              value: 8,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/tversky-kahneman-1981-framing",
    title: "同样省 5 美元，换了计算器标价有多少人肯跑一趟？",
    instruction:
      "用原论文问题 10 的两个版本，看折扣分母与问卷选择如何变化。出发前整笔都是 140 美元。",
    kind: "数据复算",
    sources: [
      {
        label: "Tversky 与 Kahneman 1981｜Science 第 457 页，问题 10",
        href: "https://worthylab.org/wp-content/uploads/2020/12/tverskykahneman_1981_science_framing.pdf#page=5",
      },
    ],
    steps: [
      {
        title: "把五美元分别除给单品和整单",
        text: "甲版的计算器 15 美元，乙版 125 美元，夹克在两版互换标价。相对计算器的百分比变了，绝对省款及整单比例一样。",
        media: {
          type: "pairs",
          items: [
            {
              label: "计算器 15 美元",
              value: "单品折扣约 33%",
            },
            {
              label: "计算器 125 美元",
              value: "单品折扣 4%",
            },
            {
              label: "同一笔 140 美元订单",
              value: "整单约省 3.6%",
            },
          ],
        },
      },
      {
        title: "看愿意多跑一趟的答卷",
        text: "对问卷两版本，愿意去另一家店省钱的比例相差 39 个百分点。原文比较的是当场给出的选择。",
        media: {
          type: "bars",
          max: 100,
          unit: "%",
          rows: [
            {
              label: "计算器标价 15 美元",
              value: 68,
            },
            {
              label: "计算器标价 125 美元",
              value: 29,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/dunning-kruger-1999",
    title: "估答对几道和估自己的名次，为什么会得到两种差距？",
    instruction:
      "原论文研究 2 让同一批学生估自己答对的题数和测验排名。下面只取实测最低四分位组的 11 人。",
    kind: "原始数据",
    sources: [
      {
        label: "Kruger 与 Dunning 1999｜研究 2，第 1124–1125 页，图 2 与正文",
        href: "https://www.sakkyndig.com/psykologi/artvit/dunning1999.pdf#page=5",
      },
    ],
    steps: [
      {
        title: "题数有一个固定满分",
        text: "20 道逻辑题中，该组平均答对 9.6 道，自估 14.2 道，差 4.6 道。题数可以用满分换算为差 23 个百分点。",
        media: {
          type: "bars",
          max: 20,
          unit: "题",
          rows: [
            {
              label: "平均实际答对",
              value: 9.6,
            },
            {
              label: "平均估计答对",
              value: 14.2,
            },
          ],
        },
      },
      {
        title: "百分位还取决于同伴成绩",
        text: "这组人在本样本实测排名平均在第 12 百分位，却把这次测验中的表现估在第 62 百分位。50 是百分位的差，参照的是其他受试者。",
        media: {
          type: "bars",
          max: 100,
          unit: "百分位",
          rows: [
            {
              label: "实测相对位置",
              value: 12,
            },
            {
              label: "测验表现自估",
              value: 62,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/arkes-blumer-1985",
    title: "付了全价的人，多用的季票集中在什么时候？",
    instruction: "将实验 2 分两半读。每行是该价格组每位购票人的平均票根数，含可交他人用的票券。",
    kind: "原始数据",
    sources: [
      {
        label: "Arkes 与 Blumer 1985｜第 128 页，剧院实地实验",
        href: "https://principallyuncertain.com/wp-content/uploads/2017/05/Arkes-Blumer-1985-The-Psychology-of-Sunk-Cost-Organizational-Behavior-and-HUmand-Decision-Processes-35.pdf#page=5",
      },
    ],
    steps: [
      {
        title: "实验随机提供三种实付价格",
        text: "票房在观众已表示要买后才随机发票。前五场中，全价组比两个折扣组分别多用了 0.79 和 0.82 张票。",
        media: {
          type: "bars",
          max: 5,
          unit: "张／购票人，前半季",
          rows: [
            {
              label: "付 15 美元",
              value: 4.11,
            },
            {
              label: "付 13 美元",
              value: 3.32,
            },
            {
              label: "付 8 美元",
              value: 3.29,
            },
          ],
        },
      },
      {
        title: "同一批人的后五场",
        text: "对照下一半，原报告未检出组间差异。按时间分段可以判断结果集中在哪里。",
        media: {
          type: "bars",
          max: 5,
          unit: "张／购票人，后半季",
          rows: [
            {
              label: "付 15 美元",
              value: 2.28,
            },
            {
              label: "付 13 美元",
              value: 1.84,
            },
            {
              label: "付 8 美元",
              value: 2.18,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/craik-tulving-1975",
    title: "一种判断耗时近两倍，为什么后来认出的词更少？",
    instruction:
      "在实验 5 表 4 固定为先前答「是」的词。第一张图读判断速度，第二张图读之后的旧词命中。",
    kind: "原始数据",
    sources: [
      {
        label: "Craik 与 Tulving 1975｜第 275 页，实验 5 表 4",
        href: "https://www.rotman-baycrest.on.ca/files/publicationmodule/%40random45f5724eba2f8/JEP75.pdf#page=8",
      },
    ],
    steps: [
      {
        title: "处理字母结构花得更久",
        text: "一项判断涉及词的字母排列，另一项判断词能否填进句子。在原本回答「是」的条件中，字母任务的判断时间约为句子任务两倍。",
        media: {
          type: "bars",
          max: 2,
          unit: "秒",
          rows: [
            {
              label: "字母排列判断",
              value: 1.7,
            },
            {
              label: "句子填空判断",
              value: 0.83,
            },
          ],
        },
      },
      {
        title: "同类旧词随后被认出多少",
        text: "在之后的再认中，花时更少的句子判断组命中更多。此组结果把判断速度与记忆表现的方向分开了。",
        media: {
          type: "bars",
          max: 100,
          unit: "%",
          rows: [
            {
              label: "字母排列判断",
              value: 57,
            },
            {
              label: "句子填空判断",
              value: 82,
            },
          ],
        },
      },
    ],
  },
  {
    path: "/psychology/experiments/gorilla-invisibility",
    title: "同一段大猩猩录像，换一支队计数会怎样？",
    instruction: "在表 1 固定普通实拍和简单计数。每队条件 12 人，汇总值保留原文的统计口径。",
    kind: "原始数据",
    sources: [
      {
        label: "Simons 与 Chabris 1999｜第 1067 页表 1，及主实验正文",
        href: "https://www.chabris.com/Simons1999.pdf#page=10",
      },
    ],
    steps: [
      {
        title: "先固定录像，换统计对象",
        text: "两组播放的片段里都有穿大猩猩服的人走过球场。计白队传球时约 5 人报告意外事件，计黑队时约 10 人报告。",
        media: {
          type: "bars",
          max: 100,
          unit: "%",
          rows: [
            {
              label: "跟踪白队，12 人",
              value: 42,
            },
            {
              label: "跟踪黑队，12 人",
              value: 83,
            },
          ],
        },
      },
      {
        title: "打开整张表前先弄清要合并谁",
        text: "原文约 54% 的总体察觉率同时汇总了伞女和大猩猩，也跨越录像类型、任务难度和跟踪队伍。表中的两格分别只有 12 人。",
        media: {
          type: "pairs",
          items: [
            {
              label: "单格",
              value: "一套任务、一条录像、12 人",
            },
            {
              label: "约 54% 总体",
              value: "两种意外事件，16 格，共 192 人",
            },
          ],
        },
      },
    ],
  },
] satisfies readonly ArticlePlate[];
