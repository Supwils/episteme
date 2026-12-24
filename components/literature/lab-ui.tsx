import Link from "next/link";

export function LiteratureDisclaimer() {
  return (
    <p className="text-fg-muted text-[13px]">
      图形经过简化，用来帮助理解。想体会作品本身，最好还是读原书。
    </p>
  );
}

export function LiteratureLinks({ items }: { items: readonly { href: string; label: string }[] }) {
  return (
    <div className="flex flex-wrap gap-4 pt-2 text-[13.5px]">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="text-accent-gold hover:underline">
          {item.label} →
        </Link>
      ))}
    </div>
  );
}
