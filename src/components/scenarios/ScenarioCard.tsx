"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, RotateCcw } from "lucide-react";
import type { Scenario } from "@/lib/schemas";

interface ScenarioCardProps {
  scenario: Scenario;
  /** Kullanıcı bir seçenek işaretlediğinde (senaryo tamamlanmış sayılır) */
  onDecide: () => void;
  onBack: () => void;
}

export function ScenarioCard({ scenario, onDecide, onBack }: ScenarioCardProps) {
  const [selectedOption, setSelectedOption] = useState<Scenario["options"][number] | null>(null);

  if (selectedOption) {
    return (
      <div className="animate-fade-up space-y-8" aria-live="polite">
        <dl className="border-t border-rule">
          <div className="grid gap-x-6 gap-y-1 border-b border-border py-5 sm:grid-cols-[8rem_1fr]">
            <dt className="kicker pt-1">Seçiminiz</dt>
            <dd className="font-serif text-xl leading-snug">{selectedOption.label}</dd>
          </div>
          <div className="grid gap-x-6 gap-y-1 border-b border-border py-5 sm:grid-cols-[8rem_1fr]">
            <dt className="kicker pt-1">Sonuç</dt>
            <dd className="leading-relaxed">{selectedOption.outcome}</dd>
          </div>
          <div className="grid gap-x-6 gap-y-1 border-b border-border py-5 sm:grid-cols-[8rem_1fr]">
            <dt className="kicker pt-1">Neden?</dt>
            <dd className="leading-relaxed text-muted-foreground">{selectedOption.explanation}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-3">
          <Button onClick={onBack}>Listeye dön</Button>
          {scenario.options.length > 1 && (
            <Button variant="outline" onClick={() => setSelectedOption(null)}>
              <RotateCcw /> Diğer seçeneği dene
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <p className="font-serif text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{scenario.situation}</p>

      <div className="space-y-3">
        <h2 className="kicker">Ne yaparsınız?</h2>
        <div className="border-t border-border">
          {scenario.options.map((opt, idx) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => {
                setSelectedOption(opt);
                onDecide();
              }}
              className="group flex w-full items-center gap-4 border-b border-border px-2 py-4 text-left transition-colors hover:bg-card"
            >
              <span aria-hidden className="w-5 shrink-0 font-serif text-lg italic text-muted-foreground">
                {String.fromCharCode(97 + idx)}
              </span>
              <span className="flex-1 leading-snug">{opt.label}</span>
              <ArrowRight
                aria-hidden
                className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
