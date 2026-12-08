import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/ogren",
  "/quiz",
  "/senaryolar",
  "/kavramlar",
  "/kaynaklar",
  "/hakkimizda",
  "/konular/toplumsal-cinsiyet",
  "/konular/tarih",
  "/konular/is-hayati",
  "/konular/gunluk-yasam",
  "/konular/cozumler",
];

test.describe("genel", () => {
  for (const path of pages) {
    test(`${path} yatay taşma olmadan ve tek h1 ile açılır`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

      await page.goto(path);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Toplumsal Cinsiyet Eşitliği/);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }

  test("bilinmeyen adres 404 sayfasını gösterir", async ({ page }) => {
    await page.goto("/boyle-bir-sayfa-yok");
    await expect(page.getByRole("heading", { name: "Sayfa bulunamadı" })).toBeVisible();
  });
});

test.describe("menü", () => {
  test("mobilde hamburger menü ile gezinilir", async ({ page, isMobile }) => {
    test.skip(!isMobile, "yalnızca mobil");
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Ana menü" })).toBeHidden();

    await page.getByRole("button", { name: "Menüyü aç" }).click();
    const menu = page.getByRole("navigation", { name: "Mobil menü" });
    await expect(menu).toBeVisible();

    await menu.getByRole("link", { name: "İş Hayatı" }).click();
    await expect(page).toHaveURL(/\/konular\/is-hayati$/);
    await expect(menu).toBeHidden();
  });

  test("masaüstünde Konular menüsü Escape ile kapanır", async ({ page, isMobile }) => {
    test.skip(isMobile, "yalnızca masaüstü");
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Konular" });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("link", { name: "Türkiye'de Tarih" }).first()).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toBeFocused();
  });
});
