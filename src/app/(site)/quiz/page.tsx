import { loadQuizSets } from "@/lib/content";
import { QuizBrowser } from "@/components/quiz/QuizBrowser";

export default function QuizPage() {
  return <QuizBrowser sets={loadQuizSets()} />;
}
