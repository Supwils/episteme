---
title: 全同态加密：在密文上计算
title_en: Fully Homomorphic Encryption — Computing on Ciphertexts
summary: "把数据锁进盒子，请别人隔着盒子算好再送回来，对方始终不知道里面是什么。全同态加密用数学做到了这件事。本文用几个小数字走一遍它的办法，再看它为什么慢、今天已经用在哪里。"
status: published
updated: 2026-12-26
category: 密码学
horizon: 2020s
order: 13
tags:
  - 全同态加密
  - CKKS
  - TFHE
  - BGV
  - 自举
researchers:
  - Craig Gentry（Stanford / IBM Research，首个 FHE 方案）
  - Zvika Brakerski、Vinod Vaikuntanathan（BGV）
  - Jung Hee Cheon 等（CKKS）
  - Ilaria Chillotti 等（TFHE / CGGI）
institutions:
  - IBM Research
  - Microsoft Research（SEAL）
  - Duality / OpenFHE
  - Zama
related:
  - zero-knowledge-proofs
  - post-quantum-cryptography
  - cryptography-foundations
  - confidential-computing-and-tees
---

# 全同态加密：在密文上计算

手机响了，屏幕上显示来电的是某家银行。手机怎么知道的？它把这个号码送到服务器，查了一张很大的表。

