---
title: 钙钛矿—硅叠层光伏，效率纪录和二十五年质保之间还差什么？
title_en: Scaling Perovskite–Silicon Tandem Photovoltaics
summary: "一块叠层组件测得 25% 的效率，厂商能据此承诺它二十五年后的输出功率吗？从实验室校准、户外老化到质保条款，看看每份证据能回答什么。"
status: published
updated: 2026-12-11
as_of: 2026-12
category: 能源规模化
horizon: 2024–2032
order: 1
tags: [叠层光伏, 钙钛矿, 可靠性, 制造, 生命周期]
researchers: [Emily Warren, Joseph Berry, David Chojniak]
institutions: [NREL, Fraunhofer ISE, Oxford PV]
related: [solid-state-battery-manufacturing, low-carbon-cement-circularity]
---

# 钙钛矿—硅叠层光伏，效率纪录和二十五年质保之间还差什么？

2024 年 1 月，德国弗劳恩霍夫太阳能系统研究所（Fraunhofer ISE）和牛津光伏（Oxford PV）公布了一块工业尺寸的钙钛矿—硅叠层组件。它能输出约 421 瓦，效率为 25%。到 6 月，牛津光伏又宣布，一块由 60 片电池组成、指定面积略超 1.6 平方米的住宅尺寸组件，经弗劳恩霍夫 CalLab 独立测得效率为 26.9%。[1][2]

如果把其中一块装上屋顶，二十五年后还能输出多少瓦？两次测量都没有回答这个问题。连眼前的 25% 是怎么算出来的，也得先看实验人员在组件上贴了哪些黑胶带。

## 一块组件，面积从哪里量起

2025 年，乔伊尼亚克（David Chojniak）等人发表了大面积叠层组件的校准研究。他们用黑胶带遮住组件外缘和中间不发电的条带，量出剩余区域的长和宽，得到受光面积 1.682 平方米，报告的面积不确定度为 ±0.015 平方米。若把边框和中间的条带也计入受光面积，分母就会变大。输出功率相同，算出来的效率就会更低。[3]

实验室还要统一照到组件上的光谱、每平方米的入射功率和电池温度。标准测试条件采用名为 AM1.5G 的参考光谱，规定各个波段的光各占多少。入射光每平方米合计 1,000 瓦，电池温度按 25 ℃ 计算。这样，两组人在不同的日子测量，也能把结果放在一起比较。[3][4]

论文表 1 把功率修正到 25 ℃ 后，列出了三种测法的结果。跟踪最大功率点得到 420.6 瓦，外推到稳定状态得到 420.8 瓦，扫描电流和电压得到 420.6 瓦。用第一项复算，照到指定区域的光功率约为 1,000 × 1.682 = 1,682 瓦。输出的 420.6 瓦除以 1,682 瓦，约为 **25.0%**。[3]

三种结果最多相差 0.2 瓦，测量误差就一定小于 0.2 瓦吗？三种测法都要用温度修正，温度估计若有偏差，三个结果可能一起偏。作者把标准不确定度乘以 2，得到报告中所用的扩展不确定度。功率写作 421 ± 13 瓦，效率为 25.00%，不确定度为 ±0.83 个百分点。按论文脚注 6，温度和温度修正贡献了总不确定度的一半以上。[3]

## 两层电池怎样分太阳光

要让光子在半导体里激发出能参与导电的电子，它的能量通常得达到材料的**带隙**。光子的能量超过带隙时，多出的那部分能量通常会以热的形式散失。叠层电池把带隙较大的钙钛矿放在上面，先利用能量较高的光子。波长较长、能量较低的一部分光透过顶层，留给下面的硅电池。[5][6]

这种分工在小电池上已经显出优势。以格林等人编制的第 63 版《太阳电池效率表》为例，表 3 收录的一片两端子钙钛矿—硅叠层电池，指定面积约 1 平方厘米，初始效率为 33.9%。表 1 中的单结晶硅电池按 274.4 平方厘米总面积测得 26.8%。两条记录对应的器件大小和面积口径不同。把它们相减，不能当作同一片硅电池多加一层后必然得到的增益。[4]

研究者还要决定两层电池怎样接线。**两端子**结构把上下两层串联起来，两层流过的电流相同。如果光谱偏向一层更善于吸收的波段，另一层可提供的光生电流就可能限制整片电池的输出。究竟哪一层受限，得看当时的光谱和器件设计。**四端子**结构让两层分别输出，可以各自寻找功率最大的工作点，代价是接线和电力转换更复杂。[5]

校准实验还发现一个细节。研究者调节模拟阳光里不同波段的比例，在较高温度下做了一轮扫描。上下两层的光生电流刚好匹配时，组件还没达到这轮扫描中的最大功率。要解释这个差别，得连电压一起看，因为电功率等于电流乘电压。[3]

## 工厂每年能交出多少块合格组件

把几平方厘米的薄膜做均匀，和在一批大尺寸硅片上都做得均匀，难度相差很大。涂层里的针孔可能使电流从不该通过的地方漏走，厚薄变化会改变顶层吸收和透给底层的光。把电池片连成组件后，片间空隙和互连处还会占去面积。厂里需要知道这类损失在一批产品中有多常见。[5][6]

