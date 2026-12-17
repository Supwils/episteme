import type { Metadata } from "next";
import { Library } from "@/components/library/Library";
import { DOMAIN_IDENTITIES } from "@/lib/domain-identity";
import "./desk.css";
import "./room.css";
import "./binding.css";
import "./paper.css";
import "./reader.css";

export const dynamic = "force-static";
export const metadata: Metadata = {
  title: "藏书阁 — Episteme · 格致",
  description: "从书架上选一门学科，翻开目录，逐页阅读格致文章。",
  alternates: { canonical: "/new" },
};

export default function LibraryPage() {
  return (
    <>
      <Library />
      <noscript>
        <nav aria-label="学科目录" className="p-6">
          {DOMAIN_IDENTITIES.map(({ id, title }) => (
            <a className="block py-2" key={id} href={`/${id}`}>
              {title}
            </a>
          ))}
        </nav>
      </noscript>
    </>
  );
}
