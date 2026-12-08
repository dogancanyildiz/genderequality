import { topicHref, topicIndex } from "@/content/topicIndex";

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

export const topicLinks: NavLink[] = topicIndex.map(({ slug, label }) => ({
  href: topicHref(slug),
  label,
}));
