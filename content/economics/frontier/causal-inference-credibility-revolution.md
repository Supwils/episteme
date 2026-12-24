---
summary: "两件事一起变化，怎么知道是谁引起了谁？可信性革命的办法是寻找接近随机的变化，或者直接随机分组。它使结论更可靠，但容易研究的问题未必最重要，结果能否推广到别处也仍有争论。"
title: 因果推断与"可信性革命"
title_en: Causal Inference and the Credibility Revolution
status: published
updated: 2026-06-12
category: 实证经济学方法
horizon: 2020s
order: 1
tags:
  - 因果推断
  - 自然实验
  - 随机对照实验
  - 可信性革命
  - 发展经济学
researchers:
  - David Card（加州大学伯克利分校）
  - Joshua Angrist（麻省理工学院）
  - Guido Imbens（斯坦福大学）
  - Esther Duflo（苏黎世大学 / 麻省理工学院）
  - Abhijit Banerjee（苏黎世大学 / 麻省理工学院）
  - Michael Kremer（芝加哥大学）
institutions:
  - J-PAL（贫困行动实验室）
  - NBER（美国国家经济研究局）
  - 麻省理工学院经济学系
related:
  - market-design-frontier
  - ai-labor-market
---

# 因果推断与"可信性革命"

最低工资提高以后，会不会有人失业？多读一年书，能多挣多少钱？这类问题问的都是因果：改变一件事，另一件事会怎样变化。经济学家很难像物理学家那样做实验，只能从现实数据里寻找答案，而现实数据常常会误导人。

最近几十年，经济学家逐渐发展出一套更可靠的办法。2021年10月，诺贝尔经济学奖颁给了其中三位：大卫·卡德（David Card）获得一半奖金，理由是他对劳动经济学的实证贡献；乔舒亚·安格里斯特（Joshua Angrist）和吉多·因本斯（Guido Imbens）分享另一半，理由是他们对分析因果关系的方法贡献。

这场变化常被称为**可信性革命（Credibility Revolution）**，名称来自安格里斯特与皮施克（Jörn-Steffen Pischke）2010年的文章。它没有提出新的经济理论，重点在于改变研究方式：先说明凭什么相信这是因果关系，再报告影响有多大。

## 破除误解：一起变化，不等于互为因果

许多人以为，经济学研究就是收集大量数据，用统计软件算出一个数字，例如“最低工资提高10%，就业减少百分之几”，再据此提出政策建议。

麻烦在于**选择偏误（selection bias）**。现实中的政策很少随机发生。经济状况较好、物价较高的地方，更可能提高最低工资；家境较好的孩子，更可能上大学；重视教育的家庭，更可能搬到好学校附近。如果直接比较提高和没有提高最低工资的地方，看到的差别既可能来自政策，也可能来自这些地方原来就不同。

研究者当然可以把收入、年龄等已知差别考虑进去，但总有一些差别没有数据，例如家长有多重视教育。样本再大，也不能自动消除这种偏差。早期许多研究没有充分处理这个问题，结论因此不够可靠。

可信性革命的思路是，寻找现实中**接近随机的变化**。如果一部分人受到政策影响，另一部分人没有，而且这种差别几乎出于偶然，就可以把两组人放在一起比较。

## 核心工具箱

### 自然实验与断点回归

最著名的例子与最低工资有关。简单的供求理论预测，工资被强制提高以后，雇主会少雇人。

1992年4月，美国新泽西州把最低工资从每小时4.25美元提高到5.05美元，相邻的宾夕法尼亚州没有改变。卡德与克鲁格（Alan Krueger）在提高前后，分别调查了两州的快餐店。他们先计算新泽西的就业变化，再减去宾夕法尼亚的变化。这样做，是为了排除两州共同受到的影响，例如经济衰退。这种办法叫**双重差分（DiD）**。

