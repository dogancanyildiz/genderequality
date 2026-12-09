"use client";

import { cn } from "@/lib/utils";

interface FlashcardCardProps {
  front: string;
  back: string;
  isFlipped: boolean;
  onFlip: () => void;
  className?: string;
}

export function FlashcardCard({ front, back, isFlipped, onFlip, className }: FlashcardCardProps) {
  // Gerçek bir <button>: Space/Enter ve odak davranışı tarayıcıdan gelir.
  return (
    <button
      type="button"
      onClick={onFlip}
      aria-label={isFlipped ? "Kartı çevir, soruyu göster" : "Kartı çevir, cevabı göster"}
      className={cn("flip-container block h-[320px] w-full cursor-pointer text-left sm:h-[300px]", className)}
    >
      <span className={cn("flip-inner block h-full", isFlipped && "flipped")}>
        {/* Ön yüz: kâğıt */}
        <span
          aria-hidden={isFlipped}
          className="flip-front flex flex-col justify-between border border-rule bg-card p-6 sm:p-8"
        >
          <span className="kicker">Soru</span>
          <span className="font-serif text-2xl leading-snug sm:text-3xl">{front}</span>
          <span className="text-xs text-muted-foreground">Cevap için çevirin</span>
        </span>

        {/* Arka yüz: mürekkep */}
        <span
          aria-hidden={!isFlipped}
          className="flip-back flex flex-col justify-between gap-4 overflow-y-auto bg-foreground p-6 text-background sm:p-8"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.08em] opacity-70">Cevap</span>
          <span className="text-base leading-relaxed sm:text-lg">{back}</span>
          <span className="text-xs opacity-60">Soruya dönmek için çevirin</span>
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {isFlipped ? `Cevap: ${back}` : `Soru: ${front}`}
      </span>
    </button>
  );
}
