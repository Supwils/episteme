import Link from "next/link";

export function ArtsDisclaimer() {
  return (
    <p className="text-fg-muted text-[13px]">
      图形经过简化，用来帮助理解。有机会的话，请去看看原作。
    </p>
  );
}

export function ArtsLinks({ items }: { items: readonly { href: string; label: string }[] }) {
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