结果是，新泽西快餐店的就业**没有下降**，甚至略有增加（Card & Krueger, 1994）。这挑战了当时教科书中的预测，也引起长期争论。纽马克（David Neumark）和沃舍（William Wascher）改用工资单记录，得出就业下降的结论；卡德与克鲁格随后用官方就业数据重新检验，仍没有发现明显下降。一种可能的解释是，雇主对工资有一定的控制力，原来的工资被压得较低，适度提高最低工资不一定减少就业。但提高得太多，结果就可能不同。

卡德还研究过一次突然的移民。1980年，古巴政府允许民众从马里埃尔港离境，约12.5万人前往美国，其中许多人留在迈阿密，使当地劳动力在短期内增加约7%。卡德把迈阿密与其他几个城市比较，没有发现低技能工人的工资和就业明显恶化（Card, 1990）。后来的争论，下文还会谈到。

**断点回归**（RD）利用的是制度中的分界线。例如，考试580分可以进入重点学校，579分不能，而刚过线与差一点过线的学生，能力其实相差无几。比较他们以后的成绩，就能估计进入重点学校的作用。它的局限是，结论主要适用于分数线附近的学生，不能直接推到成绩很高或很低的人。

### 工具变量（IV）

有时找不到合适的对照组，但能找到一种外部因素，它会影响人们是否接受某项“处理”，却不会通过别的途径影响结果。这种因素叫工具变量。

安格里斯特用它研究服兵役对收入的影响。自愿参军的人与其他人本来就不同，直接比较收入并不可靠。越南战争期间，美国按出生日期抽签，决定谁先被征召。抽到靠前号码的人，参军的可能性较大，而号码是随机的。安格里斯特由此估计，对白人男性来说，服役使他们在1980年代初的年收入减少约15%（Angrist, 1990）。

因本斯与安格里斯特在1994年进一步说明，这种办法估计的究竟是谁受到的影响。有些人无论抽到什么号码都会参军，有些人无论如何都不会参军，抽签改变不了他们的选择。因此，结果只适用于**依从者（compliers）**，也就是因为抽到靠前号码才参军的人。这个平均影响称为局部平均处理效应（LATE）。明确这一点，可以避免把结论用到所有人身上（Imbens & Angrist, 1994）。

### 随机对照实验（RCT）

自然实验要等机会出现，随机对照实验则由研究者主动安排。随机选出一批村庄提供补贴，另一批暂时没有；或者随机选出一部分学生接受辅导。只要分组正确执行，样本又足够大，两组在开始时就大体相近，后来的差别便可以归因于这项措施。

班纳吉（Abhijit Banerjee）、迪弗洛（Esther Duflo）和克雷默（Michael Kremer）把这种办法大量用于发展中国家的贫困研究，内容涉及教育、卫生、小额贷款和农业。三人因此获得2019年诺贝尔经济学奖。班纳吉、迪弗洛与穆来纳森在2003年创办了贫困行动实验室（J-PAL），到2026年，它的网络已在120多个国家开展了2500多项评估。

## 谁在做、做到了哪一步

这几种方法各有适合的场合，也各有前提。

| 方法                       | 代表人物                | 适合的问题                 | 主要前提或限制                   |
| -------------------------- | ----------------------- | -------------------------- | -------------------------------- |
| 自然实验 + 双重差分（DiD） | Card、Duflo             | 一地实施政策，另一地没有   | 假设没有政策时，两地会同步变化   |
| 断点回归（RD）             | Angrist 等              | 有分数线、年龄线等明确界限 | 结论只适用于界限附近             |
| 工具变量（IV）             | Angrist、Imbens         | 人们自己选择是否参加       | 好的工具难找，结论只适用于依从者 |
| 随机对照实验（RCT）        | Banerjee、Duflo、Kremer | 可以由研究者分组的措施     | 费用较高，能否推广需另外检验     |

近年来，研究主要向三个方向推进。

