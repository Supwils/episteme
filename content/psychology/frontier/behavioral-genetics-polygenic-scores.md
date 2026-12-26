---
summary: "没有哪一个基因决定人的性格或学历。成千上万个微小的差异加在一起，才有一点预测的本领。这个分数怎样算出来，准不准，为什么不适合用来挑选孩子？"
title: 行为遗传学的基因组时代：多基因评分、人格与智力
title_en: "Behavioral Genetics in the Genomic Era: Polygenic Scores, Personality, and Intelligence"
status: published
updated: 2026-12-26
category: 行为遗传学
horizon: 2020s
order: 5
tags:
  - 行为遗传学
  - 多基因评分
  - 全基因组关联研究
  - 遗传力
  - 人格
researchers:
  - Robert Plomin（伦敦国王学院）
  - Kathryn Paige Harden（德克萨斯大学奥斯汀分校）
  - Danielle Posthuma（阿姆斯特丹自由大学）
  - Daniel Benjamin（加州大学洛杉矶分校）
institutions:
  - 伦敦国王学院双生子研究所
  - 德克萨斯大学奥斯汀分校 Developmental Behavior Genetics Lab
  - 阿姆斯特丹自由大学
  - Social Science Genetic Association Consortium（SSGAC）
related:
  - replication-crisis-open-science
---

# 行为遗传学的基因组时代：多基因评分、人格与智力

一家人吃饭，姐姐安静，弟弟一刻也停不下来。同一对父母，同一张餐桌，两个孩子怎么差这么多？

亲戚们会说，这个像爸爸，那个像外婆。这样的说法有没有道理？如果有，究竟是哪些基因在起作用？

四十年前，科学家只能回答前一个问题。现在，他们可以检查几百万人的 DNA，直接寻找后一个问题的答案。找到的东西，与大家原来想象的很不一样。

## 双胞胎告诉我们的事

同卵双胞胎的 DNA 几乎完全相同，异卵双胞胎平均有一半相同，与普通兄弟姐妹一样。两种双胞胎都在同一个家庭里、同一时间长大。

所以可以这样比较：如果某个特点在同卵双胞胎之间更相像，多出来的相像就很可能来自基因。

举一个例子。假设在某项测试里，同卵双胞胎分数的相关系数是 0.75，异卵双胞胎是 0.50。最简单的估算办法，是把两者的差乘以 2，因为他们的遗传相似程度正好相差一半：

$$2\times(0.75-0.50)=0.50$$

这个 0.50 叫**遗传力**。意思是，在这群人中间，分数的差别有一半左右与基因的差别有关。

