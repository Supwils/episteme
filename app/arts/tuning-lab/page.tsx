import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { TuningLab } from "@/components/arts/TuningLab";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "音律实验室 — 艺术、建筑与美学 — Episteme · 格致",
  description: "把五度一个一个往上叠，看十二步以后为什么回不到原来的音，再听一听差出来的那一点。",
};

export default function TuningLabPage() {
  return (
    <ToolPage
      domain="arts"
      title="音律实验室"
      description="钢琴上从 C 出发，每次向上走一个五度，十二步以后又回到 C。用听起来最平稳的 3∶2 来走，却总会多出一点。拖动滑杆走一遍，再听听差别。"
    >
      <TuningLab />
      <section className="text-fg-secondary mt-10 max-w-[40rem] space-y-4 leading-relaxed">
        <h2 className="text-fg-primary font-display text-xl font-semibold">怎样读这张图</h2>
        <p>
          圆的一圈是一个八度，也就是频率翻一倍。圆上十二道短线是平均律的十二个半音，每格 100
          音分。音分是比较音高差的单位，一个八度等于 1200 音分。
        </p>
        <p>
          两个音的频率比是 3∶2 时，合在一起很平稳，这就是纯五度，约 702 音分。连走十二次得到 (3/2)¹²
          ≈ 129.75，七个八度却是 2⁷ = 128。两者相差约 1.4%，折合 23.5
          音分，音乐理论里叫“毕达哥拉斯音差”。
        </p>
        <p>
          平均律把每个五度都收窄约 2 音分，定为 2 的十二分之七次方，约
          1.4983。每个五度差得很少，十二步却正好闭合，从任何一个音开始弹都一样。
        </p>
        <p className="text-fg-muted text-sm">
          这里的声音是单纯的正弦波，比真实乐器少了泛音，所以五度之间的差别听起来会更小。
        </p>
        <LabLinks
          items={[
            {
              href: "/mathematics/concepts/why-twelve-perfect-fifths-do-not-close",
              label: "十二次纯五度为什么回不到原点",
            },
            { href: "/arts/media/why-a-minor-key-sounds-sad", label: "小调为什么听起来悲伤" },
            { href: "/arts/media/sound-and-listening", label: "声音与聆听" },
            { href: "/arts/foundations/proportion-and-harmony", label: "比例与和谐" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
