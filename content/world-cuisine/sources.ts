export interface CuisineSource {
  title: string;
  href: string;
}

export const FOOD_REFERENCE: CuisineSource = {
  title: "Alan Davidson《牛津食物指南》第三版，牛津大学出版社，2014",
  href: "https://doi.org/10.1093/acref/9780199677337.001.0001",
};

export const CHINA_REFERENCE: CuisineSource = {
  title: "E. N. Anderson《The Food of China》，耶鲁大学出版社，1988",
  href: "https://yalebooks.yale.edu/book/9780300047394/the-food-of-china/",
};

export const CHINA_CUISINES: CuisineSource = {
  title: "中国国务院新闻办公室，Eight Major Chinese Cuisines（八大菜系）",
  href: "https://english.scio.gov.cn/featured/chinakeywords/2024-08/30/content_117397262.htm",
};

export const JAPAN_REFERENCE: CuisineSource = {
  title: "日本农林水产省《Our Regional Cuisines》地方料理数据库",
  href: "https://www.maff.go.jp/e/policies/market/k_ryouri/index.html",
};

export const TAMIL_REFERENCE: CuisineSource = {
  title: "印度旅游部，金奈地方饮食指南",
  href: "https://www.incredibleindia.gov.in/en/tamil-nadu/chennai/a-foodies-guide-to-trying-local",
};

export const CUISINE_SOURCES: Readonly<Record<string, readonly CuisineSource[]>> = {
  china: [CHINA_REFERENCE, CHINA_CUISINES],
  japan: [JAPAN_REFERENCE, FOOD_REFERENCE],
  india: [TAMIL_REFERENCE, FOOD_REFERENCE],
  korea: [
    {
      title: "联合国教科文组织，Kimjang（共同制作和分享泡菜），2013",
      href: "https://ich.unesco.org/en/RL/kimjang-making-and-sharing-kimchi-in-the-republic-of-korea-00881",
    },
    FOOD_REFERENCE,
  ],
  france: [
    {
      title: "联合国教科文组织，法国人的美食餐，2010",
      href: "https://ich.unesco.org/en/RL/gastronomic-meal-of-the-french-00437",
    },
    FOOD_REFERENCE,
  ],
  italy: [
    {
      title: "联合国教科文组织，那不勒斯披萨师技艺，2017",
      href: "https://ich.unesco.org/en/RL/art-of-neapolitan-pizzaiuolo-00722",
    },
    FOOD_REFERENCE,
  ],
  mexico: [
    {
      title: "联合国教科文组织，墨西哥传统饮食与米却肯范例，2010",
      href: "https://ich.unesco.org/en/RL/traditional-mexican-cuisine-ancestral-ongoing-community-culture-the-michoacan-paradigm-00400",
    },
    FOOD_REFERENCE,
  ],
  russia: [
    {
      title: "俄罗斯博物馆，《邀请赴宴：俄罗斯博物馆食谱展》",
      href: "https://rusmuseum.ru/exhibitions/archive/an-invitation-to-dinner-cookbook-of-the-russian-museum/",
    },
    FOOD_REFERENCE,
  ],
  "central-asia": [
    {
      title: "联合国教科文组织，乌兹别克抓饭的文化和传统，2016",
      href: "https://ich.unesco.org/en/RL/palovculture-and-tradition-01166",
    },
    FOOD_REFERENCE,
  ],
  "peru-andes": [
    {
      title: "联合国教科文组织，秘鲁柑汁鱼，2023",
      href: "https://ich.unesco.org/en/RL/practices-and-meanings-associated-with-the-preparation-and-consumption-of-ceviche-an-expression-of-peruvian-traditional-cuisine-01952",
    },
    FOOD_REFERENCE,
  ],
  "pacific-islands": [
    {
      title: "萨摩亚旅游局，萨摩亚地方饮食与烹饪",
      href: "https://www.samoa.travel/discover/our-food-and-cuisine/",
    },
    FOOD_REFERENCE,
  ],
  "west-africa": [
    {
      title: "联合国教科文组织，塞内加尔鱼饭 Ceebu Jën，2021",
      href: "https://ich.unesco.org/en/RL/ceebu-jn-the-culinary-art-of-senegal-01748",
    },
    FOOD_REFERENCE,
  ],
};
