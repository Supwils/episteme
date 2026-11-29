import Link from "next/link";
import { DAILY_QUESTION_READINGS } from "@/lib/daily-questions";

export function DailyQuestionCard({ question }: { question: string }) {
  const reading = DAILY_QUESTION_READINGS.find((entry) => entry.question === question);
  return (
    <aside className="edition-question" aria-labelledby="edition-question-title">
      <h2 id="edition-question-title" className="edition-kicker">
        今日一问
      </h2>
      <p>{question}</p>
      {reading && (
        <Link href={reading.href} prefetch={false} className="edition-question__link">
          延伸阅读 · {reading.title} <span aria-hidden="true">→</span>
        </Link>
      )}
    </aside>
  );
}
