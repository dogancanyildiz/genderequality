"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckCircle2, List, RotateCcw, Sprout, TrendingUp, Trophy, XCircle } from "lucide-react";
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

  const feedback =
    pct === 100
      ? { icon: Trophy, label: "Mükemmel!", color: "text-amber-500" }
      : pct >= 70
        ? { icon: TrendingUp, label: "Çok iyi!", color: "text-violet-500" }
        : { icon: Sprout, label: "Biraz daha pratik iyi gelecek", color: "text-emerald-600" };
  const Icon = feedback.icon;

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (pct / 100) * circumference;

  return (
    <div className="space-y-8 py-4 animate-fade-up">
      <div className="flex flex-col items-center gap-6">
        <div
          className="relative flex items-center justify-center"
          role="img"
          aria-label={`Skor: yüzde ${pct}, ${total} sorudan ${correct} doğru`}
        >
          <svg width="140" height="140" className="-rotate-90" aria-hidden>
            <defs>
              <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(262 83% 58%)" />
                <stop offset="100%" stopColor="hsl(310 80% 60%)" />
              </linearGradient>
            </defs>
            <circle
              cx="70" cy="70" r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              className="text-muted"
            />
            <circle
              cx="70" cy="70" r={radius}
              fill="none"
              stroke="url(#scoreGrad)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-3xl font-bold tabular-nums">%{pct}</span>
            <span className="text-xs text-muted-foreground tabular-nums">{correct}/{total}</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2">
            <Icon className={cn("h-5 w-5", feedback.color)} aria-hidden />
            <p className="text-lg font-semibold">{feedback.label}</p>
          </div>
          <p className="text-sm text-muted-foreground">
            {total} sorudan <span className="font-medium text-foreground">{correct}</span> tanesini doğru yanıtladınız.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          <Button onClick={onRetry} className="gap-2">
            <RotateCcw /> Tekrarla
          </Button>
          {onBackToMenu && (
            <Button variant="outline" onClick={onBackToMenu} className="gap-2">
              <List /> Başka quiz seç
            </Button>
          )}
        </div>
      </div>

      {/* Cevap dökümü */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Cevaplarınız
        </h2>
        <ol className="space-y-3">
          {questions.map((q, i) => {
            const isCorrect = answers[i] === q.correct;
            return (
              <li key={q.id} className="rounded-xl border border-border p-4 space-y-2">
                <div className="flex gap-2.5">
                  {isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" aria-label="Doğru" />
                  ) : (
                    <XCircle className="h-5 w-5 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" aria-label="Yanlış" />
                  )}
                  <p className="text-sm font-medium leading-snug">
                    {i + 1}. {q.prompt}
                  </p>
                </div>
                <dl className="pl-[30px] space-y-1 text-sm">
                  {!isCorrect && (
                    <div className="flex flex-wrap gap-x-1.5">
                      <dt className="text-muted-foreground">Cevabınız:</dt>
                      <dd className="text-rose-700 dark:text-rose-400">{answerLabel(q, answers[i])}</dd>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-muted-foreground">Doğru cevap:</dt>
                    <dd className="text-emerald-700 dark:text-emerald-400">{answerLabel(q, q.correct)}</dd>
                  </div>
                </dl>
                <p className="pl-[30px] text-sm leading-relaxed text-muted-foreground">
                  {q.explanation}
                </p>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
