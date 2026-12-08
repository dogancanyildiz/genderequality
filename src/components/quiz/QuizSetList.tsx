"use client";

import { cn } from "@/lib/utils";
import { PlayCircle, HelpCircle, BookOpen, History, Sun, Briefcase } from "lucide-react";
import { useProgressStore } from "@/store/useProgressStore";
import type { QuizSet } from "@/lib/schemas";

const setIcons: Record<string, React.ElementType> = {
  "mit-gercek": HelpCircle,
  "is-hayati": Briefcase,
  "temel-kavramlar": BookOpen,
  "hukuk-politika": BookOpen,
  "turkiye-tarihi": History,
  "gunluk-hayat": Sun,
};

const setColors: Record<string, string> = {
  "mit-gercek": "from-amber-500 to-orange-500",
  "is-hayati": "from-blue-500 to-cyan-500",
  "temel-kavramlar": "from-violet-500 to-purple-500",
  "hukuk-politika": "from-rose-500 to-pink-500",
  "turkiye-tarihi": "from-red-500 to-orange-600",
  "gunluk-hayat": "from-emerald-500 to-teal-500",
};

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
    <div className="grid gap-4 sm:grid-cols-2">
      {sets.map((set) => {
        const Icon = setIcons[set.id] ?? PlayCircle;
        const gradient = setColors[set.id] ?? "from-violet-500 to-purple-500";
        const best = bestScores[set.id];

        return (
          <button
            key={set.id}
            type="button"
            onClick={() => onSelect(set)}
            className={cn(
              "group relative flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 text-left",
              "transition-all duration-200 hover:shadow-lg hover:shadow-primary/10 hover:border-primary/30 hover:-translate-y-0.5"
            )}
          >
            {/* İkon */}
            <div className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm",
              gradient
            )}>
              <Icon className="h-5 w-5" />
            </div>

            {/* İçerik */}
            <div className="space-y-1 flex-1">
              <p className="font-semibold text-sm leading-tight">{set.title}</p>
              <p className="text-xs text-muted-foreground leading-snug line-clamp-2">{set.description}</p>
            </div>

            {/* Alt kısım */}
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5">
                <span className="text-xs text-muted-foreground bg-muted rounded-full px-2.5 py-1">
                  {set.questions.length} soru
                </span>
                {best && (
                  <span className="text-xs font-medium rounded-full px-2.5 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                    En iyi: {best.correct}/{best.total}
                  </span>
                )}
              </span>
              <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground group-hover:text-primary">
                {best ? "Tekrar çöz" : "Başla"} <PlayCircle className="h-3.5 w-3.5" aria-hidden />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
