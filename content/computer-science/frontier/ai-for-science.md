---
title: AI 驱动的科学发现：从蛋白质到天气再到数学
title_en: AI for Science — Machine Learning as an Instrument of Discovery
summary: "机器学习已经能预测蛋白质的形状和十天后的天气，也参与证明了悬置百年的猜想。本文从四个领域看它擅长什么，又为什么仍然需要实验来核对。"
status: published
updated: 2026-12-26
category: 人工智能
horizon: 2020s
order: 10
tags:
  - AI4Science
  - AlphaFold
  - 图神经网络
  - 科学发现
  - 可复现性
researchers:
  - John Jumper 与 Demis Hassabis（Google DeepMind，AlphaFold）
  - Remi Lam 等（Google DeepMind，GraphCast）
  - Amil Merchant 与 Ekin Dogus Cubuk（Google DeepMind，GNoME）
  - Trieu Trinh 与 Thang Luong（Google DeepMind，AlphaGeometry）
  - Gerbrand Ceder（UC Berkeley / LBNL，A-Lab）
institutions:
  - Google DeepMind
  - 欧洲中期天气预报中心（ECMWF）
  - 劳伦斯伯克利国家实验室（LBNL）
  - Materials Project
related:
  - large-language-models
  - protein-design-revolution
  - computational-materials-design
---

# AI 驱动的科学发现：从蛋白质到天气再到数学

2024 年 10 月，诺贝尔化学奖的一半授予德米斯·哈萨比斯和约翰·江珀。他们带领团队做出 AlphaFold，一个能根据氨基酸序列预测蛋白质形状的机器学习系统。

过去，弄清一种蛋白质的形状，往往要在实验室里花几个月甚至几年。现在，研究者可以先在电脑上得到一个预测，再决定要不要做实验。

类似的事情也发生在天气预报、材料和数学里。人们把它们合称为 **AI for Science**。它们有什么共同点？又在哪些地方还不能让人放心？

## 两种预报天气的办法

先看天气，因为两种办法的差别在这里最清楚。

传统的数值预报从物理定律出发。把大气分成许多小格子，给每个格子填上现在的温度、气压和风，再按流体力学方程一步步往后算。格子越细，结果越准，需要的计算也越多，通常要用超级计算机运行几个小时。

GraphCast 走的是另一条路。它不解方程，而是看过大约四十年的历史天气资料，从中学习一种对应关系：给出现在和六小时以前的天气，六小时以后大概会怎样。把答案再放回去，又得到下一个六小时。这样重复四十次，就是十天：

$$40\times6\ \text{小时}=240\ \text{小时}=10\ \text{天}$$

学习的过程很费计算，可是学会以后，预报一次只要不到一分钟。2023 年的论文比较了 1380 个项目，GraphCast 在其中九成比欧洲中期天气预报中心的主力预报更准。

不过它离不开传统的办法。“现在的天气”从哪里来？要靠卫星、气球和地面站的观测，再用物理模型整理成一张完整的图。四十年的历史资料也是这样得到的。所以欧洲中心在 2025 年把自己的人工智能预报 AIFS 投入业务时，让它与原来的物理模型同时运行，供用户比较。

还有一个担心。从过去学来的规律，遇到过去没有出现过的极端天气，还管用吗？平均成绩很好，也不能代替对台风和热浪的单独检查。

## 蛋白质：猜得准，也要说出有多大把握

蛋白质是一条长链，会自己折叠成特定的形状。形状决定它能做什么。

几十年来，实验室积累了十多万种已知的蛋白质结构，都收在公开的数据库里。AlphaFold 从中学习序列与形状的关系。在 2020 年的一次公开比赛里，它对许多蛋白质的预测已经接近实验测量的精度。随后公布的数据库包含两亿多个预测结构。2024 年的 AlphaFold 3 又能预测蛋白质与 DNA、药物小分子等结合在一起的样子。

它给出的每一段结构都附有把握的大小。有的部分把握很高，有的部分很低，低的地方可能本来就没有固定的形状。使用的人必须看这项数字。一个漂亮的三维图，如果关键位置的把握很低，就只能当作猜测。

它也没有回答另一个问题：蛋白质在细胞里是怎样一步步折起来的。知道终点，不等于知道路线。

## 材料：算出来的，不一定做得出来

