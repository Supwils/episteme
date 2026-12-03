---
title: AI 天气与气候建模：从台风路径到长期气候
title_en: "AI Weather and Climate Modeling: From Storm Tracks to Long-Term Climate"
summary: "从海贝思台风的多条预报路径，到 NeuralGCM 的四十年模拟，读懂 AI 天气模型怎样使用观测与再分析，并区分短期预报的分数和气候模拟的证据。"
status: published
updated: 2026-11-18
category: 大气与计算
horizon: 2020s
order: 8
tags:
  - 数值天气预报
  - 机器学习
  - GraphCast
  - 集合预报
  - 气候模拟
researchers:
  - Remi Lam（Google DeepMind）
  - Dmitrii Kochkov（Google Research）
  - Stephan Lang（ECMWF）
institutions:
  - 欧洲中期天气预报中心（ECMWF）
  - Google DeepMind / Google Research
related:
  - weather-systems
  - global-atmospheric-circulation
  - ai-for-science
---

# AI 天气与气候建模：从台风路径到长期气候

2019 年 10 月，台风海贝思横越西北太平洋并登陆日本。后来，GenCast 的研究人员从不同日期已经重建的大气状态出发，回算这场台风的路径。以登陆前七天的大气状态为起点，模型跑出的路径分得很开。改用登陆前一天的状态，大部分路径聚到较窄的范围。论文把两组结果画在同一张地图上。它展示了研究者怎样用过去的一场风暴检验预报方法，也让预报中的一种变化可见：时间接近登陆后，愈来愈多的成员指向相近的地点。[^gencast]

机器学习已经用于日常出报。欧洲中期天气预报中心（ECMWF）在 2025 年 2 月上线提供单次结果的 AIFS Single，同年 7 月上线有 51 个成员的集合系统 AIFS ENS，两者与基于物理方程的 IFS 并行工作。该中心在单次预报系统的上线公告中，估计一次预报运行的能耗降至原来约千分之一。这项比较针对出报计算。观测采集、同化、训练和数据服务需要各自核算。2026 年 5 月，两种 AIFS 产品和 IFS 同日升级，验证预报表现时也需要记录具体版本。[^aifs][^ens][^upgrade]

## 预报从哪里得到起点

气象台站可以逐时记录近地面气温，卫星能够大范围看见大气辐射变化，探空气球可以在上升中测出不同高度的风和湿度。所有观测加在一起，仍会留下空间和时间上的空隙。业务中心用**数据同化**把这些不规则观测和刚算出的一段短期预报结合，估计各处、各高度的大气状态。这一步的产物叫**分析场**，是下一次预报的起点。上线的 AIFS 使用 ECMWF 的业务分析作为输入。[^aifs][^upgrade]

**再分析**用相对一致的一套方法，把过去的不同时代中取得的观测重新整合成历史格点资料。ERA5 就是一套再分析。研究团队利用它训练 GraphCast、GenCast 等模型。模型接收某个时刻附近的格点状态，在新的格点状态上估计温度、风场等量，随后把结果接着送入下一步。训练期间，系统会调整参数，减小预报与历史资料之间的误差。投入业务后，模型所读到的起点可能出自已经改版的物理系统，所以能够处理训练和业务输入之间的差异，也是一项需要验证的能力。ECMWF 的 AIFS ENS v1 在 ERA5 上训练后，还使用了较新的 IFS 业务分析资料。[^graphcast][^gencast][^ens]

## “胜过九成”具体量了什么

GraphCast 论文比较了不同预报时效、气象变量和高度等组合。在统一到四分之一度的水平网格后，它在 1,380 项评估目标中的约 90% 上取得了有统计显著差异的优势，对照是 ECMWF 当时的高分辨率确定性预报 HRES。研究者还分别用 ERA5 和 HRES 的业务起始分析评估对应的结果，以避免把两套起点本身的差别全部算入预报误差。九成这个比例描述的是一套模型对照中的评分结果，其分母是变量、层次和时效的组合。[^graphcast]

