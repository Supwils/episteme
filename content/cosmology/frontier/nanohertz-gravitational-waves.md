---
summary: "脉冲星的射电脉冲到达时间稍有偏差。长年监测许多方向后，研究者用偏差随视线夹角的相关形状辨认纳赫兹引力波，并估计背景可能来自什么天体。"
title: 脉冲星的计时偏差怎样显出纳赫兹引力波
title_en: How Pulsar Timing Reveals Nanohertz Gravitational Waves
status: published
updated: 2026-11-18
category: 引力波天文学
horizon: 2020s
order: 4
tags:
  - 引力波
  - 脉冲星计时阵列
  - NANOGrav
  - 超大质量黑洞
  - 随机引力波背景
researchers:
  - NANOGrav Collaboration
  - EPTA / InPTA Collaborations
  - Parkes Pulsar Timing Array
  - Chinese Pulsar Timing Array
  - MeerKAT Pulsar Timing Array
institutions:
  - 北美纳赫兹引力波天文台（NANOGrav）
  - 欧洲脉冲星计时阵列（EPTA）
  - 中国天眼（FAST）
  - 南非 MeerKAT 射电望远镜
related:
  - pulsar-timing-array
  - cmb-inflation-tests
---

# 脉冲星的计时偏差怎样显出纳赫兹引力波

2023 年，北美纳赫兹引力波天文台（NANOGrav）公布了一张以脉冲星之间的夹角为横轴的图。每一组数据都汇总了落在同一夹角范围内的星对，显示它们的脉冲到达时间偏差有多相似。天空中挨得近的一些星对有一起变早或变晚的趋势，隔开较大角度以后，相关程度会下降。此后角度进一步拉大，预计相关还能回升。这种随夹角变化的形状，为从四面八方到来的引力波提供了一条可查证的线索。【1】

纳赫兹是十亿分之一赫兹。频率为 1 纳赫兹的波，完成一次周期约需 32 年。阵列分析的频段还延伸到周期只有几年或几个月的较高频率。这样的信号会缓慢改变脉冲到达的时刻，适合用许多年里的射电观测来寻找。一组恒星给出来自不同方向的计时线索，世界上不同地区的望远镜让它们被观测得更频繁、也更久。【1–5】

## 一颗脉冲星怎样提供一条计时记录

脉冲星是快速自转的中子星，有些会发出相对稳定的射电束。它转动时，光束周期性扫过地球，望远镜就收到脉冲。毫秒脉冲星每圈自转用时只有几毫秒。研究者把一批连续脉冲按相位叠起来，比对参考脉冲形状来量出到达时间。积累多次观测后，可以拟合自转、缓慢减速和天体运动造成的变化，例如一颗与伴星相绕的脉冲星会定期靠近或远离地球。【1–2、5】

每一次观测的时间还要根据望远镜与地球的位置，换算到共同的计时参照。星际空间中的自由电子会让较低频的射电信号晚一些到达。通过不同射电频段测量同一批脉冲，可以估计这段额外延迟。预测值与实际值之间的差叫**计时残差**。其中含有脉冲星本身缓慢的自转波动、传播变化和仪器误差。研究者要把这些因素和可能的引力波信号一起拟合，噪声估计也有自己的不确定度。【1–2、5】

引力波经过时，会改变脉冲信号接收时的频率，连续的细微频移会累积为早到或晚到的残差。一段完整的计时响应会涉及波在地球和脉冲星两端的状态。许多不同视线共用地球这一端，地球处的扰动因而会以有规律的方式投影到每条视线上。不同脉冲星端的响应则依赖各自的距离与波的相位，在标准随机背景近似下很少在不同的星之间留下相同相关。【1、7】

## 相同的缓慢波动为什么还不够

一颗脉冲星的残差可能有较慢的起伏，这类低频成分常称为红噪声。如果多颗星都出现相似的频谱，研究者已有理由检验它们是否受共同现象影响。随后还要看各颗星的起伏是否真的在时间上相互呼应，以及这种呼应怎样随它们在天空中分开。时钟的共同偏差可能让各颗星的残差几乎同向改变。太阳系位置换算偏差影响的是一个方向，预计会留下具有偶极形状的关联。【1、7】

在广义相对论的一种标准情形下，来自各个方向、无偏振偏好的张量随机背景会给出**赫林斯–唐斯曲线**。两个在天空中相近的不同脉冲星，计时偏差平均有正相关；夹角约为直角时，相关的平均值为负；接近天球相对的两端又回到正值。明白这样的规律以后，就能理解为何必须监测不同方向。每一对只有有限的观测时间，也受各自的噪声影响。由许多星对共同恢复相关的形状，才有机会把不同来源的影响分开。【1、7】

