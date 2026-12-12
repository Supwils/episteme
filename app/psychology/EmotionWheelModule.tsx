import Link from "next/link";
import EmotionWheel from "@/subjects/psychology/components/visualizations/EmotionWheel";

export function EmotionWheelModule() {
  return (
    <section className="landing-block" aria-labelledby="landing-emotion-wheel">
      <h2 id="landing-emotion-wheel" className="landing-block__title">
        情绪轮
      </h2>
      <p className="landing-block__note">
        普拉切克用八瓣表示八种基本情绪。沿同一瓣向外看，宁静、快乐、欣喜依次增强。
        在他的模型里，快乐和信任相邻，两者的组合称为爱。{" "}
        <Link
          href="/psychology/phenomena/emotion-theories"
          className="underline underline-offset-4"
        >
          阅读情绪理论
        </Link>
      </p>
      <div className="border-border-faint bg-bg-panel mx-auto max-w-2xl border p-6 sm:p-8">
        <EmotionWheel />
      </div>
    </section>
  );
}