弗劳恩霍夫团队制作那块 25% 的组件时，用到了量产线上已有的设备，并为叠层电池调整了工艺。这说明现有设备有一部分可以沿用。要估计一条生产线每年能交付多少瓦，仍得知道每小时处理多少片、多少片能通过检验，封装后又有多少组件能达到标称功率。[1]

科德尔（Jacob Cordell）等人 2025 年发表的成本模型，假设在美国生产，组件效率为 25%，年产量按直流额定功率合计 3 吉瓦。按这套假设，两端子组件的最低可持续售价是每瓦 0.428 美元，四端子是每瓦 0.423 美元。两种设计每瓦只差 0.005 美元。研究者改变模型假设后发现，硅底电池的结构、组件效率和工厂产出速度对结果影响很大。换一家工厂，哪种设计更便宜，得用那里的生产数据重新算。[7]

## 夜里恢复的是电池的哪项性能

2021 年，德巴斯蒂亚尼（Michele De Bastiani）等人报告了在沙特阿拉伯开展的六个月户外观测。受测的是封装好的双面叠层电池。以论文中的样品 A 为例，白天每隔十分钟测一次电流和电压的关系，两次测量之间保持开路。它经历了室外的日晒和温湿度变化，却没有像并网组件那样持续向外供电。[8]

试验中，开路电压变化很小，主要下降的是**填充因子**。把开路电压和短路电流相乘，会得到一个用来比较的功率值。电池实际能输出的最大功率占这个值的比例，就是填充因子。哪怕单看电压没有明显变化，电池能送出的功率也可能下降。[8]

填充因子在白天下降，经过一夜又能恢复一大部分。作者把这种可逆的变化和钙钛矿中的离子迁移联系起来。还有一部分损失逐渐累积，研究者在老化样品的银电极上发现了腐蚀迹象。如果每天只在清晨测一次，很可能看不全白天出现的损失。即使性能到第二天一早完全恢复，前一天少发的电也补不回来。要算出电量差，还得把各时段的功率差乘以持续时间，再把结果相加。[8]

## 高温照光一千多小时，相当于屋顶几年

国际电工委员会的 IEC 61215-1:2021 规定了陆用光伏组件的设计鉴定要求。标准明确说明，试验结果不能用来定量预测组件的使用寿命。要把加速试验与户外表现联系起来，得先说清楚哪些因素在驱动老化，准备拿什么指标判断寿命。[9]

2026 年，奥鲁吉（Seyedamir Orooji）等人把光照和温度引起的衰减写进发电量模型。他们比较的是同一段时间里，老化电池累计发出的电量与假定它完全不老化时能发出的电量。两者的比值降到 90% 时，研究者记下经过的时间。这个指标和某一刻的功率降到初始值的 90% 有区别。[10]

对论文选用的那种电池，在 85 ℃、一个标准太阳光强的条件下，模型给出的时间约为 1,440 小时。换用美国凤凰城的气候数据，估计约为 26 个月，换成西雅图则约为 42 个月。两座城市的数据来自模型推算。它们说明气候会改变换算结果，还需要长期户外记录来检验预测，尤其要查清封装进水或电极腐蚀等其他失效过程会不会更早出现。[10]

## 二十五年后，质保书承诺的是什么

截至 2026 年 12 月，牛津光伏在 Centaur 第二代组件的公开产品页上列出十年产品和性能质保。公司在同一页还列出以后几年的效率目标。读者要核对的是手里这款组件适用的质保条款，后续型号的目标不能用来延长它的质保期。[11]

另一家厂商阿特斯的一份 Ku 和 HiKu 系列质保书，恰好把两种二十五年写在不同条款里。以其中列明的美国和加拿大住宅屋顶型号为例，产品质保针对正常使用条件下影响功能的材料和工艺缺陷。性能质保另列功率要求，第一年不低于标称功率的 98%，第二十五年末不低于 84.8%。这份文件限定了型号、地区和使用条件，明确排除了在中国销售并安装的产品。[12]

把标称功率看成 100 份，第一年保留 98 份，此后 24 年每年再扣 0.55 份，算到最后正好剩 84.8 份。核验功率要回到标准测试条件。即便组件达到这个要求，屋顶一年发多少度电还会受天气、遮阴、停机和逆变器限功率影响。[12]

要评估一批新叠层组件是否也能给出这样的承诺，最有用的下一份报告会把出厂批次和安装地点连起来。哪些组件能恢复，哪些持续衰减，哪些已经被换下？若统计时只留下仍在发电的组件，恰好会漏掉最需要质保的那一批。

> **工程安全提示** 本文仅解释公开的工程原理。光伏组件涉及直流高压和含铅材料，任何制备、接线、测试、安装与回收作业均须由持照专业人员依当地法规和安全规程执行。

## 跨域连接

