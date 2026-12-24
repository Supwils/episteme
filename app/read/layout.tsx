import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";

export const metadata: Metadata = withCanonicalPath("/read", {
  title: "阅读路线 — Episteme · 格致",
  description: "像读一本书那样探索知识：沿一条精心编排的路线，把一个主题从头读到尾。",
  openGraph: {
    title: "阅读路线 — Episteme · 格致",
    description: "像读一本书那样，沿一条精心编排的路线读完一个主题。",
    type: "website",
  },
});

export default function ReadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
