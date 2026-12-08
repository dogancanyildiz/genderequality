"use client";

import { useEffect } from "react";
import { BookOpen, HelpCircle, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import { countValid, useProgressStore } from "@/store/useProgressStore";

export interface ContentIds {
  flashcardIds: string[];
  quizSetIds: string[];
  scenarioIds: string[];
}

/** Kayıtlı ilerlemeyi ilk çizimden sonra localStorage'dan yükler. */
export function ProgressHydrator() {
  useEffect(() => {
    void useProgressStore.persist.rehydrate();
  }, []);
  return null;
}

export function ProgressSummary({
  content,
  className,
}: {
  content: ContentIds;
  className?: string;
}) {
  const seen = useProgressStore((s) => s.seenFlashcardIds);
  const scores = useProgressStore((s) => s.quizBestScores);
  const completed = useProgressStore((s) => s.completedScenarioIds);

  const items = [
    {
      icon: Layers,
      label: "Görülen kart",
      done: countValid(seen, content.flashcardIds),
      total: content.flashcardIds.length,
      color: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
    },
    {
      icon: HelpCircle,
      label: "Tamamlanan quiz",
      done: countValid(Object.keys(scores), content.quizSetIds),
      total: content.quizSetIds.length,
      color: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    },
    {
      icon: BookOpen,
      label: "Tamamlanan senaryo",
      done: countValid(completed, content.scenarioIds),
      total: content.scenarioIds.length,
      color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
    },
  ];

  return (
    <ul className={cn("items-center gap-1.5", className)} aria-label="İlerleme">
      {items.map(({ icon: Icon, label, done, total, color }) => (
        <li
          key={label}
          title={`${label}: ${done} / ${total}`}
          className={cn(
            "flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium tabular-nums",
            color
          )}
        >
          <Icon className="h-3 w-3" aria-hidden />
          <span className="sr-only">{label}: </span>
          <span>
            {done}/{total}
          </span>
        </li>
      ))}
    </ul>
  );
}
