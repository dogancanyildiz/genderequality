"use client";

import { useEffect } from "react";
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
      short: "Kart",
      label: "Görülen kart",
      done: countValid(seen, content.flashcardIds),
      total: content.flashcardIds.length,
    },
    {
      short: "Quiz",
      label: "Tamamlanan quiz",
      done: countValid(Object.keys(scores), content.quizSetIds),
      total: content.quizSetIds.length,
    },
    {
      short: "Senaryo",
      label: "Tamamlanan senaryo",
      done: countValid(completed, content.scenarioIds),
      total: content.scenarioIds.length,
    },
  ];

  return (
    <ul
      className={cn("items-center gap-x-4 gap-y-1 text-xs text-muted-foreground", className)}
      aria-label="İlerleme"
    >
      {items.map(({ short, label, done, total }) => (
        <li key={label} title={`${label}: ${done} / ${total}`} className="flex items-baseline gap-1.5">
          <span aria-hidden>{short}</span>
          <span className="sr-only">{label}: </span>
          <span className={cn("tabular-nums", done > 0 ? "font-semibold text-foreground" : "")}>
            {done}/{total}
          </span>
        </li>
      ))}
    </ul>
  );
}
