"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { countValid, useProgressStore } from "@/store/useProgressStore";
import type { Scenario } from "@/lib/schemas";
import { ScenarioCard } from "./ScenarioCard";

export function ScenarioBrowser({ scenarios }: { scenarios: Scenario[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const completedIds = useProgressStore((s) => s.completedScenarioIds);
  const markScenarioCompleted = useProgressStore((s) => s.markScenarioCompleted);

  const selected = scenarios.find((s) => s.id === selectedId) ?? null;
  const completedCount = countValid(completedIds, scenarios.map((s) => s.id));

  if (selected) {
    return (
      <div className="container max-w-3xl space-y-10 py-12">
        <div className="space-y-6">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Listeye dön
          </button>
          <PageHeader kicker={`Senaryo · ${selected.tags.join(", ")}`} title={selected.title} />
        </div>
        <ScenarioCard
          key={selected.id}
          scenario={selected}
          onDecide={() => markScenarioCompleted(selected.id)}
          onBack={() => setSelectedId(null)}
        />
      </div>
    );
  }

  return (
    <div className="container max-w-3xl space-y-10 py-12">
      <PageHeader kicker={`Senaryolar · ${scenarios.length} durum`} title="Siz olsanız ne yapardınız?">
        <p>
          Günlük hayatta veya iş ortamında karşılaşılabilecek durumlar. Bir seçenek işaretleyin,
          sonucunu ve nedenini okuyun.
        </p>
        <p className="text-sm tabular-nums">
          {completedCount} / {scenarios.length} senaryo tamamlandı
        </p>
      </PageHeader>

      <ol className="border-t border-border">
        {scenarios.map((s, i) => {
          const done = completedIds.includes(s.id);
          return (
            <li key={s.id} className="border-b border-border">
              <button
                type="button"
                onClick={() => setSelectedId(s.id)}
                className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-3 py-4 text-left transition-colors hover:bg-card sm:px-2"
              >
                <span aria-hidden className="font-serif text-sm tabular-nums text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="space-y-0.5">
                  <span className="block font-serif text-xl leading-snug group-hover:text-brand">{s.title}</span>
                  <span aria-hidden className="block text-xs text-muted-foreground">
                    {s.tags.join(" · ")}
                  </span>
                </span>
                <span className="flex items-center gap-1.5 self-center text-xs">
                  {done ? (
                    <span className="flex items-center gap-1 font-medium text-positive">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                      <span aria-hidden>Tamamlandı</span>
                      <span className="sr-only">(tamamlandı)</span>
                    </span>
                  ) : (
                    <ArrowRight
                      aria-hidden
                      className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand"
                    />
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
