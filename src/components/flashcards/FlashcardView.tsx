"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { FlashcardCard } from "./FlashcardCard";
import { FlashcardControls } from "./FlashcardControls";
import { useProgressStore } from "@/store/useProgressStore";
import type { Flashcard } from "@/lib/schemas";

interface FlashcardViewProps {
  flashcards: Flashcard[];
}

export function FlashcardView({ flashcards }: FlashcardViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [category, setCategory] = useState<string>("all");
  const incrementFlashcardsSeen = useProgressStore((s) => s.incrementFlashcardsSeen);

  const categories = useMemo(() => {
    const set = new Set(flashcards.map((f) => f.category));
    return ["all", ...Array.from(set)];
  }, [flashcards]);

  const filtered = useMemo(() => {
    if (category === "all") return flashcards;
    return flashcards.filter((f) => f.category === category);
  }, [flashcards, category]);

  useEffect(() => {
    setCurrentIndex(0);
    setFlipped(false);
  }, [category]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filtered.length - 1));
  const currentCard = filtered[safeIndex];

  const handleNext = useCallback(() => {
    if (flipped) incrementFlashcardsSeen();
    setFlipped(false);
    setCurrentIndex((i) => Math.min(i + 1, filtered.length - 1));
  }, [flipped, incrementFlashcardsSeen, filtered.length]);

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
        setFlipped((f) => !f);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleNext, handlePrev]);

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
              onClick={() => setCategory(cat)}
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

      {/* Zorluk badge */}
      {currentCard.difficulty && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Zorluk:</span>
          <span className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-medium",
            currentCard.difficulty === "kolay" && "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
            currentCard.difficulty === "orta" && "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
            currentCard.difficulty === "zor" && "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400",
          )}>
            {currentCard.difficulty}
          </span>
          <span className="text-xs text-muted-foreground">— {currentCard.category}</span>
        </div>
      )}

      <FlashcardCard
        front={currentCard.front}
        back={currentCard.back}
        isFlipped={flipped}
        onFlip={() => setFlipped((f) => !f)}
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
