import Link from "next/link";

export function SociologyLabDisclaimer() {
  return (
    <p className="text-fg-muted text-[13px]">
      这是一个简化模型，数字由公式算出，不来自真实调查，也不能用来预测某个人的将来。
    </p>
  );
}

export function SociologyLabLinks({
  items,
}: {
  items: readonly { href: string; label: string }[];
}) {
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
