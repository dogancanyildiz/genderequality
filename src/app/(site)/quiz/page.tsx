"use client";

import { useState } from "react";
import { loadQuizSets } from "@/lib/content";
import { QuizSetList } from "@/components/quiz/QuizSetList";
import { QuizView } from "@/components/quiz/QuizView";
import { Button } from "@/components/ui/button";
import { HelpCircle, ChevronLeft } from "lucide-react";
import type { QuizSet } from "@/lib/schemas";

export default function QuizPage() {
  const [sets] = useState(() => loadQuizSets());
  const [selectedSet, setSelectedSet] = useState<QuizSet | null>(null);

  return (
    <div className="container mx-auto max-w-2xl px-4 py-10 space-y-8">
      {/* Sayfa başlığı */}
      <div className="hero-gradient rounded-2xl p-6 space-y-2 border border-violet-100 dark:border-violet-900">
        <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400">
          <HelpCircle className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-wider">Quiz</span>
        </div>
        <h1 className="text-2xl font-bold">
          {selectedSet ? selectedSet.title : "Quiz'leri Seçin"}
        </h1>
        <p className="text-sm text-muted-foreground max-w-lg">
          {selectedSet
            ? `${selectedSet.questions.length} soru · Cevabınızdan sonra açıklama göreceksiniz.`
            : "Bir quiz seçin; sorular 'mit mi, gerçek mi?' veya çoktan seçmeli olacak."}
        </p>
      </div>

      {/* İçerik */}
      <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
        {selectedSet ? (
          <div className="p-6 space-y-5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedSet(null)}
              className="gap-1 -ml-1 text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft className="h-4 w-4" /> Listeye dön
            </Button>
            <QuizView
              questions={selectedSet.questions}
              onBackToMenu={() => setSelectedSet(null)}
            />
          </div>
        ) : (
          <div className="p-6">
            <QuizSetList sets={sets} onSelect={setSelectedSet} />
          </div>
        )}
      </div>
    </div>
  );
}
