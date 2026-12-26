---
summary: "2022 年，激光第一次让一粒燃料放出的聚变能量超过射入的激光能量，到 2026 年底累计做到了十二次。可是产生激光要用多得多的电，全世界还没有一座聚变装置向电网送过电。"
title: 受控核聚变的"点火"时代
title_en: The Ignition Era — Controlled Fusion Crosses the Energy Threshold
status: published
updated: 2026-12-26
category: 聚变能源
horizon: 2020s
order: 3
tags:
  - 核聚变
  - 惯性约束聚变
  - 磁约束聚变
  - NIF点火
  - 托卡马克
  - 私营聚变
researchers:
  - Omar Hurricane（劳伦斯利弗莫尔国家实验室）
  - Commonwealth Fusion Systems
  - Helion Energy
institutions:
  - 美国国家点火装置（NIF / LLNL）
  - Commonwealth Fusion Systems（SPARC 托卡马克）
  - Helion Energy（Orion 装置）
  - ITER（国际热核实验反应堆）
related:
  - muon-g2-self-correction
---

# 受控核聚变的"点火"时代

2022 年 12 月 5 日凌晨，美国加利福尼亚州的一间实验室里，192 束激光同时射进一个铅笔橡皮头大小的金属筒。筒里悬着一颗直径约 2 毫米的小球，装着氢的两种同位素。几十亿分之一秒以后，小球放出 3.15 兆焦的能量，而激光送进去的是 2.05 兆焦。[1]

这是人类第一次在实验室里，让聚变放出的能量超过打在燃料上的能量。

3.15 兆焦有多少？不到 1 度电，大约够烧开六壶水，每壶 1.5 升。而每打一次，给激光供电的设备要先储存约 400 兆焦的电能。[2]

这两组数字放在一起，正好说明聚变研究走到了哪里：物理上的一个难关过去了，发电还有很长的路。

## 太阳里发生的事

原子核都带正电，靠近时互相排斥。如果它们撞得足够猛，近到某个距离，另一种更强的力就会把它们拉在一起，合成更重的核，同时放出能量。这就是**核聚变**，太阳靠它发光。

地面上最容易实现的是**氘**和**氚**的聚变。它们都是氢的同位素，核里分别多出一个和两个中子。一个氘核和一个氚核合成一个氦核，放出一个高速的中子。1 克这样的燃料全部反应，放出的能量约为 3400 亿焦耳，相当于十一二吨标准煤。

2023 年，英国的 JET 装置做最后一轮实验时，只用 0.2 毫克燃料就放出了 69 兆焦，持续约 5 秒。[3] 用上面的数字核对一下，$0.2$ 毫克乘以每克 3400 亿焦耳，正好约 68 兆焦。

难处在于让原子核撞得足够猛。燃料要加热到一亿摄氏度以上，变成电子和原子核分开的**等离子体**。它还要足够密，并且保持足够长的时间，否则热量散失得太快。温度、密度和保持时间三者相乘，必须超过一个数值。没有哪种容器能直接装一亿度的东西，于是有了两条路。

## 第一条路：瞬间压紧

美国国家点火装置（简称 NIF）用激光。激光并不直接打在小球上，它先加热金属筒的内壁，内壁发出 X 射线。X 射线把小球的外壳烧掉，外壳向外飞散，反推着里面的燃料向内压缩，就像火箭喷气。燃料在极短的时间里变得非常密、非常热，还没来得及散开就已经反应。

真正关键的一步叫**自加热**。聚变产生的氦核留在燃料里，把周围也加热，引起更多的聚变，像火柴点着一堆柴。这就是“点火”一词的来历。

此后实验重复了许多次，产量高低不一：

| 日期                | 激光能量   | 聚变能量         | 放大倍数 |
| ------------------- | ---------- | ---------------- | -------- |
| 2022 年 12 月 5 日  | 2.05 兆焦  | 3.15 兆焦        | 约 1.5   |
| 2025 年 2 月 23 日  | 2.05 兆焦  | 5.0 兆焦         | 2.44     |
| 2025 年 4 月 7 日   | 2.08 兆焦  | 8.6 兆焦（最高） | 4.13     |
| 2026 年 6 月 20 日  | 公告未列出 | 7.9 兆焦         | 约 3.8   |
| 2026 年 10 月 18 日 | 公告未列出 | 2.2 兆焦         | 略大于 1 |

最后一次是第 12 次点火。[1] 从表中可以看到，结果并不是一次比一次高。小球上极细小的瑕疵，或者激光有一点不均匀，都会影响压缩。

## 离发电差在哪里

“放大倍数”只比较聚变能量和到达目标的激光能量。要算整座装置的账，还得把制造激光的电也算进去。

以最高的 8.6 兆焦计算，除以每次储存的约 400 兆焦电能，得到大约 2%。也就是说，花出 100 份电，只得到 2 份热，这些热还没有变成电。

NIF 用的是上世纪设计的闪光灯和玻璃激光器，效率很低，每次发射以后要等玻璃冷却，一天通常只能打一两次。它的主要任务是研究核武器在不做核试验的情况下是否可靠，并不是为发电建造的。

