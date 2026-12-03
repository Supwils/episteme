import { bars, flow, pairs, table } from "./editorial";
import type { ArticlePlate } from "./types";

export const computerScienceBatch = [
  {
    path: "/computer-science/concepts/how-a-sparse-file-can-be-bigger-than-its-disk-use",
    title: "文件中间读出来都是零，磁盘上一定存过这些零吗？",
    instruction: "比较逻辑读取位置与占用的存储区间。图中以 4 KiB 为一格作示意。",
    kind: "结构对照",
    sources: [
      {
        label: "Linux man-pages · lseek(2) 的 SEEK_DATA 与 SEEK_HOLE",
        href: "https://man7.org/linux/man-pages/man2/lseek.2.html#DESCRIPTION",
      },
    ],
    steps: [
      table(
        "把读到的内容和真的有块的位置分开",
        "一个空洞按逻辑偏移仍占地址，读取时返回零。表里的中间两格省去了为数据内容分配实际块。",
        "四段逻辑区间（示意）",
        ["偏移范围", "读取结果", "内容块"],
        [
          ["0–4 KiB", "头段数据", "有"],
          ["4–12 KiB", "全零", "可为空洞"],
          ["12–16 KiB", "尾段数据", "有"],
        ]
      ),
      pairs(
        "检查文件系统报告的边界",
        "读到零时，可能读到了写入的零，也可能读到了未分配的洞。SEEK_HOLE 能暴露文件系统报告的范围，但实现不一定把所有洞都报告出来。",
        [
          ["逻辑大小", "末尾偏移：16 KiB"],
          ["分配量", "取决于数据块、文件系统和计量口径"],
        ]
      ),
    ],
  },
  {
    path: "/computer-science/concepts/how-a-long-list-feels-short-to-the-browser",
    title: "列表有两千行，滚动条为什么还能跟着眼前十行工作？",
    instruction: "固定每行 32 像素、视窗 320 像素。用这个示意比较两种节省渲染的办法。",
    kind: "机制示意",
    sources: [
      {
        label: "TanStack Virtual · virtualizer 的 count、range 与 overscan",
        href: "https://tanstack.com/virtual/latest/docs/api/virtualizer",
      },
      {
        label: "W3C CSS Containment Level 2 · 跳过内容的规则",
        href: "https://www.w3.org/TR/css-contain-2/#content-visibility",
      },
    ],
    steps: [
      pairs(
        "虚拟窗口把内容和滚动长度拆开",
        "中间某一屏对齐行首时，视窗恰好能容纳十行。前后各加两行缓冲，只需要挂载这十四行；保留的总占位高度仍为 64000 像素。",
        [
          ["保留的滚动高度", "2000 × 32 = 64000 px"],
          ["挂载的项目", "10 个可见项 + 前后各 2 项"],
        ]
      ),
      pairs(
        "让浏览器暂缓绘制屏外节点",
        "content-visibility 可保留已生成的条目，由浏览器跳过屏外内容的部分渲染工作。这与应用自己卸下来有不同的可搜索性和管理成本。",
        [
          ["虚拟化", "屏外条目可不存在于 DOM"],
          ["按可见性跳过", "屏外条目仍在文档里"],
        ]
      ),
    ],
  },
  {
    path: "/computer-science/concepts/what-a-screen-reader-gets-from-a-web-page",
    title: "两个按钮都写着「打印」，读屏能分出是哪一份吗？",
    instruction: "比较按钮的可见标签和计算出来的无障碍名称。示例只有两份虚构报表。",
    kind: "结构对照",
    sources: [
      {
        label: "W3C Accessible Name and Description Computation 1.2 · LabelledBy 步骤",
        href: "https://www.w3.org/TR/accname-1.2/#computation-steps",
      },
    ],
    steps: [
      table(
        "只从按钮里的字读取名称",
        "用户顺着所有按钮跳读时，两个相同的名字缺少操作对象，页面上相邻的标题不会自动并入每个按钮。",
        "两个角色相同的控件",
        ["对象", "可见按钮文字", "无障碍名称"],
        [
          ["月度预算", "打印", "打印"],
          ["年度总览", "打印", "打印"],
        ]
      ),
      table(
        "让名称有序引用动作与对象",
        "aria-labelledby 按提供的 ID 顺序拼接来自可引用节点的文字。可见文字仍短，读屏在按钮列表里能区分目的。",
        "名称里包含动作和哪张表",
        ["对象", "引用的动作、对象", "无障碍名称"],
        [
          ["月度预算", "打印 → 月度预算", "打印 月度预算"],
          ["年度总览", "打印 → 年度总览", "打印 年度总览"],
        ]
      ),
    ],
  },
  {
    path: "/computer-science/systems/how-a-download-resumes-at-the-right-byte",
    title: "同样从 400 开始，为什么有时要重下整个文件？",
    instruction: "跟踪本地已有的 0–399 字节是否仍对应服务器的同一表示。",
    kind: "机制示意",
    sources: [
      {
        label: "HTTP Semantics RFC 9110 · If-Range，§13.1.5",
        href: "https://httpwg.org/specs/rfc9110.html#field.if-range",
      },
    ],
    steps: [
      flow(
        "服务器验证文件没有换过",
        "在支持范围请求且校验相符时，206 响应会标出返回的字节区间。用响应的范围核对起点和本地长度，才能拼回连续文件。",
        ["本地已有 400 字节", "同一表示的强验证器吻合", "206 返回从 400 开始的所选字节"]
      ),
      flow(
        "地址相同，内容版本却换过",
        "条件不匹配时服务器要忽略该范围请求的 Range 字段。收到正常的 200 整体响应时，旧前缀不可再与新版本尾部拼接。",
        ["URL 仍相同", "版本验证器不再吻合", "用完整的新响应替换旧前缀"]
      ),
    ],
  },
  {
    path: "/computer-science/systems/how-parquet-reads-only-the-needed-columns",
    title: "只问车费和时间，两份列索引分别帮你跳过什么？",
    instruction: "简化查询只读取 fare 与 time，用 time 筛选。展开两层读取。",
    kind: "机制示意",
    sources: [
      {
        label: "Apache Parquet · 文件布局、列块与行组",
        href: "https://parquet.apache.org/docs/file-format/",
      },
      {
        label: "Apache Parquet · ColumnIndex 与 OffsetIndex",
        href: "https://parquet.apache.org/docs/file-format/pageindex/",
      },
    ],
    steps: [
      pairs(
        "从文件尾查要读的列块",
        "元数据提供各列块的位置。只投影两列时，其余列可以不读。这里省掉的是整列的编码数据。",
        [
          ["列清单", "time、fare、passengers、payment"],
          ["本次要读", "time 和 fare 的列块"],
        ]
      ),
      flow(
        "从时间页的范围找到可能行",
        "页级索引是可选元数据。若安装的读取器支持它，可用列页边界跳过不可能匹配的 time 页，再按行位置寻找 fare 的相关页。剩下的行还需逐个判断。",
        [
          "ColumnIndex 筛出候选 time 页",
          "OffsetIndex 将页对应到行区间",
          "在 fare 列只读可能对应的页",
        ]
      ),
    ],
  },
  {
    path: "/computer-science/systems/how-spreadsheets-decide-which-formulas-to-recalculate",
    title: "改一格原价，哪几格一定得跟着重算？",
    instruction: "示意工作表由原价和折扣算小计，再把小计带入总计。",
    kind: "机制示意",
    sources: [
      {
        label: "Microsoft Excel · 依赖树、dirty 标记和计算链",
        href: "https://learn.microsoft.com/en-us/office/client-developer/excel/excel-recalculation",
      },
    ],
    steps: [
      flow(
        "修改原价，让失效沿引用传下去",
        "记在计算链上的先后关系要保证小计先得到新值。总计如果先读旧小计，会把这次改动漏掉。",
        ["原价被编辑", "收到原价引用的小计标为失效", "总计也标为失效，按依赖顺序重算"]
      ),
      pairs(
        "看一条没有引用链的公式",
        "如果另一张表只在拼接月份名称，价格改变不沿引用链到达它。这里假定没有挥发函数，也没有触发全量重算。",
        [
          ["受影响", "小计、总计"],
          ["不依赖价格", "月份标签"],
        ]
      ),
    ],
  },
  {
    path: "/computer-science/systems/how-video-changes-quality-without-restarting",
    title: "缓冲里剩四秒，下一段视频应该选哪一档？",
    instruction: "每段长四秒，链路能稳收 3 Mb/s。忽略网络建立耗时，示意比较两种选择。",
    kind: "数据复算",
    sources: [
      {
        label: "RFC 8216 HLS · 变体码率与客户端段选择，§4.3.4.2、§6.3",
        href: "https://www.rfc-editor.org/rfc/rfc8216.html#section-4.3.4.2",
      },
    ],
    steps: [
      bars(
        "把段大小除以传输率",
        "6 Mb/s 的四秒段约有 24 Mb，需八秒下载；2 Mb/s 的段约有 8 Mb，需约 2.7 秒。缓冲只够四秒时，两档的余裕不同。",
        9,
        " 秒",
        [
          ["高档下载期", 8],
          ["当前缓冲", 4],
          ["低档下载期", 2.7],
        ]
      ),
      flow(
        "从同一播放位置选另一档的下一段",
        "播放器按媒体时间线寻找合适的下一段。变体要有可对齐的内容和时间映射，不能直接假设两个列表里同号条目就是同一时刻。",
        ["保留已播放位置", "选择另一档后续媒体段", "在兼容边界继续解码"]
      ),
    ],
  },
  {
    path: "/computer-science/concepts/unicode-and-text-encoding",
    title: "一个 é 用退格删一次，为什么文件里可能占三个字节？",
    instruction: "观察同一个显示字符的两种规范等价写法。此处只比较 UTF-8。",
    kind: "结构对照",
    sources: [
      {
        label: "Unicode UAX #29 · 扩展字素簇边界",
        href: "https://unicode.org/reports/tr29/#Grapheme_Cluster_Boundaries",
      },
      {
        label: "Unicode UAX #15 · 规范等价与组合形式",
        href: "https://unicode.org/reports/tr15/#Canon_Compat_Equivalence",
      },
    ],
    steps: [
      table(
        "代码点数可以不同",
        "预组的 é 按 UTF-8 占两个字节。分拆形式由 e 和结合重音组成，分别占一个和两个字节，总数变成三个。",
        "同一个字素簇的两种表示",
        ["表示", "码点写法", "UTF-8 字节数"],
        [
          ["预组 é", "U+00E9", "2"],
          ["e 加结合重音", "U+0065 U+0301", "3"],
        ]
      ),
      pairs(
        "按文字边界做界面操作",
        "删除用户眼中一个字符时，可以按一个扩展字素簇处理；存储与传输仍需要按实际编码计算字节。代码只取一个字节会截断字符。",
        [
          ["界面里的一个删除单元", "扩展字素簇"],
          ["编码与网络计量", "字节"],
        ]
      ),
    ],
  },
  {
    path: "/computer-science/concepts/why-weekly-meetings-shift-across-time-zones",
    title: "洛杉矶每周九点不变，伦敦怎么会先提早又恢复？",
    instruction: "同一个会固定在洛杉矶当地周一 09:00。对比 2026 年三次实际时区换算。",
    kind: "数据复算",
    sources: [
      {
        label: "IANA 时区库 · America/Los_Angeles 与 Europe/London 所用规则",
        href: "https://data.iana.org/time-zones/tzdb/",
      },
      {
        label: "RFC 5545 · 重复事件和本地时区，§3.8.5.3",
        href: "https://datatracker.ietf.org/doc/html/rfc5545#section-3.8.5.3",
      },
    ],
    steps: [
      table(
        "美国已经换钟，英国还在旧时制",
        "洛杉矶与伦敦切换夏令时的日期不一致。两地的时间差在中间几周暂时少了一小时。",
        "保持洛杉矶本地 09:00",
        ["周一", "UTC", "伦敦"],
        [
          ["3 月 2 日", "17:00", "17:00"],
          ["3 月 9 日", "16:00", "16:00"],
          ["3 月 30 日", "16:00", "17:00"],
        ]
      ),
      pairs(
        "换一个固定条件，结果就不同",
        "把每周固定定义为本地时间与时区，能维持组织者看到的周一九点。每次硬套同一个 UTC 时间，则会在洛杉矶换钟时改变本地时间。",
        [
          ["固定本地时间", "每次按该日当地偏移换算"],
          ["固定 UTC", "本地显示会随当日偏移变化"],
        ]
      ),
    ],
  },
  {
    path: "/computer-science/concepts/codd-1970-relational",
    title: "把姓名放进第二张表，查询为何还能找到同一个人？",
    instruction: "从订单记录和联系人记录各找一个字段。示例的数据和名字用于说明关系模型。",
    kind: "结构对照",
    sources: [
      {
        label: "E. F. Codd · 1970 年关系模型，§1.2 数据独立性",
        href: "https://sfu-db.github.io/dbsystems/Papers/p377-codd.pdf",
      },
    ],
    steps: [
      table(
        "用顾客编号连接两份记录",
        "订单有自己的号码，联系人有自己的号码。关系操作根据编号值是否相等连接两张表，表内第几行不参加判断。",
        "读订单 17 的收件人",
        ["记录", "顾客编号", "其他字段"],
        [
          ["订单 17", "C4", "订单金额"],
          ["顾客 C4", "C4", "收件人姓名"],
        ]
      ),
      pairs(
        "给顾客表换一个访问路径",
        "可以扫描数据，也可以走编号索引。对这个确定的查询，两条路径都需要返回编号 C4 的同一行。物理寻址属于实现选择。",
        [
          ["逻辑问题", "找到顾客编号相同的姓名"],
          ["物理做法", "扫描或走索引"],
        ]
      ),
    ],
  },
  {
    path: "/computer-science/algorithms/huffman-coding",
    title: "同样九个符号，如何从 18 位减到 15 位？",
    instruction: "使用四类符号、频次 5/2/1/1 的自制例。仅比较编码后的数据位数。",
    kind: "数据复算",
    sources: [
      {
        label: "David Huffman · 1952 年最小冗余编码原论文",
        href: "https://web.stanford.edu/class/ee398a/handouts/papers/Huffman%20-%20Min%20Redundancy%20Codes%20-%20IRE52.pdf",
      },
    ],
    steps: [
      table(
        "让最常出现的 A 离根更近",
        "先把 C、D 的两个 1 合并成 2，再与另一个权重 2 合并成 4。最后把权重 4 和 A 的 5 接到根上。",
        "一套可行的前缀码",
        ["符号", "频次", "码字"],
        [
          ["A", "5", "0"],
          ["B", "2", "10"],
          ["C", "1", "110"],
          ["D", "1", "111"],
        ]
      ),
      bars(
        "数完实际使用的位",
        "定长编码每个符号两位。变长编码的总数为 5×1 + 2×2 + 1×3 + 1×3。短消息如果还有码表等开销，文件总量要另算。",
        20,
        " 位",
        [
          ["二位定长码", 18],
          ["示例 Huffman 码", 15],
        ]
      ),
    ],
  },
  {
    path: "/computer-science/algorithms/topological-sort",
    title: "待办还有三项，为什么一项都无法动工？",
    instruction: "箭头表示左项必须先完成。用四项任务的示意图比较有无回路。",
    kind: "结构对照",
    sources: [
      {
        label: "A. B. Kahn · 1962 年拓扑排序原论文",
        href: "https://doi.org/10.1145/368996.369025",
      },
      {
        label: "MIT 6.006 · 有向无环图与拓扑序原课件",
        href: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec10/",
      },
    ],
    steps: [
      flow(
        "从没有入边的任务开始",
        "A、B 都没有前置，它们可以交换先后。C 等 A、B，D 再等 C，所以完整排序不唯一。",
        ["A 与 B 先完成", "C 的两个前置都完成", "完成依赖 C 的 D"]
      ),
      pairs(
        "再添一条 D 必须先于 A",
        "B 仍能先退出，余下三项却互相等待。候选表为空时还有剩余任务，说明这些要求形成有向环。",
        [
          ["留下的依赖", "A → C → D → A"],
          ["能否继续", "三项都有未完的前置项"],
        ]
      ),
    ],
  },
  {
    path: "/computer-science/algorithms/fast-fourier-transform",
    title: "频谱没有变，为什么少算了这么多乘加？",
    instruction: "按 Cooley–Tukey 原论文口径，一次操作为一次复数乘法接一次复数加法。",
    kind: "数据复算",
    sources: [
      {
        label: "Cooley 与 Tukey · 1965 年论文，第 297–298 页及式 12",
        href: "https://www.ece.ucdavis.edu/~bbaas/281/papers/CooleyTukey.1965.pdf#page=2",
      },
    ],
    steps: [
      flow(
        "先算可以共享的子结果",
        "变换长度能分解时，把长求和按下标拆成较小的组。用已算的结果乘合适的相位因子再合并，就得到同一个变换。",
        ["按下标分组", "先算各组较短的变换", "乘相位因子并组合"]
      ),
      bars(
        "用 1024 点复算操作数",
        "直接计算按 N² 计。若按原论文给出的纯基 2 口径，约为 2N log₂N；这对照的是计算次数，机器耗时还取决于实现。",
        1100000,
        " 次",
        [
          ["直接求每一项", 1048576],
          ["基 2 分解", 20480],
        ]
      ),
    ],
  },
  {
    path: "/computer-science/systems/gfs-2003",
    title: "写入操作只多八倍，为什么传送数据能多一百零八倍？",
    instruction: "读 GFS 2003 年论文中的两个真实集群。比值均为普通写入除以追加。",
    kind: "原始数据",
    sources: [
      {
        label: "Ghemawat、Gobioff 与 Leung · GFS 原论文，§6.3.3 写入工作负载",
        href: "https://people.csail.mit.edu/tdanford/6830papers/ghemawat-google-file-system.pdf#page=13",
      },
    ],
    steps: [
      table(
        "同一批工作负载用两把尺",
        "把两列分开读。X 的普通写入和追加在操作次数上差八倍，在传输字节上差一百零八倍；不同大小的请求让两列不能互换。",
        "普通写入 ÷ 记录追加",
        ["集群", "按传输字节", "按操作次数"],
        [
          ["X", "108 : 1", "8 : 1"],
          ["Y", "3.7 : 1", "2.5 : 1"],
        ]
      ),
      pairs(
        "为什么不能从 X 推到所有集群",
        "作者提醒 X 的追加样本量较低，个别应用的缓冲区选择可能使比值偏向本地工作负载。要比较两系统，先核对操作类型和负载组成。",
        [
          ["操作数", "回答调用频率"],
          ["字节数", "回答数据量与传输压力"],
        ]
      ),
    ],
  },
  {
    path: "/computer-science/systems/bigtable-2006",
    title: "同一份网页抓了两次，Bigtable 把新版放在哪？",
    instruction: "以 Bigtable 原论文 Webtable 模型为准。表中页面键与时间戳是简化示意。",
    kind: "结构对照",
    sources: [
      {
        label: "Chang 等 · Bigtable 原论文，§2 Data Model 与图 1",
        href: "https://static.usenix.org/events/osdi06/tech/chang/chang_html/",
      },
    ],
    steps: [
      table(
        "用行、列和时间定位一个值",
        "两次抓取在相同页面行和 contents 列下，各有自己的版本时间。查最新版时选择时间戳较新的版本，查旧版仍可给出较早的时间。",
        "同一行的两个内容版本",
        ["版本", "行键", "列", "时间戳", "值"],
        [
          ["旧", "页面甲", "contents", "t₁", "旧文本"],
          ["新", "页面甲", "contents", "t₂", "新文本"],
        ]
      ),
      pairs(
        "稀疏的地方不必补一格数据",
        "另一网页可能没有某个来源指向它。列键仍能按需要表示这个来源，没写入的单元没有一个虚构的文本值。",
        [
          ["有内容", "行键 + 列键 + 时间定位"],
          ["没有条目", "该键的单元可以缺省"],
        ]
      ),
    ],
  },
  {
    path: "/computer-science/systems/spanner-truetime",
    title: "事务已经写完，为什么还要等时钟区间向前走？",
    instruction: "TrueTime 在示意里给出包含当前时间的区间。各数字是同一时间原点的毫秒。",
    kind: "机制示意",
    sources: [
      {
        label: "Corbett 等 · Spanner 原论文，§4.1.2 的提交等待",
        href: "https://ceres.cs.umd.edu/818/papers/spanner2012.pdf#page=7",
      },
    ],
    steps: [
      pairs(
        "挑选提交时间戳",
        "示意把上界 107 作为事务 A 的提交时间戳。因为真实时间可能在区间任一点，选好这个记号时还无法断定真实时间已过 107。",
        [
          ["TT.now() 区间", "[101, 107]"],
          ["A 的提交时间戳", "107"],
        ]
      ),
      table(
        "比较区间下界与提交时间",
        "等到下界严格大于 107 才确认时钟已经越过它。这样在确认后才开始的另一事务，其时间顺序能与已观察到的完成顺序相容。",
        "A 何时能对外确认",
        ["后来测到的区间", "是否整段超过 107"],
        [
          ["[105,111]", "否，下界 105"],
          ["[108,114]", "是，下界 108"],
        ]
      ),
    ],
  },
  {
    path: "/computer-science/systems/git-object-model",
    title: "只改文件末尾一句，为什么提交还能还原整份文件？",
    instruction: "比较 Git 的逻辑对象和 pack 内的表示。例子只说明拷贝与插入的关系。",
    kind: "机制示意",
    sources: [
      {
        label: "Git pack-format · 完整对象与 deltified representation",
        href: "https://git-scm.com/docs/pack-format#_deltified_representation",
      },
    ],
    steps: [
      pairs(
        "从目录树走到完整对象",
        "提交引用一棵树，树的条目引用该版本的 blob。Git 的逻辑对象按完整内容确定，调用者请求的是这一份内容。",
        [
          ["旧树条目", "指向旧版 blob"],
          ["新树条目", "指向新版 blob"],
        ]
      ),
      flow(
        "在包里选择缩小存储的办法",
        "pack 可以为其中一个对象写入基对象加差量。读取时按差量复制已有区间、插入变化部分，得到请求的完整内容。",
        ["确定基对象", "复用前部字节", "加入变化字节，重建完整对象"]
      ),
    ],
  },
  {
    path: "/computer-science/systems/postgresql-mvcc",
    title: "这条更新为什么能沿用旧索引入口？",
    instruction: "用 PostgreSQL 17 的 HOT 条件审视两个订单更新。这里只讨论普通 B-tree 索引。",
    kind: "结构对照",
    sources: [
      {
        label: "PostgreSQL 17 · §65.7 Heap-Only Tuples (HOT)",
        href: "https://www.postgresql.org/docs/17/storage-hot.html",
      },
    ],
    steps: [
      pairs(
        "只改无索引备注，旧页还有空间",
        "若所有普通索引所引用的列都未改变，且新行版本放得进原页，索引可沿原来的页内标识定位版本链。仍然生成新行版本。",
        [
          ["变化的列", "备注，无索引"],
          ["原页", "能放下新行版本"],
        ]
      ),
      table(
        "两项条件各自都可能中断优化",
        "只改备注但原页没空间，也无法做同页的 HOT 链。更新普通索引键则需要按新键维护索引入口。",
        "同一类订单更新的比较",
        ["条件", "可否使用 HOT"],
        [
          ["原页已满", "不行"],
          ["改了 B-tree 引用的列", "不行"],
        ]
      ),
    ],
  },
] satisfies readonly ArticlePlate[];
