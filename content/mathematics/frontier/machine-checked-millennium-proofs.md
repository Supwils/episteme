---
summary: "2026 年秋冬，纳维—斯托克斯问题、黎曼猜想和 BSD 猜想先后有了经计算机逐行核对的证明。机器确认了推理没有漏洞，数学家却还在弄懂它为什么成立。截至年底，百万美元奖金一项也没有颁发。"
title: 机器核对过的证明，人还没有读懂
title_en: Machine-Checked Proofs That People Are Still Trying to Read
status: published
updated: 2026-12-26
category: 数学与计算
horizon: 2020s
order: 9
tags:
  - 黎曼猜想
  - 纳维-斯托克斯方程
  - BSD猜想
  - 形式化证明
  - 人工智能
researchers:
  - Levent Alpöge（Anthropic）
  - Tristan Buckmaster（纽约大学）
  - Andrew Sutherland（麻省理工学院）
institutions:
  - 克雷数学研究所
  - Lean FRO 与 Mathlib Initiative
  - OpenAI
  - Anthropic
related:
  - ai-formal-proof
  - euler-singularity
  - analytic-number-theory
---

# 机器核对过的证明，人还没有读懂

2026 年 11 月 20 日上午，数学家斯科特·阿姆斯特朗在社交平台上发了一条很短的消息，附着一篇论文的截图。论文的作者是莱文特·阿尔波格（Levent Alpöge），内容是黎曼猜想的证明。

