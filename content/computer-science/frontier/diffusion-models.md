---
title: 扩散模型：从噪声里长出分布
title_en: Diffusion Models — Growing a Distribution out of Noise
summary: "往照片上一点点加雪花，直到什么也看不见；再训练网络把雪花一点点去掉。扩散模型就这样学会了从纯噪声里画出新图。本文讲它怎样工作，也讲评分、抄袭和安全上的难题。"
status: published
updated: 2026-12-26
category: 人工智能
horizon: 2020s
order: 14
tags:
  - 扩散模型
  - DDPM
  - 分数匹配
  - 潜扩散
  - 生成模型
researchers:
  - Jonathan Ho、Ajay Jain、Pieter Abbeel（DDPM）
  - Yang Song、Stefano Ermon、Jascha Sohl-Dickstein（分数 / SDE）
  - Robin Rombach 等（潜扩散 / Latent Diffusion）
  - Nicholas Carlini 等（训练数据抽取）
institutions:
  - UC Berkeley
  - Stanford
  - LMU Munich / CompVis
  - Stability AI
  - Google / DeepMind
related:
  - large-language-models
  - computer-vision
  - deep-learning-architectures
  - ai-interpretability
---

# 扩散模型：从噪声里画出图像

输入一句“戴草帽的猫坐在月球上”，几秒钟后，屏幕上出现一张从来没有人拍过的照片。许多文生图工具背后，都是一种叫**扩散模型**的方法。

它的出发点很简单，甚至有些奇怪：先学会怎样把图像毁掉。

## 先加雪花，再去雪花

拿一张猫的照片，往上面撒一点随机的雪花点。还能看出是猫。再撒一点，再撒一点。重复一千次以后，画面上只剩下雪花，猫完全看不见了。

加雪花很容易，不需要学习。有意思的是反过来：给你一张有点雪花的图，能不能猜出刚才加上去的是哪些点？如果能猜出来，把它们减掉，图像就清楚一点。

扩散模型训练的就是这件事。训练的时候，程序随便取一张照片，随便选一个加噪的程度，加上已知的雪花，然后让神经网络猜加了什么。猜错了就调整。照片有几亿张，这样的练习要做很多很多次。

学会以后，从一张纯粹的雪花开始，让网络猜其中的“噪声”，减掉一点；再猜，再减。走完所有步骤，一张图像就出现了。

开始时根本没有藏着什么照片，网络从哪里变出一只猫？因为它看过大量图像，知道什么样的画面比较常见。每走一步，它都把画面往“更像真实图像”的方向推一点。起点的雪花不同，最后的图也不同。

## 用一个数字走一遍

图像太复杂，可以先用一个数来体会。

假设世界上所有的“数据”只有两个值：$-1$ 和 $+1$，各占一半。加上很强的噪声以后，得到的数可能是任何值，比如 $0.3$。

现在问：看到 $0.3$，原来更可能是哪一个？它离 $+1$ 更近，所以 $+1$ 的可能性大一些，但是噪声很强，$-1$ 也说得过去。最好的办法是往 $+1$ 的方向移动一小步，变成 $0.4$。噪声减弱一点以后再问一次，把握就更大了。走很多小步，最后会停在 $+1$ 附近。

如果起点是 $-0.2$，就会走向 $-1$。从许多随机的起点出发，最后大约一半到 $+1$，一半到 $-1$，正好恢复原来的分布。

为什么不一步走完？因为在噪声很强的时候直接猜，最好的答案是 $+1$ 和 $-1$ 的平均数，也就是 $0$ 附近。那个值根本不存在于数据里。用在图像上，就会得到一张模糊的、像许多照片叠在一起的图。小步走，每一步都有机会选定一个方向。

研究者把“应该往哪里移动”叫作**分数**，也就是概率增大得最快的方向。猜噪声和猜分数，在数学上是同一件事。

## 从论文到手机

