"use client";

import { useState } from "react";
import { BookMarked, CheckCircle2, ChevronLeft, ChevronRight, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { countValid, useProgressStore } from "@/store/useProgressStore";
import type { Scenario } from "@/lib/schemas";
import { ScenarioCard } from "./ScenarioCard";

export function ScenarioBrowser({ scenarios }: { scenarios: Scenario[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const completedIds = useProgressStore((s) => s.completedScenarioIds);
  const markScenarioCompleted = useProgressStore((s) => s.markScenarioCompleted);

  const selected = scenarios.find((s) => s.id === selectedId) ?? null;
  const completedCount = countValid(completedIds, scenarios.map((s) => s.id));

  return (
    <div className="container mx-auto max-w-2xl px-4 py-10 space-y-8">
      <div className="hero-gradient rounded-2xl p-6 space-y-2 border border-violet-100 dark:border-violet-900">
        <div className="flex items-center gap-2 text-violet-700 dark:text-violet-400">
          <BookMarked className="h-5 w-5" aria-hidden />
          <span className="text-sm font-semibold uppercase tracking-wider">Senaryolar</span>
        </div>
        <h1 className="text-2xl font-bold">
          {selected ? selected.title : "Bir Senaryo Seçin"}
        </h1>
        <p className="text-sm text-muted-foreground max-w-lg">
          Günlük hayatta veya iş ortamında karşılaşılabilecek durumlar. Bir seçenek işaretleyin ve sonucunu keşfedin.
        </p>
        {!selected && (
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{completedCount}</span> / {scenarios.length} senaryo tamamlandı
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-border bg-card shadow-xs overflow-hidden">
        {selected ? (
          <div className="p-6 space-y-5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedId(null)}
              className="gap-1 -ml-1 text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft /> Listeye dön
            </Button>
            <ScenarioCard
              key={selected.id}
              scenario={selected}
              onDecide={() => markScenarioCompleted(selected.id)}
              onBack={() => setSelectedId(null)}
            />
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {scenarios.map((s) => {
              const done = completedIds.includes(s.id);
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(s.id)}
                    className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-muted/50"
                  >
                    <span className="flex items-center gap-3">
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden />
                      ) : (
                        <Circle className="h-4 w-4 text-muted-foreground/40 shrink-0" aria-hidden />
                      )}
                      <span className="text-sm font-medium">{s.title}</span>
                      {done && <span className="sr-only">(tamamlandı)</span>}
                    </span>
                    <span className="flex items-center gap-2 shrink-0">
                      {s.tags.map((tag) => (
                        <span key={tag} className="hidden sm:inline-block rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                          {tag}
                        </span>
                      ))}
                      <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
