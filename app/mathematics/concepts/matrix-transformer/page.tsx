import type { Metadata } from "next";
import Link from "next/link";
import MatrixTransformer from "@/subjects/mathematics/components/visualizations/MatrixTransformer";

export const metadata: Metadata = {
  title: "矩阵变换 — Episteme · 格致",
  description: "试验二维线性变换，交换两个矩阵的作用顺序，观察基向量、面积和朝向如何变化。",
};

export default function MatrixTransformerPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8">
      <header className="mb-8">
        <h1 className="font-display text-fg-primary text-[2rem] font-semibold tracking-tight md:text-[2.4rem]">
          矩阵<em className="text-accent-indigo italic"> 变换</em>
        </h1>
        <p className="text-fg-secondary mt-3 max-w-2xl text-sm leading-relaxed">
          先变换一个单位正方形，再试着交换剪切与拉伸的顺序。图上两支箭头是基向量的去向，
          它们的坐标就是结果矩阵的两列。
        </p>
      </header>

      <MatrixTransformer />

      <section className="border-border-faint mt-12 border-t pt-8">
        <h2 className="font-display text-fg-primary mb-4 text-lg font-semibold">从图形读出矩阵</h2>
        <div className="text-fg-secondary max-w-2xl space-y-3 text-sm leading-relaxed">
          <p>
            线性变换固定原点，把直线映成直线或一个点。输入若是两个基向量的线性组合，
            输出就是它们的像按同样系数组合。
          </p>
          <p>
            行列式的绝对值等于面积倍数。行列式为负，三角形的顶点次序会翻转。
            行列式为零，平面发生降维。秩为一时图形落到一条直线上，秩为零时全部落在原点。
          </p>
          <Link
            href="/mathematics/concepts/linear-algebra"
            className="text-fg-primary inline-block underline underline-offset-4"
          >
            阅读线性代数中的矩阵乘法
          </Link>
        </div>
      </section>
    </div>
  );
}
