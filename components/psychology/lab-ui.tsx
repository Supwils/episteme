import Link from "next/link";

export function PsychologyLabDisclaimer() {
  return (
    <p className="text-fg-muted text-sm">
      这是等方差正态的是否判断示意。它不是某一名被试的击中率，也不安排隔离、暗室或真实检测步骤。
    </p>
  );
}

export function PsychologyLabLinks({
  items,
}: {
  items: readonly { href: string; label: string }[];
}) {
  return (
    <div className="flex flex-wrap gap-x-6 pt-2 text-sm">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-brass-ink inline-flex min-h-11 items-center underline-offset-4 hover:underline"
        >
          {item.label} →
        </Link>
      ))}
    </div>
  );
}
