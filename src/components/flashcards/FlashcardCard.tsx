"use client";

import { cn } from "@/lib/utils";
import { RotateCcw } from "lucide-react";

interface FlashcardCardProps {
  front: string;
  back: string;
  isFlipped: boolean;
  onFlip: () => void;
  className?: string;
}

export function FlashcardCard({
  front,
  back,
  isFlipped,
  onFlip,
  className,
}: FlashcardCardProps) {
  // Gerçek bir <button>: Space/Enter ve odak davranışı tarayıcıdan gelir.
  return (
    <button
      type="button"
      onClick={onFlip}
      aria-label={isFlipped ? "Kartı çevir, soruyu göster" : "Kartı çevir, cevabı göster"}
      className={cn(
        "flip-container block w-full h-[280px] sm:h-[260px] cursor-pointer rounded-2xl text-left",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
    >
      <span className={cn("flip-inner block h-full", isFlipped && "flipped")}>
        {/* Ön yüz */}
        <span
          aria-hidden={isFlipped}
          className="flip-front block rounded-2xl overflow-hidden border border-violet-100 dark:border-violet-900 shadow-lg shadow-violet-100/50 dark:shadow-violet-950/50"
        >
          <span className="h-full bg-gradient-to-br from-violet-500 to-purple-600 dark:from-violet-600 dark:to-purple-800 flex flex-col items-center justify-center p-6 sm:p-8 gap-4">
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white/80 uppercase tracking-wider">
              Soru
            </span>
            <span className="text-center text-lg font-medium text-white leading-relaxed">
              {front}
            </span>
            <span className="flex items-center gap-1.5 text-white/70 text-xs mt-2">
              <RotateCcw className="h-3 w-3" aria-hidden />
              Cevabı görmek için tıkla
            </span>
          </span>
        </span>

        {/* Arka yüz */}
        <span
          aria-hidden={!isFlipped}
          className="flip-back block rounded-2xl overflow-hidden border border-emerald-100 dark:border-emerald-900 shadow-lg shadow-emerald-100/50 dark:shadow-emerald-950/50"
        >
          <span className="h-full bg-gradient-to-br from-emerald-600 to-teal-700 dark:from-emerald-600 dark:to-teal-800 flex flex-col items-center justify-center p-6 sm:p-8 gap-4 overflow-y-auto">
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white/80 uppercase tracking-wider">
              Cevap
            </span>
            <span className="text-center text-sm sm:text-base text-white leading-relaxed">
              {back}
            </span>
          </span>
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {isFlipped ? `Cevap: ${back}` : `Soru: ${front}`}
      </span>
    </button>
  );
}
