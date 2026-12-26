---
title: 后量子密码：在机器造出来之前更换全世界的锁
title_en: Post-Quantum Cryptography — Replacing the World's Locks Before the Machine Exists
summary: "网上的锁靠几道数学难题保护，量子计算机能解开其中最常用的两道。2026 年底，人工智能又找到了不用量子计算机的弱点，各国加快换锁。本文讲新锁的原理、代价和进度。"
status: published
updated: 2026-12-26
category: 密码学与安全
horizon: 2020s-2030s
order: 6
tags:
  - 后量子密码
  - 格密码
  - ML-KEM
  - 先收割后解密
  - 密码敏捷性
researchers:
  - Peter Shor（MIT）
  - Michele Mosca（滑铁卢大学 IQC）
  - Wouter Castryck & Thomas Decru（KU Leuven）
  - Dustin Moody（NIST PQC 项目负责人）
institutions:
  - 美国国家标准与技术研究院（NIST）
  - 美国国家安全局（NSA，CNSA 2.0）
  - 德国联邦信息安全办公室（BSI）/ 法国国家网络安全局（ANSSI）
  - Cloudflare Research
related:
  - public-key-rsa
  - quantum-algorithms
  - cryptography-foundations
---

# 后量子密码：在机器造出来之前更换全世界的锁

打开银行的网页，地址栏里通常有一个小锁。它表示两件事：你和银行说的话，别人听不懂；对面真的是银行。

这把锁由数学做成。它依靠的是某些计算正着做很容易，倒过来却极难。把两个很大的质数相乘，电脑一瞬间就能完成；只给乘积，要找回原来的两个数，在今天的机器上可能需要比宇宙年龄还长的时间。这就是 [[public-key-rsa|RSA]] 的原理。另一类更常用的锁叫**椭圆曲线密码**，换了一道难题，道理相同。

1994 年，彼得·肖尔（Peter Shor）证明，足够大的量子计算机能很快解开这两道题，见[[quantum-algorithms|量子算法]]。这样的机器至今没有造出来，全世界却已经开始换锁。新的锁叫作**后量子密码**。

2026 年 12 月，这件事忽然变得更急。

## 为什么不能等

有人今天就可以把加密的通信录下来，虽然看不懂，先存在硬盘里，等将来有了办法再解开。这叫作**先收割，后解密**。

滑铁卢大学的米歇尔·莫斯卡（Michele Mosca）用三个数说明了什么时候该动手：秘密需要保守 $x$ 年，换锁需要 $y$ 年，能开旧锁的办法还有 $z$ 年出现。如果

$$x+y>z$$

就已经晚了。比如一份病历要保密 30 年，医院换完系统要 8 年，那么只要有人在 38 年内学会开旧锁，病历就可能提前公开。