2015 年，研究者汇总了五十年里 1400 多万对双胞胎的资料，涉及 17804 种特点，平均的遗传力是 49%。[Polderman 等的论文](https://doi.org/10.1038/ng.3285) 智力、性格和许多心理疾病，大多落在 30% 到 80% 之间。

## 遗传力最容易被误解的地方

遗传力 50%，是不是说一个人的性格一半由基因造成，一半由环境造成？

可以想象一个花盆。花长到 30 厘米高，需要种子，也需要水和阳光，没有办法说其中 15 厘米属于种子。遗传力说的是一群花之间的**差别**：同一块地里，有的高，有的矮，这些差别有多少与种子不同有关。

如果把种子撒在肥沃程度完全一样的地里，剩下的差别几乎都来自种子，遗传力就会很高。如果有的地肥，有的地干，差别里就多了环境的部分，遗传力随之下降。

所以，遗传力会随环境改变。在美国，有研究发现，贫困家庭孩子智力测验分数的遗传力比富裕家庭低。在西欧和澳大利亚，这种差别很小，或者看不到，也许是因为那里的教育和医疗比较平均[^gxe]。

遗传力高，也不表示无法改变。身高的遗传力约为 80%，可是一百年来，许多国家的人平均长高了十厘米以上，原因是吃得更好、生病更少。

## 从“有没有”到“哪几个”

人与人的 DNA 有几百万处常见的差别，多数只是一个字母不同，叫作 SNP。

2000 年代起，研究者用一个直接的办法：找来很多人，一处一处地比较，看哪些字母在上学时间更长的人里稍微多见一点。这叫**全基因组关联研究**。

一开始，大家希望找到几个关键的基因。结果一个也没有。每一处差别的作用都小得惊人，样本必须大到几十万人才能看见。

2018 年，110 万人的研究找到了 1200 多处与受教育年限有关的差别[^lee2018]。2022 年，样本增加到约 300 万人，找到了 3952 处[^okbay]。样本越大，找到的地方越多，每一处的作用也越小。

这种结构叫**多基因**：没有“学历基因”，只有一大片细沙，每粒沙的重量几乎可以忽略。

## 把细沙加起来

一粒沙没有用，把它们加起来，也许就能看出一点趋势。

算法很简单。每个人在每个位置上带有 0、1 或 2 份某个字母，乘以这个字母在大样本里的作用，再全部加起来，得到的总数就是**多基因评分**。

一个只有三处差别的小例子：某人在三个位置上分别带有 2、1、0 份，作用分别是 0.3、−0.2、0.5，那么总分是

$$2\times0.3+1\times(-0.2)+0\times0.5=0.4$$

真正的评分要加上几十万到一百万项。

它有多准？看它能解释人群中多少差别：

| 特点             | 评分能解释的差别      | 来源                    |
| ---------------- | --------------------- | ----------------------- |
| 身高             | 40%—45%（欧洲血统）   | 2022 年，540 万人       |
| 受教育年限       | 12%—16%               | 2022 年，约 300 万人    |
| 抑郁症的患病倾向 | 最多 5.8%（欧洲血统） | 2025 年，约 69 万名患者 |

12% 到 16% 是什么意思？可以这样看：把一大群人按评分从低到高排队，平均来说，后面的人上学时间更长。可是任意挑出两个人来比，按这个准确度估算，大约每五对里就有两对，评分高的那位反而上学更少。对一群人有一点用处，对一个人几乎说明不了什么。

## 是基因，还是家

2018 年，冰岛的研究者想出了一个巧妙的办法[^kong2018]。

父母各有两份基因，只把其中一份传给孩子。没有传下去的那一份，孩子的身体里根本没有。可是研究者发现，父母**没有传下去**的那些基因，也能预测孩子的受教育年限，力量大约是传下去的那部分的三成。

它怎么可能起作用？只能通过父母本身。带有这些基因的父母，也许读书更多，收入更高，为孩子营造了不同的家庭。这叫**遗传抚育**。

所以，评分里混进了家庭的影响。要把它去掉，一个好办法是比较亲兄弟姐妹。他们来自同一个家庭，谁得到哪一份基因全凭运气。

### 剩下一半，还是剩下三成

2022 年那项研究控制了父母的评分以后，教育评分的作用只剩下原来的 0.556 倍。新闻常说“还剩一半多”。

可是，如果问它还能解释多少差别，就要把这个数字平方：

$$0.556^2\approx0.309$$

也就是大约只剩三成。为什么要平方？因为“能解释的差别”用方差来计算，而方差与作用大小的平方成正比。[Okbay 等，2022 年论文，图 4](https://genepi.qimr.edu.au/contents/p/staff/Okbay%20et%20al.%2C%20Polygenic%20prediction%20of%20educational%20attainment.pdf#page=7)

少掉的七成也不能全部算作家庭教育。人们常常与学历相近的人结婚，不同地区的人又有不同的祖先和不同的学校，这些都会混进评分里。

2026 年发表的一项研究比较了英国、美国、瑞典和德国的 8115 名异卵双胞胎。评分的预测力里，有 10% 到 65% 来自这类混杂，各国、各年龄差别很大，还看不出规律。[论文](https://doi.org/10.1038/s41380-025-03342-0)

## 2026 年的新结果

**性格的情况不一样。** 2026 年 9 月，《自然》发表了迄今最大的性格研究，汇总 46 批资料，每种性格特点有 61 万到 114 万人。研究者考察外向、亲和、尽责、情绪稳定和开放五个方面，找到 1260 处有关的差别。常见的基因差别大约能解释性格差别的 5% 到 9%。

更有意思的是，在同一个家庭里比较时，这些作用几乎没有减少。性格评分受家庭环境混杂的影响，看来比学历评分小得多。[论文](https://doi.org/10.1038/s41586-026-10992-9)

**“消失的遗传力”找到了不少。** 很长时间里有一个谜：双胞胎研究说身高的遗传力约为 80%，用常见的 SNP 却只能找到一半。其余的去了哪里？

2026 年 1 月的一项研究读取了 34 万多人的完整基因组，包括许多罕见的差别。在 34 种特点上，平均找回了家系研究所估计遗传力的 88%，其中 20% 来自罕见的差别。[论文](https://doi.org/10.1038/s41586-025-09720-6) 这里统计的多数是身体特征和疾病。对学历一类的行为特点，家系研究的数字本身也可能偏高，两边还需要继续核对。

## 代价与争议

**换一群人就不准了。** 大部分资料来自欧洲血统的人。身高评分在他们中间能解释 40% 以上的差别，在其他血统的人里只有 10% 到 24%。如果医院直接使用，受益最多的又是已经受到最多关注的人群[^martin2019]。

**不能用来比较不同的族群。** 评分受祖先历史、取样和环境的影响。两个人群的平均分不同，并不能说明他们在能力上有遗传的差别。历史上，优生学曾经用“科学”的名义为歧视和强制绝育辩护，所以研究者在这一点上特别谨慎。

**怎样看待运气？** 心理学家佩奇·哈登（Paige Harden）在《基因彩票》中提出，抽到什么基因，与生在什么家庭一样，都是运气。承认这一点，社会更应当帮助抽得不好的人[^harden2021]。遗传学家库普（Graham Coop）和普热沃斯基（Molly Przeworski）则批评说，教育评分里混进了太多环境因素，还不适合被当成“基因的运气”来讨论[^coop]。

**有人已经在卖。** 美国有公司为做试管婴儿的夫妇给胚胎评分，包括患病的可能，有的还包括智力。英国的监管机构说明，用这种评分来选择胚胎不合法。它能带来多少好处？同一对父母的几个胚胎，评分相差本来就小。2019 年有人估算过，挑出评分最高的一个，智力测验平均只高出约 2.5 分，而且误差很大[^embryo]。2026 年的一项调查发现，美国参加者里有一半以上支持检测某些与疾病无关的特点。[调查论文](https://doi.org/10.1038/s41562-026-02562-w) 美国生殖医学学会在 2026 年 1 月表示，这项技术还没有得到证实，目前不应当用在临床上。

## 未知的边界

- 从一个字母的差别到一个人的行为，中间经过哪些步骤？多数关联还没有找到原因。
- 学历评分里的家庭、婚配和地区因素，各占多少？
- 亚洲、非洲和拉丁美洲的大样本研究会给出什么样的结果？
- 评分能不能帮助医生更早发现严重的精神疾病？现在的准确度还不够单独使用。

## 跨域连接

- **[[statistics|统计学]]**：“能解释 12% 的差别”究竟有多强？这篇介绍方差和相关系数。12% 相当于相关系数大约 0.35。可以自己画两列有这种关系的随机数，就会看到点散得很开，只隐约有一个方向。
- **[[determinism|决定论]]**：如果知道了全部基因，能不能预测一个人的一生？同卵双胞胎提供了一个答案：DNA 几乎一样，一个得了精神分裂症，另一个多半没有得。基因提高或降低可能性，生活还会加入许多偶然的事。
- **[[genetic-testing-and-privacy|基因检测与隐私]]**：你把唾液寄给检测公司，你的兄弟姐妹、孩子的一部分信息也交了出去，他们却没有签字。保险公司和学校能不能查看这些分数？不同国家的规定相差很大。读这篇时可以想一想，家里有一个人想知道、另一个人不想知道，应该怎么办。
- **[[inequality-economics|不平等经济学]]**：富裕家庭能请家教、住在好学区，这些优势会代代相传，基因也在代代相传。两件事缠在一起，单看父母和孩子是否相像，无法分清。比较兄弟姐妹、研究奖学金的效果，是经济学家和遗传学家共同使用的办法。
- **[[bioethics|生命伦理学]]**：为了避免一种严重的遗传病而检查胚胎，与为了多一点考试成绩而挑选胚胎，有没有本质的区别？界线应当画在哪里，由谁来画？这篇给出了几种不同的理由，可以帮助你检查自己的直觉。

## 参考文献

- Polderman, T. J. C. et al. _Meta-analysis of the heritability of human traits based on fifty years of twin studies._ Nature Genetics 47, 702–709 (2015). DOI: 10.1038/ng.3285.
- Lee, J. J. et al. _Gene discovery and polygenic prediction from a genome-wide association study of educational attainment in 1.1 million individuals._ Nature Genetics 50, 1112–1121 (2018). DOI: 10.1038/s41588-018-0147-3.
- Kong, A. et al. _The nature of nurture: Effects of parental genotypes._ Science 359, 424–428 (2018). DOI: 10.1126/science.aan6877.
- Okbay, A. et al. _Polygenic prediction of educational attainment within and between families from genome-wide association analyses in 3 million individuals._ Nature Genetics 54, 437–449 (2022). DOI: 10.1038/s41588-022-01016-z.
- Yengo, L. et al. _A saturated map of common genetic variants associated with human height._ Nature 610, 704–712 (2022). DOI: 10.1038/s41586-022-05275-y.
- Major Depressive Disorder Working Group of the PGC. _Trans-ancestry genome-wide study of depression identifies 697 associations._ Cell 188, 640–652 (2025). DOI: 10.1016/j.cell.2024.12.002.
- Wainschtein, P. et al. _Estimation and mapping of the missing heritability of human phenotypes._ Nature 649, 1219–1227 (2026). DOI: 10.1038/s41586-025-09720-6.
- Starr, A. et al. _Within- and between-family genetic effects on educational achievement vary across countries and ages._ Molecular Psychiatry 31, 2029–2037 (2026). DOI: 10.1038/s41380-025-03342-0.
- Schwaba, T. et al. _Robust inference and correlates from genetic associations with personality._ Nature 658, 1226–1236 (2026). DOI: 10.1038/s41586-026-10992-9.
- Martin, A. R. et al. _Clinical use of current polygenic risk scores may exacerbate health disparities._ Nature Genetics 51, 584–591 (2019). DOI: 10.1038/s41588-019-0379-x.
- Tucker-Drob, E. M. & Bates, T. C. _Large Cross-National Differences in Gene × Socioeconomic Status Interaction on Intelligence._ Psychological Science 27, 138–149 (2016). DOI: 10.1177/0956797615612727.
- Coop, G. & Przeworski, M. _Lottery, luck, or legacy. A review of “The Genetic Lottery”._ Evolution 76, 846–853 (2022). DOI: 10.1111/evo.14449.
- Karavani, E. et al. _Screening Human Embryos for Polygenic Traits Has Limited Utility._ Cell 179, 1424–1435 (2019). DOI: 10.1016/j.cell.2019.10.033.
- Human Fertilisation and Embryology Authority. _PGT-P is not lawful in the UK, is not supported by evidence and may reduce the chances of having a baby overall._ 2026-02-04.
- Awad, E. et al. _Public perceptions of polygenic testing and embryo selection for non-medical traits._ Nature Human Behaviour 10, 2524–2543 (2026). DOI: 10.1038/s41562-026-02562-w.
- Harden, K. P. _The Genetic Lottery: Why DNA Matters for Social Equality._ Princeton University Press, 2021.

## 延伸阅读

- Plomin, R. _Blueprint: How DNA Makes Us Who We Are._ MIT Press, 2018.（对评分的前景比较乐观，可与上面的批评一起读）
- Schwaba, T. et al. _Personality Genomics._ Annual Review of Psychology 77, 485–511 (2026). DOI: 10.1146/annurev-psych-013125-042402.

[^gxe]: Tucker-Drob 与 Bates（2016）的汇总分析：美国的研究支持这种差别，西欧和澳大利亚的研究结果为零或相反。

[^lee2018]: Lee 等（2018）：约 110 万人，找到 1271 处相互独立的显著 SNP。

[^okbay]: Okbay 等（2022）：约 300 万人，3952 处；评分能解释受教育年限差别的 12%—16%。

[^kong2018]: Kong 等（2018）：21637 名冰岛参加者，未传递等位基因评分的作用是传递部分的 29.9%。

[^martin2019]: 身高数字见 Yengo 等（2022）：欧洲血统 40%（或 45%），其他血统约 10%—20%（或 14%—24%）。对公平问题的讨论见 Martin 等（2019）。

[^harden2021]: Harden（2021）。

[^embryo]: Karavani 等（2019）。英国人类受精与胚胎学管理局（HFEA）2025 年 9 月确认该做法在英国不合法；它的[说明](https://www.hfea.gov.uk/about-us/our-blog/pgt-p-is-not-lawful-in-the-uk-is-not-supported-by-evidence-and-may-reduce-the-chances-of-having-a-baby-overall)发表于 2026 年 2 月，其中也引述了美国生殖医学学会的意见。

[^coop]: Coop 与 Przeworski（2022），以及同年他们对 Harden 回应的再答复。
