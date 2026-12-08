import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import { loadFlashcards } from "@/lib/content";
import { FlashcardView } from "@/components/flashcards/FlashcardView";
import { Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "Flashcard ile Öğren",
  description: "Toplumsal cinsiyet eşitliği kavramlarını 30 flashcard ile kategori kategori öğrenin.",
  alternates: { canonical: absoluteUrl("/ogren") },
};

export default function OgrenPage() {
  const flashcards = loadFlashcards();

  return (
    <div className="container mx-auto max-w-2xl px-4 py-10 space-y-8">
      {/* Sayfa başlığı */}
      <div className="hero-gradient rounded-2xl p-6 space-y-2 border border-violet-100 dark:border-violet-900">
        <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400">
          <Layers className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-wider">Flashcard</span>
        </div>
        <h1 className="text-2xl font-bold">Kavramları Öğren</h1>
        <p className="text-sm text-muted-foreground max-w-lg">
          Kategori seçin, karta tıklayarak veya Space ile çevirin. Önceki ve
          sonraki butonlarıyla ya da ← → ok tuşlarıyla ilerleyin.
        </p>
        <p className="text-xs text-muted-foreground">
          Toplam <span className="font-medium text-foreground">{flashcards.length}</span> kart
        </p>
      </div>

      {/* Flashcard alanı */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <FlashcardView flashcards={flashcards} />
      </div>
    </div>
  );
}
