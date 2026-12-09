import type { Metadata } from "next";
import { FlashcardView } from "@/components/flashcards/FlashcardView";
import { PageHeader } from "@/components/layout/PageHeader";
import { loadFlashcards } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Flashcard ile Öğren",
  description: "Toplumsal cinsiyet eşitliği kavramlarını 30 flashcard ile kategori kategori öğrenin.",
  alternates: { canonical: absoluteUrl("/ogren") },
};

export default function OgrenPage() {
  const flashcards = loadFlashcards();

  return (
    <div className="container max-w-3xl space-y-10 py-12">
      <PageHeader kicker={`Flashcard · ${flashcards.length} kart`} title="Kavramları öğrenin">
        <p>
          Kategori seçin, karta tıklayarak veya Space ile çevirin. Önceki ve sonraki
          butonlarıyla ya da ← → ok tuşlarıyla ilerleyin.
        </p>
      </PageHeader>
      <FlashcardView flashcards={flashcards} />
    </div>
  );
}
