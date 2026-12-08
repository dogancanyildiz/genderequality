import { describe, expect, it } from "vitest";
import { loadFlashcards, loadGlossary, loadQuizSets, loadScenarios } from "./content";
import { quizQuestionSchema } from "./schemas";

function duplicates(values: string[]): string[] {
  return values.filter((v, i) => values.indexOf(v) !== i);
}

describe("içerik bütünlüğü", () => {
  const flashcards = loadFlashcards();
  const quizSets = loadQuizSets();
  const scenarios = loadScenarios();
  const glossary = loadGlossary();

  it("tüm içerik şemalardan geçer ve boş değildir", () => {
    expect(flashcards.length).toBeGreaterThan(0);
    expect(quizSets.length).toBeGreaterThan(0);
    expect(scenarios.length).toBeGreaterThan(0);
    expect(glossary.length).toBeGreaterThan(0);
  });

  it("id'ler benzersizdir", () => {
    expect(duplicates(flashcards.map((f) => f.id))).toEqual([]);
    expect(duplicates(quizSets.map((s) => s.id))).toEqual([]);
    expect(duplicates(quizSets.flatMap((s) => s.questions.map((q) => q.id)))).toEqual([]);
    expect(duplicates(scenarios.map((s) => s.id))).toEqual([]);
    expect(duplicates(glossary.map((t) => t.term))).toEqual([]);
  });

  it("her quiz setinde soru, her soruda açıklama vardır", () => {
    for (const set of quizSets) {
      expect(set.questions.length, set.id).toBeGreaterThan(0);
      for (const q of set.questions) {
        expect(q.explanation.trim().length, q.id).toBeGreaterThan(0);
      }
    }
  });

  it("senaryolarda en az iki, birbirinden farklı seçenek vardır", () => {
    for (const s of scenarios) {
      expect(s.options.length, s.id).toBeGreaterThanOrEqual(2);
      expect(duplicates(s.options.map((o) => o.label)), s.id).toEqual([]);
    }
  });

  it("sözlükteki ilgili kavramlar sözlükte tanımlıdır", () => {
    const terms = new Set(glossary.map((t) => t.term));
    const missing = glossary.flatMap((t) =>
      t.related.filter((r) => !terms.has(r)).map((r) => `${t.term} → ${r}`)
    );
    expect(missing).toEqual([]);
  });
});

describe("quiz sorusu şeması", () => {
  const base = {
    id: "x1",
    type: "multiple" as const,
    prompt: "Soru?",
    options: [
      { label: "A", value: "a" },
      { label: "B", value: "b" },
    ],
    correct: "a",
    explanation: "Açıklama",
  };

  it("geçerli soruyu kabul eder", () => {
    expect(quizQuestionSchema.safeParse(base).success).toBe(true);
    expect(
      quizQuestionSchema.safeParse({ ...base, type: "true_false", options: undefined, correct: "false" }).success
    ).toBe(true);
  });

  it("doğru cevabı seçenekler arasında olmayan soruyu reddeder", () => {
    expect(quizQuestionSchema.safeParse({ ...base, correct: "z" }).success).toBe(false);
    expect(
      quizQuestionSchema.safeParse({ ...base, type: "true_false", options: undefined, correct: "a" }).success
    ).toBe(false);
  });

  it("yinelenen seçenek değerlerini reddeder", () => {
    const options = [
      { label: "A", value: "a" },
      { label: "B", value: "a" },
    ];
    expect(quizQuestionSchema.safeParse({ ...base, options }).success).toBe(false);
  });
});
