export const PROFILE_KEYS = [
  "utilitarian",
  "deontological",
  "care",
  "existentialist",
  "aristotelian",
  "rawlsian",
  "rationalist",
  "phenomenological",
  "pragmatist",
] as const;

export type ProfileKey = (typeof PROFILE_KEYS)[number];

export type QuizOption = {
  text: string;
  /** The one profile this answer is tallied under: the nearest of the nine. */
  profile: ProfileKey;
  explanation: string;
};

export type Question = {
  id: number;
  thoughtExperiment: string;
  question: string;
  options: QuizOption[];
};

export type ProfileResult = {
  name: string;
  nameEn: string;
  description: string;
  color: string;
};

// Every profile is on offer in four or five of the ten questions, so no profile
// wins or loses just by how often it appears. Options whose school is not one
// of the nine count toward the nearest one; the non-obvious cases carry a note.
export const QUESTIONS: Question[] = [
  {
    id: 1,
    thoughtExperiment: "电车难题",
    question:
      "一辆失控的电车即将撞上5个人。你可以拉动杠杆让电车转向另一条轨道，但那条轨道上有1个人。你会怎么做？",
    options: [
      {
        text: "拉动杠杆，牺牲1人救5人",
        profile: "utilitarian",
        explanation: "功利主义：选择产生最大幸福总量的行为。",
      },
      {
        text: "不拉动杠杆，不主动造成死亡",
        profile: "deontological",
        explanation: "义务论：主动杀人违反道德律令，即使结果更好。",
      },
      {
        text: "这取决于具体情况和关系",
        profile: "care",
        explanation: "关怀伦理：道德判断不能脱离具体的人际关系。",
      },
      {
        text: "没有正确答案，但我必须选择并承担责任",
        profile: "existentialist",
        explanation: "存在主义：人被判定为自由，必须为选择承担全部责任。",
      },
    ],
  },
  {
    id: 2,
    thoughtExperiment: "忒修斯之船",
    question: "一艘船的零件被逐一替换，直到所有零件都是新的。这还是原来那艘船吗？",
    options: [
      {
        text: "是，因为形式/结构保持不变",
        profile: "aristotelian",
        explanation: "亚里士多德：事物的本质在于形式而非质料。",
      },
      {
        // Strict identity argued from Leibniz's law: logic over everyday usage.
        text: "不是，因为物质基础完全改变了",
        profile: "rationalist",
        explanation:
          "严格同一性（把莱布尼茨律推到底）：同一之物不能有不同的部分，零件换尽便是另一艘船。",
      },
      {
        // James's pragmatic method: a dispute is verbal until a practical difference is named.
        text: '这取决于我们如何定义"同一性"',
        profile: "pragmatist",
        explanation: "分析哲学：问题在于概念的精确界定。",
      },
      {
        // The nearest profile is the one that denies fixed essences.
        text: "身份本身是一个持续的过程，而非固定状态",
        profile: "existentialist",
        explanation: "过程哲学：一切都是流变，身份也是动态的。",
      },
    ],
  },
  {
    id: 3,
    thoughtExperiment: "缸中之脑",
    question: '如果你的大脑被放在营养液中，由电脑模拟所有感觉体验，你能知道自己是"缸中之脑"吗？',
    options: [
      {
        text: "不能——确定性不可得，但我仍得自己决定怎样活",
        profile: "existentialist",
        explanation: "存在主义：世界不给出最终的保证，人仍然必须选择，并为选择负责。",
      },
      {
        text: "能，我思故我在——思维本身就证明存在",
        profile: "rationalist",
        explanation: "理性主义（笛卡尔）：思维的确定性先于经验。",
      },
      {
        text: "这个问题没有意义——真实与虚拟的区分本身有问题",
        profile: "pragmatist",
        explanation: "实用主义：如果区别无法产生实际差异，就不重要。",
      },
      {
        text: '重要的是我在体验，而非体验是否"真实"',
        profile: "phenomenological",
        explanation: "现象学：关注体验本身，而非体验背后的实在。",
      },
    ],
  },
  {
    id: 4,
    thoughtExperiment: "无知之幕",
    question: "如果你不知道自己出生后的身份、才能、财富，你会选择什么样的社会制度？",
    options: [
      {
        text: "最大化最弱势群体利益的制度",
        profile: "rawlsian",
        explanation: "罗尔斯：理性人在无知之幕后会选择差异原则。",
      },
      {
        // Nozick's rights are side-constraints: a deontological structure.
        text: "保障个人自由和私有产权的制度",
        profile: "deontological",
        explanation: "自由至上主义（诺齐克）：权利优先于分配。",
      },
      {
        text: "追求总体幸福最大化的制度",
        profile: "utilitarian",
        explanation: "功利主义：社会制度应最大化总体效用。",
      },
      {
        // Shares care ethics' objection to judging from a detached, impartial standpoint.
        text: "这个问题的假设太抽象了",
        profile: "care",
        explanation: "社群主义：人不能脱离具体社群来思考正义。",
      },
    ],
  },
  {
    id: 5,
    thoughtExperiment: "中文房间",
    question: '一个人在房间里按照规则手册回复中文问题，外面的人以为他懂中文。他真的"理解"中文吗？',
    options: [
      {
        // What the room lacks is intentionality, phenomenology's central notion.
        text: "不理解，他只是在操作符号",
        profile: "phenomenological",
        explanation: "塞尔：语法不等于语义，符号操作不等于理解。",
      },
      {
        // Functionalism is the modern heir of form-over-matter (compare question 2).
        text: "理解——整个系统（人+手册+房间）理解中文",
        profile: "aristotelian",
        explanation: "功能主义：理解在于功能组织，不在具体载体。",
      },
      {
        text: '"理解"本身需要重新定义',
        profile: "pragmatist",
        explanation: "维特根斯坦：意义在于使用，语言游戏决定含义。",
      },
      {
        // Reasoning as calculation runs from Hobbes and Leibniz to computationalism.
        text: "机器和人的理解没有本质区别",
        profile: "rationalist",
        explanation: "计算主义：心智本身就是一种信息处理系统。",
      },
    ],
  },
  {
    id: 6,
    thoughtExperiment: "快乐机器",
    question: "如果有一台机器能让你体验永恒的快乐，但你必须永远连接在上面，你会选择连接吗？",
    options: [
      {
        text: "会，快乐是最高价值",
        profile: "utilitarian",
        explanation: "享乐主义：快乐是唯一内在的善。",
      },
      {
        text: "不会，真实的生活比虚拟快乐更有价值",
        profile: "existentialist",
        explanation: "存在主义：真实的存在先于虚假的快乐。",
      },
      {
        text: "不会，人生的意义在于成就和成长，而非快乐",
        profile: "aristotelian",
        explanation: "幸福论（亚里士多德）：美好生活在于实现潜能。",
      },
      {
        text: "不会，躲进机器等于把现实里的不公留给别人承受",
        profile: "rawlsian",
        explanation:
          "罗尔斯：人是社会合作的一员，负有维护和促进公正制度的自然义务，不能只顾自己的感受。",
      },
    ],
  },
  {
    id: 7,
    thoughtExperiment: "自然状态",
    question: "如果没有法律和政府，人类会怎样？",
    options: [
      {
        // Hobbes justifies authority by its consequences alone: security and welfare.
        text: "一切人对一切人的战争",
        profile: "utilitarian",
        explanation: "霍布斯：人性自私，需要强大的主权者维持秩序。",
      },
      {
        // Natural law and natural rights bind before any contract.
        text: "人们会自发合作，建立互利秩序",
        profile: "deontological",
        explanation: "洛克：人有理性，自然状态有自然法。",
      },
      {
        // Vice comes from institutions, not nature: the premise Rawls takes over from Rousseau.
        text: "人天生善良，是社会使人堕落",
        profile: "rawlsian",
        explanation: "卢梭：文明腐蚀了人的自然善良。",
      },
      {
        text: "这个设想太简化了——人一出生就活在照料与依赖之中，从来没有孤立的个人",
        profile: "care",
        explanation: "关怀伦理：契约论设想的独立成年人是虚构，人首先是被照料、相互依赖的存在。",
      },
    ],
  },
  {
    id: 8,
    thoughtExperiment: "薛定谔的猫",
    question: "在打开盒子之前，猫既是死的又是活的。这说明了什么？",
    options: [
      {
        // Reality as inseparable from how it shows itself to an observer.
        text: "现实依赖于观察",
        profile: "phenomenological",
        explanation: "哥本哈根诠释：观测导致波函数坍缩。",
      },
      {
        // Follows the formalism wherever it leads, against intuition.
        text: "猫在某个分支宇宙中确实死了，在另一个中活着",
        profile: "rationalist",
        explanation: "多世界诠释：所有可能性都实现了，只是在不同分支。",
      },
      {
        // Einstein's demand that nature be determinate and intelligible. The only
        // question where one profile takes two options: no fourth profile fits.
        text: "这说明量子力学还不够完善",
        profile: "rationalist",
        explanation: "隐变量理论：可能存在我们尚未发现的确定性变量。",
      },
      {
        text: '科学理论不必"直观"——只要预测准确就行',
        profile: "pragmatist",
        explanation: "工具主义：理论是预测工具，不是对实在的描述。",
      },
    ],
  },
  {
    id: 9,
    thoughtExperiment: "诺齐克的体验机",
    question:
      "如果可以选择进入一台创造任何你想要的体验的机器，但你不会知道自己在机器里——你的真实生活会被遗忘。你会进入吗？",
    options: [
      {
        text: "会，体验就是人生的全部",
        profile: "phenomenological",
        explanation: "心理状态论：生活的好坏只取决于体验本身。",
      },
      {
        // Living well as activity and being a certain kind of person, not a felt state.
        text: '不会，我想真正"做"事情，而非只是体验',
        profile: "aristotelian",
        explanation: "诺齐克：我们重视存在和行动，不只是体验。",
      },
      {
        text: "不会，真实的痛苦比虚假的快乐更有意义",
        profile: "existentialist",
        explanation: "加缪/荒诞主义：直面荒诞比逃避更有尊严。",
      },
      {
        text: "不会，我不愿忘掉、也不能丢下那些与我相互牵挂的人",
        profile: "care",
        explanation: "关怀伦理：人活在具体的关系里，彼此的牵挂与责任无法用体验替代。",
      },
    ],
  },
  {
    id: 10,
    thoughtExperiment: "道德运气",
    question: "两个人同样醉驾，一个人安全到家，另一个人撞死了行人。他们应该受到同等的道德谴责吗？",
    options: [
      {
        text: "是，他们的道德过错相同——结果是运气",
        profile: "deontological",
        explanation: "康德主义：道德评判基于意图和行为本身，非结果。",
      },
      {
        text: "不是，造成了实际伤害的人应受更多谴责",
        profile: "utilitarian",
        explanation: "后果主义：结果是道德评判的重要因素。",
      },
      {
        text: "先别给两个人打分——该问的是什么样的规则对所有人都公平",
        profile: "rawlsian",
        explanation:
          "罗尔斯：正义首先是制度的德性。与其评判个人的运气，不如问：不知道自己会是哪一个时，我们愿意接受怎样的规则。",
      },
      {
        // Weighing every particular instead of one criterion is the mean, found by practical wisdom.
        text: "两者都应受谴责，但程度可以不同",
        profile: "aristotelian",
        explanation: "温和立场：意图和结果都是相关的道德考量。",
      },
    ],
  },
];

