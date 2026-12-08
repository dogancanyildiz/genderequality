import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import { loadQuizSets } from "@/lib/content";
import { QuizBrowser } from "@/components/quiz/QuizBrowser";

export const metadata: Metadata = {
  title: "Quiz",
  description: "Mit mi gerçek mi, iş hayatı, tarih ve temel kavramlar: altı quiz setiyle bilginizi açıklamalı geri bildirimle test edin.",
  alternates: { canonical: absoluteUrl("/quiz") },
};

export default function QuizPage() {
  return <QuizBrowser sets={loadQuizSets()} />;
}
