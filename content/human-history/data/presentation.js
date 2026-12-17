// @ts-check

/** Pure presentation constants and helpers, kept apart from `index.js` on
 *  purpose. `index.js` also re-exports FIGURES/EVENTS/ERAS, so a module that
 *  reached in for one presentation constant used to drag all 202 figure biographies
 *  into its chunk — that is how `/human-history/lessons` and `/scholarly`
 *  grew a 325 KB gzip chunk and broke the single-chunk budget. Import from
 *  here (or from the leaf data modules) when you do not need the datasets. */
export const REGIONS = [
  { id: 'asia', name: '亚洲', color: '#C8A951', emoji: 'mdi:terrain', desc: '文明摇篮——华夏、印度、两河文明在此诞生，丝绸之路连接东西方，唐宋盛世领先世界千年', highlights: ['黄河文明', '印度河文明', '两河流域', '丝绸之路', '唐宋盛世', '中国崛起'] },
  { id: 'europe', name: '欧洲', color: '#1E3A5F', emoji: 'mdi:pillar', desc: '希腊罗马文明奠定了西方思想基础，文艺复兴点燃了科学革命，工业革命改变了整个世界', highlights: ['古希腊', '罗马帝国', '文艺复兴', '工业革命', '两次大战', '欧盟'] },
  { id: 'africa', name: '非洲', color: '#8B4513', emoji: 'mdi:globe-model', desc: '人类的摇篮——所有现代人类都起源于非洲。古埃及、马里帝国、大津巴布韦证明了非洲的灿烂文明', highlights: ['人类起源', '古埃及', '马里帝国', '大津巴布韦', '班图迁徙', '独立运动'] },
  { id: 'americas', name: '美洲', color: '#2D6A4F', emoji: 'mdi:map', desc: '玛雅、阿兹特克、印加文明在新大陆独立发展，哥伦布到达后文明格局剧变', highlights: ['玛雅文明', '阿兹特克', '印加帝国', '哥伦布', '美国独立', '硅谷'] },
  { id: 'oceania', name: '大洋洲', color: '#4A148C', emoji: 'mdi:island', desc: '早期人类远航抵达澳大利亚，太平洋岛民发展出高超航海传统，现代则成为全球迁徙、殖民和气候议题的重要区域', highlights: ['澳洲定居', '波利尼西亚航海', '库克航行', '殖民扩张', '太平洋战争', '气候前线'] },
  { id: 'global', name: '全球', color: '#4A148C', emoji: 'mdi:earth', desc: '世界大战、冷战、互联网、AI——这些事件超越了大洲界限，影响着地球上的每一个人', highlights: ['全球化', '世界大战', '冷战', '互联网', 'AI革命', '气候变化'] },
];

export const CAT_LABELS = {
  politics: '政治', military: '军事', economy: '经济',
  culture: '文化', science: '科技', technology: '技术',
};

export const CAT_COLORS = {
  politics: '#C8A951', military: '#8B1A1A', economy: '#2D6A4F',
  culture: '#1E3A5F', science: '#4A148C', technology: '#8B4513',
};

export const REGION_LABELS = {
  asia: '亚洲', europe: '欧洲', africa: '非洲',
  americas: '美洲', oceania: '大洋洲', global: '全球',
};

export const RELATION_LABELS = {
  teacher: '师承',
  influence: '影响',
  contemporary: '同时代',
  rival: '对立',
  collaboration: '合作',
};

export const RELATION_COLORS = {
  teacher: '#c8a951',
  influence: '#2d6a4f',
  contemporary: '#1e3a5f',
  rival: '#8b1a1a',
  collaboration: '#4a148c',
};

