import { FIGURE_EVENT_LINKS } from "@/content/human-history/data/figure-event-links";
import { ERAS } from "@/content/human-history/data/eras";
import { EVENTS } from "@/content/human-history/data/events";

export type EventRelationType = "caused" | "influenced" | "contemporary" | "reacted-to";

export type EventRelation = {
  source: string;
  target: string;
  type: EventRelationType;
  description: string;
};

export type FigureEventRole = (typeof FIGURE_EVENT_LINKS)[number]["role"];

export type FigureEventLink = {
  figureId: string;
  eventId: string;
  role: FigureEventRole;
};

interface EventRecord {
  year: number;
  title: string;
  desc: string;
  era: string;
  region: string;
  cat: string;
}

interface EraRecord {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
}

const eras = ERAS as unknown as EraRecord[];
const events = EVENTS as unknown as EventRecord[];

const eventTitleSet = new Set(events.map((e) => e.title));

const CAUSAL_CHAINS: { source: string; target: string; type: EventRelationType; desc: string }[] = [
  {
    source: "认知革命",
    target: "走出非洲",
    type: "caused",
    desc: "认知能力突破使远距离迁徙成为可能",
  },
  {
    source: "走出非洲",
    target: "与尼安德特人共存",
    type: "caused",
    desc: "智人进入欧洲后与尼安德特人相遇",
  },
  {
    source: "走出非洲",
    target: "洞窟壁画",
    type: "influenced",
    desc: "迁徙至欧洲的智人发展出艺术表达",
  },
  {
    source: "控制用火",
    target: "农业革命",
    type: "influenced",
    desc: "用火技术为定居和农业准备了条件",
  },
  { source: "农业革命", target: "杰里科建城", type: "caused", desc: "食物盈余催生了永久定居点" },
  {
    source: "杰里科建城",
    target: "加泰土丘",
    type: "influenced",
    desc: "定居文化向更大规模聚落发展",
  },
  {
    source: "农业革命",
    target: "仰韶文化",
    type: "influenced",
    desc: "黄河流域农业定居催生彩陶文化",
  },
  {
    source: "农业革命",
    target: "铜器时代",
    type: "influenced",
    desc: "定居社会的需求推动了金属冶炼",
  },
  {
    source: "铜器时代",
    target: "古腾堡印刷术",
    type: "influenced",
    desc: "冶金传统最终发展为铸造活字",
  },
  {
    source: "蔡伦改进造纸",
    target: "古腾堡印刷术",
    type: "influenced",
    desc: "造纸术西传为印刷术提供了载体",
  },
  {
    source: "古腾堡印刷术",
    target: "宗教改革",
    type: "caused",
    desc: "印刷术使路德的论纲迅速传播",
  },
  { source: "宗教改革", target: "日心说", type: "influenced", desc: "宗教改革释放了思想自由空间" },
  { source: "日心说", target: "牛顿力学", type: "influenced", desc: "哥白尼革命开启了科学革命" },
  {
    source: "牛顿力学",
    target: "美国独立",
    type: "influenced",
    desc: "科学革命的理性精神催生启蒙运动",
  },
  {
    source: "牛顿力学",
    target: "法国大革命",
    type: "influenced",
    desc: "启蒙思想的传播动摇了旧制度根基",
  },
  {
    source: "法国大革命",
    target: "海地独立",
    type: "caused",
    desc: "法国大革命的自由平等理念激发海地革命",
  },
  {
    source: "美国独立",
    target: "法国大革命",
    type: "influenced",
    desc: "美国革命的成功为法国提供了范例",
  },
  {
    source: "法国大革命",
    target: "《共产党宣言》",
    type: "influenced",
    desc: "法国革命传统影响了社会主义思想",
  },
  {
    source: "秦统一六国",
    target: "罗马共和国",
    type: "contemporary",
    desc: "东西方同时建立大一统帝国",
  },
  {
    source: "张骞出使西域",
    target: "罗马帝国",
    type: "influenced",
    desc: "丝绸之路将汉朝与罗马世界连接",
  },
  { source: "一战爆发", target: "十月革命", type: "caused", desc: "一战的惨烈催生了俄国革命" },
  {
    source: "一战爆发",
    target: "辛亥革命",
    type: "influenced",
    desc: "国际格局变动加速了中国帝制终结",
  },
  {
    source: "十月革命",
    target: "新中国成立",
    type: "influenced",
    desc: "马列主义传入中国改变了革命道路",
  },
  { source: "二战爆发", target: "二战结束", type: "caused", desc: "全面战争必然走向终战" },
  { source: "二战结束", target: "新中国成立", type: "influenced", desc: "二战后东亚格局重组" },
  {
    source: "二战结束",
    target: "人类登月",
    type: "influenced",
    desc: "二战火箭技术发展为太空竞赛奠基",
  },
  {
    source: "柏林墙倒塌",
    target: "改革开放",
    type: "influenced",
    desc: "冷战结束推动了全球化进程",
  },
  {
    source: "改革开放",
    target: "AI大爆发",
    type: "influenced",
    desc: "中国融入全球体系加速了技术扩散",
  },
  {
    source: "蒙古帝国",
    target: "黑死病",
    type: "influenced",
    desc: "蒙古和平促进了欧亚交流但也传播了瘟疫",
  },
  {
    source: "十字军东征",
    target: "文艺复兴",
    type: "influenced",
    desc: "十字军带回了阿拉伯保存的古典文献",
  },
  {
    source: "阿拔斯王朝",
    target: "十字军东征",
    type: "reacted-to",
    desc: "伊斯兰世界的扩张引发了基督教世界的回应",
  },
  {
    source: "麦哲伦环球航行",
    target: "哥伦布发现新大陆",
    type: "influenced",
    desc: "大航海时代的延续与深入",
  },
  { source: "蒙古帝国", target: "明朝建立", type: "reacted-to", desc: "蒙古统治的瓦解催生了明朝" },
];

