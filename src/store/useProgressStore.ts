"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface QuizScore {
  correct: number;
  total: number;
}

interface ProgressData {
  /** Cevabı görülen (çevrilen) flashcard id'leri */
  seenFlashcardIds: string[];
  /** Tamamlanan senaryo id'leri */
  completedScenarioIds: string[];
  /** Quiz seti id'si → en iyi skor */
  quizBestScores: Record<string, QuizScore>;
}

interface ProgressState extends ProgressData {
  markFlashcardSeen: (id: string) => void;
  markScenarioCompleted: (id: string) => void;
  recordQuizResult: (setId: string, correct: number, total: number) => void;
  resetProgress: () => void;
}

const initialData: ProgressData = {
  seenFlashcardIds: [],
  completedScenarioIds: [],
  quizBestScores: {},
};

const addUnique = (list: string[], id: string) =>
  list.includes(id) ? list : [...list, id];

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      ...initialData,
      markFlashcardSeen: (id) =>
        set((s) => ({ seenFlashcardIds: addUnique(s.seenFlashcardIds, id) })),
      markScenarioCompleted: (id) =>
        set((s) => ({
          completedScenarioIds: addUnique(s.completedScenarioIds, id),
        })),
      recordQuizResult: (setId, correct, total) =>
        set((s) => {
          const prev = s.quizBestScores[setId];
          const isBetter =
            !prev || correct / (total || 1) > prev.correct / (prev.total || 1);
          return isBetter
            ? { quizBestScores: { ...s.quizBestScores, [setId]: { correct, total } } }
            : s;
        }),
      resetProgress: () => set(initialData),
    }),
    {
      name: "gender-equality-progress",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Sunucuda üretilen HTML ile uyuşmazlık olmaması için depodan okuma
      // istemcide, ilk çizimden sonra yapılır (bkz. ProgressHydrator).
      skipHydration: true,
      partialize: ({ seenFlashcardIds, completedScenarioIds, quizBestScores }) => ({
        seenFlashcardIds,
        completedScenarioIds,
        quizBestScores,
      }),
      // v0 yalnızca sayaç tutuyordu; hangi öğelerin tamamlandığı bilinmediği
      // için eski veriler taşınamaz, temiz başlanır.
      migrate: () => initialData,
    }
  )
);

/** `valid` listesinde hâlâ var olan id'lerin sayısı (içerik silinmiş olabilir). */
export function countValid(ids: string[], valid: string[]): number {
  const validSet = new Set(valid);
  return ids.filter((id) => validSet.has(id)).length;
}
