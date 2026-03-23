"use client";

import { create } from "zustand";

interface SessionState {
  currentFlashcardIndex: number;
  currentQuizIndex: number;
  quizAnswers: boolean[];
  setCurrentFlashcardIndex: (n: number) => void;
  setCurrentQuizIndex: (n: number) => void;
  setQuizAnswers: (answers: boolean[]) => void;
  resetSession: () => void;
}

const initialState = {
  currentFlashcardIndex: 0,
  currentQuizIndex: 0,
  quizAnswers: [] as boolean[],
};

export const useSessionStore = create<SessionState>((set) => ({
  ...initialState,
  setCurrentFlashcardIndex: (n) => set({ currentFlashcardIndex: n }),
  setCurrentQuizIndex: (n) => set({ currentQuizIndex: n }),
  setQuizAnswers: (answers) => set({ quizAnswers: answers }),
  resetSession: () => set(initialState),
}));
