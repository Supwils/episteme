import type { KnowledgeDomainId } from "./knowledge-continuum";
import type { KnowledgeLevel } from "./knowledge-levels";

export type LinguisticsArticlePlan = {
  slug: string;
  title: string;
  level: KnowledgeLevel;
  bridgeDomains: readonly KnowledgeDomainId[];
};

export type LinguisticsSectionPlan = {
  id: string;
  label: string;
  articles: readonly LinguisticsArticlePlan[];
};

export type LinguisticsReleaseWave = {
  id: string;
  label: string;
  articleSlugs: readonly string[];
};

export const LINGUISTICS_SECTIONS: readonly LinguisticsSectionPlan[] = [
  {
    id: "sounds-and-signs",
    label: "声音与手势",
    articles: [
      {
        slug: "language-speech-and-sign",
        title: "语言、言语与手语",
        level: 1,
        bridgeDomains: ["psychology", "sociology"],
      },
      {
        slug: "how-speech-is-made",
        title: "人怎样发出语音",
        level: 1,
        bridgeDomains: ["life-science", "universe-physics"],
      },
      {
        slug: "phonetics-and-ipa",
        title: "语音学与国际音标",
        level: 2,
        bridgeDomains: ["universe-physics", "medicine"],
      },
      {
        slug: "phonemes-and-sound-systems",
        title: "音位与音系系统",
        level: 2,
        bridgeDomains: ["psychology", "mathematics"],
      },
      {
        slug: "sign-language-structure",
        title: "手语的空间语法",
        level: 3,
        bridgeDomains: ["psychology", "sociology"],
      },
      {
        slug: "sign-language-research",
        title: "手语研究：一门学科的诞生",
        level: 3,
        bridgeDomains: ["psychology", "medicine"],
      },
      {
        slug: "acoustic-phonetics",
        title: "声学语音学与语音测量",
        level: 4,
        bridgeDomains: ["universe-physics", "computer-science"],
      },
      {
        slug: "tone-and-prosody",
        title: "声调与韵律",
        level: 2,
        bridgeDomains: ["universe-physics", "psychology"],
      },
      {
        slug: "voice-onset-time",
        title: "嗓音起始时间：除阻与发声怎样形成对立",
        level: 4,
        bridgeDomains: ["psychology", "mathematics"],
      },
      {
        slug: "when-fingerspelling-becomes-a-sign",
        title: "在美国手语里，用手拼出的字母怎样变成一个词",
        level: 3,
        bridgeDomains: ["psychology", "arts", "computer-science"],
      },
      {
        slug: "how-mandarin-puts-a-word-in-focus",
        title: "声调已经在分辨字音，普通话怎样再把一个词说重",
        level: 4,
        bridgeDomains: ["mathematics", "education", "computer-science", "arts"],
      },
      {
        slug: "why-a-listener-hears-a-vowel-that-was-not-spoken",
        title: "录音里没有这个元音，为什么有人还是听见了",
        level: 4,
        bridgeDomains: ["psychology", "mathematics", "computer-science"],
      },
      {
        slug: "how-a-whistle-carries-a-sentence-across-a-valley",
        title: "隔着山谷听见一串口哨，为什么有人能听懂一句话",
        level: 3,
        bridgeDomains: ["universe-physics", "engineering", "psychology", "anthropology"],
      },
      {
        slug: "bai-ma-third-tone-sandhi",
        title: "单听一声「白马」，能听出说的是「百马」吗",
        level: 4,
        bridgeDomains: ["mathematics", "psychology", "education"],
      },
    ],
  },
  {
    id: "words-sentences-meaning",
    label: "词句与意义",
    articles: [
      {
        slug: "words-and-sentences",
        title: "词如何组成句子",
        level: 1,
        bridgeDomains: ["psychology", "philosophy"],
      },
      {
        slug: "morphology",
        title: "形态学：词的内部结构",
        level: 2,
        bridgeDomains: ["computer-science", "mathematics"],
      },
      {
        slug: "morphological-productivity",
        title: "形态生产性：规则什么时候是活的",
        level: 3,
        bridgeDomains: ["computer-science", "psychology", "mathematics"],
      },
      {
        slug: "syntax",
        title: "句法学：结构与依存",
        level: 2,
        bridgeDomains: ["computer-science", "philosophy"],
      },
      {
        slug: "semantics",
        title: "语义学：表达如何承载意义",
        level: 2,
        bridgeDomains: ["philosophy", "mathematics"],
      },
      {
        slug: "pragmatics",
        title: "语用学：语境、意图与会话",
        level: 3,
        bridgeDomains: ["philosophy", "psychology"],
      },
      {
        slug: "discourse-analysis",
        title: "话语与篇章分析：句子以上的语言组织",
        level: 3,
        bridgeDomains: ["philosophy", "sociology"],
      },
      {
        slug: "grammar-theories",
        title: "语法理论的证据与争论",
        level: 5,
        bridgeDomains: ["philosophy", "psychology"],
      },
      {
        slug: "lexicography",
        title: "词典学：词典是怎样编出来的",
        level: 3,
        bridgeDomains: ["computer-science", "human-history"],
      },
      {
        slug: "stylistics",
        title: "文体学：风格作为选择的科学",
        level: 3,
        bridgeDomains: ["sociology", "psychology"],
      },
      {
        slug: "translation-and-translatability",
        title: "翻译与可译性：语言强迫你说出的东西",
        level: 3,
        bridgeDomains: ["philosophy", "computer-science", "law", "human-history"],
      },
      {
        slug: "when-an-answer-starts-before-the-question-ends",
        title: "一句话还没说完，另一人为什么已经准备好接话",
        level: 4,
        bridgeDomains: ["education", "psychology", "engineering", "literature"],
      },
      {
        slug: "why-wrote-a-letter-can-leave-it-unfinished",
        title: "“写了一封信”以后，为什么还能说“没写完”",
        level: 3,
        bridgeDomains: ["literature", "philosophy", "engineering", "economics"],
      },
      {
        slug: "how-we-ask-again",
        title: "没听清时，为什么有时问「啊」，有时问「谁」",
        level: 4,
        bridgeDomains: ["philosophy", "education"],
      },
    ],
  },
  {
    id: "acquisition-and-mind",
    label: "习得与心智",
    articles: [
      {
        slug: "children-learn-language",
        title: "儿童怎样学会语言",
        level: 1,
        bridgeDomains: ["psychology", "life-science"],
      },
      {
        slug: "first-language-acquisition",
        title: "第一语言习得",
        level: 3,
        bridgeDomains: ["psychology", "life-science"],
      },
      {
        slug: "multilingual-mind",
        title: "多语心智与语言切换",
        level: 3,
        bridgeDomains: ["psychology", "sociology"],
      },
      {
        slug: "psycholinguistic-processing",
        title: "语言理解与产生",
        level: 4,
        bridgeDomains: ["psychology", "medicine"],
      },
      {
        slug: "speech-perception",
        title: "言语感知：从连续声波到离散单位",
        level: 4,
        bridgeDomains: ["psychology", "computer-science"],
      },
      {
        slug: "language-and-brain",
        title: "语言、脑与失语症",
        level: 4,
        bridgeDomains: ["psychology", "medicine"],
      },
      {
        slug: "language-thought-debate",
        title: "语言是否塑造思维",
        level: 5,
        bridgeDomains: ["psychology", "philosophy"],
      },
      {
        slug: "second-language-acquisition",
        title: "第二语言习得",
        level: 2,
        bridgeDomains: ["psychology", "computer-science"],
      },
      {
        slug: "reading-and-dyslexia",
        title: "阅读习得与读写困难",
        level: 4,
        bridgeDomains: ["psychology", "medicine"],
      },
      {
        slug: "wug-test-morphology-analysis",
        title: "Wug Test 实验剖析：儿童怎样生成没听过的词",
        level: 4,
        bridgeDomains: ["psychology", "mathematics", "computer-science"],
      },
      {
        slug: "infant-categorical-perception",
        title: "婴儿范畴知觉：高振幅吮吸怎样把时间差写成月龄证据",
        level: 4,
        bridgeDomains: ["psychology", "mathematics"],
      },
      {
        slug: "why-some-made-up-words-sound-round",
        title: "一个词明明是现编的，为什么有人听出了圆角",
        level: 4,
        bridgeDomains: ["psychology", "arts", "political-science"],
      },
    ],
  },
  {
    id: "history-typology-society",
    label: "历史、类型与社会",
    articles: [
      {
        slug: "how-yinz-became-a-city-word",
        title: "匹兹堡人怎样把一句“你们”穿在身上",
        level: 3,
        bridgeDomains: ["sociology", "anthropology", "arts", "psychology"],
      },
      {
        slug: "languages-change",
        title: "语言为什么会变化",
        level: 1,
        bridgeDomains: ["human-history", "sociology"],
      },
      {
        slug: "language-families",
        title: "语系与比较方法",
        level: 3,
        bridgeDomains: ["human-history", "mathematics"],
      },
      {
        slug: "primitive-languages-myth",
        title: "「原始语言」神话：一个被语言学自己推翻的排序",
        level: 3,
        bridgeDomains: ["human-history", "sociology"],
      },
      {
        slug: "eskimo-snow-words-hoax",
        title: "爱斯基摩雪词神话：一个学术都市传说的完整解剖",
        level: 3,
        bridgeDomains: ["human-history", "psychology"],
      },
      {
        slug: "linguistic-typology",
        title: "语言类型学与跨语言共性",
        level: 3,
        bridgeDomains: ["mathematics", "computer-science"],
      },
      {
        slug: "language-contact",
        title: "语言接触、借词与混合",
        level: 3,
        bridgeDomains: ["human-history", "sociology"],
      },
      {
        slug: "language-identity-power",
        title: "语言、身份与权力",
        level: 3,
        bridgeDomains: ["sociology", "political-science"],
      },
      {
        slug: "endangered-language-revitalization",
        title: "濒危语言与语言复振",
        level: 5,
        bridgeDomains: ["sociology", "political-science"],
      },
      {
        slug: "chinese-dialects",
        title: "汉语方言与变体",
        level: 2,
        bridgeDomains: ["human-history", "sociology"],
      },
      {
        slug: "sociolinguistic-variation",
        title: "社会语言学变异",
        level: 2,
        bridgeDomains: ["sociology", "psychology"],
      },
      {
        slug: "constructed-languages",
        title: "人工语言：从世界语到道本语",
        level: 3,
        bridgeDomains: ["sociology", "political-science"],
      },
    ],
  },
  {
    id: "writing-systems",
    label: "文字系统",
    articles: [
      {
        slug: "language-and-writing",
        title: "语言与文字不是一回事",
        level: 1,
        bridgeDomains: ["human-history", "philosophy"],
      },
      {
        slug: "writing-system-types",
        title: "文字系统的主要类型",
        level: 2,
        bridgeDomains: ["human-history", "computer-science"],
      },
      {
        slug: "chinese-writing",
        title: "汉字：形、音、义与历史层次",
        level: 3,
        bridgeDomains: ["human-history", "philosophy"],
      },
      {
        slug: "south-asian-scripts",
        title: "南亚婆罗米系文字",
        level: 3,
        bridgeDomains: ["human-history", "political-science"],
      },
      {
        slug: "arabic-and-african-scripts",
        title: "阿拉伯文字与非洲文字实践",
        level: 3,
        bridgeDomains: ["human-history", "sociology"],
      },
      {
        slug: "unicode-and-digital-writing",
        title: "Unicode 与数字文字基础设施",
        level: 4,
        bridgeDomains: ["computer-science", "political-science"],
      },
      {
        slug: "origin-of-writing",
        title: "文字的起源：从记账到书写语言",
        level: 2,
        bridgeDomains: ["human-history", "sociology"],
      },
      {
        slug: "input-methods",
        title: "输入法与文字信息化",
        level: 4,
        bridgeDomains: ["computer-science", "human-history"],
      },
      {
        slug: "script-decipherment",
        title: "文字释读：未知符号怎样变成可检验的假说",
        level: 3,
        bridgeDomains: ["human-history", "philosophy"],
      },
      {
        slug: "how-readers-find-words-in-unspaced-chinese",
        title: "汉字之间没有空格，读者怎样找到一个个词",
        level: 4,
        bridgeDomains: ["computer-science", "education", "arts"],
      },
      {
        slug: "why-du-fu-spring-view-stops-rhyming-in-mandarin",
        title: "杜甫《春望》的“深、心、金、簪”，为什么今天听着不押韵",
        level: 3,
        bridgeDomains: ["literature", "engineering", "philosophy"],
      },
    ],
  },
  {
    id: "methods-and-frontiers",
    label: "方法与前沿",
    articles: [
      {
        slug: "linguistic-fieldwork",
        title: "语言田野调查与社区协作",
        level: 3,
        bridgeDomains: ["sociology", "human-history"],
      },
      {
        slug: "mini-language-analysis-workshop",
        title: "六张材料卡，分析一套虚构语言",
        level: 2,
        bridgeDomains: ["philosophy", "mathematics"],
      },
      {
        slug: "corpus-linguistics",
        title: "语料库语言学",
        level: 4,
        bridgeDomains: ["computer-science", "mathematics"],
      },
      {
        slug: "experimental-linguistics",
        title: "实验语言学与因果推断",
        level: 4,
        bridgeDomains: ["psychology", "mathematics"],
      },
      {
        slug: "computational-linguistics",
        title: "计算语言学与自然语言处理",
        level: 4,
        bridgeDomains: ["computer-science", "mathematics"],
      },
      {
        slug: "language-evolution",
        title: "语言能力如何演化",
        level: 5,
        bridgeDomains: ["life-science", "psychology"],
      },
      {
        slug: "multilingual-ai",
        title: "多语 AI、低资源语言与评测公平",
        level: 5,
        bridgeDomains: ["computer-science", "sociology", "political-science"],
      },
      {
        slug: "speech-technology",
        title: "言语技术：机器如何听懂与说出语言",
        level: 4,
        bridgeDomains: ["computer-science", "psychology"],
      },
      {
        slug: "llm-and-linguistic-theory",
        title: "大语言模型与语言学理论",
        level: 5,
        bridgeDomains: ["computer-science", "philosophy"],
      },
      {
        slug: "forensic-linguistics",
        title: "司法语言学：把语言当作证据",
        level: 4,
        bridgeDomains: ["law", "psychology", "sociology", "computer-science"],
      },
      {
        slug: "corpus-annotation-and-agreement",
        title: "语料标注与一致性：标注方案如何决定结论",
        level: 4,
        bridgeDomains: ["computer-science", "mathematics", "psychology"],
      },
      {
        slug: "conversation-transcription-casebook",
        title: "同一段接站电话，两份转写各自承诺了什么",
        level: 4,
        bridgeDomains: ["law", "sociology", "psychology"],
      },
      {
        slug: "experimental-pragmatics",
        title: "实验语用学：含义如何被测量",
        level: 4,
        bridgeDomains: ["psychology", "philosophy", "computer-science"],
      },
      {
        slug: "language-documentation-ethics",
        title: "语言记录伦理：谁有权决定一段声音以后还能被怎样使用",
        level: 4,
        bridgeDomains: ["sociology", "medicine", "law"],
      },
    ],
  },
] as const;