想象一座百万千瓦的电站。假如每次仍放出 8.6 兆焦，其中四成变成电，那么每秒要打将近 300 次，这还没有扣除激光自己用的电。所以用激光发电，需要把每次的产量提高许多倍，把激光的效率从不到 1% 提高到一成以上，还要让一颗精密的小球便宜到几美元，并且每秒连续送入许多颗。这些事都有人在研究，还没有一项在真实装置上全部完成。

## 第二条路：用磁场长时间约束

带电的粒子在磁场里会绕着磁力线转圈，不容易跑到旁边去。用磁场做成一个看不见的笼子，就可以让等离子体悬在容器中间，慢慢烧。

最常见的形状叫**托卡马克**，像一只空心的面包圈。磁场一部分来自外面的线圈，一部分来自等离子体自己的电流。

最大的托卡马克是正在法国建造的 ITER，由中国、欧盟、印度、日本、韩国、俄罗斯和美国合作。它的目标是用 50 兆瓦的加热功率，得到 500 兆瓦的聚变功率，也就是十倍。[4] 这个比例同样没有计算磁体、制冷和其他设备的用电，ITER 本身也不发电。

工程一再推迟。2024 年公布的计划是，2034 年开始研究运行，2036 年达到完整的磁场，2039 年才使用氘和氚。[4] 不过组装的速度近来在加快。2026 年 7 月，九个巨大的真空室部件已有六个放进基坑，比计划提前将近半年，最后一个预计在 2027 年就位。[5]

另一种形状叫**仿星器**。它的线圈扭成复杂的曲线，不需要等离子体自带电流，更容易长时间稳定运行，缺点是设计和制造困难。德国的 W7-X 在 2025 年 5 月让温度、密度和保持时间的乘积维持在很高的水平，长达 43 秒，在长时间运行里达到了最好的一批成绩。[6] 法国的 WEST 托卡马克在 2025 年 2 月把等离子体保持了 22 分钟以上。[7] 它们用的都是普通的氢或氘，目的是研究怎样长久地维持，没有产生多少聚变能量。

## 更强的磁铁，更小的机器

磁场越强，笼子越紧，机器就可以做得越小。ITER 设计时能用的超导材料，磁场强度有限，只好造得很大。后来出现了一种高温超导带材，能承受更强的磁场。

美国的联邦聚变系统公司（CFS）从麻省理工学院分出来，用这种带材建造一台较小的托卡马克，叫 SPARC，目标是让聚变能量超过加热所用的能量。2026 年 7 月，公司宣布又融资 10 亿美元，累计达到 40 亿美元，并说机器正在做最后的组装。[8] 据媒体报道，公司预计在 2027 年达到这个目标。[9] 公司还打算在弗吉尼亚州建一座净输出 400 兆瓦的电站，2030 年代初向电网供电。

中国在合肥建造的 BEST 装置，也预计在 2027 年底完工，目标是在 2030 年前后用聚变演示发电。[10]

另一家美国公司 Helion 的办法很不一样。它让两团等离子体高速相撞，再用磁场压紧，希望直接从磁场的变化里取出电，省去烧水推动汽轮机的过程。2026 年 2 月，公司宣布它的第七台样机达到 1.5 亿摄氏度，并看到了氘和氚的聚变。[11] 它已经与微软签下供电合同，最早从 2028 年开始。到 2026 年底，本文没有查到它产生净电力的公开证据。

公司宣布的日期是目标。这个领域过去几十年许下的日期，大多没有兑现。判断进展时，可以看它有没有公开测量数据，有没有请外面的人检查。

## 点着以后还有难题

**氚从哪里来？** 氘可以从海水里提取，非常丰富。氚却带有放射性，大约每 12 年减少一半，自然界里几乎没有。一座聚变功率 100 万千瓦的装置全年运行，要用掉约 56 公斤氚。现在的氚主要来自少数重水反应堆，产量远远不够。

办法是让聚变自己生产。每次反应放出一个中子，用它撞击锂，可以得到新的氚。每消耗一个氚，至少要造出一个多一点，才能弥补途中的损失。计算表明做得到，可是还没有在任何装置上完整地验证过。

**材料能撑多久？** 聚变放出的中子能量很高，又不受磁场约束，会直接打进容器的内壁，把金属原子撞离原位，使材料变脆、膨胀，有的还会变成放射性物质。目前没有一台装置能产生足够多的这种中子，长期测试材料。

**价钱怎么样？** 太阳能、风能和电池这些年已经便宜了很多。聚变电站即使技术上成功，也要在价格上与它们相比。它的优点是不受天气影响，占地较少，燃料充足，也不会像裂变堆那样出现失控的链式反应：一旦条件变差，反应马上停止。

## 未知的边界

