import { describe, expect, it } from "vitest";
import { includesTr, normalizeTr } from "./text";

describe("normalizeTr", () => {
  it("Türkçe büyük harfleri doğru küçültür", () => {
    expect(normalizeTr("İŞ HAYATI")).toBe("iş hayatı");
    expect(normalizeTr("IŞIK")).toBe("ışık");
  });

  it("baştaki ve sondaki boşlukları atar", () => {
    expect(normalizeTr("  Cam tavan ")).toBe("cam tavan");
  });
});

describe("includesTr", () => {
  it("büyük/küçük harf ayırmadan eşleşir", () => {
    expect(includesTr("İş hayatında eşitlik", "iş")).toBe(true);
    expect(includesTr("iş hayatında eşitlik", "İş")).toBe(true);
    expect(includesTr("Eşit ücret", "EŞİT")).toBe(true);
  });

  it("noktalı ve noktasız i harflerini karıştırmaz", () => {
    expect(includesTr("Sınıf", "sinif")).toBe(false);
  });

  it("boş arama her metinle eşleşir", () => {
    expect(includesTr("herhangi bir metin", "  ")).toBe(true);
  });
});