NANOGrav 在 15 年数据的引力波分析中使用了 67 颗毫秒脉冲星。用包含这条角相关曲线的背景模型与只容许各颗星彼此独立的噪声模型比较，研究者报告的贝叶斯因子超过 $10^{14}$。如果参照模型已经容许各颗星有形状相同的低频谱，只是相互间不相关，证据比约为 200 至 1000。论文还通过打乱星间关联估计零假设下出现这样强证据的概率。另一个直接加权星对相关的频率派统计量，得到约 $3.5$ 至 $4\sigma$ 的结果。这些数字各自对照了明确的假设和计算过程，共同指向角相关比仅有慢波动更能辨认引力波。【1】

## 长时间记录和多阵列怎样互补

欧洲团队在 2023 年报告，25 颗毫秒脉冲星的 24.7 年全数据只能提供边缘证据，而用较新设备取得的 10.3 年子集给出了更清楚的角相关支持。加入印度阵列首批数据后，结果大致相容，也有助于改善噪声建模。较长的时间基线能覆盖频率更低的波，若早期记录受仪器或传播效应牵制，增加年份带来的收益也会受到影响。帕克斯阵列的 2023 年数据在固定背景频谱斜率后显示较弱的角相关支持。中国阵列用 FAST 得到的约 41 个月数据则在约 14 纳赫兹处作特定检验，给出约 $4.6\sigma$。它对应的是那个频率和检验方法。【2–4】

MeerKAT 随后的正式论文分析了 83 颗脉冲星、约 4.5 年的数据。在其中一套噪声设定下，校准的误报概率折合约 $3.4\sigma$；换用某些逐星噪声模型时，角相关支持变得不显著。印度阵列后来单独用第二批数据搜索，2026 年预印本涉及 27 颗星，最长观测跨度 7.2 年，其角相关检验与零相容。单个阵列的灵敏度仍取决于计时精度、天区覆盖和噪声处理。【5、11】

把各阵列的成果放在一起，可以检验信号是否出现在不同望远镜的记录中。同一颗星常被不同阵列观测，时间标准和位置换算也可能用到共同资料。Yu 和 Allen 在 2026 年修订的预印本用五个阵列公开的计时测量与模型作组合，涉及 121 颗不同脉冲星。他们恢复的角相关与预期曲线相容，具体的证据强度随检验方法而变。国际脉冲星计时阵列合作组还有单独的第三次数据发布项目，2026 年科学周报告了该联合数据集的推进情况。【6、8】

## 相关图案之外，还要辨认背景来源

一种与现有幅度及频谱相容的解释来自成对的超大质量黑洞。星系合并后，两座星系中心的黑洞可能形成双星，绕行时辐射引力波。许多双星在不同距离、不同阶段同时存在，它们的低频波叠加成背景。在近圆轨道、轨道主要靠引力辐射收缩的模型中，背景特征应变随频率约按 $f^{-2/3}$ 变化。采用这个形状，NANOGrav 估计在周期为一年的参考频率处，背景应变约为 $2.4\times10^{-15}$。实测的角相关告诉研究者怎样辨认这类引力波，频谱的具体估计还与所用斜率设定有关。【1、9】

在真实的星系里，气体和恒星也能改变黑洞双星靠近的过程，双星的椭圆轨道会把辐射分到更多频率。某些早期宇宙模型也可以产生张量背景。若这些来源都近似均匀地分布在许多方向上，单用角相关形状，仍难确定是哪一类贡献最大。更清楚的频谱、背景是否在一些方向上更强、单个持续波源能否与某个星系对应，都能补充这一判断。微波背景的 [[cmb-inflation-tests|暴胀检验]] 使用另一套观测与波段，对原初张量有各自的限制。【9–10】

### 有许多脉冲星支持同一种慢起伏，为何还要再数一遍空间相关？

