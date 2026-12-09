import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Kaynaklar",
  description: "UN Women, ILO, TÜİK ve diğer kurumların toplumsal cinsiyet eşitliği üzerine resmî sayfaları ve raporları.",
  alternates: { canonical: absoluteUrl("/kaynaklar") },
};

const ULUSLARARASI = [
  {
    title: "UN Women",
    description: "Birleşmiş Milletler Kadın Birimi; toplumsal cinsiyet eşitliği ve kadının güçlendirilmesi konularında raporlar, veriler ve kampanyalar.",
    url: "https://www.unwomen.org",
  },
  {
    title: "CEDAW",
    description: "Kadına Karşı Her Türlü Ayrımcılığın Önlenmesi Sözleşmesi. BM sözleşme metni ve yorumları.",
    url: "https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-elimination-all-forms-discrimination-against-women",
  },
  {
    title: "ILO — Cinsiyet eşitliği",
    description: "Uluslararası Çalışma Örgütü; iş hayatında eşitlik, ücret eşitliği ve ebeveyn izinleri konularında standartlar ve rehberler.",
    url: "https://www.ilo.org/topics/gender-equality-and-non-discrimination",
  },
  {
    title: "WHO — Toplumsal cinsiyet ve sağlık",
    description: "Dünya Sağlık Örgütü; toplumsal cinsiyet ve sağlık eşitsizlikleri, veri ve politika önerileri.",
    url: "https://www.who.int/health-topics/gender",
  },
];

const TURKIYE = [
  {
    title: "TÜİK — Toplumsal cinsiyet istatistikleri",
    description: "Türkiye İstatistik Kurumu; cinsiyete göre eğitim, istihdam, gelir ve benzeri alanlarda resmi istatistikler.",
    url: "https://data.tuik.gov.tr",
  },
  {
    title: "KSGM",
    description: "Aile ve Sosyal Hizmetler Bakanlığı bünyesinde; toplumsal cinsiyet eşitliği politikaları, projeler ve bilgi kaynakları.",
    url: "https://www.aile.gov.tr/ksgm/",
  },
  {
    title: "EŞİK Platformu",
    description: "Kadın örgütleri ve araştırmacıların eşitlik izleme ve raporlama çalışmaları.",
    url: "https://esikplatformu.org",
  },
];

const RAPORLAR = [
  {
    title: "UN Women — Dünya Raporları",
    description: "Küresel ve bölgesel toplumsal cinsiyet eşitliği raporları.",
    url: "https://www.unwomen.org/en/digital-library/publications",
  },
  {
    title: "Global Gender Gap Report (WEF)",
    description: "Dünya Ekonomik Forumu; ülkelere göre toplumsal cinsiyet uçurumu endeksi.",
    url: "https://www.weforum.org/publications/global-gender-gap-report-2026/",
  },
];

function Section({ title, items }: { title: string; items: typeof ULUSLARARASI }) {
  return (
    <section className="space-y-2">
      <h2 className="text-2xl">{title}</h2>
      <ul className="border-t border-rule">
        {items.map((item) => (
          <li key={item.url} className="border-b border-border">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[1fr_auto] gap-x-4 py-4 transition-colors hover:bg-card sm:px-2"
            >
              <span className="space-y-1">
                <span className="block font-medium group-hover:text-brand">{item.title}</span>
                <span className="block text-sm leading-relaxed text-muted-foreground">{item.description}</span>
                <span className="block text-xs text-muted-foreground">{new URL(item.url).hostname.replace(/^www\./, "")}</span>
              </span>
              <span aria-hidden className="text-muted-foreground group-hover:text-brand">↗</span>
              <span className="sr-only">(yeni sekmede açılır)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function KaynaklarPage() {
  return (
    <div className="container max-w-3xl space-y-12 py-12">
      <PageHeader kicker="Kaynaklar" title="Daha fazlası için">
        <p>
          Uluslararası ve ulusal kurumların resmî sayfaları ile raporlar. Güncel veriler için
          ilgili siteleri ziyaret edin.
        </p>
      </PageHeader>
      <Section title="Uluslararası kurumlar" items={ULUSLARARASI} />
      <Section title="Türkiye" items={TURKIYE} />
      <Section title="Raporlar ve rehberler" items={RAPORLAR} />
    </div>
  );
}
