import Link from "next/link";
import ThoughtExperimentTree from "@/subjects/philosophy/components/visualizations/ThoughtExperimentTree";

export function ThoughtExperimentSection() {
  return (
    <>
      <ThoughtExperimentTree />
      <p className="text-fg-secondary mx-auto mt-4 max-w-3xl text-sm leading-relaxed">
        如果拉杆会使五人获救、一人丧生，把人推下天桥救五个人又有什么不同？{" "}
        <Link
          href="/philosophy/experiments/trolley-problem"
          className="underline underline-offset-4"
        >
          阅读电车难题的两种情境与伦理争论
        </Link>
      </p>
    </>
  );
}
