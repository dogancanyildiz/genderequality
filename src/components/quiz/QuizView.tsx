"use client";

import { useState } from "react";
import { toast } from "sonner";
import { QuizCard } from "./QuizCard";
import { QuizResults } from "./QuizResults";
import { useProgressStore } from "@/store/useProgressStore";
import type { QuizQuestion } from "@/lib/schemas";

interface QuizViewProps {
  questions: QuizQuestion[];
  onBackToMenu?: () => void;
}

export function QuizView({ questions, onBackToMenu }: QuizViewProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const incrementQuizAnswered = useProgressStore((s) => s.incrementQuizAnswered);

  const current = questions[index];
  const correctCount = answers.filter((a, i) => a === questions[i]?.correct).length;
  const progress = questions.length > 0 ? ((index) / questions.length) * 100 : 0;

  const handleAnswer = (value: string) => {
    if (disabled) return;
    setDisabled(true);
    const isCorrect = value === current.correct;
    setAnswers((prev) => [...prev, value]);

    if (isCorrect) {
      toast.success("Doğru!", { description: current.explanation });
    } else {
      toast.error("Yanlış", { description: current.explanation });
    }

    setTimeout(() => {
      if (index + 1 >= questions.length) {
        incrementQuizAnswered();
        setShowResults(true);
      } else {
        setIndex((i) => i + 1);
        setDisabled(false);
      }
    }, 1600);
  };

  const handleRetry = () => {
    setIndex(0);
    setAnswers([]);
    setShowResults(false);
    setDisabled(false);
  };

  if (questions.length === 0) {
    return <p className="text-muted-foreground text-center py-8">Henüz soru yok.</p>;
  }

  if (showResults) {
    return (
      <QuizResults
        correct={correctCount}
        total={questions.length}
        onRetry={handleRetry}
        onBackToMenu={onBackToMenu}
      />
    );
  }

  return (
    <div className="space-y-5">
      {/* Progress bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Soru {index + 1} / {questions.length}</span>
          <span>{Math.round(progress)}% tamamlandı</span>
        </div>
        <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <QuizCard
        question={current}
        onAnswer={handleAnswer}
        disabled={disabled}
      />
    </div>
  );
}
