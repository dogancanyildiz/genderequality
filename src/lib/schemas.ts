import { z } from "zod";

export const flashcardSchema = z.object({
  id: z.string(),
  category: z.string(),
  front: z.string(),
  back: z.string(),
  tags: z.array(z.string()).default([]),
  difficulty: z.enum(["kolay", "orta", "zor"]).optional(),
});

export const quizOptionSchema = z.object({
  label: z.string(),
  value: z.string(),
});

export const quizQuestionSchema = z
  .object({
    id: z.string(),
    type: z.enum(["true_false", "multiple"]),
    prompt: z.string(),
    options: z.array(quizOptionSchema).optional(),
    correct: z.string(),
    explanation: z.string(),
    /** Seçenekler karıştırılmasın ("Hepsi" şıkkı, kronolojik sıra vb.) */
    fixedOrder: z.boolean().optional(),
    tags: z.array(z.string()).default([]),
  })
  .superRefine((q, ctx) => {
    const values =
      q.type === "true_false" ? ["true", "false"] : (q.options ?? []).map((o) => o.value);
    if (q.type === "multiple" && values.length < 2) {
      ctx.addIssue({ code: "custom", message: `${q.id}: en az iki seçenek gerekli` });
    }
    if (new Set(values).size !== values.length) {
      ctx.addIssue({ code: "custom", message: `${q.id}: seçenek değerleri benzersiz olmalı` });
    }
    if (!values.includes(q.correct)) {
      ctx.addIssue({ code: "custom", message: `${q.id}: doğru cevap seçenekler arasında yok` });
    }
  });

export const scenarioOptionSchema = z.object({
  label: z.string(),
  outcome: z.string(),
  explanation: z.string(),
});

export const scenarioSchema = z.object({
  id: z.string(),
  title: z.string(),
  situation: z.string(),
  options: z.array(scenarioOptionSchema),
  tags: z.array(z.string()).default([]),
});

export const glossaryTermSchema = z.object({
  term: z.string(),
  definition: z.string(),
  related: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
});

export const quizSetSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  questions: z.array(quizQuestionSchema),
});

export type Flashcard = z.infer<typeof flashcardSchema>;
export type QuizQuestion = z.infer<typeof quizQuestionSchema>;
export type QuizSet = z.infer<typeof quizSetSchema>;
export type Scenario = z.infer<typeof scenarioSchema>;
export type GlossaryTerm = z.infer<typeof glossaryTermSchema>;