| 时间 | 工作                        | 往前走了哪一步                                       |
| ---- | --------------------------- | ---------------------------------------------------- |
| 2015 | Sohl-Dickstein 等           | 从物理学的扩散现象得到启发，提出先破坏、再恢复的想法 |
| 2019 | Song 与 Ermon               | 用估计分数的办法生成图像                             |
| 2020 | Ho、Jain、Abbeel（DDPM）    | 改成“猜噪声”，图像质量大幅提高                       |
| 2022 | Rombach 等（潜扩散）        | 先压缩图像再扩散，普通显卡也能运行                   |
| 2023 | Peebles 与谢赛宁（DiT）     | 把网络换成 Transformer，规模更容易扩大               |
| 2024 | Sora、Stable Diffusion 3 等 | 扩展到视频，也减少了生成需要的步数                   |

其中 2022 年的一步对普通人影响最大。一张 $512\times512$ 的彩色图有

$$512\times512\times3=786{,}432$$

个数。潜扩散先用另一个网络把它压缩成 $64\times64\times4=16{,}384$ 个数，只剩四十八分之一。扩散在这个小得多的空间里进行，最后再还原成大图。用这种办法做成的 Stable Diffusion 公开了模型文件，许多人第一次可以在自己的电脑上使用。

怎样让图像听从文字？训练时，每张图都带着文字说明，网络猜噪声的时候也能看到这段文字。有时又故意把文字拿掉。生成时，让网络分别在有文字和没有文字的情况下各猜一次，比较两次的差别，再把差别放大。放大得越多，图像越贴近描述，但是各张图也会越来越相似，颜色有时显得过于鲜艳。

## 好坏怎样评分

比较两个模型谁画得好，并不容易。最常用的分数叫 **FID**。它用另一个识别图像的网络，把真实照片和生成的图各变成一组特征，再比较两组的平均值和分散程度。分数越低，两组越接近。

FID 看的是整体。它发现不了某张图里的手长了六根手指，也发现不了模型只是照抄了训练用的照片。照抄反而可能得到好分数。所以现在的论文通常还会请人比较，或者单独检查画面与文字是否相符。

## 它会不会照抄

会，有时会。2023 年，尼古拉斯·卡利尼等人做了一项检查。他们从训练资料里找出重复出现很多次的图片，用这些图片的说明文字反复生成，再与原图比较。从 Stable Diffusion 等几个模型里，他们一共找到一千多张与训练图片几乎一样的结果，其中有个人照片，也有公司商标。

与生成图像的总数相比，这个比例很低。它主要发生在训练资料里重复很多次的图片上，就像一段广告听了几百遍，不想背也背下来了。去掉重复图片可以减少照抄，却不能保证完全没有。

这项研究说明了一件容易混淆的事：模型文件里并没有存放一个个照片文件，但是某些照片的内容确实可以从里面重新得到。艺术家和图片公司已经在几个国家提起诉讼，争论用受版权保护的作品训练是否合法。各地法院的判断还在形成中。

安全也很难用一张禁词表解决。换一种说法，就可能绕过去。研究者尝试让模型“忘记”某个概念，结果往往连带损害了相近的概念，或者换一种提示又会出现。

## 不只会画图

扩散的办法可以用在别的对象上，只要能给它加噪声，再学着去掉。

2023 年，华盛顿大学的研究者把它用在蛋白质上。RFdiffusion 从一团随机的点开始，一步步调整，得到一种自然界没有的蛋白质骨架。他们把设计合成出来，做实验检查。其中一种用来抓住流感病毒蛋白的设计，用电子显微镜测得的结构与电脑里的设计几乎重合。

图像画得好不好，常常要看感觉。蛋白质能不能折成设计的形状、能不能抓住目标，可以在实验室里得到明确的回答。

## 未知的边界