**了解谁受益更多。** 平均效果可能掩盖很大的差别：一项培训对年轻人有用，对年长者可能没有用。阿西（Susan Athey）与因本斯等人用机器学习来寻找这种差别，同时避免因为反复尝试分组而得出虚假的结果（Athey & Imbens, 2016）。

**评估只发生一次的事件。** 如果只有一个地区实施了政策，就很难找到完全相似的对照。阿巴迪（Alberto Abadie）等人提出**合成控制法**，把几个没有实施政策的地区按不同权重组合起来，使它在政策实施前的走势与目标地区相近，再用它来推测“如果没有实施政策会怎样”。这种方法曾用来评估加利福尼亚州的控烟计划（Abadie, Diamond & Hainmueller, 2010）。

**改进双重差分。** 许多政策由各地先后实施。研究者发现，如果影响因地区和时间而不同，过去常用的统计办法可能把较早实施的地区错当成对照组，结果产生偏差。2021年前后，卡拉韦（Brantly Callaway）与圣安娜（Pedro Sant'Anna）等人提出了新的估计方法，并很快得到广泛使用。

## 争论在哪里？

第一个问题是**外部有效性（external validity）**，也就是结论能不能推广。一项在肯尼亚农村得到的结果，未必适用于孟加拉国的城市；由研究团队细心执行的小项目，交给政府大规模推行，也可能走样。迪顿（Angus Deaton）与卡特赖特（Nancy Cartwright）在2018年指出，随机分组并不能解决这个问题，要推广结论，还得了解它为什么有效。

第二个问题是，**可信的方法也会得出不同结果**。博尔哈斯（George Borjas）2017年重新分析马里埃尔移民潮，只观察没有读完高中的非西班牙裔男性，发现他们的工资明显下降。其他学者反驳说，这个群体的样本很小，而且调查在那几年恰好增加了低收入黑人男性的比例，工资下降可能来自样本构成的变化。争论至今没有完全结束。它说明，研究者选择比较谁、使用哪些数据，也会影响结论。

第三个问题与**理论的作用**有关。迪顿在2010年批评说，如果只问某个项目是否有效，不追问原因，积累再多结果也很难拼成完整的理解。支持者则认为，先得到可靠的事实，才能检验理论。现在许多研究会把两者结合起来。

第四个问题来自**政治**。最低工资和移民本身就是政治议题，人们容易只引用符合自己立场的研究。公开数据和代码、说明不同选择对结果的影响，可以减少这种问题，却不能完全避免。

## 还没有解决的问题

- **谁受益，谁受损？** 即使平均来看就业没有减少，某些年龄、地区或行业的人仍可能失去工作。要找出这些差别，需要更大的样本。
- **全国性政策怎样评估？** 如果一项政策同时覆盖所有人，就没有天然的对照组。分批推行可以提供比较机会，但谁先谁后又涉及公平。
- **长期效果怎样？** 许多实验只追踪几年，而教育和营养的作用可能要等孩子成年以后才能看清。
- **规模扩大以后会怎样？** 少数人接受培训，可能更容易找到工作；如果人人都接受同样的培训，工资和岗位也会改变。这类整个市场的连锁反应叫**一般均衡效应**，小规模实验往往观察不到。

### 新泽西的结果，是怎样算出来的？

