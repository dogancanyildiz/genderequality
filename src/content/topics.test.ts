import { describe, expect, it } from "vitest";
import { loadFlashcards, loadQuizSets } from "@/lib/content";
import { topicIndex } from "./topicIndex";
import { topics } from "./topics";

describe("konu sayfaları", () => {
  it("dizin ile içerik aynı konuları aynı sırada içerir", () => {
    expect(topics.map((t) => t.slug)).toEqual(topicIndex.map((t) => t.slug));
  });

  it("her konunun bölümü, açıklaması ve kaynağı vardır", () => {
    for (const topic of topics) {
      expect(topic.sections.length, topic.slug).toBeGreaterThan(0);
      expect(topic.description.length, topic.slug).toBeGreaterThan(20);
      expect(topic.sources.length, topic.slug).toBeGreaterThan(0);
      for (const source of topic.sources) {
        expect(source.url, topic.slug).toMatch(/^https:\/\//);
      }
    }
  });

  it("alıştırma bağlantıları var olan quiz setlerine ve kategorilere gider", () => {
    const quizIds = new Set(loadQuizSets().map((s) => s.id));
    const categories = new Set(loadFlashcards().map((f) => f.category));
    for (const { slug, practice } of topics) {
      if (practice.quizSetId) expect(quizIds.has(practice.quizSetId), slug).toBe(true);
      if (practice.flashcardCategory) {
        expect(categories.has(practice.flashcardCategory), slug).toBe(true);
      }
    }
  });

  it("aynı blok içindeki kart başlıkları benzersizdir (React anahtarları)", () => {
    for (const topic of topics) {
      for (const section of topic.sections) {
        for (const block of section.blocks) {
          if (block.type !== "cards") continue;
          const titles = block.items.map((i) => i.title);
          expect(new Set(titles).size, topic.slug).toBe(titles.length);
        }
      }
    }
  });
});
