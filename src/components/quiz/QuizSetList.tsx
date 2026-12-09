"use client";

import { ArrowRight } from "lucide-react";
import { useProgressStore } from "@/store/useProgressStore";
import type { QuizSet } from "@/lib/schemas";

interface QuizSetListProps {
  sets: QuizSet[];
  onSelect: (set: QuizSet) => void;
}

export function QuizSetList({ sets, onSelect }: QuizSetListProps) {
  const bestScores = useProgressStore((s) => s.quizBestScores);

  if (sets.length === 0) {
    return <p className="text-muted-foreground">Henüz quiz yok.</p>;
  }

  return (
    <ol className="border-t border-border">
      {sets.map((set, i) => {
        const best = bestScores[set.id];
        return (
          <li key={set.id} className="border-b border-border">
            <button
              type="button"
              onClick={() => onSelect(set)}
              className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-3 py-5 text-left transition-colors hover:bg-card sm:px-2"
            >
              <span aria-hidden className="font-serif text-sm tabular-nums text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="space-y-1">
                <span className="block font-serif text-2xl leading-snug group-hover:text-brand">{set.title}</span>
                <span className="block text-sm text-muted-foreground">{set.description}</span>
                <span className="flex flex-wrap gap-x-3 pt-1 text-xs tabular-nums text-muted-foreground">
                  <span>{set.questions.length} soru</span>
                  {best && (
                    <span className="font-medium text-positive">
                      En iyi: {best.correct}/{best.total}
                    </span>
                  )}
                </span>
              </span>
              <span className="flex items-center gap-1.5 self-center text-sm text-muted-foreground group-hover:text-brand">
                {best ? "Tekrar çöz" : "Başla"}
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
