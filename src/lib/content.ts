import { z } from "zod";
import {
  flashcardSchema,
  quizQuestionSchema,
  quizSetSchema,
  scenarioSchema,
  glossaryTermSchema,
} from "@/lib/schemas";
import type { Flashcard, QuizSet, Scenario, GlossaryTerm } from "@/lib/schemas";
import {
  demoFlashcards,
  demoQuizSets,
  demoScenarios,
  demoGlossary,
} from "@/content/demoContent";

export function loadFlashcards(): Flashcard[] {
  return z.array(flashcardSchema).parse(demoFlashcards);
}

export function loadQuizSets(): QuizSet[] {
  return z.array(quizSetSchema).parse(demoQuizSets);
}

export function loadScenarios(): Scenario[] {
  return z.array(scenarioSchema).parse(demoScenarios);
}

export function loadGlossary(): GlossaryTerm[] {
  return z.array(glossaryTermSchema).parse(demoGlossary);
}
