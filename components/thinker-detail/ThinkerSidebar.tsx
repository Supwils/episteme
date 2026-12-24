import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";

interface ThinkerSidebarProps {
  accent: string;
  era: string;
  school: string;
  readMinutes: number;
  wordCount: number;
  relatedThinkers: {
    slug: string;
    title: string;
    philosopher: string;
    era: string;
  }[];
}

// No <aside> or sticky wrapper here: the page hosts this inside the shared
// <ArticleSidebar>, which owns the sticky-follow behavior. A nested aside
// collapses to content height and starves `sticky` of travel room.
export default function ThinkerSidebar({
  accent,
  era,
  school,
  readMinutes,
  wordCount,
  relatedThinkers,
}: ThinkerSidebarProps) {
  return (
    <>
      <TableOfContents accentColor={accent} />
      <SidebarCard title="人物信息">
        <SidebarFacts
          rows={[
            { label: "时代", value: era },
            { label: "流派", value: school },
            { label: "阅读时长", value: `约 ${readMinutes} 分钟` },
            { label: "字数", value: wordCount.toLocaleString() },
          ]}
        />
      </SidebarCard>
      {relatedThinkers.length > 0 && (
        <SidebarCard title="相关哲学家">
          <SidebarLinks
            links={relatedThinkers.map((thinker) => ({
              href: `/philosophy/thinkers/${thinker.slug}`,
              title: thinker.title,
              note: `${thinker.philosopher} · ${thinker.era}`,
            }))}
          />
        </SidebarCard>
      )}
    </>
  );
}
