import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { SignalDetectionLab } from "@/components/psychology/SignalDetectionLab";
import { PsychologyLabDisclaimer, PsychologyLabLinks } from "@/components/psychology/lab-ui";

export const metadata: Metadata = {
  title: "信号检测示意 — 心理学 — Episteme · 格致",
  description:
    "移动判断标准并比较击中、虚报和 ROC 曲线，再改变信号出现的比例，观察报「有」的结果。",
};

export default function Page() {
  return (
    <ToolPage
      domain="psychology"
      title="信号检测示意"
      description="拖动报「有」的门槛，观察击中和虚报怎样一起变化。再把信号比例调到 1%，比较击中率与报「有」后真有信号的概率。"
    >
      <SignalDetectionLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-base leading-relaxed">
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
    </ToolPage>
  );
}
