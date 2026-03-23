"use client";

import { useState } from "react";
import { loadScenarios } from "@/lib/content";
import { ScenarioCard } from "@/components/scenarios/ScenarioCard";
import { Button } from "@/components/ui/button";
import { useProgressStore } from "@/store/useProgressStore";
import { BookMarked, ChevronLeft, CheckCircle2, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SenaryolarPage() {
  const [scenarios] = useState(() => loadScenarios());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { incrementScenariosCompleted, scenariosCompleted } = useProgressStore();

  const selected = selectedId ? scenarios.find((s) => s.id === selectedId) : null;

  const handleComplete = () => {
    if (selectedId) incrementScenariosCompleted();
    setSelectedId(null);
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-10 space-y-8">
      {/* Sayfa başlığı */}
      <div className="hero-gradient rounded-2xl p-6 space-y-2 border border-violet-100 dark:border-violet-900">
        <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400">
          <BookMarked className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-wider">Senaryolar</span>
        </div>
        <h1 className="text-2xl font-bold">
          {selected ? selected.title : "Senaryo Seçin"}
        </h1>
        <p className="text-sm text-muted-foreground max-w-lg">
          Günlük veya iş ortamında karşılaşılabilecek durumlar. Bir seçenek işaretleyin ve sonucu keşfedin.
        </p>
        {!selected && (
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{scenariosCompleted}</span> / {scenarios.length} senaryo tamamlandı
          </p>
        )}
      </div>

      {/* İçerik */}
      <div className="rounded-2xl border border-border bg-card shadow-sm">
        {selected ? (
          <div className="p-6 space-y-5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedId(null)}
              className="gap-1 -ml-1 text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft className="h-4 w-4" /> Listeye dön
            </Button>
            <ScenarioCard scenario={selected} onComplete={handleComplete} />
          </div>
        ) : (
          <div className="divide-y divide-border">
            {scenarios.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedId(s.id)}
                className={cn(
                  "w-full flex items-center justify-between gap-3 px-5 py-4 text-left transition-colors",
                  "hover:bg-muted/50"
                )}
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-4 w-4 text-muted-foreground/30 shrink-0" />
                  <span className="text-sm font-medium">{s.title}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex gap-1">
                    {s.tags.map((tag) => (
                      <span key={tag} className="hidden sm:inline-block rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
