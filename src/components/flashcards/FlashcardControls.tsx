"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface FlashcardControlsProps {
  currentIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}

export function FlashcardControls({
  currentIndex,
  total,
  onPrev,
  onNext,
}: FlashcardControlsProps) {
  const progress = total > 0 ? ((currentIndex + 1) / total) * 100 : 0;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={onPrev}
          disabled={currentIndex <= 0}
          aria-label="Önceki kart"
          className="gap-1"
        >
          <ChevronLeft className="h-4 w-4" /> Önceki
        </Button>

        <div className="flex flex-col items-center gap-1.5 flex-1">
          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground">
            {currentIndex + 1} / {total}
          </span>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={onNext}
          disabled={currentIndex >= total - 1}
          aria-label="Sonraki kart"
          className="gap-1"
        >
          Sonraki <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
