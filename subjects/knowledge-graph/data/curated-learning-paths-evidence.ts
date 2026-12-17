import type { CuratedLearningPath } from "./curated-learning-paths";

export const EVIDENCE_LEARNING_PATHS: readonly CuratedLearningPath[] = [
  {
    id: "timing-in-the-sky",
    title: "从倒转的车轮到星光的回声",
    question: "两张照片之间隔了多久，和光在路上多走了多久，怎样分开算？",
    steps: [
      {
        nodeId: "mathematics:when-a-wheel-seems-to-turn-backward",
        level: 1,
        evidenceMode: "observation",
        transition: "每秒只拍二十四帧。两帧之间，能和下一张照片对上的车轮转速有几种？",
      },
      {
        nodeId: "cosmology:kb:太阳系--chariklo-rings-in-two-dips",
        level: 2,
        evidenceMode: "comparative",
        transition:
          "把一帧画面换成一次亮度读数。对照地面观测和韦伯望远镜记录的凹口，分清穿过环带的次数和环带的条数。",
        prerequisiteIds: ["cosmology:scale-light-expansion"],
      },
      {
        nodeId: "physics:kb:光学--lunar-ranging-and-a-tilted-reflector",
        level: 3,
        evidenceMode: "experimental",
        transition:
          "给发射和返回的光都记下时间。比较地面与月面反光板留下的两簇读数，看看一块斜放的板会把回波拉宽多少。",
        prerequisiteIds: ["physics:measurement-motion-energy"],
      },
      {
        nodeId: "cosmology:kb:宇宙学观测--refsdal-supernova-and-two-discovery-dates",
        level: 4,
        evidenceMode: "comparative",
        transition:
          "换成一次无法约好发光时刻的爆发。先算两张发现照片隔了几天，再把两幅像的亮度变化对齐。两次算出的时差一样吗？",
        prerequisiteIds: ["physics:kb:相对论--引力透镜的物理"],
      },
      {
        nodeId: "cosmology:kb:恒星物理--rs-puppis-light-echoes-and-a-missing-cycle",
        level: 5,
        evidenceMode: "synthesis",
        transition:
          "若恒星隔一段时间就亮一次，曲线对齐后还可能差整整一轮。用偏振和尘埃的位置检验两种距离。",
      },
    ],
  },
  {
    id: "ink-and-testimony",
    title: "从信纸边上的附言到法庭上的歌",
    question: "一个人的话经过抄写、翻译或转述，后来的人凭什么知道哪一句出自谁？",
    steps: [
      {
        nodeId: "history:miwnay-and-shayn-in-the-margin",
        level: 1,
        evidenceMode: "observation",
        transition: "在两封粟特信上找称呼和落款，圈出女儿接过母亲的话继续说的地方。",
      },
      {
        nodeId: "literature:douglass-writes-between-the-lines",
        level: 2,
        evidenceMode: "comparative",
        transition:
          "同样是把字写进别人留下的空处，道格拉斯怎样回忆练字的过程？比较两版自传讲到这件事时各自怎样收尾。",
        prerequisiteIds: ["literature:narrative-point-of-view"],
      },
      {
        nodeId: "religion:two-words-above-one-in-lindisfarne",
        level: 3,
        evidenceMode: "interpretation",
        transition:
          "回到抄本的行间，把两个译词各自指向原文。哪一次是译者给出两种说法，哪一次要考虑他读错了字？",
        prerequisiteIds: ["linguistics:semantics"],
      },
      {
        nodeId: "history:did-mansa-musa-sit-down-in-cairo",
        level: 4,
        evidenceMode: "comparative",
        transition:
          "一位接待官的回忆经过转述，又留下不同的文字。分别查国王有没有落座和黄金跌价多久，各能追到哪一层。",
        prerequisiteIds: ["literature:oral-storytelling"],
      },
      {
        nodeId: "law:delgamuukw-1997-oral-histories",
        level: 5,
        evidenceMode: "synthesis",
        transition:
          "法庭听到代代相传的歌，还需要查清什么？把证词交给谁来讲、怎样判断分量和为什么重审分开看。",
        prerequisiteIds: ["law:evidence-and-proof"],
      },
    ],
  },
  {
    id: "questions-and-measures",
    title: "从共用一部手机到问卷上的一个分数",
    question: "答卷上的差别，有多少来自受访者的处境，又有多少和提问、记录的方式有关？",
    steps: [
      {
        nodeId: "sociology:who-owns-the-household-phone",
        level: 1,
        evidenceMode: "observation",
        transition:
          "一家人共用一部手机。试着替每个人填两格，谁用过，谁拥有，再查调查员手里的定义。",
      },
      {
        nodeId: "sociology:a-voice-on-the-phone-and-a-box-on-the-screen",
        level: 2,
        evidenceMode: "experimental",
        transition: "题目相同，两组人分别用电话和网页答题。合并相邻两档以后，两组的差距还剩多少？",
      },
      {
        nodeId: "medicine:three-minutes-for-a-loneliness-survey",
        level: 3,
        evidenceMode: "comparative",
        transition:
          "长访谈结束后，只有三分钟能问孤独。先查谁留在了电话那头，再比较长短两份量表共用了哪几道题。",
        prerequisiteIds: ["psychology:psychometrics-reliability-validity"],
      },
      {
        nodeId: "sociology:three-answers-that-add-up-to-six",
        level: 4,
        evidenceMode: "formal",
        transition: "把三道题得六分的答法逐个排出来，看看只留总分会失去哪几种区别。",
        prerequisiteIds: ["psychology:psychometrics-reliability-validity"],
      },
      {
        nodeId: "medicine:fifty-minutes-between-two-body-mass-indexes",
        level: 5,
        evidenceMode: "synthesis",
        transition:
          "把同一批人自报的身高体重和实测结果配成对。分别数出跨过分类界线的人，两组人数相加与相减各能回答什么问题？",
        prerequisiteIds: ["mathematics:statistics"],
      },
    ],
  },
  {
    id: "fractions-and-populations",
    title: "从家务时间到人群风险",
    question: "表上一项比例变了，怎样分清是成员换了、分母换了，还是组内情况真的变了？",
    steps: [
      {
        nodeId: "economics:india-time-diary-and-participation",
        level: 1,
        evidenceMode: "observation",
        transition:
          "先把做家务的人圈出来，再让没做的人也参加平均。算一算，同一天怎么会有两个平均时长。",
      },
      {
        nodeId: "sociology:the-show-someone-wanted-to-see",
        level: 2,
        evidenceMode: "formal",
        transition: "顺着问卷依次缩小人群。在没看成演出的人中，有多少把缺少同伴当作首要原因？",
      },
      {
        nodeId: "economics:two-poverty-measures-and-one-population",
        level: 3,
        evidenceMode: "comparative",
        transition:
          "两张贫困名单长度只差一点，能否认定很少有人换组？把进名单和出名单的人分列在两边。",
        prerequisiteIds: ["mathematics:statistics"],
      },
      {
        nodeId: "medicine:who-fell-below-the-framingham-risk-line",
        level: 4,
        evidenceMode: "formal",
        transition:
          "用一张四格表装下风险分组和十年随访。先沿行读，再沿列读，解释为什么两个问题要用不同分母。",
      },
      {
        nodeId: "medicine:when-age-weights-change-cancer-death-rates",
        level: 5,
        evidenceMode: "synthesis",
        transition:
          "最后保留每个年龄组的死亡率，只替换各组的权重。对照两套标准人口，判断怎样向读者交代相反的变化方向。",
        prerequisiteIds: ["mathematics:statistics"],
      },
    ],
  },
  {
    id: "optics-and-pigments",
    title: "从月晕的暗边到古代织物的颜色",
    question: "同一件东西在不同光线下变了颜色，怎样判断是材料、照明还是观察角度在起作用？",
    steps: [
      {
        nodeId: "physics:kb:光学--why-a-moon-halo-has-a-dark-interior",
        level: 1,
        evidenceMode: "observation",
        transition: "从月亮向外看，找到光环暗的一边。跟一条光线穿过冰晶，看看它至少要拐多少度。",
      },
      {
        nodeId: "chemistry:what-a-refractometer-calls-ten-brix",
        level: 2,
        evidenceMode: "formal",
        transition:
          "把天空里的亮暗交界换成仪器里的刻线。用折射率和标准糖液核对读数，看看果汁里的其他成分会带来什么影响。",
      },
      {
        nodeId: "physics:kb:光学--quartz-between-crossed-polarizers",
        level: 3,
        evidenceMode: "experimental",
        transition:
          "让岩片在两片偏振片之间转一圈。记下四次变暗的位置，再和转一圈始终发暗的切面比较。",
        prerequisiteIds: ["physics:kb:电磁学--光的本质"],
      },
      {
        nodeId: "chemistry:egyptian-blue-on-the-parthenon",
        level: 4,
        evidenceMode: "comparative",
        transition:
          "给白石披风拍照，把可见光、近红外发光和微样检查的结果叠在一起。花纹能复原到什么程度？",
        prerequisiteIds: ["chemistry:matter-change-measurement"],
      },
      {
        nodeId: "anthropology:a-childs-sock-in-twelve-stripes",
        level: 5,
        evidenceMode: "synthesis",
        transition:
          "把几种检查合用在一只童袜上。两处绿色能不能用同一份配方解释？分别列出光谱和取样证据。",
      },
    ],
  },
  {
    id: "optimization-and-choices",
    title: "从街边取件柜到输入法选词",
    question: "想让总路程或总扣分最小，什么时候可以放心划掉一个候选办法？",
    steps: [
      {
        nodeId: "mathematics:where-to-put-the-parcel-locker",
        level: 1,
        evidenceMode: "observation",
        transition:
          "沿街把取件柜挪一小段。数一数哪几趟少走了，哪几趟多走了，找出整段都一样方便的情形。",
      },
      {
        nodeId: "mathematics:optimization",
        level: 2,
        evidenceMode: "formal",
        transition:
          "把少走路写成目标，把允许摆柜子的位置写成可行域。现在若要求走得最远的人也能方便取件，目标该怎样改？",
        prerequisiteIds: ["mathematics:number-line"],
      },
      {
        nodeId: "mathematics:how-much-to-cut-from-the-corners",
        level: 3,
        evidenceMode: "formal",
        transition:
          "把街上的一段距离换成纸盒要剪掉的边长。排除剪不出来的尺寸，再看抽屉的高度怎样改变最佳答案。",
      },
      {
        nodeId: "computer-science:line-breaking-with-paragraph-costs",
        level: 4,
        evidenceMode: "formal",
        transition:
          "把一段文字分成几行，尽量少扣分。两条排法走到同一个词尾，还需要记住上一行的什么，才能比较余下的代价？",
        prerequisiteIds: ["computer-science:dynamic-programming"],
      },
      {
        nodeId: "computer-science:pinyin-typing-and-candidate-paths",
        level: 5,
        evidenceMode: "synthesis",
        transition:
          "把断行时保留状态的办法移到拼音候选上。改变一次保留的候选数，分辨错字来自过早淘汰还是词表本来就缺词。",
      },
    ],
  },
] as const;
