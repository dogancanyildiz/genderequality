/** Site genelinde kullanılan sabitler. */
export const siteConfig = {
  name: "Toplumsal Cinsiyet Eşitliği",
  shortName: "Cinsiyet Eşitliği",
  description:
    "Toplumsal cinsiyet eşitliği kavramlarını konu anlatımları, flashcard, quiz ve senaryolarla öğreten Türkçe eğitim platformu.",
  /** Yayındaki tam adres (basePath dahil, sonda / yok). */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://dogancanyildiz.github.io/genderequality"
  ).replace(/\/$/, ""),
  repo: "https://github.com/dogancanyildiz/genderequality",
};

export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}
