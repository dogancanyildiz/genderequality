"use client";

import { useProgressStore } from "@/store/useProgressStore";
import { cn } from "@/lib/utils";
import { BookOpen, HelpCircle, Layers } from "lucide-react";

export function ProgressSummary({ className }: { className?: string }) {
  const { flashcardsSeen, quizAnswered, scenariosCompleted } = useProgressStore();

  return (
    <div className={cn("items-center gap-1.5", className)}>
      <div className="flex items-center gap-1 rounded-full bg-violet-100 dark:bg-violet-900/30 px-2.5 py-1 text-xs font-medium text-violet-700 dark:text-violet-300">
        <BookOpen className="h-3 w-3" />
        <span>{flashcardsSeen}</span>
      </div>
      <div className="flex items-center gap-1 rounded-full bg-amber-100 dark:bg-amber-900/30 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-300">
        <HelpCircle className="h-3 w-3" />
        <span>{quizAnswered}</span>
      </div>
      <div className="flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
        <Layers className="h-3 w-3" />
        <span>{scenariosCompleted}</span>
      </div>
    </div>
  );
}
