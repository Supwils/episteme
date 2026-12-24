import type { Metadata } from "next";
import Link from "next/link";
import {
  PAGE_FRAME_CLASS,
  PAGE_LEDE_CLASS,
  PAGE_TITLE_CLASS,
} from "@/components/chrome/page-frame";
import { MoleculeViewer } from "@/components/molecule/MoleculeViewer";
import { MOLECULES, MOLECULE_DOMAIN_ACCENT, MOLECULE_DOMAIN_LABEL } from "@/lib/molecules";

export const metadata: Metadata = {
  title: "分子图鉴 — 真实的三维分子结构 — Episteme · 格致",
  description:
    "用真实的实验测定结构（来自 RCSB 蛋白质数据库）在浏览器里旋转、缩放、探索胰岛素、血红蛋白、DNA、新冠刺突蛋白等分子——准确，而非 AI 想象。",
};

export default function MoleculesPage() {
  return (
    <div className={PAGE_FRAME_CLASS}>
      <header className="mb-10">
        <h1 className={PAGE_TITLE_CLASS}>分子图鉴</h1>
        <p className={PAGE_LEDE_CLASS}>
          这里的三维坐标由科学家用 X 射线晶体学与冷冻电镜测定，取自{" "}
          <a
            href="https://www.rcsb.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-sage underline"
          >
            RCSB 蛋白质数据库
          </a>
          。点开任意一个，就能在浏览器里旋转、缩放，看清它的形状。
        </p>
        <p className="text-fg-muted mt-2 max-w-3xl text-sm leading-relaxed">
          三维查看器在你点击「查看 3D 结构」时才下载。
        </p>
      </header>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3">
        {MOLECULES.map((m) => {
          const accent = MOLECULE_DOMAIN_ACCENT[m.domain];
          return (
            <article key={m.pdbId} className="flex flex-col">
              <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="font-display text-fg-primary text-xl font-semibold">{m.title}</h2>
                <span lang="en" className="text-fg-muted text-sm">
                  {m.titleEn}
                </span>
                <span className="text-fg-muted text-sm">{MOLECULE_DOMAIN_LABEL[m.domain]}</span>
              </div>

              <MoleculeViewer pdbId={m.pdbId} title={m.title} accent={accent} />

              <p className="text-fg-secondary text-base leading-relaxed">{m.blurb}</p>
              <p className="text-fg-muted mt-2 text-sm leading-relaxed">
                <span className="text-fg-secondary font-semibold">为何重要：</span>
                {m.significance}
              </p>

              {m.relatedHref && (
                <Link
                  href={m.relatedHref}
                  className="text-brass-ink mt-1 inline-flex min-h-11 items-center self-start text-sm underline-offset-4 hover:underline"
                >
                  延伸阅读：{m.relatedLabel} →
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
