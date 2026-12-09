"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, RotateCcw, X } from "lucide-react";
import type { QuizQuestion } from "@/lib/schemas";

interface QuizResultsProps {
  questions: QuizQuestion[];
  answers: string[];
  onRetry: () => void;
  onBackToMenu?: () => void;
}

function answerLabel(question: QuizQuestion, value: string | undefined): string {
  if (value === undefined) return "—";
  if (question.type === "true_false") return value === "true" ? "Doğru" : "Yanlış";
  return question.options?.find((o) => o.value === value)?.label ?? value;
}

export function QuizResults({ questions, answers, onRetry, onBackToMenu }: QuizResultsProps) {
  const total = questions.length;
  const correct = questions.filter((q, i) => answers[i] === q.correct).length;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

  const verdict =
    pct === 100 ? "Mükemmel!" : pct >= 70 ? "Çok iyi!" : "Biraz daha pratik iyi gelecek.";

  return (
    <div className="animate-fade-up space-y-12">
      <div className="grid items-end gap-6 sm:grid-cols-[auto_1fr]">
        <p className="font-serif text-8xl leading-none tabular-nums sm:text-9xl">
          <span className="text-brand">%{pct}</span>
        </p>
        <div className="space-y-4 pb-2">
          <div className="space-y-1">
            <p className="font-serif text-2xl italic">{verdict}</p>
            <p className="text-muted-foreground">
              {total} sorudan <span className="font-medium text-foreground">{correct}</span> tanesini doğru
              yanıtladınız.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={onRetry}>
              <RotateCcw /> Tekrarla
            </Button>
            {onBackToMenu && (
              <Button variant="outline" onClick={onBackToMenu}>
                Başka quiz seç
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Cevap dökümü */}
      <section className="space-y-2">
        <h2 className="text-2xl">Cevaplarınız</h2>
        <ol className="border-t border-rule">
          {questions.map((q, i) => {
            const isCorrect = answers[i] === q.correct;
            return (
              <li key={q.id} className="grid grid-cols-[2rem_1fr] gap-x-3 border-b border-border py-5">
                <span
                  className={cn(
                    "mt-0.5 flex h-6 w-6 items-center justify-center rounded-full",
                    isCorrect ? "bg-positive-soft text-positive" : "bg-negative-soft text-negative"
                  )}
                >
                  {isCorrect ? (
                    <Check className="h-3.5 w-3.5" aria-label="Doğru" />
                  ) : (
                    <X className="h-3.5 w-3.5" aria-label="Yanlış" />
                  )}
                </span>
                <div className="space-y-2">
                  <p className="font-medium leading-snug">
                    {i + 1}. {q.prompt}
                  </p>
                  <dl className="space-y-0.5 text-sm">
                    {!isCorrect && (
                      <div className="flex flex-wrap gap-x-1.5">
                        <dt className="text-muted-foreground">Cevabınız:</dt>
                        <dd className="text-negative">{answerLabel(q, answers[i])}</dd>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-x-1.5">
                      <dt className="text-muted-foreground">Doğru cevap:</dt>
                      <dd className="text-positive">{answerLabel(q, q.correct)}</dd>
                    </div>
                  </dl>
                  <p className="text-sm leading-relaxed text-muted-foreground">{q.explanation}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
