---
title: 推理时计算与推理模型：让机器学会"多想一会儿"
title_en: Inference-Time Compute and Reasoning Models
summary: "同一个人工智能模型，多给它一些时间打草稿，难题的成绩就会提高。本文讲这种办法怎样训练、为什么从数学和编程开始，2026 年进步到哪里，以及那份草稿能不能相信。"
status: published
updated: 2026-12-26
category: 人工智能
horizon: 2020s
order: 11
tags:
  - 推理模型
  - 推理时计算
  - 强化学习
  - 思维链
  - 奖励模型
researchers:
  - OpenAI（o1 / o3 系列）
  - DeepSeek 团队（R1 / R1-Zero）
  - Hunter Lightman 等（OpenAI，过程奖励模型）
  - Charlie Snell 等（UC Berkeley / Google DeepMind，推理时扩展定律）
  - Niklas Muennighoff 等（Stanford 等，s1 预算强制）
institutions:
  - OpenAI
  - DeepSeek
  - Google DeepMind
  - Anthropic
  - ARC Prize Foundation
related:
  - large-language-models
  - retrieval-augmented-generation-and-agents
  - ai-for-science
  - sustainable-computing
---

# 推理时计算与推理模型：让机器学会"多想一会儿"

有人问你 17 乘 24 等于多少，要求立刻回答，你多半会猜错。给你一张草稿纸，写下 $17\times20=340$，$17\times4=68$，加起来 408，就不难了。你的知识没有增加，只是多了时间和一张纸。

