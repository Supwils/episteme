import Link from "next/link";
import { cn } from "@/components/ui/utils/cn";

const LINK_CLASS =
  "text-fg-muted hover:text-fg-primary inline-flex items-center underline-offset-4 transition-colors hover:underline max-lg:min-h-11";

/** 首页 › 学科 › 板块 › 本篇. */
export default function Breadcrumb({
  items,
  className,
}: {
  items: readonly { label: string; href?: string }[];
  className?: string;
}) {
  return (
    <nav aria-label="当前位置" className={cn("text-fg-muted print-hidden mb-6 text-sm", className)}>
      <ol role="list" className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link href="/" className={LINK_CLASS}>
            首页
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex max-w-full min-w-0 items-center gap-2">
            <span aria-hidden="true" className="text-fg-disabled">
              ›
            </span>
            {item.href ? (
              <Link href={item.href} className={LINK_CLASS}>
                {item.label}
              </Link>
            ) : (
              <span
                aria-current={index === items.length - 1 ? "page" : undefined}
                className="text-fg-secondary min-w-0 truncate"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
