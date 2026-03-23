"use client";

import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";
import type { QuizQuestion } from "@/lib/schemas";

interface QuizCardProps {
  question: QuizQuestion;
  onAnswer: (value: string) => void;
  disabled?: boolean;
}

export function QuizCard({ question, onAnswer, disabled }: QuizCardProps) {
  const isTrueFalse = question.type === "true_false";
  const options = isTrueFalse
    ? [
        { label: "Doğru", value: "true" },
        { label: "Yanlış", value: "false" },
      ]
    : question.options ?? [];

  const optionLetters = ["A", "B", "C", "D", "E"];

  return (
    <div className="space-y-5">
      {/* Soru kutusu */}
      <div className="rounded-2xl border border-violet-100 dark:border-violet-900 bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 p-6">
        <p className="text-sm font-medium text-violet-600 dark:text-violet-400 mb-2 uppercase tracking-wider">Soru</p>
        <p className="text-lg font-medium leading-relaxed text-foreground">
          {question.prompt}
        </p>
      </div>

      {/* Seçenekler */}
      {isTrueFalse ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => !disabled && onAnswer("true")}
            disabled={disabled}
            className={cn(
              "flex items-center justify-center gap-2.5 rounded-xl border-2 p-4 text-base font-semibold transition-all duration-200",
              "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300 hover:shadow-md hover:shadow-emerald-100",
              "dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400 dark:hover:bg-emerald-900/40",
              "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
            )}
          >
            <Check className="h-5 w-5" />
            Doğru
          </button>
          <button
            onClick={() => !disabled && onAnswer("false")}
            disabled={disabled}
            className={cn(
              "flex items-center justify-center gap-2.5 rounded-xl border-2 p-4 text-base font-semibold transition-all duration-200",
              "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 hover:border-rose-300 hover:shadow-md hover:shadow-rose-100",
              "dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-400 dark:hover:bg-rose-900/40",
              "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
            )}
          >
            <X className="h-5 w-5" />
            Yanlış
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {options.map((opt, idx) => (
            <button
              key={opt.value}
              onClick={() => !disabled && onAnswer(opt.value)}
              disabled={disabled}
              className={cn(
                "w-full flex items-center gap-3 rounded-xl border-2 border-border p-3.5 text-left transition-all duration-200",
                "hover:border-violet-300 hover:bg-violet-50 hover:shadow-md hover:shadow-violet-100",
                "dark:hover:border-violet-700 dark:hover:bg-violet-950/30",
                "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:bg-transparent disabled:hover:shadow-none"
              )}
            >
              <span className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                "bg-muted text-muted-foreground"
              )}>
                {optionLetters[idx]}
              </span>
              <span className="text-sm leading-snug">{opt.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
