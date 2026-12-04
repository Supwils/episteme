import type { Metadata } from "next";
import dynamic from "next/dynamic";
import {
  ComputerScienceLabDisclaimer,
  ComputerScienceLabLinks,
} from "@/components/computer-science/lab-ui";

const CacheLocalityLab = dynamic(
  () =>
    import("@/components/computer-science/CacheLocalityLab").then((mod) => mod.CacheLocalityLab),
  { loading: () => <p className="text-fg-muted text-sm">示意正在载入</p> }
);

export const metadata: Metadata = {
  title: "缓存命中与替换 — 计算机科学 — Episteme · 格致",
  description: "逐步检查缓存访问，对比直接映射、两路组相联与全相联，理解首次、冲突及容量未命中。",
};

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <header className="mb-8">
        <h1 className="text-fg-primary mb-4 text-3xl font-bold sm:text-4xl">缓存命中与替换</h1>
        <p className="text-fg-secondary max-w-2xl text-[15px] leading-relaxed">
          缓存有四个槽，每次装入四个连续的字。先试不同的访问步长，再让两个块反复争用同一组。切换组相联方式，查看同一次访问会命中、装入还是替换。
        </p>
      </header>
      <CacheLocalityLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">三类未命中</h2>
        <p>
          内存块号是 ⌊地址 /
          4⌋。首次读块会发生首次未命中。之后若还未命中，实验会重放同一序列到同容量的全相联缓存，并用相同的最近最少使用规则。
        </p>
        <p>
          如果比较缓存仍保存该块，这次是冲突未命中。两个交替访问的块只要能同时留在同一组，首次装入后的访问就会命中。
          如果比较缓存也已经替换该块，这次是容量未命中。全相联时循环访问五块，可以看到这个过程。
        </p>
        <p>
          <a
            href="https://courses.grainger.illinois.edu/ece511/Fa2004/papers/Hill.1989.IEEE.pdf#page=13"
            className="underline underline-offset-4"
          >
            Hill 与 Smith · 缓存相联度和未命中分类
          </a>
        </p>
        <ComputerScienceLabDisclaimer />
        <ComputerScienceLabLinks
          items={[
            {
              href: "/computer-science/concepts/memory-hierarchy-caching",
              label: "存储层级与缓存",
            },
          ]}
        />
      </section>
    </div>
  );
}
