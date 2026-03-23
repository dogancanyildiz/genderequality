"use client";

import { useCallback, useEffect } from "react";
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
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        onFlip();
      }
    },
    [onFlip]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        onFlip();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onFlip]);

  return (
    <div
      className={cn("flip-container h-[260px] cursor-pointer", className)}
      onClick={onFlip}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={isFlipped ? "Kartı çevir (arka yüz görünüyor)" : "Kartı çevir (ön yüz görünüyor)"}
    >
      <div className={cn("flip-inner h-full", isFlipped && "flipped")}>
        {/* Ön yüz */}
        <div className="flip-front rounded-2xl overflow-hidden border border-violet-100 dark:border-violet-900 shadow-lg shadow-violet-100/50 dark:shadow-violet-950/50">
          <div className="h-full bg-gradient-to-br from-violet-500 to-purple-600 dark:from-violet-600 dark:to-purple-800 flex flex-col items-center justify-center p-8 gap-4">
            <div className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white/80 uppercase tracking-wider">
              Soru
            </div>
            <p className="text-center text-lg font-medium text-white leading-relaxed">
              {front}
            </p>
            <div className="flex items-center gap-1.5 text-white/60 text-xs mt-2">
              <RotateCcw className="h-3 w-3" />
              <span>Cevabı görmek için tıkla</span>
            </div>
          </div>
        </div>

        {/* Arka yüz */}
        <div className="flip-back rounded-2xl overflow-hidden border border-emerald-100 dark:border-emerald-900 shadow-lg shadow-emerald-100/50 dark:shadow-emerald-950/50">
          <div className="h-full bg-gradient-to-br from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-800 flex flex-col items-center justify-center p-8 gap-4">
            <div className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white/80 uppercase tracking-wider">
              Cevap
            </div>
            <p className="text-center text-base text-white leading-relaxed">
              {back}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