- **[[solar-and-wind|太阳能与风能]]**。屋顶面积固定时，效率越高，同样大的受光面在标准条件下就能输出更多瓦。若逆变器在晴天中午已经满负荷工作，组件新增的一部分功率却送不出去了。估算一年多发多少度电，要逐时看这些额外的瓦数有多少能被利用。
- **[[semiconductor-manufacturing|半导体制造]]**。两条产线的合格品平均效率可以很接近，报废的比例却可能不同。若只看装箱的成品，生产中被筛掉的低效电池片就消失了。比较两条线时，把投入片数、合格片数和最终交付的总功率放在一起，才能看清每片原料换来多少可用的瓦数。
- **[[photochemistry|光化学]]**。霍克等人观察到，一种同时含碘和溴的钙钛矿薄膜受光后，吸收光谱发生了变化。放到暗处几分钟，光谱又恢复了。作者推测光照让材料中出现了富碘和富溴的区域。若只在样品避光存放后测量，就可能漏掉它工作时的变化。[14]
- **[[externalities|外部性]]**。含铅电池破损后，封装还能留住多少铅？Xun Li 等人 2020 年在钙钛矿电池上测试了吸铅材料，在他们的严重破损试验中截留了超过 96% 的泄漏铅。这个比例衡量试验中的截留效果。退役组件有多少被收回，回收时铅最终去了哪里，需要另外追踪。[13]
- **[[process-scale-up|工艺放大]]**。从小电池走到整块组件，中间还有一步容易被忽略。每片电池单独测量时都能找到自己的最佳工作点，接成串以后却要流过同样大的电流。如果片与片之间差别太大，整串的最大输出功率就可能小于各片单独测试时最大功率的总和。[5]

## 参考文献

- [1] Fraunhofer ISE. [Oxford PV and Fraunhofer ISE Develop Full-sized Tandem PV Module with Record Efficiency of 25 Percent](https://www.ise.fraunhofer.de/en/press-media/press-releases/2024/oxford-pv-and-fraunhofer-ise-develop-full-sized-tandem-pv-module-with-record-efficiency-of-25-percent.html)，2024 年 1 月 31 日。
- [2] Oxford PV. [Oxford PV debuts residential solar module with record-setting 26.9% efficiency](https://www.oxfordpv.com/press-releases/oxford-pv-solar-sustainability-initiative)，2024 年 6 月 19 日。
- [3] Chojniak, D. 等。[Traceable Efficiency Determination of Large-Area Perovskite on Silicon Tandem Modules—Insights From a Calibration Laboratories Perspective](https://doi.org/10.1002/pip.3928)，_Progress in Photovoltaics_，2025 年，见第 2.1 节、表 1、图 7 及脚注 6。
- [4] Green, M. A. 等。[Solar cell efficiency tables (Version 63)](https://doi.org/10.1002/pip.3750)，_Progress in Photovoltaics_，2024 年，见表 1、表 3 及表注。
- [5] Alberi, K. 等。[A roadmap for tandem photovoltaics](https://doi.org/10.1016/j.joule.2024.01.017)，_Joule_ 8，658–692，2024 年。
- [6] Shi, Y., Berry, J. J. 与 Zhang, F. [Perovskite/Silicon Tandem Solar Cells: Insights and Outlooks](https://doi.org/10.1021/acsenergylett.4c00172)，_ACS Energy Letters_ 9，1305–1330，2024 年。
- [7] Cordell, J., Woodhouse, M. 与 Warren, E. [Technoeconomic analysis of perovskite/silicon tandem solar modules](https://doi.org/10.1016/j.joule.2024.10.013)，_Joule_ 9，101781，2025 年。
- [8] De Bastiani, M. 等。[Toward Stable Monolithic Perovskite/Silicon Tandem Photovoltaics: A Six-Month Outdoor Performance Study in a Hot and Humid Climate](https://doi.org/10.1021/acsenergylett.1c01018)，_ACS Energy Letters_ 6，2944–2951，2021 年，见图 1 和结论。
- [9] IEC. [IEC 61215-1:2021，陆用光伏组件设计鉴定和定型的一般试验要求](https://webstore.iec.ch/en/publication/61345)，2021 年。
- [10] Orooji, S. 等。[Modelling and predicting real-world lifetime of perovskite–silicon tandem solar cells using advanced energy yield models with degradation kinetics](https://doi.org/10.1039/D6EL00021E)，_EES Solar_，2026 年，见式 11 和结论。
- [11] Oxford PV. [Centaur 系列产品说明与质保年限](https://www.oxfordpv.com/mainstream)，2026 年 12 月查阅。
- [12] CSI Solar. [Limited Warranty Statement, Photovoltaic Module Products, Ku & HiKu Series](https://www.canadiansolar.com/na/wp-content/uploads/sites/3/2026/01/PV_KuHiKu_Module_Warranty_en-v2.2-2-25-Year-Product-Warranty.pdf)，2023 年 8 月版，见第 1–2 页。
- [13] Li, X. 等。[On-device lead sequestration for perovskite solar cells](https://doi.org/10.1038/s41586-020-2001-x)，_Nature_ 578，555–558，2020 年。
- [14] Hoke, E. T. 等。[Reversible photo-induced trap formation in mixed-halide hybrid perovskites for photovoltaics](https://doi.org/10.1039/C4SC03141E)，_Chemical Science_ 6，2015 年。
