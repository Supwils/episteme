---
title: 计算的碳足迹：可持续计算的实测与分歧
title_en: The Carbon Footprint of Computing — Sustainable Computing
summary: "问聊天机器人一句话，用的电大约够微波炉转一秒。全世界的数据中心加起来，一年用的电却超过许多国家。本文讲这两个数字怎样测出来，为什么机器越来越省电，总用电仍在增加。"
status: published
updated: 2026-12-26
category: 计算体系结构
horizon: 2020s
order: 12
tags:
  - 可持续计算
  - 数据中心
  - 能源效率
  - PUE
  - AI能耗
researchers:
  - Eric Masanet（UC Santa Barbara / Northwestern）
  - Jonathan Koomey（能源效率研究者）
  - Emma Strubell（卡内基梅隆大学）
  - Alex de Vries（阿姆斯特丹自由大学 / Digiconomist）
  - Sasha Luccioni（Hugging Face）
institutions:
  - 国际能源署（IEA）
  - Uptime Institute
  - The Green Grid
  - Epoch AI
  - 劳伦斯伯克利国家实验室
related:
  - neuromorphic-and-beyond-cmos-computing
  - large-language-models
  - inference-time-compute-and-reasoning
---

# 计算的碳足迹：可持续计算的实测与分歧

谷歌在 2025 年 8 月公布过一个数字：向它的聊天机器人 Gemini 发一条普通的文字提问，用电的中位数是 0.24 瓦时。烧开一升水大约要 93 瓦时，够提问近 400 次。

看起来几乎可以忽略。可是在爱尔兰，数据中心 2025 年用掉了全国 23% 的电，比十年前的 5% 高出很多。全国所有住宅加起来，也只占 28%。[爱尔兰中央统计局](https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2025/keyfindings/)

一次提问这样省电，总数为什么这样大？要回答这个问题，先要弄清每个数字是怎么来的。

## 先问数字是怎么来的

谈论计算用电的数字，大致有三种来源。

**电表读出来的。** 爱尔兰的 23% 来自电费表，最可靠。不过统计员也要先判断哪些用户算数据中心，他们的办法是查找用电很多、员工很少的地方。