卡德与克鲁格的[原始调查论文表 3](https://davidcard.berkeley.edu/papers/njmin-aer.pdf#page=9)给出了1992年前后两次调查的结果。这里的人数按“全职等值”计算，兼职员工算半个人。

新泽西平均每店从20.44人增加到21.03人，增加0.59人。宾夕法尼亚从23.33人减少到21.17人，减少2.16人。用新泽西的变化减去宾夕法尼亚的变化，即0.59减去−2.16，得到2.75。论文用没有四舍五入的数据计算，报告的是2.76，标准误为1.36。标准误表示估计的不确定程度，这里约为结果的一半，说明这个估计并不十分精确。

仔细看可以发现，2.75主要来自宾夕法尼亚的就业下降，新泽西自己只增加了0.59人。因此，结论很依赖一个假设：如果新泽西没有提高最低工资，它的就业也会像宾夕法尼亚那样下降。这叫平行趋势假设。只有政策前后各一次调查，无法直接证明它成立，这也是后来研究者继续争论的原因。

## 跨域连接

- **[[econometrics-foundations|计量经济学基础]]**：可信性革命改变了论证的顺序。研究者先要说明，数据中的变化为什么接近随机，再解释统计结果。代价是，有些重要问题找不到这样的变化，就较少有人研究。
- **[[clinical-trial-ethics|临床试验伦理]]**：随机对照实验来自医学，也带来了相同的伦理问题。参与者是否了解并同意？如果措施明显有效，对照组要等多久？这些问题在贫困社区尤其需要认真处理。
- **[[preregistration-registered-reports|预注册与注册报告]]**：分组再可靠，如果研究者试过许多分析办法，只报告最好看的一种，结论仍不可信。事先登记分析计划，可以减少这种选择。
- **[[philosophy-of-science|科学哲学]]**：经济学常这样定义因果：比较同一个人接受和没有接受某项措施时的两种结果。可是，我们永远只能看到其中一种，另一种必须推测。各种方法的差别，就在于用什么办法来推测。
- **[[foreign-aid-and-development|对外援助与发展]]**：小规模试点有效，不等于可以立即推广到全国。扩大以后，价格、人员质量和管理能力都可能改变，所以应当分阶段推行，并继续评估。

---

## 参考文献

- Card, D., & Krueger, A. B. (1994). Minimum Wages and Employment: A Case Study of the Fast-Food Industry in New Jersey and Pennsylvania. _American Economic Review_, 84(4), 772–793.
- Imbens, G. W., & Angrist, J. D. (1994). Identification and Estimation of Local Average Treatment Effects. _Econometrica_, 62(2), 467–475.
- Angrist, J. D., & Pischke, J.-S. (2009). _Mostly Harmless Econometrics: An Empiricist's Companion_. Princeton University Press.（可信性革命的实践教科书）
- Banerjee, A. V., & Duflo, E. (2011). _Poor Economics: A Radical Rethinking of the Way to Fight Global Poverty_. PublicAffairs.
- Deaton, A., & Cartwright, N. (2018). Understanding and Misunderstanding Randomized Controlled Trials. _Social Science & Medicine_, 210, 2–21.
- Athey, S., & Imbens, G. W. (2016). Recursive Partitioning for Heterogeneous Causal Effects. _Proceedings of the National Academy of Sciences_, 113(27), 7353–7360.
- Nobel Committee. (2021). _Scientific Background: Natural Experiments in the Social Sciences_. The Royal Swedish Academy of Sciences. [nobelprize.org]
- Angrist, J. D. (1990). Lifetime Earnings and the Vietnam Era Draft Lottery: Evidence from Social Security Administrative Records. _American Economic Review_, 80(3), 313–336.
- Card, D. (1990). The Impact of the Mariel Boatlift on the Miami Labor Market. _Industrial and Labor Relations Review_, 43(2), 245–257.
- Borjas, G. J. (2017). The Wage Impact of the Marielitos: A Reappraisal. _ILR Review_, 70(5), 1077–1110.
- Deaton, A. (2010). Instruments, Randomization, and Learning about Development. _Journal of Economic Literature_, 48(2), 424–455.
- Angrist, J. D., & Pischke, J.-S. (2010). The Credibility Revolution in Empirical Economics. _Journal of Economic Perspectives_, 24(2), 3–30.
- Abadie, A., Diamond, A., & Hainmueller, J. (2010). Synthetic Control Methods for Comparative Case Studies. _Journal of the American Statistical Association_, 105(490), 493–505.
- Callaway, B., & Sant'Anna, P. H. C. (2021). Difference-in-Differences with Multiple Time Periods. _Journal of Econometrics_, 225(2), 200–230.
