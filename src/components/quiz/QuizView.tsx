"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { shuffle } from "@/lib/shuffle";
import { useProgressStore } from "@/store/useProgressStore";
import type { QuizQuestion, QuizSet } from "@/lib/schemas";
import { QuizCard, TRUE_FALSE_OPTIONS, type QuizOption } from "./QuizCard";
import { QuizResults } from "./QuizResults";

interface QuizViewProps {
  quizSet: QuizSet;
  onBackToMenu?: () => void;
}

function buildOptions(question: QuizQuestion): QuizOption[] {
  if (question.type === "true_false") return TRUE_FALSE_OPTIONS;
  const options = question.options ?? [];
  // "Hepsi" gibi konuma bağlı ya da kronolojik seçenekler sabit kalır.
  return question.fixedOrder ? options : shuffle(options);
}

export function QuizView({ quizSet, onBackToMenu }: QuizViewProps) {
  const { questions } = quizSet;
  const [attempt, setAttempt] = useState(0);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const recordQuizResult = useProgressStore((s) => s.recordQuizResult);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  // Seçenek sırası her denemede yeniden karıştırılır (yalnızca istemcide;
  // bu bileşen kullanıcı bir quiz seçtikten sonra oluşturulur).
  const optionsByQuestion = useMemo(
    () => questions.map(buildOptions),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [questions, attempt]
  );

  const current = questions[index];
  const selected = answers[index] ?? null;
  const answered = selected !== null;
  const isLast = index + 1 >= questions.length;
  const correctCount = answers.filter((a, i) => a === questions[i]?.correct).length;
  const progress = questions.length > 0 ? (answers.length / questions.length) * 100 : 0;

  // Cevaptan sonra klavye kullanıcısı doğrudan devam edebilsin.
  useEffect(() => {
    if (answered) nextButtonRef.current?.focus();
  }, [answered, index]);

  const handleAnswer = (value: string) => {
    if (answered) return;
    setAnswers((prev) => [...prev, value]);
  };

  const handleNext = () => {
    if (isLast) {
      recordQuizResult(quizSet.id, correctCount, questions.length);
      setShowResults(true);
    } else {
      setIndex((i) => i + 1);
    }
  };

  const handleRetry = () => {
    setIndex(0);
    setAnswers([]);
    setShowResults(false);
    setAttempt((a) => a + 1);
  };

  if (questions.length === 0) {
    return <p className="text-muted-foreground text-center py-8">Henüz soru yok.</p>;
  }

  if (showResults) {
    return (
      <QuizResults
        questions={questions}
        answers={answers}
        onRetry={handleRetry}
        onBackToMenu={onBackToMenu}
      />
    );
  }

  const isCorrect = selected === current.correct;

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>
            Soru {index + 1} / {questions.length}
          </span>
          <span>{correctCount} doğru</span>
        </div>
        <div
          role="progressbar"
          aria-label="Quiz ilerlemesi"
          aria-valuemin={0}
          aria-valuemax={questions.length}
          aria-valuenow={answers.length}
          className="h-2 w-full rounded-full bg-muted overflow-hidden"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <QuizCard
        key={current.id}
        question={current}
        options={optionsByQuestion[index]}
        selected={selected}
        onAnswer={handleAnswer}
      />

      {/* Geri bildirim: kullanıcı hazır olduğunda ilerler, süre sınırı yok */}
      <div aria-live="polite">
        {answered && (
          <div
            className={cn(
              "rounded-xl border p-4 space-y-3 animate-fade-up",
              isCorrect
                ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30"
                : "border-rose-200 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/30"
            )}
          >
            <div className="flex gap-3">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" aria-hidden />
              ) : (
                <XCircle className="h-5 w-5 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" aria-hidden />
              )}
              <div className="space-y-1">
                <p className="text-sm font-semibold">{isCorrect ? "Doğru!" : "Yanlış"}</p>
                <p className="text-sm leading-relaxed text-foreground/80">
                  {current.explanation}
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <Button ref={nextButtonRef} onClick={handleNext} className="gap-2">
                {isLast ? "Sonuçları gör" : "Sonraki soru"} <ArrowRight />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
