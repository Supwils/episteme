import Link from "next/link";
import type { Metadata } from "next";
import PhilosophyTimelineClient from "./PhilosophyTimelineClient";

export const metadata: Metadata = {
  title: "哲学时间线 — 哲学思想 — Episteme · 格致",
  description: "从古希腊到当代的哲学思想发展时间线，浏览重要思想事件",
  openGraph: {
    title: "哲学时间线 — 哲学思想",
    description: "从古希腊到当代的哲学思想发展时间线，浏览重要思想事件",
    type: "website",
  },
};

export default function TimelinePage() {
  return (
    <>
      <PhilosophyTimelineClient />
      <p className="px-6 pb-12">
        <Link href="/philosophy/thinkers" className="underline">
          按哲学家阅读思想史
        </Link>
      </p>
    </>
  );
}
