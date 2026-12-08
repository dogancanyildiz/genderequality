/**
 * Konu sayfalarının hafif dizini. Menü gibi istemci bileşenleri yalnızca bunu
 * içe aktarır; sayfa içerikleri `topics.ts` dosyasındadır ve sunucuda kalır.
 * Sıra, menüdeki ve önceki/sonraki gezinmedeki sıradır.
 */
export const topicIndex = [
  { slug: "toplumsal-cinsiyet", label: "Toplumsal Cinsiyet Nedir?" },
  { slug: "tarih", label: "Türkiye'de Tarih" },
  { slug: "is-hayati", label: "İş Hayatı" },
  { slug: "gunluk-yasam", label: "Günlük Yaşam ve Kalıplar" },
  { slug: "cozumler", label: "Çözüm Önerileri" },
] as const;

export type TopicSlug = (typeof topicIndex)[number]["slug"];

export const topicHref = (slug: string) => `/konular/${slug}`;
