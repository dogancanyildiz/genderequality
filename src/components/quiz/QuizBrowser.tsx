"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { useSearchParam } from "@/lib/hooks";
import type { QuizSet } from "@/lib/schemas";
import { QuizSetList } from "./QuizSetList";
import { QuizView } from "./QuizView";

export function QuizBrowser({ sets }: { sets: QuizSet[] }) {
  // /quiz?set=... ile gelen ön seçim (konu sayfalarından); kullanıcı bir
  // seçim yaptığında (veya listeye döndüğünde) onun seçimi geçerli olur.
  const preselectedId = useSearchParam("set");
  const [choice, setSelectedId] = useState<string | null | undefined>(undefined);
  const selectedId = choice === undefined ? preselectedId : choice;
  const selectedSet = sets.find((s) => s.id === selectedId) ?? null;

  return (
    <div className="container max-w-3xl space-y-10 py-12">
      {selectedSet ? (
        <>
          <div className="space-y-6">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden /> Listeye dön
            </button>
            <PageHeader kicker={`Quiz · ${selectedSet.questions.length} soru`} title={selectedSet.title}>
              <p>Her cevaptan sonra açıklamayı okuyup kendi hızınızda ilerleyin.</p>
            </PageHeader>
          </div>
          <QuizView key={selectedSet.id} quizSet={selectedSet} onBackToMenu={() => setSelectedId(null)} />
        </>
      ) : (
        <>
          <PageHeader kicker={`Quiz · ${sets.length} set`} title="Bir quiz seçin">
            <p>
              Sorular “doğru mu, yanlış mı?” veya çoktan seçmeli. En iyi skorunuz bu cihazda
              saklanır.
            </p>
          </PageHeader>
          <QuizSetList sets={sets} onSelect={(set) => setSelectedId(set.id)} />
        </>
      )}
    </div>
  );
}
