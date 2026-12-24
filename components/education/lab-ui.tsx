import Link from "next/link";

export function EducationDisclaimer() {
  return (
    <p className="text-fg-muted text-[13px]">
      图形和示例经过简化，用来帮助理解概念，不代表任何真实的学生或班级。
    </p>
  );
}

export function EducationLinks({ items }: { items: readonly { href: string; label: string }[] }) {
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
