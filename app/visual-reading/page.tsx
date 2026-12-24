import type { Metadata } from "next";
import Link from "next/link";
import {
  PAGE_FRAME_CLASS,
  PAGE_LEDE_CLASS,
  PAGE_TITLE_CLASS,
} from "@/components/chrome/page-frame";
import { CUISINE_VISUAL_LINKS, visualLinksForDomain } from "@/content/visual-reading";
import { getClustersWithDomains } from "@/lib/domain-clusters";
import { DOMAIN_IDENTITIES } from "@/lib/domain-identity";
import { VISUAL_READING_PATH } from "@/lib/visual-reading-path";
import styles from "./visual-reading.module.css";

const FEATURED_READS = 4;

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "看图与动手 · Episteme 格致",
  description: "从观测原图、原始数据、机制剖面和能动手的演算进入格致文章。",
  alternates: { canonical: VISUAL_READING_PATH },
};

export default function VisualReadingPage() {
  const clusters = getClustersWithDomains(
    DOMAIN_IDENTITIES.filter((domain) => visualLinksForDomain(domain.id).length)
  );
  return (
    <div className={PAGE_FRAME_CLASS}>
      <header className="mb-7">
        <h1 className={PAGE_TITLE_CLASS}>看图与动手</h1>
        <p className={PAGE_LEDE_CLASS}>
          同一张图可以引出一个很具体的问题。沿着原始观测、数据和结构图先做一次判断，再回正文看证据能支持到哪里。
        </p>
      </header>
      <nav aria-label="按学科跳转" className={styles.jump}>
        {clusters.flatMap(({ domains }) =>
          domains.map(({ id, title }) => (
            <a key={id} href={`#visual-${id}`}>
              {title}
            </a>
          ))
        )}
        <a href="#visual-cuisine">世界饮食</a>
      </nav>
      {clusters.map((cluster) => (
        <section className={styles.cluster} key={cluster.id} aria-labelledby={cluster.id}>
          <h2 id={cluster.id}>{cluster.label}</h2>
          <div className={styles.domains}>
            {cluster.domains.map((domain) => (
              <section
                key={domain.id}
                className={styles.domain}
                aria-labelledby={`visual-${domain.id}`}
              >
                <h3 id={`visual-${domain.id}`}>
                  <Link href={`/${domain.id}`} prefetch={false}>
                    {domain.title}
                  </Link>
                </h3>
                <DomainReadings items={visualLinksForDomain(domain.id)} />
              </section>
            ))}
          </div>
        </section>
      ))}
      <section className={styles.cluster} aria-labelledby="visual-cuisine">
        <h2 id="visual-cuisine">世界饮食</h2>
        <div className={styles.domain}>
          <ReadingList items={CUISINE_VISUAL_LINKS} />
          <Link href="/world-cuisine" prefetch={false}>
            浏览世界饮食图册 →
          </Link>
        </div>
      </section>
    </div>
  );
}

function DomainReadings({ items }: { items: ReturnType<typeof visualLinksForDomain> }) {
  const remaining = items.slice(FEATURED_READS);
  return (
    <>
      <ReadingList items={items.slice(0, FEATURED_READS)} />
      {remaining.length > 0 && (
        <details className={styles.more}>
          <summary>查看其余 {remaining.length} 篇</summary>
          <ReadingList items={remaining} />
        </details>
      )}
    </>
  );
}

function ReadingList({ items }: { items: ReturnType<typeof visualLinksForDomain> }) {
  return (
    <ul className={styles.readings}>
      {items.map(({ href, title, kind }) => (
        <li key={href}>
          <Link href={href} prefetch={false}>
            <span>{title}</span>
            <small>{kind}</small>
          </Link>
        </li>
      ))}
    </ul>
  );
}
