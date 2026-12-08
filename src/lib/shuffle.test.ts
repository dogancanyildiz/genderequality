import { describe, expect, it } from "vitest";
import { shuffle } from "./shuffle";

describe("shuffle", () => {
  const items = ["a", "b", "c", "d", "e"];

  it("aynı öğeleri içeren yeni bir dizi döndürür", () => {
    const result = shuffle(items);
    expect(result).not.toBe(items);
    expect([...result].sort()).toEqual(items);
    expect(items).toEqual(["a", "b", "c", "d", "e"]);
  });

  it("verilen rastgele kaynağa göre belirlenimlidir", () => {
    expect(shuffle(items, () => 0)).toEqual(["b", "c", "d", "e", "a"]);
    expect(shuffle(items, () => 0.999)).toEqual(items);
  });

  it("boş ve tek öğeli dizilerde çalışır", () => {
    expect(shuffle([])).toEqual([]);
    expect(shuffle([1])).toEqual([1]);
  });
});
