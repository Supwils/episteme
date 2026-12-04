import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { PsychologyLabDisclaimer, PsychologyLabLinks } from "@/components/psychology/lab-ui";

const SignalDetectionLab = dynamic(
  () => import("@/components/psychology/SignalDetectionLab").then((mod) => mod.SignalDetectionLab),
  { loading: () => <p className="text-fg-muted text-sm">示意正在载入</p> }
);

export const metadata: Metadata = {
  title: "信号检测示意 — 心理学 — Episteme · 格致",
  description:
    "移动判断标准并比较击中、虚报和 ROC 曲线，再改变信号出现的比例，观察报「有」的结果。",
};

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <header className="mb-8">
        <p className="text-fg-muted mb-3 font-mono text-[11px] tracking-[0.3em] uppercase">
          教学实验室
        </p>
        <h1 className="text-fg-primary mb-4 text-3xl font-bold sm:text-4xl">信号检测示意</h1>
        <p className="text-fg-secondary max-w-2xl text-[15px] leading-relaxed">
          拖动报「有」的门槛，观察击中和虚报怎样一起变化。再把信号比例调到
          1%，比较击中率与报「有」后真有信号的概率。
        </p>
      </header>
      <SignalDetectionLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          这个模型把噪声和信号加噪声画成等宽的正态曲线。敏感度 d′ = z(击中率) − z(虚报率)，判断标准
          c = −½(z(击中率) + z(虚报率))。当 c 为零时，阈值正好在两条曲线的中心之间。
        </p>
        <p>
          ROC
          图将所有可能的阈值放在一起。等方差模型下，曲线下面积等于任取一次信号证据和一次噪声证据，前者高于后者的概率。
        </p>
        <p>
          <a href="https://doi.org/10.3758/BF03207704" className="underline underline-offset-4">
            Stanislaw 与 Todorov · 信号检测量的计算
          </a>
        </p>
        <PsychologyLabDisclaimer />
        <PsychologyLabLinks
          items={[
            {
              href: "/psychology/methods/psychophysics-and-signal-detection",
              label: "心理物理学与信号检测",
            },
            { href: "/psychology/phenomena/perception-physiology", label: "知觉与生理" },
          ]}
        />
      </section>
    </div>
  );
}