- **能不能少走几步？** 早期的模型要走一千步，现在有的只需要几步甚至一步。步数太少时，图像的变化会不会减少，仍要仔细检查。
- **怎样可靠地防止照抄？** 删去重复图片、加入数学上的隐私保护，都会带来代价。哪一种办法既有效，又不损害画少见事物的能力，还没有定论。
- **视频怎样评分？** 视频还要求前后一致：杯子掉下去会不会碎，人转身以后衣服有没有变。现有的分数很难查出这类错误。
- **它为什么能画出没见过的组合？** 训练资料里未必有坐在月球上的猫，模型却能把它们合在一起。这种能力从哪里来，理论上还没有完整的解释。

## 跨域连接

- **[[probability|概率论]]**：上面从 $0.3$ 走向 $+1$ 的例子，其实是在计算“看到这个数，原来是什么”的可能性。这篇介绍条件概率，可以帮助理解模型每一步在猜什么。把例子里的两个数换成三个，再算一算从中间出发会走向哪里，就能体会噪声强弱带来的差别。
- **[[statistical-mechanics-boltzmann|统计力学]]**：一滴墨水在水里散开，最后均匀分布。扩散模型的名字就从这里来。真实的墨水不会自己聚拢回去，模型却能靠学到的方向，一步步走回有形状的图像。2015 年提出这个想法的研究者，正是从描写这类过程的物理方程得到启发。
- **[[protein-design-revolution|蛋白质设计]]**：从噪声里得到一种新的蛋白质骨架以后，还要选择氨基酸、合成并测量。这篇讲完整的过程，可以看到生成只是第一步。许多设计在电脑里看起来很好，合成以后却折不成预期的形状，所以仍要一批批地试。
- **[[generative-art-and-ai|生成艺术与 AI]]**：一张图由提示词、模型和挑选的人共同产生，作者是谁？艺术家早在计算机出现以前就用过随机和规则来创作，这篇把今天的争论放回那段历史里。读的时候可以想一想：从一千张结果里挑出一张，算不算创作？
- **[[measure-theory|测度论]]**：数学家怎样严格地说“两组图像的分布很接近”？这个问题需要先给集合定义大小，正是测度论的内容。读过以后，会更清楚 FID 只是其中一种简化的比较办法。

## 参考文献

- Ho, J., Jain, A. & Abbeel, P. _Denoising Diffusion Probabilistic Models._ NeurIPS 2020. arXiv:2006.11239.
- Song, Y. et al. _Score-Based Generative Modeling through Stochastic Differential Equations._ ICLR 2021. arXiv:2011.13456.
- Rombach, R. et al. _High-Resolution Image Synthesis with Latent Diffusion Models._ CVPR 2022. DOI: 10.1109/CVPR52688.2022.01042.
- Carlini, N. et al. _Extracting Training Data from Diffusion Models._ USENIX Security 2023.
- Sohl-Dickstein, J. et al. _Deep Unsupervised Learning using Nonequilibrium Thermodynamics._ ICML 2015.
- Heusel, M. et al. _GANs Trained by a Two Time-Scale Update Rule Converge to a Local Nash Equilibrium._ NeurIPS 2017.（FID）
- Peebles, W. & Xie, S. _Scalable Diffusion Models with Transformers._ ICCV 2023. arXiv:2212.09748.
- Watson, J. L. et al. _De novo design of protein structure and function with RFdiffusion._ Nature 620, 2023. DOI: 10.1038/s41586-023-06415-8.
- Esser, P. et al. _Scaling Rectified Flow Transformers for High-Resolution Image Synthesis._ arXiv:2403.03206 (2024).

## 延伸阅读

- Song, Y. & Ermon, S. _Generative Modeling by Estimating Gradients of the Data Distribution._ NeurIPS 2019.
- Ho, J. & Salimans, T. _Classifier-Free Diffusion Guidance._ NeurIPS 2022 Workshop. arXiv:2207.12598.
- OpenAI. _Video generation models as world simulators._ 2024 年 2 月（Sora 技术报告，公司声明）。
- Lipman, Y. et al. _Flow Matching for Generative Modeling._ ICLR 2023.
