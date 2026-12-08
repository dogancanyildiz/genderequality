"use client";

import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";
import type { QuizQuestion } from "@/lib/schemas";

export interface QuizOption {
  label: string;
  value: string;
}

export const TRUE_FALSE_OPTIONS: QuizOption[] = [
  { label: "Doğru", value: "true" },
  { label: "Yanlış", value: "false" },
];

interface QuizCardProps {
  question: QuizQuestion;
  /** Gösterilecek seçenekler (çoktan seçmelide karıştırılmış olabilir) */
  options: QuizOption[];
  /** Kullanıcının verdiği cevap; henüz cevaplanmadıysa null */
  selected: string | null;
  onAnswer: (value: string) => void;
}

const optionLetters = ["A", "B", "C", "D", "E", "F"];

export function QuizCard({ question, options, selected, onAnswer }: QuizCardProps) {
  const isTrueFalse = question.type === "true_false";
  const answered = selected !== null;

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-violet-100 dark:border-violet-900 bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 p-6">
        <p className="text-sm font-medium text-violet-700 dark:text-violet-400 mb-2 uppercase tracking-wider">
          {isTrueFalse ? "Doğru mu, yanlış mı?" : "Soru"}
        </p>
        <h2 className="text-lg font-medium leading-relaxed text-foreground">
          {question.prompt}
        </h2>
      </div>

      <div
        role="group"
        aria-label="Seçenekler"
        className={cn(isTrueFalse ? "grid grid-cols-2 gap-3" : "space-y-2.5")}
      >
        {options.map((opt, idx) => {
          const isCorrect = opt.value === question.correct;
          const isSelected = opt.value === selected;
          const state = !answered
            ? "idle"
            : isCorrect
              ? "correct"
              : isSelected
                ? "wrong"
                : "dimmed";

          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onAnswer(opt.value)}
              disabled={answered}
              data-state={state}
              className={cn(
                "w-full flex items-center gap-3 rounded-xl border-2 p-3.5 text-left transition-colors duration-200",
                isTrueFalse && "justify-center p-4 text-base font-semibold",
                state === "idle" &&
                  "border-border hover:border-violet-300 hover:bg-violet-50 dark:hover:border-violet-700 dark:hover:bg-violet-950/30",
                state === "correct" &&
                  "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200",
                state === "wrong" &&
                  "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200",
                state === "dimmed" && "border-border opacity-50"
              )}
            >
              {!isTrueFalse && (
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold text-muted-foreground">
                  {optionLetters[idx]}
                </span>
              )}
              <span className={cn(!isTrueFalse && "flex-1 text-sm leading-snug")}>
                {opt.label}
              </span>
              {state === "correct" && (
                <>
                  <Check className="h-5 w-5 shrink-0" aria-hidden />
                  <span className="sr-only">(doğru cevap)</span>
                </>
              )}
              {state === "wrong" && (
                <>
                  <X className="h-5 w-5 shrink-0" aria-hidden />
                  <span className="sr-only">(sizin cevabınız, yanlış)</span>
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
