"use client";

import { Button } from "@/components/ui/button";
import { RotateCcw, List, Trophy, TrendingUp, Frown } from "lucide-react";

interface QuizResultsProps {
  correct: number;
  total: number;
  onRetry: () => void;
  onBackToMenu?: () => void;
}

export function QuizResults({ correct, total, onRetry, onBackToMenu }: QuizResultsProps) {
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

  const getFeedback = () => {
    if (pct === 100) return { icon: Trophy, label: "Mükemmel!", color: "text-amber-500", bg: "from-amber-500 to-orange-500" };
    if (pct >= 70) return { icon: TrendingUp, label: "Çok iyi!", color: "text-violet-500", bg: "from-violet-500 to-purple-500" };
    return { icon: Frown, label: "Tekrar dene!", color: "text-rose-500", bg: "from-rose-500 to-pink-500" };
  };

  const feedback = getFeedback();
  const Icon = feedback.icon;

  // SVG daire için değerler
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (pct / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-6 py-4 animate-fade-up">
      {/* Skor dairesi */}
      <div className="relative flex items-center justify-center">
        <svg width="140" height="140" className="-rotate-90">
          <circle
            cx="70" cy="70" r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            className="text-muted"
          />
          <circle
            cx="70" cy="70" r={radius}
            fill="none"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`transition-all duration-700 bg-gradient-to-r ${feedback.bg}`}
            style={{ stroke: `url(#scoreGrad)` }}
          />
          <defs>
            <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(262 83% 58%)" />
              <stop offset="100%" stopColor="hsl(310 80% 60%)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-3xl font-bold">{pct}%</span>
          <span className="text-xs text-muted-foreground">{correct}/{total}</span>
        </div>
      </div>

      {/* Feedback */}
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex items-center gap-2">
          <Icon className={`h-5 w-5 ${feedback.color}`} />
          <p className="text-lg font-semibold">{feedback.label}</p>
        </div>
        <p className="text-sm text-muted-foreground">
          {total} sorudan <span className="font-medium text-foreground">{correct}</span> tanesini doğru yanıtladınız.
        </p>
      </div>

      {/* Butonlar */}
      <div className="flex flex-wrap gap-3 justify-center">
        <Button onClick={onRetry} className="gap-2">
          <RotateCcw className="h-4 w-4" /> Tekrarla
        </Button>
        {onBackToMenu && (
          <Button variant="outline" onClick={onBackToMenu} className="gap-2">
            <List className="h-4 w-4" /> Başka quiz seç
          </Button>
        )}
      </div>
    </div>
  );
}
