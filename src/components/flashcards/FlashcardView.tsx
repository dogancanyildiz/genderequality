"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { FlashcardCard } from "./FlashcardCard";
import { FlashcardControls } from "./FlashcardControls";
import { useProgressStore } from "@/store/useProgressStore";
import { useSearchParam } from "@/lib/hooks";
import type { Flashcard } from "@/lib/schemas";

interface FlashcardViewProps {
  flashcards: Flashcard[];
}

export function FlashcardView({ flashcards }: FlashcardViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  // /ogren?kategori=... ile gelen ön seçim (konu sayfalarından); kullanıcı
  // bir kategori seçtiğinde onun seçimi geçerli olur.
  const preselected = useSearchParam("kategori");
  const [chosenCategory, setCategory] = useState<string | null>(null);
  const category =
    chosenCategory ??
    (preselected && flashcards.some((f) => f.category === preselected) ? preselected : "all");
  const markFlashcardSeen = useProgressStore((s) => s.markFlashcardSeen);
  const seenIds = useProgressStore((s) => s.seenFlashcardIds);

  const categories = useMemo(() => {
    const set = new Set(flashcards.map((f) => f.category));
    return ["all", ...Array.from(set)];
  }, [flashcards]);

  const filtered = useMemo(() => {
    if (category === "all") return flashcards;
    return flashcards.filter((f) => f.category === category);
  }, [flashcards, category]);

  const selectCategory = (cat: string) => {
    setCategory(cat);
    setCurrentIndex(0);
    setFlipped(false);
  };

  const safeIndex = Math.min(currentIndex, Math.max(0, filtered.length - 1));
  const currentCard = filtered[safeIndex];

  const currentId = currentCard?.id;

  // Cevabı gören kullanıcı kartı "görmüş" sayılır; her kart bir kez sayılır.
  const handleFlip = useCallback(() => {
    if (!flipped && currentId) markFlashcardSeen(currentId);
    setFlipped(!flipped);
  }, [flipped, currentId, markFlashcardSeen]);

  const handleNext = useCallback(() => {
    setFlipped(false);
    setCurrentIndex((i) => Math.min(i + 1, filtered.length - 1));
  }, [filtered.length]);

  const handlePrev = useCallback(() => {
    setFlipped(false);
    setCurrentIndex((i) => Math.max(i - 1, 0));
  }, []);

  // Klavye kısayolları: ok tuşları ile gezin, Space ile çevir. Odak bir
  // buton/bağlantı/giriş alanındayken o öğenin kendi davranışına karışma.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target as HTMLElement | null;
      const onControl = !!target?.closest("button, a, input, textarea, select, [role='button']");
      if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === " " && !onControl) {
        e.preventDefault();
        handleFlip();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleNext, handlePrev, handleFlip]);

  if (filtered.length === 0) {
    return (
      <p className="text-muted-foreground text-center py-8">
        Bu kategoride kart bulunamadı.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      {/* Kategori filtreleri */}
      {categories.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => selectCategory(cat)}
              aria-pressed={category === cat}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
                category === cat
                  ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              {cat === "all" ? "Tümü" : cat}
            </button>
          ))}
        </div>
      )}

      {/* Kart bilgisi */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        {currentCard.difficulty && (
          <>
            <span>Zorluk:</span>
            <span className={cn(
              "rounded-full px-2.5 py-0.5 font-medium",
              currentCard.difficulty === "kolay" && "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-400",
              currentCard.difficulty === "orta" && "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-400",
              currentCard.difficulty === "zor" && "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-400",
            )}>
              {currentCard.difficulty}
            </span>
          </>
        )}
        <span>{currentCard.category}</span>
        {seenIds.includes(currentCard.id) && (
          <span className="ml-auto flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
            <Check className="h-3.5 w-3.5" aria-hidden /> Görüldü
          </span>
        )}
      </div>

      <FlashcardCard
        front={currentCard.front}
        back={currentCard.back}
        isFlipped={flipped}
        onFlip={handleFlip}
      />

      <FlashcardControls
        currentIndex={safeIndex}
        total={filtered.length}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
