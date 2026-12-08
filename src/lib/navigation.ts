export interface NavLink {
  href: string;
  label: string;
}

export const platformLinks: NavLink[] = [
  { href: "/ogren", label: "Öğren" },
  { href: "/quiz", label: "Quiz" },
  { href: "/senaryolar", label: "Senaryolar" },
  { href: "/kavramlar", label: "Kavramlar" },
  { href: "/kaynaklar", label: "Kaynaklar" },
  { href: "/hakkimizda", label: "Hakkımızda" },
];

export const topicLinks: NavLink[] = [
  { href: "/konular/toplumsal-cinsiyet", label: "Toplumsal Cinsiyet Nedir?" },
  { href: "/konular/tarih", label: "Türkiye'de Tarih" },
  { href: "/konular/is-hayati", label: "İş Hayatı" },
  { href: "/konular/gunluk-yasam", label: "Günlük Yaşam ve Kalıplar" },
  { href: "/konular/cozumler", label: "Çözüm Önerileri" },
];