网格分数可以显示广域预报的长进，对局地事件还需要另一把尺。一条窄雨带若预报偏了几十公里，逐格比较时，真有雨的位置会算一次漏报，预报中的雨带位置又算一次误报。把雨带画淡可能减小整体均方误差，局地最强的雨却可能在图上消失。WeatherBench 2 的比较还发现，一些机器学习模型在较长时效有过度平滑的问题。用邻域评分能把位置偏差与结构误差稍作区分，地面站和雷达等独立资料则有助于检验站点阵风、雨带位置及短时降水极值。[^bench][^scale]

## 台风路径为什么要看一组

确定性预报给读者一张未来天气图。集合预报从多份初始扰动或随机过程出发，得到若干条可能的演变轨迹。有的成员预测台风靠近海岸某处，有的则把它留在海上。同一张集合平均图会把分开的位置叠到一起，使其中任何一场风暴的结构都变淡。看台风可能到哪里时，可以查看各成员的路径或经过区域的概率，同时核对这些概率在历史记录中是否校准。[^gencast][^ens]

GenCast 用学习到的条件分布来生成集合，论文把它与 ECMWF 当年运行的集合预报系统 ENS 比较。2019 年留出的评估期内，1,320 项变量、预报时效和高度的组合中，97.2% 的组合在连续分级概率评分上有显著优势。这项评分判断预报分布和验证值有多吻合。论文主评分表没有纳入降水，作者将与降水相关的对照另列于补充材料。海贝思案例让路径如何收窄变得容易理解，覆盖不同季节和多场风暴的检验则用来判断这套方法一般能做到哪一步。[^gencast]

预报再往后延长，读者常关心某一周是否整体偏暖、雨量是否偏多。ECMWF 把常规次季节产品做到 46 天，提供周平均距平等结果。它回答的时间单位已经从“星期几某时”变成“这一周总体如何”。全球十天预报的得分要和未来几周的异常概率分开验证，因为后者还涉及缓慢演变的海温、土壤湿度及环流状态。[^subseason]

## 跑出四十年要检查什么

气候模拟需要解释很多年间的平均状态、变化幅度和趋势。还可以问，当温室气体增加，海洋、陆地与大气彼此作用后，系统会怎样变化。单靠模拟继续运行许多年，无法回答这些效应。模型还要说明哪些外部条件随时间给定、哪些量从系统内部算出来。[^neuralgcm]

NeuralGCM 把大尺度大气运动留给动力方程，再用神经网络近似网格无法直接分辨的部分过程。研究给模型输入历史海表温度和海冰浓度，在约 2.8 度分辨率下从 1980 年不同日期出发运行 37 次，有 22 次稳定完成四十年。图 4 的分析基于这 22 次成功轨迹。模拟中的全球温度变化与 ERA5 趋势接近，说明模型能在给定历史海况下重现一部分大气响应。没有完成实验的轨迹，同样是衡量数值稳定性的证据。[^neuralgcm]

研究者还给海表加上从未见过的温度变化。海表均匀提高 1 或 2 开尔文时，模型表现出若干已知的增暖响应。提高 4 开尔文时，一些响应偏离预期，增暖实验也出现随运行时间拉长的漂移。指定海温后观察大气怎样变化，与让一个海气耦合模式从二氧化碳浓度变化出发、自己算出海温和大气变化，是两个不同的实验。第一个实验可以验证部分大气机制，第二个还要核算海洋吸热和云等反馈。[^neuralgcm]

### 全球预报平均得分不错，为什么仍可能漏过一条窄水汽带？

