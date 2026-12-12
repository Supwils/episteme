export interface LessonCase {
  title: string;
  period: string;
  summary: string;
  detail: string;
  relatedFigures: string[];
  relatedEvents: string[];
}

interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  intro: string;
  cases: LessonCase[];
  lesson: string;
  modernRelevance: string;
}

export const LESSONS: Lesson[];
export const LESSON_THEMES: Pick<Lesson, "id" | "title" | "subtitle" | "icon" | "color">[];