export const FIGURE_RELATIONS = [
  { source: '老子', target: '孔子', type: 'teacher', desc: '孔子问礼于老子' },
  { source: '孔子', target: '孟子', type: 'teacher', desc: '孟子继承发展孔子学说' },
  { source: '苏格拉底', target: '柏拉图', type: 'teacher', desc: '柏拉图是苏格拉底的弟子' },
  { source: '柏拉图', target: '亚里士多德', type: 'teacher', desc: '亚里士多德在柏拉图学院学习二十年' },
  { source: '亚里士多德', target: '亚历山大大帝', type: 'teacher', desc: '亚里士多德是亚历山大的老师' },
  { source: '洛克', target: '伏尔泰', type: 'influence', desc: '伏尔泰在英国深受洛克影响' },
  { source: '洛克', target: '卢梭', type: 'influence', desc: '卢梭发展了洛克的社会契约论' },
  { source: '伏尔泰', target: '卢梭', type: 'rival', desc: '两人哲学立场对立但互相影响' },
  { source: '卢梭', target: '拿破仑', type: 'influence', desc: '卢梭思想影响法国大革命和拿破仑时代' },
  { source: '牛顿', target: '爱因斯坦', type: 'influence', desc: '爱因斯坦超越了牛顿力学体系' },
  { source: '达尔文', target: '马克思', type: 'influence', desc: '进化论影响了马克思的历史唯物主义' },
  { source: '黑格尔', target: '马克思', type: 'influence', desc: '马克思批判继承了黑格尔辩证法' },
  { source: '马克思', target: '恩格斯', type: 'collaboration', desc: '共同创立马克思主义' },
  { source: '哥白尼', target: '伽利略', type: 'influence', desc: '伽利略的观测有力支持日心说，当时还不能证伪第谷体系' },
  { source: '伽利略', target: '牛顿', type: 'influence', desc: '牛顿说"站在巨人的肩膀上"' },
  { source: '莎士比亚', target: '伏尔泰', type: 'influence', desc: '伏尔泰将莎士比亚介绍到法国' },
  { source: '甘地', target: '马丁·路德·金', type: 'influence', desc: '马丁·路德·金借鉴甘地非暴力策略' },
  { source: '曼德拉', target: '马丁·路德·金', type: 'contemporary', desc: '两人都是反种族歧视的象征' },
  { source: '孔子', target: '苏格拉底', type: 'contemporary', desc: '轴心时代东西方同时代思想巨人' },
  { source: '孔子', target: '释迦牟尼', type: 'contemporary', desc: '轴心时代东方两大思想体系创始人' },
  { source: '达芬奇', target: '伽利略', type: 'influence', desc: '达芬奇的科学观察启发了实验方法' },
  { source: '秦始皇', target: '凯撒', type: 'contemporary', desc: '东西方同时代帝国缔造者' },
  { source: '图灵', target: '乔布斯', type: 'influence', desc: '图灵机理论奠定了计算机基础' },
  { source: '邓小平', target: '乔布斯', type: 'contemporary', desc: '改革开放创造了苹果的制造基地' },
  { source: '居里夫人', target: '爱因斯坦', type: 'contemporary', desc: '两人同时代互相尊重的科学家' },
  { source: '诺贝尔', target: '居里夫人', type: 'influence', desc: '居里夫人两次获诺贝尔奖' },
  { source: '达尔文', target: '牛顿', type: 'influence', desc: '达尔文继承了英国经验科学传统' },
  { source: '孙中山', target: '毛泽东', type: 'influence', desc: '毛泽东继承发展了孙中山的革命事业' },
  { source: '图森·卢维杜尔', target: '曼德拉', type: 'influence', desc: '海地革命是反殖民斗争的先声' },
  { source: '贝多芬', target: '黑格尔', type: 'contemporary', desc: '德国古典主义在音乐和哲学上的双峰' },
  { source: '弗莱明', target: '屠呦呦', type: 'influence', desc: '抗生素发现启发了青蒿素研究' },
  { source: '汉尼拔', target: '凯撒', type: 'rival', desc: '迦太基与罗马的世纪对抗' },
  { source: '汉尼拔', target: '亚历山大大帝', type: 'influence', desc: '汉尼拔研究亚历山大战术' },
  { source: '阿育王', target: '释迦牟尼', type: 'influence', desc: '阿育王以佛法治理帝国' },
  { source: '汉武帝', target: '司马迁', type: 'contemporary', desc: '武帝时代司马迁撰写《史记》' },
  { source: '奥古斯都', target: '凯撒', type: 'teacher', desc: '屋大维是凯撒养子与继承人' },
  { source: '居鲁士大帝', target: '汉谟拉比', type: 'influence', desc: '波斯继承两河流域治理传统' },
  { source: '萨拉丁', target: '圣女贞德', type: 'contemporary', desc: '中世纪十字军时代的两种英雄叙事' },
  { source: '朱熹', target: '孔子', type: 'teacher', desc: '理学集大成者' },
  { source: '伊本·鲁世德', target: '亚里士多德', type: 'teacher', desc: '注释亚里士多德并传入欧洲' },
  { source: '忽必烈', target: '成吉思汗', type: 'teacher', desc: '继承并改造蒙古帝国' },
  { source: '伊丽莎白一世', target: '莎士比亚', type: 'contemporary', desc: '伊丽莎白时代英国文化高峰' },
  { source: '马丁·路德', target: '莎士比亚', type: 'contemporary', desc: '宗教改革与文艺复兴并行' },
  { source: '李白', target: '杜甫', type: 'contemporary', desc: '盛唐诗歌双峰' },
  { source: '鉴真', target: '释迦牟尼', type: 'influence', desc: '东传佛法的重要使者' },
  { source: '南丁格尔', target: '弗莱明', type: 'influence', desc: '现代护理与医学卫生革命' },
  { source: '麦哲伦', target: '哥伦布', type: 'influence', desc: '大航海时代的延续' },
  { source: '瓦斯科·达·伽马', target: '麦哲伦', type: 'influence', desc: '开辟欧洲至亚洲海上通道' },
  { source: '开普勒', target: '哥白尼', type: 'teacher', desc: '完善日心说椭圆轨道' },
  { source: '开普勒', target: '伽利略', type: 'contemporary', desc: '科学革命同时代先驱' },
  { source: '薛定谔', target: '爱因斯坦', type: 'contemporary', desc: '量子力学与相对论的对话' },
  { source: '哈特谢普苏特', target: '埃及艳后', type: 'teacher', desc: '埃及女性统治传统' },
  { source: '李光耀', target: '邓小平', type: 'contemporary', desc: '亚洲现代化路径的两种实验' },
  { source: '特库姆塞', target: '图森·卢维杜尔', type: 'contemporary', desc: '美洲反殖民与反扩张抵抗' },
  { source: '罗莎·卢森堡', target: '马克思', type: 'teacher', desc: '德国社会主义理论家' },
  { source: '杜鲁门', target: '丘吉尔', type: 'contemporary', desc: '二战后冷战格局塑造者' },
  { source: '丰臣秀吉', target: '郑和', type: 'influence', desc: '东亚海上贸易与权力竞争' },
];

export { FIGURE_EVENT_LINKS } from './figure-event-links.js';
