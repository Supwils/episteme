import type { GlyphName } from "@/components/design/Glyph";
import { LAB_CATALOG_PATH } from "@/lib/lab-catalog-path";
import { VISUAL_READING_PATH } from "@/lib/visual-reading-path";
import { CUISINE_ROOT, CUISINE_TITLE } from "@/lib/world-cuisine-identity";

export interface NavItem {
  href: string;
  label: string;
  /** One short line on what the reader finds there. */
  note?: string;
  /** Accent for the item's rule (subject tabs); ignored when a glyph is given. */
  color?: string;
  /** Engraved function icon (components/design/Glyph). */
  glyph?: GlyphName;
}

/** A labelled group of items inside a dropdown panel. */
export interface NavSection {
  label: string;
  items: NavItem[];
}

export interface NavGroup {
  label: string;
  sections: NavSection[];
}

export function currentNavLocation(
  pathname: string,
  href: string
): "page" | "location" | undefined {
  if (pathname === href) return "page";
  if (pathname.startsWith(`${href}/`)) return "location";
}

/** Entries that open the header sheet. The last two are sections of EXPLORE_GROUP. */
export const HEADER_MENUS = {
  subjects: "学科",
  read: "阅读",
  explore: "图与实验",
} as const;

export type HeaderMenuId = keyof typeof HEADER_MENUS;

/**
 * Cross-domain entry points: the one list behind the header menus, the phone
 * drawer, the no-script menu and both footers. The 22 domains are not listed
 * here: the header sheet derives them from the domain identities (lib/atlas.ts).
 */
export const EXPLORE_GROUP: NavGroup = {
  label: "探索",
  sections: [
    {
      label: "阅读",
      items: [
        { href: "/read", label: "阅读路线", note: "顺着章节读完一个主题", glyph: "route" },
        { href: "/daily", label: "每日知识", note: "今天的文章和历史上的今天", glyph: "daily" },
        { href: "/curiosities", label: "奇趣知识", note: "少有人知的真实事实", glyph: "curiosity" },
        { href: CUISINE_ROOT, label: CUISINE_TITLE, note: "菜系、菜肴与食谱", glyph: "cuisine" },
        { href: "/random", label: "随机一篇", note: "换一个没想到的题目", glyph: "random" },
        { href: "/search", label: "全站搜索", note: "按标题和正文查找", glyph: "search" },
      ],
    },
    {
      label: "图与实验",
      items: [
        { href: "/knowledge-graph", label: "知识图谱", note: "查看概念之间的联系", glyph: "graph" },
        { href: "/knowledge-summit", label: "格致山", note: "按难度俯瞰全部文章", glyph: "summit" },
        { href: LAB_CATALOG_PATH, label: "互动实验", note: "改变参数，观察结果", glyph: "lab" },
        {
          href: VISUAL_READING_PATH,
          label: "看图与动手",
          note: "从一张图开始判断",
          glyph: "plate",
        },
        { href: "/molecules", label: "分子图鉴", note: "旋转分子的立体结构", glyph: "molecules" },
        {
          href: "/human-history/timeline",
          label: "历史时间线",
          note: "从远古浏览到当代",
          glyph: "timeline",
        },
      ],
    },
  ],
};

export const EXPLORE_ITEMS: readonly NavItem[] = EXPLORE_GROUP.sections.flatMap(
  (section) => section.items
);
