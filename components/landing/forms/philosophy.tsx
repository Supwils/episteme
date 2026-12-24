import Link from "next/link";
import type { LandingForm } from "./types";

/**
 * Jackson's knowledge argument in standard form: numbered premises, a line, the
 * conclusion. The inference is valid, so the replies have to reach a premise, and
 * both of these reach the second one. Wording follows the stronger version in the
 * Stanford Encyclopedia ("Qualia: The Knowledge Argument") and our own article.
 */
const REPLIES = [
  {
    kind: "支持",
    text: "第一次看见红色时，她才知道看见红色是什么感觉。",
  },
  {
    kind: "反对",
    name: "能力假说",
    text: "她得到的是辨认、想象和记住红色的能力，没有得知新的事实。",
  },
  {
    kind: "反对",
    name: "旧事实，新认识",
    text: "这个事实她早就知道，现在只是换了一种方式认识它。",
  },
];

function KnowledgeArgument() {
  return (
    <figure className="argument">
      <figcaption>
        <Link href="/philosophy/experiments/marys-room" prefetch={false}>
          玛丽的房间
        </Link>
        <span>
          玛丽懂得关于颜色的全部物理知识，却一直住在黑白的房间里。有一天她走出门，看见了红色。
        </span>
      </figcaption>
      <div className="argument__map">
        <dl className="argument__form">
          <div>
            <dt>前提一</dt>
            <dd>出门以前，玛丽知道关于人类色觉的全部物理事实。</dd>
          </div>
          <div data-disputed="">
            <dt>前提二</dt>
            <dd>关于人类色觉，还有一些事实是她出门以前不知道的。</dd>
          </div>
          <div data-conclusion="">
            <dt>所以</dt>
            <dd>有些关于人类色觉的事实，不是物理事实。</dd>
          </div>
        </dl>
        <ul className="argument__replies" aria-label="对前提二的支持与反对">
          {REPLIES.map(({ kind, name, text }) => (
            <li key={text} data-kind={kind === "支持" ? "for" : "against"}>
              <strong>
                {kind}
                {name ? `：${name}` : "前提二"}
              </strong>
              {text}
            </li>
          ))}
        </ul>
      </div>
      <p className="argument__after">
        这是杰克逊 1982 年的论证。他自己后来接受了能力一类的回答，查默斯等人仍认为论证成立。
      </p>
    </figure>
  );
}

/** What each section answers when you read an argument, by the last part of its address. */
const ASKS: Record<string, string> = {
  thinkers: "谁在说？",
  schools: "谁和他想法相近？",
  isms: "主张什么？",
  experiments: "假如是这样呢？",
  questions: "争的是什么？",
  concepts: "这个词指什么？",
  dialogues: "有人不同意吗？",
  timeline: "谁先谁后？",
  tree: "受了谁的影响？",
};

export const philosophyForm: LandingForm = {
  hero: <KnowledgeArgument />,
  sectionMark: ({ href }) => ASKS[href.split("/").pop() ?? ""] ?? null,
};
