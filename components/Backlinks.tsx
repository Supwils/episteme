import Link from "next/link";
import { DOMAINS } from "@/lib/data";
import { domainLabelOf, domainOf, groupBacklinks, type Backlink } from "@/lib/backlinks";
import { getSubjectNav } from "@/lib/subject-nav";
import { CUISINE_ACCENT, CUISINE_SECTION } from "@/lib/world-cuisine-identity";

// Canonical per-domain accents (lib/data is the same source the domain cards and
// nav use). Colour is carried by the dot and never by the label text, so both
// themes keep using foreground tokens that already clear WCAG AA.
const ACCENT_BY_DOMAIN: Record<string, string> = Object.fromEntries([
  ...DOMAINS.map((d) => [d.id, d.glowColor]),
  [CUISINE_SECTION, CUISINE_ACCENT],
]);

function backlinkSection(url: string) {
  const nav = getSubjectNav(domainOf(url));
  const path = url.split("/").slice(0, 3).join("/");
  return (
    nav?.items.find((item) => item.href === path)?.label ??
    nav?.more?.find((item) => item.href === path)?.label
  );
}

function BacklinkPill({ link, group }: { link: Backlink; group: Backlink[] }) {
  const namesakes = group.filter((other) => other.url !== link.url && other.title === link.title);
  let title = link.title;
  if (namesakes.length > 0) {
    const section = backlinkSection(link.url);
    const qualifier =
      section && namesakes.every((other) => backlinkSection(other.url) !== section)
        ? section
        : link.url;
    title = `${title} · ${qualifier}`;
  }
  return (
    <Link
      href={link.url}
      className="border-border-faint text-fg-secondary hover:border-accent-gold hover:text-accent-gold inline-flex items-center rounded-full border px-3 py-1.5 text-[13px] transition-colors"
    >
      {title}
    </Link>
  );
}

/**
 * "Referenced by" panel — the reverse of the inline `[[wiki-links]]`. Lists the
 * articles that link here so the cross-reference web is navigable in both
 * directions, and splits out the ones that come from *other* knowledge domains.
 * Those cross-domain inbound links are the platform's differentiator (319 of
 * 2740) yet used to render indistinguishably inside one flat pill list.
 *
 * A server component on purpose: the generated index is ~275 KB, so looking it
 * up on the client shipped the whole thing (~40 KB gzip) to every article page
 * just to read a single entry.
 */
export function Backlinks({ url }: { url: string }) {
  const { sameDomain, crossDomain, total } = groupBacklinks(url);
  if (total === 0) return null;

  const crossCount = total - sameDomain.length;

  const home = domainOf(url);
  const groups = [...crossDomain];
  if (sameDomain.length > 0) {
    groups.push({ domain: home, label: domainLabelOf(home), links: sameDomain });
  }

  return (
    <section className="print-hidden border-border-faint mt-10 border-t pt-6" aria-label="被引用">
      <h2 className="font-display text-fg-primary text-lg font-semibold">引用这篇文章的条目</h2>
      <p className="text-fg-muted mt-1 mb-4 text-sm">
        共 {total} 篇{crossCount > 0 && `，其中 ${crossCount} 篇来自其他栏目`}
      </p>
      <div className="grid grid-cols-2 items-start gap-2 md:grid-cols-3">
        {groups.map(({ domain, label, links }) => (
          <details
            key={domain}
            open={total <= 3}
            className="group border-border-faint bg-bg-panel rounded-md border open:col-span-full"
          >
            <summary className="text-fg-primary flex min-h-11 cursor-pointer list-none items-center gap-2 px-3 py-2 text-sm [&::-webkit-details-marker]:hidden">
              <span
                aria-hidden
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: ACCENT_BY_DOMAIN[domain] ?? "currentColor" }}
              />
              <span>{label}</span>
              <span className="text-fg-muted ml-auto tabular-nums">{links.length}</span>
              <span aria-hidden className="text-fg-muted group-open:rotate-90">
                ›
              </span>
            </summary>
            <ul className="flex flex-wrap gap-2 px-3 pb-3">
              {links.map((link) => (
                <li key={link.url}>
                  <BacklinkPill link={link} group={links} />
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