2023 年，谷歌的 GNoME 系统预测了 220 万种新晶体，并认为其中约 38 万种是稳定的。这个数字很惊人，可是“稳定”在这里有特定的意思：按计算，它不会自动分解成别的物质。能不能在实验室里做出来，做出来有没有用，都是以后的问题。2024 年，就有材料学家检查了一部分结果，认为许多结构并不新颖，或者很难有用处。

同一年，伯克利的自动实验室 A-Lab 报告说，机器人在 17 天里做出了四十种左右的目标材料。后来的经过很有教育意义：

- 2024 年，另一组研究者逐个检查数据，认为自动分析把一些已知的材料误认成了新材料。
- 2026 年 1 月，原作者发表更正。他们说明，文中的“新”是指对这套系统来说是新的，对科学界不一定是新的。人工重新检查以后，40 种报告成功的材料里，36 种得到确认，4 种只靠现有数据不能断定。

混合、加热、测量，这些步骤已经可以交给机器。判断得到的究竟是什么，目前仍然更难自动完成。

## 数学：答案可以逐步检查

数学有一个别的科学没有的优点：证明写得足够细，就能由程序逐步检查，不需要做实验。

2024 年 7 月，DeepMind 的两个系统解出了当年国际数学奥林匹克六道题中的四道，相当于银牌的成绩。2026 年，变化突然加快。9 月，OpenAI 公布了纳维—斯托克斯问题的证明；11 月，数学家阿尔波格与模型 Claude 合作，公布了黎曼猜想的证明，并通过了独立的机器核对。它们都还在等待同行评审，也还没有人能够完全读懂。[[machine-checked-millennium-proofs|机器核对过的证明，人还没有读懂]]讲了这段经过。

