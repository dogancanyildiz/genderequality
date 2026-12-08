import { expect, test, type Page } from "@playwright/test";

/** Navbar'daki ilerleme özetinden bir satırın "x / y" değerini okur. */
async function progress(page: Page, label: string): Promise<string> {
  const title = await page
    .locator('[aria-label="İlerleme"] li')
    .filter({ hasText: label })
    .first()
    .getAttribute("title");
  return title?.split(": ")[1] ?? "";
}

test.describe("flashcard", () => {
  test("klavye ile çevrilir ve her kart bir kez sayılır", async ({ page, isMobile }) => {
    test.skip(isMobile, "klavye senaryosu");
    await page.goto("/ogren");
    const card = page.getByRole("button", { name: /Kartı çevir/ });
    const inner = page.locator(".flip-inner");

    // Kart odaktayken Space tam bir kez çevirir.
    await card.focus();
    await page.keyboard.press("Space");
    await expect(inner).toHaveClass(/flipped/);
    await page.keyboard.press("Enter");
    await expect(inner).not.toHaveClass(/flipped/);

    // Aynı kartı tekrar çevirmek sayacı artırmaz.
    await page.keyboard.press("Space");
    await expect.poll(() => progress(page, "Görülen kart")).toBe("1 / 30");

    // "Sonraki" butonunda Enter kartı çevirmez, ilerletir.
    await page.getByRole("button", { name: "Sonraki kart" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByText("2 / 30", { exact: true })).toBeVisible();
    await expect(inner).not.toHaveClass(/flipped/);

    // Ok tuşlarıyla gezinme
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByText("1 / 30", { exact: true })).toBeVisible();
    await expect(page.getByText("Görüldü")).toBeVisible();
  });
});

test.describe("flashcard ön seçimi", () => {
  test("?kategori= parametresi kategoriyi seçer, kullanıcı değiştirebilir", async ({ page }) => {
    await page.goto("/ogren?kategori=" + encodeURIComponent("Türkiye tarihi"));
    await expect(page.getByRole("button", { name: "Türkiye tarihi", pressed: true })).toBeVisible();
    await expect(page.getByText("1 / 4", { exact: true })).toBeVisible();

    await page.getByRole("button", { name: "Tümü" }).click();
    await expect(page.getByText("1 / 30", { exact: true })).toBeVisible();
  });
});

test.describe("quiz", () => {
  test("açıklamalı akış, cevap dökümü ve kalıcı en iyi skor", async ({ page }) => {
    await page.goto("/quiz");
    await page.getByRole("button", { name: /Mit \/ Gerçek/ }).click();

    for (let i = 0; i < 5; i++) {
      await expect(page.getByText(`Soru ${i + 1} / 5`)).toBeVisible();
      await page.getByRole("group", { name: "Seçenekler" }).getByRole("button", { name: "Yanlış" }).click();
      // Açıklama görünür ve kullanıcı ilerletene kadar kalır.
      const next = page.getByRole("button", { name: i < 4 ? "Sonraki soru" : "Sonuçları gör" });
      await expect(next).toBeVisible();
      await next.click();
    }

    // 5 sorudan 4'ünün cevabı "Yanlış".
    await expect(page.getByText("%80")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Cevaplarınız" })).toBeVisible();
    await expect(page.getByRole("listitem").filter({ hasText: "Cevabınız:" })).toHaveCount(1);

    await page.getByRole("button", { name: "Başka quiz seç" }).click();
    await expect(page.getByText("En iyi: 4/5")).toBeVisible();

    await page.reload();
    await expect(page.getByText("En iyi: 4/5")).toBeVisible();
    await expect.poll(() => progress(page, "Tamamlanan quiz")).toBe("1 / 6");
  });

  test("?set= parametresi quiz'i doğrudan açar", async ({ page }) => {
    await page.goto("/quiz?set=is-hayati");
    await expect(page.getByRole("heading", { level: 1, name: "İş hayatı" })).toBeVisible();
    await expect(page.getByText("Soru 1 / 4")).toBeVisible();

    await page.getByRole("button", { name: "Listeye dön" }).click();
    await expect(page.getByRole("button", { name: /Mit \/ Gerçek/ })).toBeVisible();
  });
});

test.describe("senaryolar", () => {
  test("aynı senaryo iki kez tamamlanınca bir kez sayılır", async ({ page }) => {
    await page.goto("/senaryolar");
    for (let i = 0; i < 2; i++) {
      await page.getByRole("button", { name: /Toplantıda söz/ }).click();
      await page.getByRole("button", { name: /Sessiz kalırsın/ }).click();
      await expect(page.getByText("Seçiminiz")).toBeVisible();
      await page.getByRole("button", { name: "Listeye dön" }).last().click();
    }
    await expect(page.getByText("1 / 8 senaryo tamamlandı")).toBeVisible();
    await expect(page.getByRole("button", { name: /Toplantıda söz.*tamamlandı/ })).toBeVisible();
  });
});

test.describe("sözlük", () => {
  test("arama Türkçe büyük/küçük harfe duyarsızdır", async ({ page }) => {
    await page.goto("/kavramlar");
    const search = page.getByRole("searchbox", { name: "Kavramlarda ara" });
    const count = page.getByText(/kavram gösteriliyor/);

    await search.fill("iş");
    const lower = await count.textContent();
    await search.fill("İş");
    await expect(count).toHaveText(lower!);
    expect(lower).not.toMatch(/^0 /);
  });

  test("ilgili kavrama tıklamak o terimi açar", async ({ page }) => {
    await page.goto("/kavramlar");
    await page.getByRole("button", { name: /^Cam tavan/ }).click();
    await page
      .getByText("İlgili:")
      .locator("..")
      .getByRole("button", { name: "Cinsiyet ücret farkı" })
      .click();
    await expect(page.getByRole("button", { name: /^Cinsiyet ücret farkı/, expanded: true })).toBeVisible();
  });
});
