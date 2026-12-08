"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckCircle2, ChevronRight, Lightbulb, RotateCcw } from "lucide-react";
import type { Scenario } from "@/lib/schemas";

interface ScenarioCardProps {
  scenario: Scenario;
  /** Kullanıcı bir seçenek işaretlediğinde (senaryo tamamlanmış sayılır) */
  onDecide: () => void;
  onBack: () => void;
}

export function ScenarioCard({ scenario, onDecide, onBack }: ScenarioCardProps) {
  const [selectedOption, setSelectedOption] = useState<{
    label: string;
    outcome: string;
    explanation: string;
  } | null>(null);

  if (selectedOption) {
    return (
      <div className="space-y-5 animate-fade-up" aria-live="polite">
        {/* Başlık */}
        <h2 className="sr-only">{scenario.title}</h2>

        {/* Seçilen opsiyon */}
        <div className="rounded-xl border border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/20 p-4 flex gap-3">
          <CheckCircle2 className="h-5 w-5 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-violet-700 dark:text-violet-300">Seçiminiz</p>
            <p className="text-sm text-violet-600 dark:text-violet-400">{selectedOption.label}</p>
          </div>
        </div>

        {/* Sonuç */}
        <div className="rounded-xl border bg-muted/50 p-4 space-y-1">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Sonuç</p>
          <p className="text-sm font-medium">{selectedOption.outcome}</p>
        </div>

        {/* Açıklama */}
        <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20 p-4 flex gap-3">
          <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed text-amber-800 dark:text-amber-300">
            {selectedOption.explanation}
          </p>
        </div>

        <div className="flex flex-col-reverse gap-2 sm:flex-row">
          {scenario.options.length > 1 && (
            <Button
              variant="outline"
              onClick={() => setSelectedOption(null)}
              className="flex-1 gap-2"
            >
              <RotateCcw /> Diğer seçeneği dene
            </Button>
          )}
          <Button onClick={onBack} className="flex-1 gap-2">
            <CheckCircle2 /> Listeye dön
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Başlık */}
      <h2 className="sr-only">{scenario.title}</h2>

      {/* Durum */}
      <div className="rounded-2xl border border-violet-100 dark:border-violet-900 bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 p-5">
        <p className="text-sm font-medium text-violet-600 dark:text-violet-400 mb-2 uppercase tracking-wider">Senaryo</p>
        <p className="text-sm leading-relaxed text-foreground">{scenario.situation}</p>
      </div>

      {/* Seçenekler */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Ne yaparsın?</p>
        {scenario.options.map((opt, idx) => (
          <button
            key={opt.label}
            type="button"
            onClick={() => { setSelectedOption(opt); onDecide(); }}
            className={cn(
              "w-full flex items-center gap-3 rounded-xl border-2 border-border bg-card p-4 text-left",
              "transition-all duration-200 hover:border-violet-300 hover:bg-violet-50 hover:shadow-md hover:shadow-violet-100",
              "dark:hover:border-violet-700 dark:hover:bg-violet-950/20"
            )}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold text-muted-foreground">
              {idx + 1}
            </span>
            <span className="flex-1 text-sm leading-snug">{opt.label}</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