计算机还能寻找更省力的算法。两个 $4\times5$ 和 $5\times5$ 的数表相乘，结果有 20 个数，按普通办法，每个数要做 5 次乘法，一共 100 次。2022 年，AlphaTensor 找到一种只用 76 次乘法的办法。[研究团队公布的 76 步原图](https://deepmind.google/blog/discovering-novel-algorithms-with-alphatensor/) 任何人都可以把式子展开，检查结果对不对。至于在真实的电脑上能快多少，还要另外测量，因为加法和读写数据也要花时间。

## 放在一起看

| 领域   | 代表系统        | 学习的材料             | 怎样核对               |
| ------ | --------------- | ---------------------- | ---------------------- |
| 天气   | GraphCast、AIFS | 约四十年的历史天气资料 | 等几天，与实际天气比较 |
| 蛋白质 | AlphaFold 2、3  | 公开的实验结构         | 做实验测定结构         |
| 材料   | GNoME、A-Lab    | 大量计算结果           | 合成出来，再测量       |
| 数学   | AlphaProof 等   | 数学文本与形式化证明   | 由程序逐步检查         |

从表里可以看出两件事。

第一，这些系统最擅长**缩小范围**。候选的蛋白质、材料或证明路线多得数不清，它们能很快挑出最值得试的一小部分。最后一步仍要靠观测、实验或严格的检查。

第二，成功都出现在资料丰富的领域。天气有几十年的记录，蛋白质有大家共同建立的数据库。许多学科没有这样的积累，失败的实验往往也没有人发表，机器就无从学起。

## 谁能使用，谁能检查

做这些研究需要大量计算设备，所以重要成果多数来自少数几家公司。别人能不能检查和使用，就成了问题。

2024 年 5 月，AlphaFold 3 的论文发表时没有公开程序，只提供一个限制次数的网站。许多科学家联名抗议，因为别人无法重复论文中的结果。半年以后，公司公开了程序，模型的参数则要申请，并且只能用于非商业研究。

到了 2026 年，数学也遇到同样的情况。证明可以公开检查，产生证明的模型却留在公司内部。外人知道答案是对的，却不知道它试过多少次，也很难自己再做一遍。

## 未知的边界

- **没见过的情况能不能应付？** 气候正在变化，将来的极端天气可能超出历史记录。从过去学习的模型能预报到什么程度，还需要逐个事件检查。
- **候选里有多少最后有用？** 从预测的分子到真正的药物，从算出的晶体到能生产的材料，中间会淘汰多少，目前还没有完整的统计。
- **人能不能从中学到新的道理？** 预测很准的模型，常常说不清理由。科学家正在尝试从模型里找出它依据的规律，[[ai-interpretability|人工智能可解释性]]介绍了这方面的办法。

## 跨域连接

- **[[蛋白质折叠|蛋白质折叠]]**：AlphaFold 预测的是折好以后的样子。蛋白质怎样在很短的时间里自己找到这个形状，这篇从分子之间的作用力讲起，可以看出还有哪些问题没有解决。有些病与折叠出错有关，只知道正确的形状，还不足以说明错误怎样发生。
- **[[climate-modeling|气候建模]]**：预报下星期的天气，和估计五十年后的气候，是两类问题。后者要面对历史上没有出现过的条件，所以仍然主要依靠物理方程。正因为没有答案可以核对，研究者会比较许多个模型，看它们在哪里一致，在哪里分歧。
- **[[computational-materials-design|计算材料设计]]**：计算怎样判断一种晶体是否稳定？读过这篇，就能明白“稳定”“能合成”和“有用”为什么是三道不同的关。例如一种材料算出来很稳定，却可能需要几千度的高温才能合成，也就很难大量生产。
- **[[formal-verification|形式化验证]]**：找到一个证明很难，检查它却可以交给程序。这种不对称使数学特别适合让机器放手去试，错了也会被发现。天气和药物就没有这样的裁判，猜错了，往往要等到现实中出了问题才知道。
- **[[philosophy-of-science|科学哲学]]**：一个模型预测得很准，却说不出原因，算不算让我们更了解自然？哲学家早就争论过，科学的目的究竟是预测，还是解释。开普勒算准了行星的轨道，几十年后牛顿才说明原因，两件事都很重要。

## 参考文献

- Abramson, J. et al. _Accurate Structure Prediction of Biomolecular Interactions with AlphaFold 3._ Nature 630, 493–500 (2024). DOI: 10.1038/s41586-024-07487-w.
- Lam, R. et al. _Learning Skillful Medium-Range Global Weather Forecasting._ Science 382, 1416–1421 (2023). DOI: 10.1126/science.adi2336.（GraphCast）
- Merchant, A. et al. _Scaling Deep Learning for Materials Discovery._ Nature 624, 80–85 (2023). DOI: 10.1038/s41586-023-06735-9.（GNoME）
- Trinh, T. H., Wu, Y., Le, Q. V., He, H. & Luong, T. _Solving Olympiad Geometry Without Human Demonstrations._ Nature 625, 476–482 (2024). DOI: 10.1038/s41586-023-06747-5.（AlphaGeometry）
- Szymanski, N. J. et al. _An Autonomous Laboratory for the Accelerated Synthesis of Novel Materials._ Nature 624, 86–91 (2023). DOI: 10.1038/s41586-023-06734-w.（A-Lab）
- Szymanski, N. J. et al. _Author Correction: An autonomous laboratory for the accelerated synthesis of inorganic materials._ Nature 650, E1 (2026). DOI: 10.1038/s41586-025-09992-y. 2026-01-19.
- Leeman, J. et al. _Challenges in High-Throughput Inorganic Materials Prediction and Autonomous Synthesis._ PRX Energy 3, 011002 (2024). DOI: 10.1103/PRXEnergy.3.011002.

## 延伸阅读

- Jumper, J. et al. _Highly Accurate Protein Structure Prediction with AlphaFold._ Nature 596, 583–589 (2021). DOI: 10.1038/s41586-021-03819-2.
- Romera-Paredes, B. et al. _Mathematical Discoveries from Program Search with Large Language Models._ Nature 625, 468–475 (2023).（FunSearch）
- Degrave, J. et al. _Magnetic Control of Tokamak Plasmas Through Deep Reinforcement Learning._ Nature 602, 414–419 (2022).
- ECMWF. “ECMWF’s AI forecasts become operational.” 25 February 2025. AIFS Single 与 IFS 并列业务运行。
- ECMWF. “ECMWF’s ensemble AI forecasts become operational.” 1 July 2025. AIFS ENS 投入业务。
- Google DeepMind. AlphaFold 3 inference code v3.0.0 and Model Parameters Terms of Use. GitHub, 11 November 2024. 代码 CC-BY-NC-SA 4.0；权重须直接申请，非商业、禁止再分发。
- Nature. _AI protein-prediction tool AlphaFold3 is now more open._ Nature 635, 531–532 (2024). DOI: 10.1038/d41586-024-03708-4. 11 月 14 日更正：并非开源。