- **SPARC 和 ITER 能不能达到目标？** 燃料大量自加热以后，等离子体会怎样表现，只在 NIF 的瞬间压缩里见过，在磁场约束的装置里还没有。
- **怎样避免突然熄灭？** 托卡马克里的等离子体有时会在千分之几秒内失去控制，把热量和电磁力打在容器上。大机器承受不起太多次。
- **氚的循环能不能真正闭合？** 从生产、收集到重新送入，每一步都会损失一点，要在运行的电站上才能检验。
- **第一度聚变电会在什么时候出现？** 各家公司的目标从 2028 年到 2030 年代不等，政府的大型计划更晚。没有人能给出可靠的日期。

## 跨域连接

- **[[plasma-physics|等离子体物理]]**：闪电、霓虹灯和太阳表面都有等离子体。这篇讲带电粒子怎样绕着磁力线运动，又怎样集体摆动，由此可以明白，把它关在磁场里为什么那么难。托卡马克和仿星器的不同形状，也是为了对付这些摆动。
- **[[laws-of-thermodynamics|热力学定律]]**：聚变先产生热，热变成电时总有一部分要散失。估算一座电站到底能输出多少，必须计算这一步，这也是“放大倍数大于 1”还不够用的原因。
- **[[nuclear-fission|核裂变]]**：今天的核电站靠重原子核分裂放出能量。两者都利用原子核的能量，燃料、废物和事故的方式却大不相同，对照着读更容易分清。
- **[[nuclear-deterrence-strategy|核威慑战略]]**：NIF 的经费主要来自核武器的维护计划。停止核试验以后，美国需要别的办法确认武器仍然可靠。这篇讲各国为什么保留核武器，可以帮助理解这台激光器为什么存在。
- **[[climate-economics-carbon-pricing|气候经济学与碳定价]]**：减少碳排放的主要行动要在未来二三十年完成，聚变很可能赶不上最早的阶段。这篇讨论怎样比较不同办法的成本，可以用来思考聚变值得投入多少。
- **[[energy-storage|储能]]**：NIF 每次发射前，要先把电慢慢存进巨大的电容器，再在瞬间放出来。电网也需要储存多余的风电和太阳能。这篇比较各种储存电能的办法，也有助于判断将来聚变电站会遇到怎样的竞争对手。

## 参考文献

1. Lawrence Livermore National Laboratory. [_Achieving Fusion Ignition_](https://lmf.llnl.gov/science/achieving-fusion-ignition). 逐次点火记录，包括 2026 年 10 月 18 日第 12 次。
2. Lawrence Livermore National Laboratory. [_NIF Power Conditioning System_](https://lmf.llnl.gov/about/how-nif-works/power-conditioning-system). 每次发射储存约 400 兆焦电能。
3. UK Atomic Energy Authority. [_Fusion research facility JET’s final tritium experiments yield new energy record_](https://www.ukaea.org/news/fusion-research-facility-jets-final-tritium-experiments-yield-new-energy-record/). 2024。
4. ITER Organization. [_Baseline press conference summary_](https://iter.org/sites/default/files/media/2024-07/baseline_press_conference_summary_july-2024_b.pdf). 2024 年 7 月。
5. ITER Organization. [_Two-thirds of ITER tokamak core now in place_](https://www.iter.org/sites/default/files/media/2026-07/2026-07_pr_two-thirds-of-tokamak-core-in-place_0.pdf). 2026 年 7 月 29 日。
6. Max Planck Institute for Plasma Physics. [_Wendelstein 7-X sets new performance records in fusion research_](https://www.ipp.mpg.de/5532945/w7x). 2025 年 6 月；更新中补充了 JET 的相近成绩。
7. CEA. [_Nuclear fusion: WEST beats the world record for plasma duration_](https://www.cea.fr/english/Pages/News/nuclear-fusion-west-beats-the-world-record-for-plasma-duration.aspx). 2025 年 2 月。
8. Commonwealth Fusion Systems. [_Commonwealth Fusion Systems Raises Another $1 Billion_](https://cfs.energy/news-and-media/commonwealth-fusion-systems-raises-another-1-billion-bringing-total-capital-raised-to-4-billion/). 公司公告，2026 年 7 月 30 日。
9. De Chant, T. [_Fusion power darling Commonwealth Fusion Systems raises another $1B_](https://techcrunch.com/2026/07/30/fusion-power-darling-commonwealth-fusion-systems-raises-another-1b/). TechCrunch, 2026 年 7 月 30 日。
10. Nuclear Engineering International. [_BEST tokamak moves toward 2030 goal_](https://www.neimagazine.com/news/best-tokamak-moves-toward-2030-goal). 2026 年 8 月 3 日。
11. Helion Energy. [_Helion Achieves New Industry-First Fusion Energy Milestones_](https://www.helionenergy.com/newsroom/helion-achieves-new-fusion-energy-milestones). 公司公告，2026 年 2 月 13 日。
12. Abu-Shawareb, H. et al. [_Achievement of Target Gain Larger than Unity in an Inertial Fusion Experiment_](https://doi.org/10.1103/PhysRevLett.132.065102). Phys. Rev. Lett. 132, 065102 (2024). DOI: 10.1103/PhysRevLett.132.065102.