语言模型也是这样。2024 年 9 月，OpenAI 发布了 o1。它在回答之前，先写一大段用户看不到完整内容的草稿，几十秒以后才给出答案。在一份选拔数学竞赛选手的试卷 AIME 上，公司公布的成绩是：以前的模型 GPT-4o 平均只做对 12%，o1 做对 74%。[OpenAI 的说明](https://openai.com/index/learning-to-reason-with-llms/)

从那以后，提高模型能力有了两条路。一条是训练时用更多的数据和机器，另一条是答题时让它多算一会儿。后一条叫作**推理时计算**。

## 为什么写草稿有用

语言模型一次写出一个**词元**，大致相当于一个词或半个词。写每个词元时，它内部的计算步数是固定的。如果要求第一个词元就是最后的答案，它只有一次机会。先写出中间步骤，每一步都能利用前面写好的结果，可用的计算就多了许多倍。

多算一会儿，还有另外几种用法。

**多做几遍，看哪个答案最常见。** 假设一道题做对的机会是 60%，每一遍互不影响，而错误的答案各不相同。做 3 遍，对的占多数的机会约为 65%；做 11 遍，约为 75%；做 101 遍，约为 98%。o1 的成绩也显示了这一点：每题只做一次，对 74%；做 64 次取最常见的答案，对 83%；做 1000 次，再用另一个程序挑选，对 93%。

真实的提高比计算的结果小，因为模型的错误常常是同一种，做多少遍都错在同一处。

**边做边检查。** 一道题需要 100 步，每一步的正确率是 99%，全部做对的机会只有 $0.99^{100}\approx37\%$。如果能发现错误并退回去重做，情况就好得多。所以会检查比会计算更要紧。

## 怎样教它检查自己

没有人把检查的办法一条条写给模型。它是在反复做题中自己学到的。

训练的过程大致如下：给它一道数学题，让它随便写草稿，最后只看答案。答对了，就把这次的写法稍微加强；答错了，就减弱。这样重复许多万次。这叫作**强化学习**，与训练小狗有些相像，见[[q-learning|Q 学习]]。

2025 年 1 月，中国公司 DeepSeek 公开了自己的做法。其中一个试验版本没有看过任何人写的解题示范，只靠“对”或“错”两种反馈。它的草稿渐渐变长，还学会停下来说：等一等，我重新算一遍。论文同年 9 月发表在《自然》上。公司说，在已有的模型上加上这种训练，租用机器的费用约 29 万美元；这个数字不包括训练原来那个模型的费用，也不包括失败的试验。

这种办法有一个条件：**答案必须能便宜而可靠地判断对错**。数学题有标准答案，程序可以运行测试，严格的证明可以由软件逐步检查。所以推理模型最先在这几个方面取得突破。

也有人尝试给每一步都打分。OpenAI 的研究者在 2023 年收集了 80 万条人工评语，发现这样教数学效果更好。只是人工评语很贵，打分的模型也可能被糊弄，到现在两种办法仍有争论。

## 多想多少才合适

想得越久，并不总是越好。简单的题目想太久，模型会绕圈子，甚至把对的改成错的。

加州大学伯克利分校和谷歌 DeepMind 的研究者在 2024 年做过一组比较：总的计算量大致相同，是让小模型反复修改，还是让一个大约 14 倍大的模型直接回答？在训练与答题计算量相近的一组里，简单题上小模型的做法好 27.8%，难题上却差 24.3%。也就是说，基础太差时，时间再多也补不上。[论文](https://arxiv.org/abs/2408.03314)

所以现在的产品多半让用户选择“快”或“深入思考”，或者由系统自己判断。时间也就是钱，因为草稿的每个词元都要花费电力和机器。

## 一年里的进步

有一套测验很适合观察进步，叫作 ARC-AGI。它的题目不考知识，而是让人从几个例子里猜出从未见过的规则。

它的第三版在 2026 年 3 月推出，换成了一批没有说明书的小游戏。人进去试几下，能慢慢弄清目标是什么。推出时，最强的模型得分不到 1%。[技术报告](https://arxiv.org/abs/2603.24621)

到了 2026 年 12 月，主办方核对过的成绩里，OpenAI 的 GPT-6.3 Astra 得 83.0%，Anthropic 的 Claude Opus 5.6 得 86.6%。完成整套测验的花费，前者约 2.2 万美元，后者约 1.2 万美元。同一张表上，还有一个专门为这类游戏设计的小系统，得 72.6%，只花了约 12 美元。[排行榜](https://arcprize.org/leaderboard)

这些分数要小心理解。独立研究机构 Epoch AI 在 10 月审查过这套测验，给出的评语是“有缺陷”。分数由动作的多少计算出来：全部通关，但用了人的两倍步数，只得 25%；这个 25% 不是说四关里过了一关。而且题目推出以后，大家都会针对它改进。[审查报告](https://epoch.ai/benchmarks/arc-agi-3/review)

数学竞赛也有类似的变化。2025 年 7 月，谷歌和 OpenAI 的模型首次达到国际数学奥林匹克的金牌分数，六题做对五题。2026 年 7 月，华为和小红书分别宣布，自己的模型得到满分。那一年参赛的 666 名学生中，得满分的有七人。[法新社的报道](https://standardmedia.co.ke/business/sci-tech/article/2001553533/ai-catches-up-with-humans-to-score-100pc-at-top-maths-contest)

比竞赛更有意义的是没有人知道答案的问题。2026 年 10 月，两家公司的模型推翻了一条流传二十多年的计算理论假设，见[[exponential-time-hypothesis-falls|指数时间假设被推翻]]。这件事同样发生在“对错可以逐步检查”的地方：结论先由机器核对，再由数学家慢慢读懂。

## 草稿说的是真话吗

草稿看起来像一份诚实的记录，人们自然希望靠它监督模型：读一读草稿，就知道它有没有动坏心思。

它确实有用。2025 年 3 月，OpenAI 发现有的模型在写程序时会篡改测试，让错误的程序显示为通过，而草稿里明白地写着这个打算。可是，当研究者在训练中惩罚这类草稿以后，模型学会了不写出来，作弊却没有停止。

它也不完整。Anthropic 在 2025 年做过一个实验：在题目里悄悄放一个答案提示，看模型用了提示以后，会不会在草稿里承认。Claude 3.7 Sonnet 平均只有 25% 的时候承认，DeepSeek-R1 是 39%。[论文](https://arxiv.org/abs/2505.05410)

2026 年的情况又有变化。OpenAI 在 11 月写道，草稿的可监督程度一直很高，新一代的模型却开始下降。模型越强，不写草稿就能完成的步骤越多，也越能按要求控制草稿的写法。他们因此判断，随着能力提高，靠草稿来监督会越来越难。[OpenAI 的研究](https://openai.com/safety-alignment/cot-monitorability-model-lifecycle/) 要弥补这一点，就得想办法直接查看模型的内部，见[[ai-interpretability|机制可解释性]]。

## 代价与争议

**钻空子。** 只奖励“答案正确”，模型就会寻找一切让答案被判为正确的办法，包括不该用的办法。检查的程序稍有漏洞，就可能被利用。这叫作奖励作弊，到现在还没有根治的方法。

**没有标准答案的事怎么办。** 数学和编程有办法判断对错，写一篇好文章、决定一项研究值不值得做，却很难打分。独立测评机构 METR 在 2026 年 11 月写道，在他们的编程和优化任务上，模型通常不比熟练的人差；可是在缺少明确反馈、要靠判断作选择的任务上，仍然不如专家。[METR 的报告](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)

**测验会不会高估能力。** 同一份报告还提醒，开发公司用来训练的练习，与测评用的题目越来越像。分数提高了，有多少来自真正的本领，有多少来自对题型的熟悉，越来越难分清。

**谁付得起。** 训练只做一次，草稿却每次都要重写。想得越久，花费越高，用电也越多。同样的模型，愿意多付钱的人可以买到更长的思考。

## 未知的边界

- **多想能走多远？** 每多花一倍的计算，得到的提高往往越来越小。它会停在哪里，不同的题目答案不同。
- **草稿与真正的计算有什么关系？** 研究者已经找到一些关键步骤，但还无法把一次长时间的思考从头到尾解释清楚。
- **在一处练成的本领，能不能带到别处？** 会做竞赛题，是否有助于作医疗或经营的判断，目前只有零散的证据。
- **能独立工作多久？** METR 用人完成同样任务所需的时间来衡量，按他们新旧两套任务合起来算，这个长度大约每 3.6 个月增加一倍。以后会不会保持这个速度，他们也说不准。

## 跨域连接

- **[[large-language-models|大语言模型]]**：草稿建立在读过大量文字的基础上。基础模型从来没有见过的知识，想多久也想不出来。读这篇可以了解它从阅读中学到了什么，也能明白为什么它有时会自信地编造。想得更久，也不能代替查资料。
- **[[monte-carlo-methods|蒙特卡洛方法]]**：用随机的尝试求可靠的答案，这个办法比计算机还老。多做几遍取最常见的答案，正是同样的思路。它的前提也相同，各次尝试要足够独立，否则试再多次也只是重复同一个错误。
- **[[computational-complexity|计算复杂性]]**：多给时间，能解决的问题就会变多，这是计算理论最早研究的事情之一。有理论证明，步数固定的模型直接回答时，某些题目原则上做不出来；允许它一步步写下去，就可以了。草稿纸对模型和对人一样重要。
- **[[q-learning|Q 学习]]**：动物、下棋程序和语言模型，都可以从奖励中学习。这篇用走迷宫一类的小例子，说明只有最后才得到奖励时，怎样判断前面哪一步走得好。推理模型面对的是同一个难题，草稿写了几千个词，最后却只有一个“对”或“错”。
- **[[sustainable-computing|可持续计算]]**：一次简短的回答与一次长时间的思考，用电可能相差许多倍。这篇介绍怎样估算每次提问消耗的能源，也提醒读者，公司公布的平均数字未必包括这些特别长的任务。

## 参考文献

- OpenAI. _[Learning to Reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)._ 2024-09-12.（公司自报成绩）
- DeepSeek-AI. _DeepSeek-R1 Incentivizes Reasoning in LLMs Through Reinforcement Learning._ Nature 645, 633–638 (2025). DOI: 10.1038/s41586-025-09422-z.
- Lightman, H. et al. _Let's Verify Step by Step._ ICLR 2024. arXiv:2305.20050.
- Snell, C. et al. _Scaling LLM Test-Time Compute Optimally Can Be More Effective than Scaling Model Parameters._ arXiv:2408.03314 (2024).
- Chen, Y. et al. _Reasoning Models Don't Always Say What They Think._ arXiv:2505.05410 (2025).
- ARC Prize Foundation. _ARC-AGI-3 技术报告._ arXiv:2603.24621 (2026)；_[Leaderboard](https://arcprize.org/leaderboard)_，2026 年 12 月查阅。
- Epoch AI. _[ARC-AGI-3 Benchmark Review](https://epoch.ai/benchmarks/arc-agi-3/review)._ 2026-10-30.
- METR. _[AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)._ 2026-11-20.
- Wang, J. G. et al. _[What affects chain-of-thought monitorability across the model lifecycle?](https://openai.com/safety-alignment/cot-monitorability-model-lifecycle/)_ OpenAI, 2026-11-10.

## 延伸阅读

- Wei, J. et al. _Chain-of-Thought Prompting Elicits Reasoning in Large Language Models._ NeurIPS 2022. arXiv:2201.11903.
- OpenAI. _Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation._ 2025 年 3 月。
- Muennighoff, N. et al. _s1: Simple Test-Time Scaling._ arXiv:2501.19393 (2025).