在[NANOGrav 十五年时序数据的图 8](https://arxiv.org/html/2306.16213v1#:~:text=Support%20for%20curn)，蓝色检验加入共同频谱是否优于各星各自的红噪声。橙色先都允许共同谱，再问删去涉及某一颗星的星对相关后会怎样。按正文所用的因子大于 2，蓝色有 20 颗，橙色有 7 颗。

共同的低频起伏与符合引力波几何的跨星相关，是两道不同的题。某颗星的公式检验连着它与别的星的相关项，星与星之间会共享信息。因此不能把上图的柱子加成独立探测数，先用两种颜色分开看更能理解这项背景证据从何而来。

## 跨域连接

- **[[广义相对论|广义相对论]]**。光通过引力扰动区域时，接收者测到的频率会随扰动变化。同一个地球端的效应投影到不同视线，产生可以比较的计时关系。不同极化与天空分布会改变这种关系。检验引力定律时还要把有限的天区采样和少数强源的影响纳入分析，才能辨认某个偏离可能从哪里来。
- **[[statistics|统计学]]**。一组数据比独立的逐星噪声更像引力波，仍有必要和同样允许低频起伏的模型比较。后一个参照保留了各星相近的谱形，更直接考查星与星是否相关。使用多种零假设和统计量，作用在于显露数据在每一种比较里的辨别力。贝叶斯因子与校准后的误报概率各有计算口径。
- **[[signal-processing|信号处理]]**。多年计时数据中，最慢的波动可能和自转速度变化叠在一起。分析时同时检查频率成分与脉冲星本身的计时模型，就能估计哪部分慢波动已被拟合吸收。重复观测的间隔和不规则的观测窗口也影响可约束的频段，同样多的记录分布在不同年份会有不同用处。
- **[[experimental-design-and-uncertainty|实验设计与测量不确定度]]**。在不同射电频段观测可以量出随频率变化的等离子体延迟，同颗星由不同望远镜观测则能检查仪器间的时间偏差。加入测量时还应保留共同星历和重复目标带来的相关误差。知道每套观测在哪一步增加了信息，才能解释合用多组数据后精度改善了多少。

## 参考文献

1. Agazie, G. et al. (NANOGrav, 2023). The NANOGrav 15 yr Data Set: Evidence for a Gravitational-Wave Background. _The Astrophysical Journal Letters_, 951, L8。67 颗星的计时、角相关、统计校准以及应变幅度。[期刊论文](https://doi.org/10.3847/2041-8213/acdac6) · [团队摘要与图](https://nanograv.org/15yr/Summary/Background) · [公开全文](https://arxiv.org/abs/2306.16213)
2. Antoniadis, J. et al. (EPTA / InPTA, 2023). The second data release from the European Pulsar Timing Array. III. Search for gravitational wave signals. _Astronomy & Astrophysics_, 678, A50。全数据、新子集与加入印度阵列的比较。[公开全文](https://arxiv.org/abs/2306.16214)
3. Reardon, D. J. et al. (PPTA, 2023). Search for an Isotropic Gravitational-wave Background with the Parkes Pulsar Timing Array. _The Astrophysical Journal Letters_, 951, L6。固定谱形下的角相关检验。[公开全文](https://arxiv.org/abs/2306.16215)
4. Xu, H. et al. (CPTA, 2023). Searching for the Nano-Hertz Stochastic Gravitational Wave Background with the Chinese Pulsar Timing Array Data Release I. _Research in Astronomy and Astrophysics_, 23, 075024。约 14 纳赫兹处的离散频率分析。[公开全文](https://arxiv.org/abs/2306.16216)
5. Miles, M. T. et al. (MeerKAT PTA, 2025). The MeerKAT Pulsar Timing Array: the first search for gravitational waves with the MeerKAT radio telescope. _Monthly Notices of the Royal Astronomical Society_, 536, 1489–1499。角相关与噪声假设的影响。[期刊论文](https://doi.org/10.1093/mnras/stae2571)
6. Yu, W.-W. & Allen, B. (2025，2026 年修订). Stochastic gravitational-wave background search using data from five pulsar timing arrays。公开计时数据组合与角相关重建。[作者预印本](https://arxiv.org/abs/2512.08666)
7. Allen, B., von Blanckenburg, A. L., & Olum, K. D. (2026). Pulsar timing array analysis in a Legendre polynomial basis. _Physical Review D_, 113, 102001。地球端和脉冲星端响应与角相关估计。[期刊论文](https://journals.aps.org/prd/abstract/10.1103/2dft-4rjj)
8. International Pulsar Timing Array（2026）。[科学周议程与第三次数据发布进展](https://www.ipta4gw.org/meetings/2026/programme.html)。
9. Agazie, G. et al. (NANOGrav, 2023). The NANOGrav 15 yr Data Set: Constraints on Supermassive Black Hole Binaries from the Gravitational-wave Background. _The Astrophysical Journal Letters_, 952, L37。双星种群、背景强度与频谱。[期刊版存档](https://authors.library.caltech.edu/records/1260r-tbt90)
10. Afzal, A. et al. (NANOGrav, 2023). The NANOGrav 15 yr Data Set: Search for Signals from New Physics. _The Astrophysical Journal Letters_, 951, L11。比较多种宇宙学来源的条件和模型。[公开全文](https://arxiv.org/abs/2306.16219)
11. Tahbildar, H. et al. (InPTA, 2026). The Indian Pulsar Timing Array Data Release 2: III. Search for a Stochastic Gravitational Wave Background。印度阵列第二批数据独立的角相关检验。[作者预印本](https://arxiv.org/abs/2608.02808)