**公司自己报告的。** 谷歌的 0.24 瓦时属于这一类。它包括了芯片、服务器、闲置的机器和冷却，考虑得相当周到。但它只是文字提问的中位数，也就是说，有一半的提问比它高，而且图片、视频和很长的任务没有算进去。[论文](https://arxiv.org/abs/2508.15734)

**推算出来的。** 全球的总数没有一块总电表可看，只能根据卖出多少服务器、每台大概用多少电来推算。国际能源署（IEA）估计，全球数据中心 2024 年用电约 4150 亿度，2025 年约 4850 亿度，到 2030 年大约 9500 亿度。4150 亿度约占当年全球用电的 1.5%。

对未来的推算差别更大。美国劳伦斯伯克利国家实验室在 2026 年 6 月估计，2030 年美国数据中心会用掉全国 11.8% 的电，同时给出可能的范围：从 9.5% 到 15.3%。[报告摘要](https://eta-publications.lbl.gov/bibcite/reference/36976) 看见单独一个数字时，最好找一找它的范围。

## 用电去了哪里

用谷歌的数字算一笔账。假设全世界每天提问 10 亿次，每次 0.24 瓦时：

$$10^9\times0.24\ \text{Wh}\times365\approx8.8\times10^{10}\ \text{Wh}$$

这是 0.88 亿度，大约是全球数据中心用电的万分之二。所以，普通的文字聊天不是主要原因。

其余的电用在别处。很大一部分与人工智能无关：视频、网上购物、公司的软件、照片备份。在人工智能方面，还有训练新模型，以及比聊天费力得多的任务。

让模型先写很长的草稿再回答，用电会多出许多。微软的研究者估算，常见的提问约 0.31 瓦时；如果草稿让文字长到 15 倍，就要约 3.9 瓦时。[论文](https://arxiv.org/abs/2509.20241) 另一个研究小组测试了 40 个公开的模型，发现打开推理功能以后，平均用电是关闭时的 30 倍。[报道](https://fortune.com/2025/12/05/ai-reasoning-energy-problem-data-centers-30-times-more-power/)

让模型连续工作几十分钟的智能体，用电又高出一截。国际能源署 2026 年的一组图里，普通文字提问只有零点几瓦时，画到智能体任务时，刻度要改成几十瓦时。它认为，未来的增长主要来自这些新的用法。[IEA 的演示材料，2026 年 6 月](https://asiacleanenergyforum.adb.org/wp-content/uploads/2026/06/Key-questions-on-energy-and-AI.pdf)

## 上一个十年为什么没有出事

2010 年到 2018 年，全球数据中心完成的计算增加了约 5.5 倍，用电却只从约 1940 亿度增加到约 2050 亿度。《科学》杂志 2020 年的一项研究算出了这个结果。

原因有三个。从前一台服务器常常大部分时间空着，后来的软件让一台机器同时做许多家的工作。小公司地下室里的旧机房，换成了管理得更好的大机房。芯片本身也越来越省电。

这三件事有的已经做得差不多了。一台机器从用两成提高到用六成，节省很多；从六成再往上，余地就小了。人工智能的芯片又比普通芯片热得多，一个机柜的用电可以达到过去的好几倍，吹风已经不够，要用水管把热带走。

## 一个常用的指标，和它看不见的事

机房里除了计算，还要冷却、照明和变电。常用的指标叫作 **PUE**：

$$\text{PUE}=\frac{\text{整个机房用的电}}{\text{计算设备用的电}}$$

如果计算设备用 100 度，整个机房用 152 度，PUE 就是 1.52。越接近 1，额外的消耗越少。

1.52 正好是 Uptime Institute 2026 年全球调查的平均值。如果让大机房占更大的比重，平均值是 1.36；新建的大机房常常可以做到 1.3 以下。[调查说明](https://intelligence.uptimeinstitute.com/resource/growing-pue-advantage-larger-data-centers) 十几年里进步不少，再往下，能省的就不多了。

PUE 不关心计算设备在做什么。一台机器空转一整夜，或者把一个失败的实验重做十遍，用掉的电都算在“计算设备”里，不会让 PUE 变差。所以一间机房可以非常高效，里面的工作却很浪费。

## 同样的电，排放可以差四十倍

用了多少电，与排放多少二氧化碳，是两回事，因为各地发电的办法不同。

假设一项计算用掉 0.5 度电，机房的 PUE 是 1.2，那么一共要用 $0.5\times1.2=0.6$ 度。按 2020 年的数据，瑞士主要靠水电和核电，每度电排放约 19 克，这项计算就是 11 克；澳大利亚那时用煤很多，每度约 880 克，就是 528 克。同一个程序，换一个地方运行，结果差了四十多倍。[数据来自 Green Algorithms 论文](https://arxiv.org/pdf/2007.07610#page=5)

因此，不着急的任务可以等到风大或者阳光好的时候再做，也可以送到电更干净的地方做。有的公司已经这样安排一部分工作。

计算排放时还有一个常见的分歧。公司可以按机房所在电网的真实情况算，也可以把自己购买的绿电证书算进去。后一种数字常常低得多，因为证书通常按全年总量结算，夜里没有太阳时，机房用的仍可能是煤电。

## 除了电，还要用水

机器发出的热量要带走。许多机房让水蒸发来降温，与人出汗的道理一样。这样省电，却要消耗淡水。换成封闭的管道循环，用水少了，风扇和压缩机又要多用一些电。

谷歌的论文估计，一次普通文字提问用水约 0.26 毫升，相当于五滴。每一次都很少，可是机房把许多次提问集中在一个地方。建在湿润凉爽的北方，影响可能很小；建在缺水的地区，就会与农田和居民争水。所以评价用水时，要同时说明数量和地点。

## 正在做的改进

- **芯片。** 新一代芯片做同样的计算，用电更少。另一个办法是使用更短的数字，例如用 8 位代替 16 位，精度稍差，但够用。
- **算法。** 让小模型学习大模型的本领，或者只启动模型里需要的一部分。OpenAI 发现，从 2012 年到 2019 年，把图像识别训练到同一水平所需的计算，减少到了原来的四十四分之一。
- **机房。** 用液体冷却，把废热送给附近的居民取暖。
- **电力。** 几家大公司签下了核电、地热和储能的合同。接通电网、制造变压器都要好几年，在许多地方，这已经比买到芯片更难。

谷歌说，普通文字提问的用电在一年里降到了原来的三十三分之一。这是公司自己的数据，不过方向与别人的研究一致。

## 代价与争议：杰文斯悖论悬在头顶

**省下来的电，会不会又被用掉？** 十九世纪的英国人威廉·杰文斯发现，蒸汽机更省煤以后，煤的用量反而增加了，因为更多工厂用得起蒸汽机。计算可能也是这样。每次提问更便宜，人们就问得更多，还会想出从前舍不得做的事。伯克利实验室的报告也写道，设备的效率一代比一代高，需求却增长得更快。

**一家公司的账本能说明什么？** 谷歌 2026 年的环境报告显示，它计入气候目标的排放在 2025 年又增加了 18%，比 2019 年高出 81%。公司解释说，主要原因是供应链为扩建所做的生产，并说如果没有减排措施，数字会是现在的五倍。[报道](https://www.esgdive.com/news/googles-emissions-continue-to-climb-due-to-ai-buildout/824373/) 效率提高与排放增加，两件事同时发生在同一家公司里。

**错误的推算会流传很久。** 2019 年有论文估算，训练一个语言模型并寻找最佳结构，排放相当于五辆汽车的一生。后来谷歌的研究者指出，那次实验实际使用的是小得多的模型，还使用了更省电的机器，真实排放约为估算的八十八分之一。更正以后，原来的说法仍然常被引用。

**谁来付账？** 数据中心集中在少数地方。当地要修电网，冷却可能用掉许多淡水，好处却由全世界分享。该由谁承担费用，在爱尔兰、美国和许多别的地方都有争论。欧盟已经要求较大的数据中心每年报告用电和用水。

## 未知的边界

- **效率还能不能追上需求？** 上一个十年追上了，这一次目前没有。下一个十年要看新用法增长得多快。
- **训练和使用各占多少？** 谷歌估计，2019 到 2021 年，它的机器学习用电大约五分之三用在回答问题。现在的比例很少有公司公布。
- **制造设备的排放有多少？** 芯片和服务器在出厂以前已经排放了许多。电越干净，这一部分的比重越大，但详细数据不多。
- **人工智能能不能帮别的行业省下更多？** 它可以改进电网调度和材料设计。节省了多少，目前多半来自个别例子，还缺少可靠的总数。

## 跨域连接

- **[[gpu-and-parallel-computing|GPU 与并行计算]]**：为什么人工智能芯片这样热？这篇解释它怎样让几千个小单元同时工作。搬运数据常常比计算本身更费电，所以工程师想尽办法把存储器放到离芯片更近的地方。明白了这一点，就能看懂新芯片的广告里哪些数字与省电有关。
- **[[neuromorphic-and-beyond-cmos-computing|类脑与后 CMOS 计算]]**：人的大脑只用大约 20 瓦，比一个灯泡还省。有人想模仿它，让计算和记忆在同一个地方完成。这篇介绍这些芯片做到了什么，也说明它们为什么还没有取代普通芯片。
- **[[energy-transition-engineering|能源转型工程]]**：风和太阳不会按人的需要出现，数据中心却希望二十四小时有电。怎样储存，怎样让一部分用户在紧张时少用，是这篇讨论的问题。可以推迟的计算任务，也许能帮电网一点忙。
- **[[climate-economics-carbon-pricing|气候经济学与碳定价]]**：提问的人看不到排放，也不为它付钱。经济学家主张给排放定一个价格，让它出现在每一张账单里。读过这篇，可以想一想：如果每次提问都标出用电和排放，人们的习惯会不会改变？
- **[[carbon-budgets-and-net-zero|碳预算与净零]]**：要控制升温，人类还能排放的二氧化碳有一个总数。用这个总数来看，每次提问省了多少并不够，还要看所有提问加起来是多少。这个道理也适用于汽车、空调和飞机。

## 参考文献

- CSO Ireland. _[Data Centres Metered Electricity Consumption 2025](https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2025/keyfindings/)._ 2026-07-07.
- IEA. _Energy and AI._ 2025 年 4 月；_[Key Questions on Energy and AI](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary)._ 2026 年 4 月。
- Lawrence Berkeley National Laboratory. _[United States Data Center Energy Usage Report: 2025 Update](https://eta-publications.lbl.gov/bibcite/reference/36976)._ 2026 年 6 月。
- Elsworth, C. et al. _Measuring the environmental impact of delivering AI at Google Scale._ arXiv:2508.15734, 2025.（公司自报）
- Oviedo, F. et al. _Energy Use of AI Inference, Efficiency Pathways, and Test-Time Scaling._ arXiv:2509.20241, 2025.
- Masanet, E. et al. _Recalibrating Global Data Center Energy-Use Estimates._ Science 367, 984–986 (2020). DOI: 10.1126/science.aba3758.
- Lannelongue, L., Grealey, J. & Inouye, M. _Green Algorithms: Quantifying the Carbon Footprint of Computation._ Advanced Science 8, 2100707 (2021). DOI: 10.1002/advs.202100707.
- Strubell, E., Ganesh, A. & McCallum, A. _Energy and Policy Considerations for Deep Learning in NLP._ ACL 2019. DOI: 10.18653/v1/P19-1355.
- Patterson, D. et al. _Carbon Emissions and Large Neural Network Training._ arXiv:2104.10350, 2021.
- Hernandez, D. & Brown, T. _Measuring the Algorithmic Efficiency of Neural Networks._ arXiv:2005.04305, 2020.

## 延伸阅读

- Luccioni, S. et al. _Power Hungry Processing: Watts Driving the Cost of AI Deployment?_ ACM FAccT 2024. arXiv:2311.16863.
- Schwartz, R. et al. _Green AI._ Communications of the ACM 63(12), 54–63 (2020). DOI: 10.1145/3381831.
- de Vries, A. _The Growing Energy Footprint of Artificial Intelligence._ Joule 7, 2191–2194 (2023). DOI: 10.1016/j.joule.2023.09.004.