function buildContemporaryRelations(): EventRelation[] {
  const relations: EventRelation[] = [];
  const seen = new Set<string>();

  const eventsByEra: Record<string, EventRecord[]> = {};
  for (const ev of events) {
    if (!eventsByEra[ev.era]) eventsByEra[ev.era] = [];
    eventsByEra[ev.era]!.push(ev);
  }

  for (const era of eras) {
    const eraEvents = eventsByEra[era.id];
    if (!eraEvents || eraEvents.length < 2) continue;

    const eraObj = ERAS.find((e) => e.id === era.id);
    const keyEvents = (eraObj as unknown as { keyEvents?: string[] })?.keyEvents ?? [];

    for (let i = 0; i < eraEvents.length; i++) {
      for (let j = i + 1; j < eraEvents.length; j++) {
        const a = eraEvents[i]!;
        const b = eraEvents[j]!;

        if (a.region !== b.region) {
          const key = `${a.title}|${b.title}|contemporary`;
          const reverseKey = `${b.title}|${a.title}|contemporary`;
          if (seen.has(key) || seen.has(reverseKey)) continue;

          const isKeyA = keyEvents.includes(a.title);
          const isKeyB = keyEvents.includes(b.title);
          if (isKeyA || isKeyB || Math.abs(a.year - b.year) < 200) {
            seen.add(key);
            relations.push({
              source: a.title,
              target: b.title,
              type: "contemporary",
              description: `${a.title}与${b.title}发生于同一时代但不同地区`,
            });
          }
        }
      }
    }
  }

  return relations;
}

function buildCausalRelations(): EventRelation[] {
  const relations: EventRelation[] = [];

  for (const chain of CAUSAL_CHAINS) {
    if (!eventTitleSet.has(chain.source) || !eventTitleSet.has(chain.target)) continue;
    relations.push({
      source: chain.source,
      target: chain.target,
      type: chain.type,
      description: chain.desc,
    });
  }

  return relations;
}

let cachedEventRelations: EventRelation[] | null = null;
let cachedFigureEventLinks: FigureEventLink[] | null = null;

export function getEventRelationships(): EventRelation[] {
  if (cachedEventRelations) return cachedEventRelations;

  const contemporary = buildContemporaryRelations();
  const causal = buildCausalRelations();

  const all = [...causal, ...contemporary];
  const deduped = deduplicateRelations(all);

  cachedEventRelations = deduped;
  return deduped;
}

export function getFigureEventLinks(): FigureEventLink[] {
  if (cachedFigureEventLinks) return cachedFigureEventLinks;

  const links: FigureEventLink[] = [];

  for (const link of FIGURE_EVENT_LINKS) {
    if (!eventTitleSet.has(link.eventTitle)) continue;
    links.push({
      figureId: link.figure,
      eventId: link.eventTitle,
      role: link.role,
    });
  }

  cachedFigureEventLinks = links;
  return links;
}

export function getEventRelationsByTitle(title: string): EventRelation[] {
  return getEventRelationships().filter((r) => r.source === title || r.target === title);
}

export function getFigureLinksByEvent(eventTitle: string): FigureEventLink[] {
  return getFigureEventLinks().filter((l) => l.eventId === eventTitle);
}

export function getFigureLinksByFigure(figureId: string): FigureEventLink[] {
  return getFigureEventLinks().filter((l) => l.figureId === figureId);
}

function deduplicateRelations(relations: EventRelation[]): EventRelation[] {
  const seen = new Set<string>();
  const result: EventRelation[] = [];
  for (const rel of relations) {
    const key = `${rel.source}|${rel.target}|${rel.type}`;
    const reverseKey = `${rel.target}|${rel.source}|${rel.type}`;
    if (!seen.has(key) && !seen.has(reverseKey)) {
      seen.add(key);
      result.push(rel);
    }
  }
  return result;
}
