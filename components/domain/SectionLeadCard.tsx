import Link from "next/link";
import { FigureDrawing } from "@/components/markdown/Figure";
import { SpritePlate } from "@/components/design/SpriteSeal";
import type { SectionListEntry } from "@/components/domain/DomainSectionListBrowser";
import { isSealDomain } from "@/lib/design/seals";
import { loadRegisteredImage } from "@/lib/image-rights";
import type { SectionLead, SectionPicture } from "@/lib/section-leads";

function LeadPicture({
  domain,
  accent,
  picture,
}: {
  domain: string;
  accent: string;
  picture?: SectionPicture;
}) {
  if (picture?.kind === "figure") {
    return (
      <div className="section-lead__picture section-lead__figure">
        <FigureDrawing id={picture.id} accent={accent} />
      </div>
    );
  }
  const image = picture && loadRegisteredImage(picture.id);
  if (image) {
    return (
      <figure className="section-lead__picture">
        {/* Build-time WebP variants, as in RegisteredImage. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/${image.variants[0]!.file}`}
          srcSet={image.variants.map(({ file, width }) => `/images/${file} ${width}w`).join(", ")}
          sizes="(min-width: 900px) 34rem, 100vw"
          width={image.width}
          height={image.height}
          alt={picture.kind === "image" ? picture.alt : ""}
          decoding="async"
        />
        {image.attribution && <figcaption>{image.attribution}</figcaption>}
      </figure>
    );
  }
  return isSealDomain(domain) ? (
    <SpritePlate domain={domain} accent={accent} className="section-lead__picture" />
  ) : null;
}

/** Where a newcomer starts: one article with its picture, then three more by name. */
export function SectionLeadCard({
  domain,
  section,
  accent,
  lead,
  entries,
}: {
  domain: string;
  section: string;
  accent: string;
  lead: SectionLead;
  entries: readonly SectionListEntry[];
}) {
  const bySlug = new Map(entries.map((entry) => [entry.slug, entry]));
  const first = bySlug.get(lead.slug);
  if (!first) return null;
  const next = lead.next.flatMap(({ slug, refs }) => {
    const entry = bySlug.get(slug);
    return entry ? [{ slug, refs, title: entry.title }] : [];
  });
  const href = (slug: string) => `/${domain}/${section}/${slug}`;
  return (
    <section className="section-lead" aria-label="从这里开始">
      <LeadPicture domain={domain} accent={accent} picture={lead.picture} />
      <div>
        <p className="section-lead__label">先读这篇，全站有 {lead.refs} 篇文章引用它</p>
        <h2>
          <Link href={href(first.slug)} prefetch={false}>
            {first.title}
          </Link>
        </h2>
        {first.excerpt && <p className="section-lead__excerpt">{first.excerpt}</p>}
        {next.length > 0 && (
          <>
            <h3>接着读</h3>
            <ul>
              {next.map(({ slug, refs, title }) => (
                <li key={slug}>
                  <Link href={href(slug)} prefetch={false}>
                    {title}
                  </Link>
                  <span>{refs} 篇引用</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
