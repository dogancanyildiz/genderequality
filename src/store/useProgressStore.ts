"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface ProgressState {
  flashcardsSeen: number;
  quizAnswered: number;
  scenariosCompleted: number;
  setFlashcardsSeen: (n: number) => void;
  setQuizAnswered: (n: number) => void;
  setScenariosCompleted: (n: number) => void;
  incrementFlashcardsSeen: () => void;
  incrementQuizAnswered: () => void;
  incrementScenariosCompleted: () => void;
}

const storageKey = "gender-equality-progress";

const noopStorage: Storage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
  key: () => null,
  length: 0,
  clear: () => {},
};

function getStorage(): Storage {
  if (typeof window === "undefined") return noopStorage;
  return localStorage;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      flashcardsSeen: 0,
      quizAnswered: 0,
      scenariosCompleted: 0,
      setFlashcardsSeen: (n) => set({ flashcardsSeen: n }),
      setQuizAnswered: (n) => set({ quizAnswered: n }),
      setScenariosCompleted: (n) => set({ scenariosCompleted: n }),
      incrementFlashcardsSeen: () =>
        set((s) => ({ flashcardsSeen: s.flashcardsSeen + 1 })),
      incrementQuizAnswered: () =>
        set((s) => ({ quizAnswered: s.quizAnswered + 1 })),
      incrementScenariosCompleted: () =>
        set((s) => ({ scenariosCompleted: s.scenariosCompleted + 1 })),
    }),
    {
      name: storageKey,
      storage: createJSONStorage(() => getStorage()),
      partialize: (state) => ({
        flashcardsSeen: state.flashcardsSeen,
        quizAnswered: state.quizAnswered,
        scenariosCompleted: state.scenariosCompleted,
      }),
    }
  )
);