看[Zhang 等大气河基准研究图 8](https://www.nature.com/articles/s43247-025-02823-y#Fig8)。给 2023 年 12 月 5 日 00 UTC 的美国西北岸选同一个验证窗口，先圈 ERA5 再分析中的水汽带，再对比不同模型提前 1、5、10 天得到的面板。GraphCast 的十天图没有给出这次大气河，一些其他面板画出了比较窄而偏南的水汽带。

依次记录「出现」「在哪里」「有多宽」，然后才看全样本评分。ERA5 是综合观测与模型的再分析，水汽输送图也不直接等于地面雨量。把地形附近的窄带找出来，能看到总体评分没有专门回答的个案误差。

## 跨域连接

- **[[probability|概率]]**让一张有许多条风暴路径的图可以转成可检验的陈述。若一组地区在多次独立预报中都落入两成登陆概率区，长期观测到的登陆频率也应大致与该比例相符。校准须同时考虑高低概率事件、样本数量与统计范围。单一大风暴的图展示了一次分布收缩，连续多年的结果才提供校准证据。
- **[[chaos-theory|混沌理论]]**解释不同初值为何会产生逐渐分离的演变路径。在天气中，差异增长的快慢随环流形势和观测对象而变。当天气尺度上的局地细节已经分开，较大范围的环流型仍可能具有一些可预报性。集合的分散程度描述这次起报的部分不确定性，能否代表真实误差还要回到验证值。
- **[[numerical-methods|数值方法]]**把天气模拟中的一个基本检查写得很清楚。逐步计算时，一步中的小误差会积累，随后还会改变下一步的输入。多年模拟除了要检查是否出现数值发散，还要比较温度、水量和能量等统计量是否发生系统漂移。同一个模型可以顺利完成规定时长，所得的长期均值仍有待检验。
- **[[ai-for-science|AI 驱动的科学发现]]**中的训练与验证，也需要认识数据是怎样生成的。它们都是同一套再分析产品时，模型能学到可信的历史关系，也可能继承分析过程中的系统偏差。加入不同来源的测站、雷达或独立观测试验，可以逐条检验这些关系在档案之外是否仍然成立。

## 参考文献

[^aifs]: ECMWF，[AIFS Single 业务上线公告](https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational)，2025 年 2 月 25 日。

[^ens]: ECMWF，[AIFS ENS 上线与训练说明](https://www.ecmwf.int/en/newsletter/185/earth-system-science/aifs-ens-becomes-operational)，2025。

[^upgrade]: ECMWF，[IFS Cycle 50r1 与 AIFS v2 升级](https://www.ecmwf.int/en/about/media-centre/news/2026/ifs-cycle-50r1-aifsv2-live)，2026 年 5 月 12 日。

[^graphcast]: Lam, R. et al., [“Learning skillful medium-range global weather forecasting”](https://doi.org/10.1126/science.adi2336), _Science_ 382, 1416–1421 (2023)，图 2 与评估方法。

[^gencast]: Price, I. et al., [“Probabilistic weather forecasting with machine learning”](https://pmc.ncbi.nlm.nih.gov/articles/PMC11666454/), _Nature_ 637, 84–90 (2025)，图 2、3 与补充资料。

[^bench]: Rasp, S. et al., [“WeatherBench 2: A Benchmark for the Next Generation of Data-Driven Global Weather Models”](https://doi.org/10.1029/2023MS004019), _Journal of Advances in Modeling Earth Systems_ 16 (2024)，空间谱、极值与不同模型的预报案例。

[^scale]: ECMWF，[“Scale-dependent verification of precipitation and cloudiness at ECMWF”](https://www.ecmwf.int/sites/default/files/elibrary/012023/81337-scale-dependent-verification-of-precipitation-and-cloudiness-at-ecmwf.pdf)，_Newsletter_ 174，逐格与邻域对照。

[^subseason]: ECMWF，[IFS Sub-seasonal Forecast](https://www.ecmwf.int/en/forecasts/datasets/set-vi)，次季节产品、变量和时效。

[^neuralgcm]: Kochkov, D. et al., [“Neural general circulation models for weather and climate”](https://pmc.ncbi.nlm.nih.gov/articles/PMC11357988/), _Nature_ 632, 1060–1066 (2024)，图 4、方法、补充图 37–38。