这样一来，服务器就知道谁给你打过电话。苹果公司的办法是：手机先把号码加密，再送出去；服务器没有钥匙，不解开它，直接用这串密文与整张表做计算，算出一个同样加密的结果；手机收到以后解开，才看到银行的名字。从头到尾，服务器都不知道你查的是谁。[苹果的说明](https://machinelearning.apple.com/research/homomorphic-encryption)

这听起来像变戏法。通常的加密会把内容搅乱，搅乱的东西怎么还能拿来计算？能够做到这一点的加密，叫作**全同态加密**，英文缩写是 FHE。

## 用小数字走一遍

2010 年，几位密码学家提出过一种只用整数加减乘除的办法。下面是它的缩小版，数字太小，没有保密的作用，却能说明原理。

先选一个秘密的数作钥匙，比如 101。要加密的内容只有一位，0 或者 1。加密时，用钥匙的某个倍数，加上一个小的偶数，再加上内容：

$$c=101\times q+2r+m$$

- 给 1 加密，取 $q=7$、$r=3$，得到 $707+6+1=714$。
- 再给 1 加密一次，取 $q=5$、$r=2$，得到 $505+4+1=510$。

不知道钥匙的人只看到 714 和 510。知道钥匙的人除以 101，余数分别是 7 和 5。两个都是奇数，所以内容都是 1；如果余数是偶数，内容就是 0。

现在请别人直接拿密文计算。相加得 1224，除以 101 余 12，是偶数，内容是 0。相乘得 364140，除以 101 余 35，是奇数，内容是 1。

这正好对应内容自己的计算：两个 1 相加等于 2，是偶数；两个 1 相乘等于 1。做计算的人不知道钥匙，也不知道自己算的是什么，结果却是对的。

有了加法和乘法，就能拼出任何计算，因为电脑里的所有运算，最后都可以分解成对 0 和 1 的加和乘。

## 噪声会越来越大

上面的余数里，除了内容，还混着一个随机的小数。它叫作**噪声**，没有它，密码很容易被人推算出来。

麻烦也从这里来。开始时余数是 7 和 5，相乘以后变成 35。如果再乘一次第二个密文，余数应该是 $35\times5=175$，超过了 101，于是真正得到的余数变成 74。它是偶数，解开以后得到 0，而正确的答案是 1。

噪声超过了钥匙能容纳的大小，内容就毁了。加法让噪声增加得比较慢，乘法让它增加得很快。所以在很长时间里，人们只会做“有限次”的计算。

2009 年，斯坦福大学的研究生克雷格·金特里（Craig Gentry）找到了出路。他注意到，解密本身也是一种计算，把密文和钥匙放进去，算出内容。既然密文上可以计算，那就把加了密的钥匙也交给对方，让对方在密文上执行“解密”。

结果是一份新的密文，内容与原来一样，噪声却恢复到较小的水平，而且内容从来没有露出来。这一步叫**自举**。噪声快满时就做一次自举，计算便可以无限地继续下去。

可以把噪声想成杯子里越积越多的水。快满的时候，换一只新杯子接着用。自举就是换杯子，它也是整个过程中最费时间的一步。

## 三种常用的办法

今天的软件不用整数，用的是另一类数学问题，叫作格。常见的有三类，各有擅长：

| 办法      | 处理什么             | 自举的特点                   | 适合做什么         |
| --------- | -------------------- | ---------------------------- | ------------------ |
| BGV / BFV | 一大组精确的整数     | 较慢，许多场合可以不用       | 查表、精确计数     |
| CKKS      | 一大组带小数的近似值 | 单次慢，平均到每个数最便宜   | 统计、神经网络     |
| TFHE      | 一个开关或很小的整数 | 单次最快，顺便还能查一张小表 | 比较大小、逐步判断 |

前两类有一个重要的本领：一份密文可以装下几千个数，一次计算同时处理全部。代价是，格子之间互不相通。比如一份密文装着 1、2、3、4，另一份装着 4、5、6、7，一次加法得到 5、7、9、11。要把这四个数加成 32，还得把它们搬到同一个格子里，每搬一次都要花时间。设计计算顺序，因此成了一门专门的学问。

CKKS 的结果是近似的，像计算器显示的小数。做图像识别没有问题，算账就要用 BGV 或 BFV。

## 到底慢多少

比起直接计算，它仍然慢得多。《IEEE 综览》2026 年 3 月的报道说，在普通的处理器和图形处理器上，差距可以达到几千倍到几万倍。一个原因是密文比原文大得多，光是搬运数据就很花时间。[报道](https://spectrum.ieee.org/fhe-intel)

有三个数字可以帮助了解目前的水平。

**专用芯片。** 2026 年 2 月，英特尔展示了试验芯片 Heracles。演示的题目是一位选民查询自己的选票有没有登记正确，服务器全程看不到她是谁。普通的服务器处理器需要 15 毫秒，这块芯片只要 14 微秒。英特尔说，在七种基本运算上，它比自家的服务器处理器快 1074 到 5547 倍。公司没有公布上市计划。

**语言模型。** 2026 年 1 月，一个研究团队让一个有 80 亿参数的模型 Llama-3-8B 在密文上工作。用 8 块高端显卡，输入 128 个词块，然后每写出一个词块要 18 秒。[论文](https://arxiv.org/abs/2601.18511) 普通的聊天机器人一秒就能写出几十个。

**总的差距。** 2026 年的一篇综述比较了 21 种同类系统，认为最快的加密计算与直接计算之间，仍然相差大约一万倍。方法上已经走通，但对许多需要立刻回答的用途还不实际。[论文](https://eprint.iacr.org/2026/935)

看这类数字时要问清楚：一次处理多少个数，用的什么机器，结果有多准，由谁测量。只说“自举一次多少毫秒”，说明不了多少问题。

## 今天已经用在哪里

慢，并不妨碍它用在合适的地方。最成功的用途是**悄悄查表**：问题很短，表虽然大，每一格要做的计算却简单而且相同。

- **手机。** 苹果用它查询来电的号码、邮件的商家标志，还用它识别照片里的著名地点。在识别地点时，手机还会混入假的查询，并通过第三方转送，免得服务器从其他线索猜到是谁。
- **浏览器。** 微软的 Edge 用它检查你的密码是否出现在已经泄露的名单里，而服务器不会看到密码。[微软研究院的说明](https://www.microsoft.com/en-us/research/blog/password-monitor-safeguarding-passwords-in-microsoft-edge/)
- **区块链。** 公开账本上人人看得见每笔金额，有公司想用它把金额藏起来。法国公司 Zama 的系统在 2025 年底开始在以太坊上运行，2026 年 12 月又宣布在另一条链上试验。[报道](https://theblock.co/news/ecosystems/2026-12-15-zama-expands-beyond-ethereum-with-confidential-tokens-bnb-chain-targets-2027-mainnet-launch-455300) 这里还需要有人掌管解密的钥匙，所以并非完全不必信任别人。

医院联合分析病历、银行合作查找洗钱，也常被提到。它们已有试验，规模还比较小。

## 代价与争议：平均成本、方案切换、近似算术

**换着用几种办法，听起来很好，做起来不便宜。** 查表用一种，比较大小用另一种，似乎最合理。2023 年有研究者证明，如果几类办法之间存在很便宜的转换，就能反过来做出更快的自举。也就是说，除非自举大有改进，便宜的转换多半找不到。

**它不检查对方算得对不对。** 服务器看不到内容，却可能偷懒或者故意算错，送回一个能正常解开的错误结果。要防止这一点，还得配合[[zero-knowledge-proofs|零知识证明]]一类的办法。

**算出来的结果本身可能泄密。** 如果允许别人不停地提问，再看到解密后的答案，他有可能一步步推出原来的数据。加密只管计算的过程，谁能看到结果，仍要靠制度管理。

**与芯片方案竞争。** 另一条路是把数据放进芯片的保护区里解开计算，见[[confidential-computing-and-tees|机密计算]]。它的速度接近普通计算，但是必须相信芯片厂商，近两年又接连被人攻破。全同态加密的信任来自数学，慢，却不怕机器的主人。

## 未知的边界

- **一万倍的差距能缩小多少？** 专用芯片可以缩小其中很大一部分，但展示的多半是单项运算。整套任务用起来有多快，要等产品出来才知道。
- **有没有不靠自举的办法？** 从 2009 年到现在，所有能无限计算的实用方案都要用到它。有没有完全不同的路，没有人知道。
- **背后的难题够不够难？** 它的安全依靠格上的数学问题。目前没有找到快速的解法，量子计算机也没有，但这一点还没有得到证明。
- **标准什么时候定下来？** 截至 2026 年底，国际标准组织和美国的标准机构都在讨论，正式的完整标准还没有完成。普通工程师也很难自己判断参数选得是否安全。

## 跨域连接

- **[[linear-algebra|线性代数]]**：真正使用的方案里，每份密文是一长串数，也就是一个向量。相加、相乘和搬动格子，都是对向量的操作。学过矩阵乘法，就能看懂为什么求和时要不停地搬动格子。噪声可以看成向量的一点偏移，偏得太远，就会被认成另一个数。
- **[[probability|概率论]]**：噪声是随机选的，所以偶尔会有运气不好的时候，解出来的答案是错的。设计者把这种可能压得极低，例如小于 $2^{-128}$，比连续四次买彩票都中头奖还难。读到“正确”两个字时，可以想到它带着这样一个小小的条件。
- **[[proof|证明]]**：密码学家怎样说明一种加密是安全的？他们证明，谁能破解它，谁就能解决一个公认的难题。这种说法有一个前提，就是那个难题真的很难。前提如果倒了，证明一步也没有写错，保密却没有了。
- **[[information-asymmetry|信息不对称]]**：请别人做事，对方知道的往往比你多，或者你不得不让他知道太多。过去靠合同和信誉约束，现在有了另一种选择，让对方在不知道内容的情况下把事做完。可以想一想，生活里还有哪些委托适合这样做。
- **[[information-philosophy|信息哲学]]**：服务器按要求完成了全部计算，却说不出自己处理的是什么。处理信息与知道信息，平时好像是一回事，在这里分成了两件事。这正是信息哲学关心的问题。

## 参考文献

- Gentry, C. _A Fully Homomorphic Encryption Scheme._ 博士论文，Stanford University, 2009.
- van Dijk, M., Gentry, C., Halevi, S. & Vaikuntanathan, V. _Fully Homomorphic Encryption over the Integers._ EUROCRYPT 2010. IACR ePrint 2009/616.
- Brakerski, Z., Gentry, C. & Vaikuntanathan, V. _(Leveled) Fully Homomorphic Encryption without Bootstrapping._ ITCS 2012. DOI: 10.1145/2090236.2090262.
- Cheon, J. H., Kim, A., Kim, M. & Song, Y. _Homomorphic Encryption for Arithmetic of Approximate Numbers._ ASIACRYPT 2017. DOI: 10.1007/978-3-319-70694-8_15.
- Chillotti, I., Gama, N., Georgieva, M. & Izabachène, M. _TFHE: Fast Fully Homomorphic Encryption over the Torus._ J. Cryptol. 33, 2020. DOI: 10.1007/s00145-019-09319-x.
- Al Badawi, A. & Polyakov, Y. _Demystifying Bootstrapping in Fully Homomorphic Encryption._ IACR ePrint 2023/149.
- Eldefrawy, K., Genise, N. & Manohar, N. _On the Hardness of Scheme-Switching Between SIMD FHE Schemes._ PQCrypto 2023. DOI: 10.1007/978-3-031-40003-2_8.
- Al Badawi, A. et al. _SoK: Private LLM Inference using Approximate Homomorphic Encryption._ IACR ePrint 2026/935.
- Park, J. et al. _Scaling up FHE-based Privacy-Preserving ML: Higher Throughput, Longer Inputs for LLama-3-8B._ arXiv:2601.18511, 2026.
- Moore, S. K. _Intel Demos Chip to Compute With Encrypted Data._ IEEE Spectrum, 2026-03-10.

## 延伸阅读

- Gentry, C. _Computing Arbitrary Functions of Encrypted Data._ CACM 53(3), 2010.
- Microsoft SEAL 4.1.2 示例 [`2_encoders.cpp`](https://github.com/microsoft/SEAL/blob/4.1.2/native/examples/2_encoders.cpp)：一份密文装许多数的写法。