造出那样的机器有多难，估计也在一路下降。分解一个 2048 位的 RSA 密钥，2019 年估计要约 2000 万个量子比特，2025 年降到不足 100 万个。2026 年 3 月，谷歌的团队估计，破解常用的 256 位椭圆曲线，用 50 万个量子比特只要 18 分钟。另一家公司 Oratomic 说 1 万个就可能够了，但要算三年。这些都是纸上的计算，谷歌公开的处理器 Willow 只有 105 个。[《物理世界》的报道](https://physicsworld.com/a/new-findings-shorten-the-road-to-cryptographically-relevant-quantum-computers/)

好在需要更换的只是一部分。锁住大量数据的对称密码，例如 AES-256，受量子计算机的影响小得多，可以继续使用。要换的是双方约定钥匙的办法，以及证明身份的签名。

## 新锁用的是什么难题

最主要的一类叫作**格密码**。它的难题可以用一个小例子说明。

有两个秘密的数 $x$ 和 $y$。别人告诉你几条算式，但是每条的结果都可能差一点点：

$$3x+5y\approx22,\quad 7x+2y\approx19,\quad 4x+9y\approx35$$

如果直接按前两条去解，得到 $x\approx1.76$，$y\approx3.34$，猜成 2 和 3，正好对了。验算一下：真正的结果是 21、20、35，误差只有 1。

两个数很好猜。实际使用的 ML-KEM-768 有 768 个秘密的数，而且所有计算都只留下除以 3329 的余数。这时，每消去一个未知数，误差就混合并放大一次，消到最后，误差已经盖过了答案。没有误差的话，中学生的办法就能解开；加上一点误差，至今没有人找到快速的解法，用量子计算机也不行。

这种锁在普通的手机和电脑上就能使用，不需要量子设备。

## 八年选出来的标准

2016 年，美国国家标准与技术研究院（NIST）向全世界征集新密码，让所有人来攻击，经受住的才留下。2024 年 8 月公布了首批三种：

- **ML-KEM**：用来约定钥匙，依靠格。
- **ML-DSA**：用来签名，也依靠格。
- **SLH-DSA**：另一种签名，签名很大，但依靠的是完全不同的哈希函数，留作后备。

2025 年 3 月又选定 HQC，它约定钥匙时使用[[error-correcting-codes|纠错码]]，万一格出了问题，还有别的可用。截至 2026 年 12 月，HQC 和另一种较小的签名 FN-DSA 都还没有成为正式标准。

公开攻击确实淘汰过不少候选者。2022 年，一种叫 SIKE 的方案已经进入第四轮评选，比利时的两位研究者用一台普通电脑，约一小时就解开了它。2026 年 7 月，又有一个签名方案 HAWK 出局，这一次找到弱点的主要是人工智能。Anthropic 说，它的模型用了约 60 小时；几小时内，外部的密码学家确认了结果，HAWK 的设计者第二天就撤回了方案。[云安全联盟的说明](https://labs.cloudsecurityalliance.org/research/csa-research-note-lattice-confidence-crypto-agility-20261202/)

## 2026 年 12 月发生了什么

几件事连在一起，很容易弄混，需要分开来看。

**第一件，关于新锁。** 11 月 30 日，Anthropic 公布了四篇论文，说明量子计算机可以用一种新的办法解某一类格的难题。听起来很糟，论文标题里却写着“银河级”：代价大得没有实际意义。独立评审小组认为，用它攻击最弱一档的 ML-KEM，$2^{1000}$ 步也远远不够。NIST 在 12 月 3 日表示，仍然对新标准有信心。[NIST 的声明](https://nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security)

**第二件，关于旧锁。** 12 月 2 日，美国三个政府机构联合宣布，有人工智能公司报告了一些发现，影响到“目前使用的某些密码”。他们判断，这还没有造成眼前的、大范围的威胁，但是要求尽快换锁。[联合声明](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) 三天以后，Anthropic 和 OpenAI 说明，这些发现来自两家的研究者，弱点存在于数学本身，后量子标准不受影响，细节暂不公开。[两家公司的声明](https://www.anthropic.com/news/joint-statement-cryptography)

他们没有说是哪一种密码。《纽约时报》等媒体根据知情者的说法，认为是椭圆曲线中较弱的一种。Cloudflare 公司说，利用这些弱点不需要量子计算机。

**第三件，公开的论文。** 同一个月，波鸿鲁尔大学等机构的研究者公布了一种解椭圆曲线难题的普通算法，在数字非常大时比几十年来最好的办法快。它借用了 10 月推翻指数时间假设的工具，见[[exponential-time-hypothesis-falls|指数时间假设被推翻]]。作者自己估计，要到比目前使用的密钥大得多的时候，它才会真正占上风。论文还没有经过同行评审。[预印本](https://eprint.iacr.org/2026/3187)

合起来看：到目前为止，没有公开的证据说明有人能解开正在使用的 256 位椭圆曲线。可是几十年来“找不到更好的办法”这个信心，确实动摇了。

## 换锁换到哪里了

**约定钥匙，已经走了大半。** 较新的浏览器、苹果的 iMessage 和 Signal 等软件，已经默认使用后量子的办法。Cloudflare 说，2026 年 12 月，从真人的浏览器连到它的网络，有 73% 使用后量子加密。许多软件采用**混合**的做法，新旧两把锁同时锁上，两把都被打开才会泄密。

**证明身份，刚刚开始。** 以前大家认为签名可以慢慢换，因为将来的攻击者无法回到过去冒充别人。现在这个理由变弱了。谷歌的 Chrome 宣布，从 2027 年 3 月 15 日起，不再信任用 P-256 这种椭圆曲线作钥匙的证书签发机构。能够供公众网站使用的后量子证书，预计 2027 年才会推出。Cloudflare 把自己全部换完的日期从 2029 年提前到 2027 年。[Cloudflare 的说明](https://blog.cloudflare.com/project-quantum-leap/)

**期限也在提前。** 按照 NIST 2026 年 10 月的正式报告，旧的公钥密码在 2030 年以后不再推荐，2035 年以后不再允许。12 月，NIST 说很快会公布更早的时间表。美国总统 6 月签署的行政命令，要求政府最敏感的系统在 2030 年底以前更换加密，2031 年底以前更换签名。

## 新锁更重

新办法算得并不慢，麻烦在于要传送的东西变大了。

| 用途         | 旧办法                 | 新办法                         |
| ------------ | ---------------------- | ------------------------------ |
| 约定一次钥匙 | X25519，来回共 64 字节 | ML-KEM-768，来回共 2272 字节   |
| 签一次名     | ECDSA，64 字节         | ML-DSA-65，约 3300 字节        |
| 后备的签名   | 同上                   | SLH-DSA，约 8000 到 50000 字节 |

几千字节还不到一张小图片的大小。可是网页刚连接时，一次能送出的数据有限，而证明身份往往要用到好几个签名，超过限度，就要多等一个来回。银行卡和门禁卡的芯片存储很小，也可能装不下。

所以人们正在重新设计网页证书。一种办法是把许多张证书合在一起签一次名，再为每个网站附上一小段证明，这样就不用传送那么多签名。

## 代价与争议

**该不该留着旧锁？** 主张混合的人说，新锁经受检验的时间还短，多锁一道更放心，德国和法国的安全机构就这样建议。反对的人说，两套办法同时运行更复杂，也更容易出错；美国国家安全局的方案以单独使用新锁为目标。

**鸡蛋放在一个篮子里。** ML-KEM 和 ML-DSA 都依靠格。11 月的论文虽然没有实际威胁，却让人担心后面还会有改进。评审小组建议，设计系统时要让任何一种密码都能很快换掉。

**许多机构不知道自己有哪些锁。** 密码藏在打印机、电梯、医疗设备和十几年前买的软件里，有的根本无法更新。换锁的第一步，常常是花几个月列出一张清单。

**软件本身也会漏风。** 计算时间的长短、耗电的变化，都可能泄露钥匙。这类实现上的错误，过去造成的损失比数学上的突破多得多，新的代码还需要更多人检查。

## 未知的边界

- **格的难题到底有多难？** 没有人证明过。它的可信来自许多人多年攻击而没有成功，现在攻击者里又多了人工智能。
- **没有公开的弱点有多严重？** 除了少数当事者，外界不知道涉及哪一种密码，也不知道要花多大代价。
- **有多少通信已经被录下来？** 没有公开的可靠数字。
- **签名能不能做小？** NIST 正在评选更多方案，2026 年 5 月有九种进入第三轮，HAWK 退出以后剩下八种。
- **小机构和不富裕的国家怎么办？** 大公司可以在一年里换完，学校、医院和小企业未必有这样的人手。

## 跨域连接

- **[[public-key-rsa|RSA 公钥密码]]**：这篇用小数字演示旧锁怎样上锁和开锁，也说明为什么知道乘积却找不到因数。读过以后就能明白，把 RSA 的钥匙加长一倍，可以难倒普通电脑，对量子计算机却作用不大，因为它多花的时间只增加几倍。
- **[[quantum-algorithms|量子算法]]**：肖尔的算法依靠一种周期性，格的难题里没有找到类似的规律，这就是人们选择它的理由。读这篇可以用 15 这个小数亲手走一遍，看周期怎样变成因数。如果哪一天有人在格里找到了周期，新锁也要重新考虑。
- **[[cryptography-foundations|密码学基础]]**：一把锁可信，是因为聪明人试了很久都没有打开。这篇解释密码学家怎样把“难打开”说得更清楚，以及证明所依靠的前提。2026 年的事提醒人们，前提也需要不断复查。一种密码用了几十年没有出事，只能说明它很可能安全。
- **[[error-correcting-codes|纠错码]]**：光盘划伤以后还能播放，靠的是纠错码。HQC 把它反过来用：故意加入错误，只有知道内部结构的人才能去掉。同一套数学，一边用来恢复信息，一边用来隐藏信息。它的钥匙比 ML-KEM 大，所以目前只作后备。
- **[[software-supply-chain-security|软件供应链安全]]**：一个软件往往由几百个别人写的零件组成，密码也藏在这些零件里。列清单、查来源、及时更新，这些办法原来用来对付有漏洞的零件，现在正好用来换锁。

## 参考文献

- Shor, P. _Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer._ SIAM J. Comput. 26(5), 1997.
- NIST. _FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA)._ 2024-08-13.
- NIST. _IR 8547: Transition to Post-Quantum Cryptography Standards._ 2026-10. DOI: 10.6028/NIST.IR.8547.
- NIST. _[Statement on Implications of Recent Research on Cryptographic Security](https://nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security)._ 2026-12-03.
- ONCD, NSA & CISA. _[Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf)._ 2026-12-02.
- Anthropic & OpenAI. _[Joint statement on cryptography](https://www.anthropic.com/news/joint-statement-cryptography)._ 2026-12-05.
- Akshima et al. _A Subexponential Time Algorithm for Elliptic Curve Discrete Logarithm._ IACR ePrint 2026/3187.（预印本）
- Gidney, C. _How to Factor 2048 Bit RSA Integers with Less Than a Million Noisy Qubits._ arXiv:2505.15917, 2025.
- Cloudflare. _[Project Quantum Leap](https://blog.cloudflare.com/project-quantum-leap/)_，2026-12-03；_[How Cloudflare is upgrading your domain's cryptography](https://blog.cloudflare.com/pq-your-domain/)_，2026-12-11.（流量占比为公司自报）
- Castryck, W. & Decru, T. _An Efficient Key Recovery Attack on SIDH._ EUROCRYPT 2023.
- Mosca, M. _Cybersecurity in an Era with Quantum Computers: Will We Be Ready?_ IEEE Security & Privacy, 2018.

## 延伸阅读

- Bernstein, D. J. & Lange, T. _Post-Quantum Cryptography._ Nature 549, 188–194 (2017).
- Cloudflare. _[Post-quantum cryptography is still safe](https://blog.cloudflare.com/pq-is-still-safe/)._ 2026-12-01.
- Cloud Security Alliance. _Eroding Lattice Confidence: The Case for Crypto-Agility._ 2026-12-02.
