import { beforeEach, describe, expect, it, vi } from "vitest";

const STORAGE_KEY = "gender-equality-progress";

function createMemoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => [...data.keys()][index] ?? null,
    removeItem: (key) => void data.delete(key),
    setItem: (key, value) => void data.set(key, value),
  };
}

async function loadStore() {
  vi.resetModules();
  return import("./useProgressStore");
}

describe("useProgressStore", () => {
  beforeEach(() => {
    vi.stubGlobal("localStorage", createMemoryStorage());
  });

  it("aynı kartı ve senaryoyu bir kez sayar", async () => {
    const { useProgressStore } = await loadStore();
    const s = useProgressStore.getState();
    s.markFlashcardSeen("fc1");
    s.markFlashcardSeen("fc1");
    s.markFlashcardSeen("fc2");
    s.markScenarioCompleted("sc1");
    s.markScenarioCompleted("sc1");

    expect(useProgressStore.getState().seenFlashcardIds).toEqual(["fc1", "fc2"]);
    expect(useProgressStore.getState().completedScenarioIds).toEqual(["sc1"]);
  });

  it("quiz için yalnızca en iyi skoru tutar", async () => {
    const { useProgressStore } = await loadStore();
    const { recordQuizResult } = useProgressStore.getState();
    recordQuizResult("set-a", 3, 5);
    recordQuizResult("set-a", 2, 5);
    expect(useProgressStore.getState().quizBestScores["set-a"]).toEqual({ correct: 3, total: 5 });
    recordQuizResult("set-a", 5, 5);
    expect(useProgressStore.getState().quizBestScores["set-a"]).toEqual({ correct: 5, total: 5 });
  });

  it("ilerlemeyi localStorage'a yazar ve geri yükler", async () => {
    const first = await loadStore();
    first.useProgressStore.getState().markFlashcardSeen("fc7");
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).state.seenFlashcardIds).toEqual(["fc7"]);

    const second = await loadStore();
    expect(second.useProgressStore.getState().seenFlashcardIds).toEqual([]);
    await second.useProgressStore.persist.rehydrate();
    expect(second.useProgressStore.getState().seenFlashcardIds).toEqual(["fc7"]);
  });

  it("eski (v0) sayaç verisini temiz bir başlangıca çevirir", async () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        state: { flashcardsSeen: 5, quizAnswered: 2, scenariosCompleted: 12 },
        version: 0,
      })
    );
    const { useProgressStore } = await loadStore();
    await useProgressStore.persist.rehydrate();
    const state = useProgressStore.getState();
    expect(state.seenFlashcardIds).toEqual([]);
    expect(state.completedScenarioIds).toEqual([]);
    expect(state.quizBestScores).toEqual({});
  });

  it("resetProgress her şeyi sıfırlar", async () => {
    const { useProgressStore } = await loadStore();
    const s = useProgressStore.getState();
    s.markFlashcardSeen("fc1");
    s.recordQuizResult("set-a", 1, 2);
    s.resetProgress();
    expect(useProgressStore.getState().seenFlashcardIds).toEqual([]);
    expect(useProgressStore.getState().quizBestScores).toEqual({});
  });

  it("countValid silinmiş içeriğe ait id'leri saymaz", async () => {
    const { countValid } = await loadStore();
    expect(countValid(["a", "b", "eski"], ["a", "b", "c"])).toBe(2);
  });
});