export const ALL_LINGUISTICS_ARTICLES = LINGUISTICS_SECTIONS.flatMap((section) => section.articles);

export const LINGUISTICS_RELEASE_WAVES: readonly LinguisticsReleaseWave[] = [
  {
    id: "foundation",
    label: "L1–L2 结构基础",
    articleSlugs: ALL_LINGUISTICS_ARTICLES.filter((article) => article.level <= 2).map(
      (article) => article.slug
    ),
  },
  {
    id: "comparison-and-fieldwork",
    label: "L3 比较、接触与田野方法",
    articleSlugs: [
      "language-families",
      "linguistic-typology",
      "language-contact",
      "linguistic-fieldwork",
      "primitive-languages-myth",
      "eskimo-snow-words-hoax",
    ],
  },
  {
    id: "meaning-mind-and-global-writing",
    label: "L3 意义、心智与全球文字实践",
    articleSlugs: [
      "sign-language-structure",
      "sign-language-research",
      "pragmatics",
      "morphological-productivity",
      "discourse-analysis",
      "lexicography",
      "stylistics",
      "first-language-acquisition",
      "multilingual-mind",
      "language-identity-power",
      "constructed-languages",
      "chinese-writing",
      "south-asian-scripts",
      "arabic-and-african-scripts",
      "script-decipherment",
    ],
  },
  {
    id: "measurement-models-and-digital-infrastructure",
    label: "L4 测量、模型与数字基础设施",
    articleSlugs: [
      "acoustic-phonetics",
      "psycholinguistic-processing",
      "language-and-brain",
      "unicode-and-digital-writing",
      "corpus-linguistics",
      "experimental-linguistics",
      "computational-linguistics",
      "speech-technology",
      "reading-and-dyslexia",
      "wug-test-morphology-analysis",
      "corpus-annotation-and-agreement",
      "conversation-transcription-casebook",
      "experimental-pragmatics",
      "input-methods",
      "speech-perception",
      "translation-and-translatability",
      "language-documentation-ethics",
      "voice-onset-time",
      "infant-categorical-perception",
    ],
  },
  {
    id: "theory-evolution-and-language-justice",
    label: "L5 理论、演化与语言正义",
    articleSlugs: [
      "grammar-theories",
      "language-thought-debate",
      "endangered-language-revitalization",
      "language-evolution",
      "multilingual-ai",
      "llm-and-linguistic-theory",
      "forensic-linguistics",
    ],
  },
  {
    id: "everyday-language-reading",
    label: "日常表达与语言证据",
    articleSlugs: [
      "when-fingerspelling-becomes-a-sign",
      "how-mandarin-puts-a-word-in-focus",
      "why-a-listener-hears-a-vowel-that-was-not-spoken",
      "how-a-whistle-carries-a-sentence-across-a-valley",
      "when-an-answer-starts-before-the-question-ends",
      "why-wrote-a-letter-can-leave-it-unfinished",
      "why-some-made-up-words-sound-round",
      "how-yinz-became-a-city-word",
      "how-readers-find-words-in-unspaced-chinese",
      "why-du-fu-spring-view-stops-rhyming-in-mandarin",
      "bai-ma-third-tone-sandhi",
      "how-we-ask-again",
    ],
  },
] as const;

