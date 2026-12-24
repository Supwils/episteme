import type { CuratedLearningPath } from "./curated-learning-paths";

export const DOMAIN_SPINE_LEARNING_PATHS: readonly CuratedLearningPath[] = [
  {
    id: "medicine-public-health-spine",
    scope: "domain-spine",
    title: "从疫情线索到可实施的卫生决策",
    question: "发现疫情的苗头以后，怎样判断该采取什么措施？",
    steps: [
      {
        nodeId: "medicine:snow-cholera-broad-street",
        level: 1,
        evidenceMode: "observation",
        transition: "一位医生把死者住址标在地图上，找到了霍乱的来源。",
      },
      {
        nodeId: "medicine:public-health",
        level: 2,
        evidenceMode: "observation",
        transition: "从治好一个病人，转向让一群人少生病。",
      },
      {
        nodeId: "medicine:infectious-disease-modeling-surveillance",
        level: 3,
        evidenceMode: "simulation",
        transition: "用病例数据和模型估计疫情会怎样发展。",
      },
      {
        nodeId: "medicine:implementation-science-health-policy",
        level: 4,
        evidenceMode: "comparative",
        transition: "有效的办法为什么一到现实里就走样，怎样才能落地。",
      },
      {
        nodeId: "medicine:ai-in-medical-diagnosis",
        level: 5,
        evidenceMode: "synthesis",
        transition: "AI 看片子准不准，出了错由谁负责，要拿证据来回答。",
      },
    ],
  },
  {
    id: "life-science-evidence-spine",
    scope: "domain-spine",
    title: "从自然选择到细胞图谱",
    question: "从观察生物的外形，到读懂单个细胞，生物学是怎样一步步深入的？",
    steps: [
      {
        nodeId: "lifescience:wallace",
        level: 1,
        evidenceMode: "observation",
        transition: "从各地动物的分布里，看出物种会变化。",
      },
      {
        nodeId: "lifescience:natural-selection",
        level: 2,
        evidenceMode: "comparative",
        transition: "能遗传的小差异，怎样一代代改变整个种群。",
      },
      {
        nodeId: "lifescience:evo-devo",
        level: 3,
        evidenceMode: "experimental",
        transition: "同一套基因，怎样在胚胎里长出翅膀、鳍和手。",
      },
      {
        nodeId: "lifescience:phylogenetic-inference",
        level: 4,
        evidenceMode: "formal",
        transition: "用 DNA 推算物种之间的亲缘关系，并说明有多大把握。",
      },
      {
        nodeId: "lifescience:single-cell-human-cell-atlas",
        level: 5,
        evidenceMode: "synthesis",
        transition: "逐个细胞读取基因活动，给人体绘制一张细胞地图。",
      },
    ],
  },
  {
    id: "philosophy-consciousness-spine",
    scope: "domain-spine",
    title: "从意识之问到竞争理论",
    question: "意识是什么？哲学家和科学家各自给出了哪些解释？",
    steps: [
      {
        nodeId: "philosophy:chalmers",
        level: 1,
        evidenceMode: "interpretation",
        transition: "大脑在处理信息，可是为什么会“有感觉”？",
      },
      {
        nodeId: "philosophy:philosophy-of-mind",
        level: 2,
        evidenceMode: "interpretation",
        transition: "心灵和身体是什么关系，哲学家给出了几种答案。",
      },
      {
        nodeId: "philosophy:perception",
        level: 3,
        evidenceMode: "interpretation",
        transition: "我们看到的是世界本身，还是大脑里的样子？",
      },
      {
        nodeId: "philosophy:marys-room",
        level: 4,
        evidenceMode: "interpretation",
        transition: "懂得颜色的全部科学知识，却从没见过红色的人，还缺了什么？",
      },
      {
        nodeId: "philosophy:consciousness-iit-gnw",
        level: 5,
        evidenceMode: "synthesis",
        transition: "两种意识理论作出不同预测，科学家用实验来比较。",
      },
    ],
  },
  {
    id: "economics-macro-diagnostics-spine",
    scope: "domain-spine",
    title: "从经济体征到债务重组",
    question: "怎样从增长、物价和就业，看懂一个国家的债务问题？",
    steps: [
      {
        nodeId: "economics:economic-vitals-growth-prices-jobs",
        level: 1,
        evidenceMode: "observation",
        transition: "增长、物价和就业，是看一国经济的三个基本指标。",
      },
      {
        nodeId: "economics:modern-money-fiscal-deficits",
        level: 2,
        evidenceMode: "interpretation",
        transition: "政府花得比收得多，什么时候会出问题？",
      },
      {
        nodeId: "economics:debt-sustainability-macro-framework",
        level: 3,
        evidenceMode: "formal",
        transition: "利率和增长谁跑得快，决定债务会不会越滚越大。",
      },
      {
        nodeId: "economics:macro-diagnostics-matrix-guide",
        level: 4,
        evidenceMode: "comparative",
        transition: "把财政、外贸和银行放在一起看，找出风险在哪里。",
      },
      {
        nodeId: "economics:low-income-debt-restructuring-development-finance-2026",
        level: 5,
        evidenceMode: "synthesis",
        transition: "穷国还不起债时，怎样重新安排债务又不耽误发展。",
      },
    ],
  },
  {
    id: "political-science-fiscal-governance-spine",
    scope: "domain-spine",
    title: "从公共预算到民主财政规则",
    question: "纳税人的钱由谁决定怎么花，又怎样防止乱花？",
    steps: [
      {
        nodeId: "political-science:taxes-and-public-budget",
        level: 1,
        evidenceMode: "observation",
        transition: "学校、道路和医院的钱从哪里来？",
      },
      {
        nodeId: "political-science:fiscal-state",
        level: 2,
        evidenceMode: "interpretation",
        transition: "国家怎样学会收税和借钱，又为此向民众让出了什么。",
      },
      {
        nodeId: "political-science:budget-governance",
        level: 3,
        evidenceMode: "comparative",
        transition: "一笔预算怎样提出、批准、花掉，再接受检查。",
      },
      {
        nodeId: "political-science:central-bank-independence-political-economy",
        level: 4,
        evidenceMode: "comparative",
        transition: "利率为什么不交给政治家来定，这样做又有什么代价。",
      },
      {
        nodeId: "political-science:fiscal-rules-democratic-legitimacy",
        level: 5,
        evidenceMode: "synthesis",
        transition: "给政府借钱设上限，遇到危机时还该不该遵守？",
      },
    ],
  },
  {
    id: "sociology-algorithmic-work-spine",
    scope: "domain-spine",
    title: "从组织规则到可审计算法劳动",
    question: "平台用算法派单、打分，劳动者怎样看懂规则、争取权利？",
    steps: [
      {
        nodeId: "sociology:max-weber-sociology",
        level: 1,
        evidenceMode: "interpretation",
        transition: "韦伯解释了现代组织为什么离不开规章和层级。",
      },
      {
        nodeId: "sociology:work-and-labor-organizations",
        level: 2,
        evidenceMode: "interpretation",
        transition: "谁来安排时间、监督工作，工人又有多少讨价还价的余地。",
      },
      {
        nodeId: "sociology:digital-platform-society",
        level: 3,
        evidenceMode: "comparative",
        transition: "外卖和网约车平台，怎样改变了找工作和干活的方式。",
      },
      {
        nodeId: "sociology:experiments-and-quasi-experiments",
        level: 4,
        evidenceMode: "experimental",
        transition: "怎样判断结果真是由某项规则造成的，而不是碰巧。",
      },
      {
        nodeId: "sociology:algorithmic-management-worker-power",
        level: 5,
        evidenceMode: "synthesis",
        transition: "当派单和考核都由算法决定，劳动者能做些什么。",
      },
    ],
  },
];