export const PROFILES: Record<ProfileKey, ProfileResult> = {
  utilitarian: {
    name: "功利主义者",
    nameEn: "Utilitarian",
    description:
      "你关注行为的后果和总体幸福。你倾向于用理性和数据来做决策，追求最大多数人的最大幸福。",
    color: "#e06c75",
  },
  deontological: {
    name: "义务论者",
    nameEn: "Deontologist",
    description: "你重视道德原则和义务。你认为某些行为本身就是对的或错的，不取决于后果。",
    color: "#61afef",
  },
  care: {
    name: "关怀伦理学者",
    nameEn: "Care Ethicist",
    description: "你重视人际关系和具体情境。你认为道德判断不能脱离人与人之间的关怀和责任。",
    color: "#c678dd",
  },
  existentialist: {
    name: "存在主义者",
    nameEn: "Existentialist",
    description: "你重视自由、选择和责任。你认为人必须为自己的选择承担全部责任，没有预设的答案。",
    color: "#e5c07b",
  },
  aristotelian: {
    name: "亚里士多德主义者",
    nameEn: "Aristotelian",
    description: "你追求中庸之道和美德。你认为美好的生活在于培养品格和实现人的潜能。",
    color: "#98c379",
  },
  rawlsian: {
    name: "罗尔斯主义者",
    nameEn: "Rawlsian",
    description: "你关注公平和正义。你认为社会制度应该保障最弱势群体的利益。",
    color: "#56b6c2",
  },
  rationalist: {
    name: "理性主义者",
    nameEn: "Rationalist",
    description: "你信任理性和逻辑的力量。你认为某些知识是先天的，不依赖于经验。",
    color: "#61afef",
  },
  phenomenological: {
    name: "现象学者",
    nameEn: "Phenomenologist",
    description: '你关注体验本身。你认为理解世界的方式是回到"事情本身"。',
    color: "#c678dd",
  },
  pragmatist: {
    name: "实用主义者",
    nameEn: "Pragmatist",
    description: "你关注实际效果。你认为思想的价值在于它能否指导行动和解决问题。",
    color: "#56b6c2",
  },
};

export type QuizScore = {
  counts: Record<ProfileKey, number>;
  /** Every profile sharing the highest count, in `PROFILE_KEYS` order. */
  top: ProfileKey[];
  topCount: number;
};

/**
 * Ten answers spread over nine profiles tie often. A tie is reported as a tie:
 * picking one of the tied profiles would let question order decide the result.
 */
export function scoreAnswers(answers: readonly ProfileKey[]): QuizScore {
  const counts = Object.fromEntries(PROFILE_KEYS.map((key) => [key, 0])) as Record<
    ProfileKey,
    number
  >;
  for (const profile of answers) counts[profile] += 1;
  const topCount = Math.max(...PROFILE_KEYS.map((key) => counts[key]));
  const top = topCount > 0 ? PROFILE_KEYS.filter((key) => counts[key] === topCount) : [];
  return { counts, top, topCount };
}

export function profilesOfAnswers(optionIndexes: readonly number[]): ProfileKey[] {
  return optionIndexes.flatMap((optionIndex, questionIndex) => {
    const option = QUESTIONS[questionIndex]?.options[optionIndex];
    return option ? [option.profile] : [];
  });
}