export const RELEASED_LINGUISTICS_ARTICLES = LINGUISTICS_RELEASE_WAVES.flatMap(
  (wave) => wave.articleSlugs
).map((slug) => ALL_LINGUISTICS_ARTICLES.find((article) => article.slug === slug)!);

export const LINGUISTICS_VISUALIZATIONS = [
  {
    id: "ipa-explorer",
    label: "发音与 IPA 探索器",
    prerequisiteSlugs: ["how-speech-is-made", "phonetics-and-ipa"],
  },
  {
    id: "syntax-tree-builder",
    label: "句法树构造器",
    prerequisiteSlugs: ["words-and-sentences", "syntax"],
  },
  {
    id: "language-map",
    label: "语言谱系与类型地图",
    prerequisiteSlugs: ["language-families", "linguistic-typology"],
  },
  {
    id: "writing-timeline",
    label: "文字系统时间轴",
    prerequisiteSlugs: ["language-and-writing", "writing-system-types"],
  },
  {
    id: "sound-change-lab",
    label: "音变模拟器",
    prerequisiteSlugs: ["phonemes-and-sound-systems", "languages-change"],
  },
] as const;

export const LINGUISTICS_GLOBAL_COVERAGE = [
  "Sinitic and Sino-Tibetan",
  "Indo-Aryan and Dravidian",
  "Arabic and Afroasiatic",
  "Niger-Congo and Bantu",
  "Austronesian",
  "Indigenous languages of the Americas and Australia",
  "Signed languages",
] as const;