这个猜想已经悬置了 167 年。更不寻常的是证明的样子：它主要不是写给人看的文章，而是大约 1700 万行计算机代码。当天中午以前，麻省理工学院的安德鲁·萨瑟兰已经让这些代码完整地运行了一遍，没有报错。[《量子杂志》当日报道](https://www.quantamagazine.org/update/169569/)

那时候，证明中的许多步骤还没有人弄懂。

## 先弄清楚：三个问题各走到哪一步

2000 年，克雷数学研究所挑出七道难题，每题悬赏一百万美元。此前只有庞加莱猜想得到解决。到 2026 年底，又有三题出现了附带机器核对的证明。

| 问题               | 公布日期    | 公布者                             | 证明了什么                                                |
| ------------------ | ----------- | ---------------------------------- | --------------------------------------------------------- |
| 纳维—斯托克斯方程  | 9 月 8 日   | OpenAI                             | 在平滑外力推动下，流体的速度可以在有限时间内变成无穷大    |
| 黎曼猜想           | 11 月 20 日 | 阿尔波格与 Anthropic 的模型 Claude | $\zeta$ 函数的非平凡零点都在同一条直线上                  |
| BSD 猜想（弱形式） | 12 月 19 日 | OpenAI                             | 有理数域上，椭圆曲线的秩等于它的 $L$ 函数在一点的零点阶数 |

克雷研究所对三件事都发表了声明。12 月 23 日的那一份把黎曼猜想的消息称为“具有重大历史意义的时刻”，并说 BSD 猜想的公布重要性与之相当。声明同时写道，从公布到人们真正严格地理解它们，“无疑会十分艰难”。[克雷数学研究所，2026 年 12 月 23 日](https://www.claymath.org/news/millennium-prize-problems-update-2/)

截至本文更新时，三份证明都还没有在学术期刊上经过同行评审发表，也没有颁发任何奖金。

## 1700 万行代码，怎样判断它没有错

普通的数学论文由同行阅读。读的人要是看漏了一步，错误就会留下来。

这些证明用的是另一种办法。它们写在名为 Lean 的语言里。Lean 是一种**证明助手**：每一步推理都要写得足够细，由一个很小的核心程序检查它是否符合逻辑规则。哪一步跳过了，程序就不让通过。[[ai-formal-proof|人工智能与形式化证明]]介绍了它的来历。

可是，“程序通过了”还不够。假如有人在代码里偷偷把“黎曼猜想”定义成一句显然正确的话，程序同样会通过。11 月 21 日，维护 Lean 和它的数学库的两个组织发表联合声明，逐条说明了他们怎样排除这类可能：[Lean 社区联合声明](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)

1. **题目没有被改动。** 被证明的那句话，是数学库里早已由专家审查过的“黎曼猜想”。两个独立的工具比对后确认，两者完全相同。
2. **代码确实能运行。** 几十个人在各自的机器上重做，得到了同样的结果。
3. **检查的程序本身可靠。** 他们把证明导出来，交给好几个由不同团队、用不同语言写成的检查程序，结果一致。其中两个检查程序自己也有证明，说明它们不会放过错误的推理。
4. **代码没有机会捣乱。** 检查的对象是导出后的静态文件，不再运行原来的代码。

声明的结论是，他们对这份证明的正确性“完全有信心”。

可以拿一个小例子体会这种核对的特点。设想有人给你一张写满加法的纸，一共一千万行，最后得出总和。你可以让五台不同厂家的计算器各算一遍。如果答案都一样，你就有理由相信总和是对的，尽管你一行也没有亲自算过，也说不出这些数字为什么会凑成这个总和。

## 知道它对，和知道它为什么对

数学家为什么不满足于此？

一个好的证明会带来新的看法。费马大定理的证明用了几百页，后来的人从中学到的方法，又解决了许多别的问题。如果一份证明长到没有人读得懂，这些好处就暂时拿不到。

这一次的障碍首先是长度。Anthropic 的研究者后来公布了两个精简版本，一个约 7.6 万行，另一个为了便于阅读，写成约 30 万行。即使是精简版，说明里也老实写着：它只通过了机器检查，“还没有数学家通读过”，也没有配套的论文。[代码与说明](https://github.com/lsernau/grh-lean)

另一个障碍是内容。阿尔波格在四页的说明里写道，论证用到的数学之多，远远超过他学生时代的想象。它的主要思路来自一个较容易的“影子”问题：几十年前，数学家已经在有限域的曲线上证明了与黎曼猜想相似的结论，苏联数学家斯捷潘诺夫还给出过一种初等的证法。阿尔波格与 Claude 想办法把这种证法搬到整数上来。他相信论证会大大简化，也打算以后写出人能读的版本。[阿尔波格的说明](https://alpo.ge/remark.pdf)

牛津大学的菲尔兹奖得主詹姆斯·梅纳德对 BBC 说，他为问题解决而兴奋，很想知道黎曼猜想成立的真正原因；同时，一份目前没有人完全理解的证明，也让他觉得“有一点不满足”。

## 流体那一题，还留着一个问号

三题之中，纳维—斯托克斯的情况最需要看清条件。

这道题问的是：从平滑的初始状态出发，三维流体的速度会不会在有限时间内变成无穷大？官方题目写了四种说法，证明其中任何一种就算解决。OpenAI 证明的是允许施加外力的那两种。它找到一个不断旋进、越拉越细的旋涡，在平滑的外力下，旋涡中心的速度在有限时间内增长到无穷大。[OpenAI 的公告](https://openai.com/index/navier-stokes-solution/)

许多研究者更关心没有外力的情形，也就是让流体完全靠自己运动。OpenAI 的这份证明没有回答它。

这件事也引起了争执。阿尔波格与巴克马斯特此前已经在相关的欧拉方程上得到结果，外界质疑 OpenAI 是否充分说明了前人工作的作用。OpenAI 承认他们在外力作用下的欧拉方程问题上领先，同时表示自己的系统没有接触过他们未公开的内容。

无论最后怎样认定，它对飞机设计和天气预报没有直接影响。真实的水由分子组成，速度不可能无穷大。证明说的是，这组方程作为一个数学模型，在某些情形下会失效。

## 功劳应该算谁的

黎曼猜想的证明有一位署名的数学家，也有一个参与推导的模型。阿尔波格公开了工作的时间线。按他的说法，最初两个想法的结合由他主导，他把问题引到合适的位置；到了接近终点的地方，模型把他远远甩在后面。

克雷研究所所长马丁·布里德森对 BBC 说，奖金的规则是在人工智能出现以前订立的，他们还没有决定怎么办。[BBC，2026 年 12 月 2 日](https://www.bbc.com/news/articles/c6wy0pe2g1jdo) 按现有规则，证明要先正式发表，再经过至少两年，并得到数学界普遍接受，才能进入评奖。

同一天还出现了另一份黎曼猜想的证明。斯坦福大学的亚历山德罗·马苏洛写了 940 页手稿，据公布者说完全没有借助人工智能。几个月来一直在审阅它的布莱恩·康拉德对《科学美国人》说，论文正在大幅修改，还要等到较为定型的版本，才能判断方法是否成功。[《科学美国人》，2026 年 11 月 20 日](https://www.scientificamerican.com/article/dueling-claims-of-riemann-hypothesis-proofs-emerge/)

## 未知的边界

- **人能不能读懂？** 要把几十万行代码变成一篇能教给学生的文章，需要有人找出其中真正新的想法，再检查改写有没有走样。这项工作要花多久，没有人知道。
- **剩下的三题会怎样？** P 与 NP、霍奇猜想、杨—米尔斯存在性与质量间隙，到 2026 年 12 月底还没有得到公认的完整证明。
- **更多的结果怎样核对？** 12 月初，反驳四维光滑庞加莱猜想、不变子空间问题等消息接连公布。12 月 12 日，abc 猜想在同一天出现了两份独立的 Lean 证明，都通过了萨瑟兰的核对。[核对说明](https://math.mit.edu/~drew/abc/)此前的 10 月，计算机科学里的指数时间假设也被推翻，见[[exponential-time-hypothesis-falls|一根支柱倒了]]。[《量子杂志》12 月 11 日综述](https://www.quantamagazine.org/the-ai-avalanche-continues-to-sweep-over-math-20261211/) 宣布的速度已经超过人们检查和消化的速度，其中一些当时还没有公开完整的证明。
- **数学家的工作会变成什么？** 如果证明可以由机器给出，提出好问题、解释结果、决定什么值得研究，可能会占去更多的时间。

## 跨域连接

- **[[riemann-hypothesis|黎曼猜想]]**：这个猜想说的是什么，为什么关系到素数的分布？这篇从头解释，也列出了 2026 年以前人们走到哪一步。先读它，再看上面的新闻，会清楚得多。文中还有一个小计算，只用 10 以内的素数，就能看到零点与素数怎样联系起来。
- **[[formal-verification|形式化验证]]**：同样的核对技术也用来检查芯片和操作系统。程序员早就遇到过相似的问题：证明通过了，还要追问自己证明的那句话是不是真正想要的。一段程序可以完全符合说明书，而说明书本身漏写了一种情况，这样的事故真的发生过。
- **[[philosophy-of-mathematics|数学哲学]]**：1976 年，四色定理的证明第一次大量依靠计算机，引起过一场“这算不算证明”的争论。今天的机器核对比当年可靠得多，争论的重点也从“对不对”转向了“懂不懂”。有人认为证明就是一串合乎规则的符号，也有人认为它必须让人信服。平时两种看法很少冲突，现在却分开了。
- **[[thomas-kuhn|库恩]]**：科学共同体凭什么接受一个结论？库恩关心的是人们怎样形成共识。眼下数学界正在现场回答这个问题：机器说对，专家说还要等一等。他还说过，新的一代人往往是在新的工具里长大的。今天的学生怎样看待机器证明，也许与老师们很不一样。
- **[[fluid-mechanics-bernoulli|流体力学]]**：纳维—斯托克斯方程从哪里来，平时怎样使用？这篇讲飞机和管道里的流动，可以帮助理解，为什么一个数学上的无穷大不会让飞机掉下来。工程师早就知道方程有适用的范围，超出以后就改用别的办法。数学家关心的是，这条边界究竟画在哪里。

## 参考文献

- Clay Mathematics Institute (2026). [Navier-Stokes Announcement](https://www.claymath.org/news/navier-stokes-announcement/), 11 September 2026；[Millennium Prize Problems Update](https://www.claymath.org/news/millennium-prize-problems-update-2/), 23 December 2026。
- Lean FRO & Mathlib Initiative (2026). [Lean verification of the Riemann Hypothesis](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/), 21 November 2026。
- OpenAI (2026). [On the Navier–Stokes Millennium Prize Problem](https://openai.com/index/navier-stokes-solution/), 8 September 2026。
- Kakaes, K. (2026). [The AI Avalanche Continues to Sweep Over Math](https://www.quantamagazine.org/the-ai-avalanche-continues-to-sweep-over-math-20261211/). _Quanta Magazine_, 11 December 2026。
- Howlett, J. (2026). [Dueling claims of Riemann hypothesis proofs emerge](https://www.scientificamerican.com/article/dueling-claims-of-riemann-hypothesis-proofs-emerge/). _Scientific American_, 20 November 2026。
- Tidy, J. (2026). [Institute unsure AI-assisted mathematician can claim $1m prize](https://www.bbc.com/news/articles/c6wy0pe2g1jdo). _BBC News_, 2 December 2026。
- Buzzard, K. (2026). [“And the proof is checked in Lean”](https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean/). _Xena Project_, 12 November 2026。
- Alpöge, L. (2026). [Remark](https://alpo.ge/remark.pdf), 20 November 2026。
- Sutherland, A. (2026). [Verification overview](https://math.mit.edu/~drew/grh/). MIT。
- Clay Mathematics Institute. [Rules for the Millennium Prize Problems](https://www.claymath.org/millennium-problems/rules/)。
