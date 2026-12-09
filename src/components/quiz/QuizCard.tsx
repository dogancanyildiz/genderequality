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
    <div className="space-y-6">
      <div className="space-y-3">
        <p className="kicker">{isTrueFalse ? "Doğru mu, yanlış mı?" : "Soru"}</p>
        <h2 className="text-2xl leading-snug sm:text-3xl">{question.prompt}</h2>
      </div>

      <div
        role="group"
        aria-label="Seçenekler"
        className={cn(isTrueFalse ? "grid grid-cols-2 gap-3" : "border-t border-border")}
      >
        {options.map((opt, idx) => {
          const isCorrect = opt.value === question.correct;
          const isSelected = opt.value === selected;
          const state = !answered ? "idle" : isCorrect ? "correct" : isSelected ? "wrong" : "dimmed";

          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onAnswer(opt.value)}
              disabled={answered}
              data-state={state}
              className={cn(
                "flex w-full items-center gap-4 text-left transition-colors",
                isTrueFalse
                  ? "justify-center border border-foreground/40 px-4 py-4 font-medium"
                  : "border-b border-border px-2 py-4",
                state === "idle" &&
                  (isTrueFalse
                    ? "hover:border-foreground hover:bg-foreground hover:text-background"
                    : "hover:bg-card"),
                state === "correct" && "border-positive bg-positive-soft text-positive",
                state === "wrong" && "border-negative bg-negative-soft text-negative",
                state === "dimmed" && "opacity-45"
              )}
            >
              {!isTrueFalse && (
                <span aria-hidden className="w-5 shrink-0 font-serif text-lg italic text-muted-foreground">
                  {optionLetters[idx]}
                </span>
              )}
              <span className={cn(!isTrueFalse && "flex-1 leading-snug")}>{opt.label}</span>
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
