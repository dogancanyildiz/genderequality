"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface FlashcardControlsProps {
  currentIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}

export function FlashcardControls({ currentIndex, total, onPrev, onNext }: FlashcardControlsProps) {
  const progress = total > 0 ? ((currentIndex + 1) / total) * 100 : 0;

  return (
    <div className="space-y-4">
      <div className="h-px w-full bg-border">
        <div className="h-px bg-brand transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>
      <div className="flex items-center justify-between gap-4">
        <Button variant="outline" size="sm" onClick={onPrev} disabled={currentIndex <= 0} aria-label="Önceki kart">
          <ArrowLeft /> Önceki
        </Button>
        <span className="font-serif text-lg tabular-nums">
          {currentIndex + 1} / {total}
        </span>
        <Button variant="outline" size="sm" onClick={onNext} disabled={currentIndex >= total - 1} aria-label="Sonraki kart">
          Sonraki <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
