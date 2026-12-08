"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { QuizSet } from "@/lib/schemas";
import { QuizSetList } from "./QuizSetList";
import { QuizView } from "./QuizView";

export function QuizBrowser({ sets }: { sets: QuizSet[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedSet = sets.find((s) => s.id === selectedId) ?? null;

  // /quiz?set=... ile gelen ön seçim (konu sayfalarından)
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("set");
    if (wanted && sets.some((s) => s.id === wanted)) setSelectedId(wanted);
  }, [sets]);

  return (
    <div className="container mx-auto max-w-2xl px-4 py-10 space-y-8">
      <div className="hero-gradient rounded-2xl p-6 space-y-2 border border-violet-100 dark:border-violet-900">
        <div className="flex items-center gap-2 text-violet-700 dark:text-violet-400">
          <HelpCircle className="h-5 w-5" aria-hidden />
          <span className="text-sm font-semibold uppercase tracking-wider">Quiz</span>
        </div>
        <h1 className="text-2xl font-bold">
          {selectedSet ? selectedSet.title : "Bir Quiz Seçin"}
        </h1>
        <p className="text-sm text-muted-foreground max-w-lg">
          {selectedSet
            ? `${selectedSet.questions.length} soru · Her cevaptan sonra açıklamayı okuyup kendi hızınızda ilerleyin.`
            : "Sorular “doğru mu, yanlış mı?” veya çoktan seçmeli. En iyi skorunuz bu cihazda saklanır."}
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
        {selectedSet ? (
          <div className="p-6 space-y-5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedId(null)}
              className="gap-1 -ml-1 text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft /> Listeye dön
            </Button>
            <QuizView
              key={selectedSet.id}
              quizSet={selectedSet}
              onBackToMenu={() => setSelectedId(null)}
            />
          </div>
        ) : (
          <div className="p-6">
            <QuizSetList sets={sets} onSelect={(set) => setSelectedId(set.id)} />
          </div>
        )}
      </div>
    </div>
  );
}
