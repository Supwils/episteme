import Link from "next/link";
import { EXPLORE_GROUP } from "./nav-data";

export function NoScriptNavigation({
  more = [],
}: {
  more?: readonly { href: string; label: string }[];
}) {
  return (
    <noscript>
      <details className="text-sm sm:relative">
        <summary className="min-h-11 cursor-pointer content-center px-2">导航</summary>
        <div className="border-border-subtle bg-bg-overlay absolute inset-x-2 top-full z-50 grid max-h-[min(70dvh,calc(100dvh-7rem))] overflow-y-auto overscroll-contain rounded-md border p-2 shadow-lg sm:inset-x-auto sm:right-0 sm:w-48">
          <Link className="px-3 py-2" href="/#atlas-title">
            学科目录
          </Link>
          {[...more, ...EXPLORE_GROUP.sections.flatMap((section) => section.items)].map((item) => (
            <a key={item.href} className="px-3 py-2" href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
      </details>
    </noscript>
  );
}
