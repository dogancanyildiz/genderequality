import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import { ExternalLink, Globe, MapPin, FileText } from "lucide-react";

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

function SourceCard({ title, description, url }: { title: string; description: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start gap-3 rounded-xl border border-border p-4 transition-all duration-200 hover:border-violet-300 hover:bg-violet-50 hover:shadow-md hover:shadow-violet-100 dark:hover:border-violet-700 dark:hover:bg-violet-950/20"
    >
      <div className="flex-1 space-y-1">
        <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{title}</p>
        <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
      </div>
      <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0 mt-0.5 transition-colors" />
    </a>
  );
}

function Section({ icon: Icon, title, color, items }: {
  icon: React.ElementType;
  title: string;
  color: string;
  items: typeof ULUSLARARASI;
}) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2.5">
        <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${color}`}>
          <Icon className="h-4 w-4 text-white" />
        </div>
        <h2 className="text-base font-semibold">{title}</h2>
      </div>
      <div className="space-y-2.5">
        {items.map((item) => (
          <SourceCard key={item.url} {...item} />
        ))}
      </div>
    </section>
  );
}

export default function KaynaklarPage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-10 space-y-8">
      {/* Başlık */}
      <div className="hero-gradient rounded-2xl p-6 space-y-2 border border-violet-100 dark:border-violet-900">
        <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400">
          <FileText className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-wider">Kaynaklar</span>
        </div>
        <h1 className="text-2xl font-bold">Kaynaklar</h1>
        <p className="text-sm text-muted-foreground max-w-lg">
          Uluslararası ve ulusal kurumların resmi sayfaları ile raporlara kısa giriş. Daha güncel bilgi için ilgili siteleri ziyaret edin.
        </p>
      </div>

      {/* Kaynaklar */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-8">
        <Section icon={Globe} title="Uluslararası Kurumlar" color="bg-gradient-to-br from-blue-500 to-cyan-500" items={ULUSLARARASI} />
        <Section icon={MapPin} title="Türkiye" color="bg-gradient-to-br from-red-500 to-orange-500" items={TURKIYE} />
        <Section icon={FileText} title="Raporlar ve Rehberler" color="bg-gradient-to-br from-violet-500 to-purple-500" items={RAPORLAR} />
      </div>
    </div>
  );
}
