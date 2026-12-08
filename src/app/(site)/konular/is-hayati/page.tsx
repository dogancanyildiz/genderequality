import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { SourceList } from "@/components/topics/SourceList";
import { ArrowLeft, ArrowRight, TrendingDown, BarChart2, ShieldAlert, HardHat, HeartCrack, Wallet } from "lucide-react";

export const metadata: Metadata = {
  title: "İş Hayatında Cinsiyet Eşitsizlikleri",
  description: "Ücret farkı, cam tavan, mesleki riskler ve sağlayıcı rolü: kadınların ve erkeklerin iş hayatında karşılaştığı eşitsizlikler, rakamlarla.",
  alternates: { canonical: absoluteUrl("/konular/is-hayati") },
};

const sources = [
  {
    label: "ILO — Towards Pay Equity (2026): küresel cinsiyet ücret farkı",
    url: "https://www.ilo.org/resource/news/towards-pay-equity-laws-wages-care-policies-and-social-dialogue-are-key",
  },
  {
    label: "TÜİK — İstatistiklerle Kadın, 2025 (2024 Hanehalkı İşgücü Araştırması verileri)",
    url: "https://data.tuik.gov.tr",
  },
  {
    label: "Dünya Ekonomik Forumu — Global Gender Gap Report 2026",
    url: "https://www.weforum.org/publications/global-gender-gap-report-2026/",
  },
  {
    label: "Eurostat — Accidents at work statistics",
    url: "https://ec.europa.eu/eurostat/statistics-explained/index.php/Accidents_at_work_statistics",
  },
];

const figures = [
  {
    value: "≈ %20",
    label: "Dünya genelinde ücretli çalışan kadınlar, erkeklerden ortalama bu kadar daha az kazanıyor.",
    source: "ILO, 2026",
  },
  {
    value: "%36,8 – %72",
    label: "Türkiye'de 15 yaş üstü kadınların ve erkeklerin işgücüne katılma oranı.",
    source: "TÜİK, 2024 verisi",
  },
  {
    value: "%69,2",
    label: "Küresel cinsiyet uçurumunun kapanan kısmı; bu hızla tam eşitliğe yaklaşık 120 yıl var.",
    source: "WEF, 2026",
  },
];

export default function IsHayatiPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-10 px-4 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Anasayfa</Link>
        <span>/</span>
        <span className="text-foreground">İş Hayatı</span>
      </div>

      {/* Başlık */}
      <section className="space-y-3">
        <Badge variant="secondary">İş Hayatı</Badge>
        <h1 className="text-3xl font-bold tracking-tight">
          İş Hayatında Cinsiyet Eşitsizlikleri
        </h1>
        <p className="text-lg text-muted-foreground">
          İş dünyası, her iki cinsiyet için de görünmez ancak ağır baskılar
          oluşturmaktadır. Bu sayfada hem kadınların hem erkeklerin iş
          hayatında karşılaştığı cinsiyet temelli eşitsizlikler ele alınmaktadır.
        </p>
      </section>

      {/* Rakamlarla */}
      <section aria-labelledby="rakamlar-baslik" className="space-y-3">
        <h2 id="rakamlar-baslik" className="text-xl font-semibold">Rakamlarla</h2>
        <dl className="grid gap-3 sm:grid-cols-3">
          {figures.map((f) => (
            <div key={f.value} className="rounded-lg border p-4 space-y-1.5">
              <dt className="order-2 text-sm text-muted-foreground">{f.label}</dt>
              <dd className="text-2xl font-bold tracking-tight text-primary tabular-nums">{f.value}</dd>
              <dd className="text-xs text-muted-foreground">{f.source}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Separator />

      {/* Kadınların eşitsizlikleri */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">
          Kadınların İş Hayatında Karşılaştığı Eşitsizlikler
        </h2>
        <p className="text-sm text-muted-foreground">
          İş hayatında karşılaşılan bu zorluklar, kadınların profesyonel
          gelişimini sistematik olarak sınırlamaktadır.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-rose-500" />
                <CardTitle className="text-sm font-semibold">Ücret Farkı</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Kadınlar ortalamada erkeklerden daha düşük ücret alır. Fark;
              aynı işe farklı ücret ödenmesinden, kadınların düşük ücretli
              sektörlerde yoğunlaşmasından ve bakım yükü nedeniyle kariyere
              ara verilmesinden kaynaklanır.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <BarChart2 className="h-5 w-5 text-amber-500" />
                <CardTitle className="text-sm font-semibold">Yönetim ve Cam Tavan</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Liderlik pozisyonlarında ve yönetim kurullarında kadınların
              temsil oranı oldukça düşüktür. Kariyer basamaklarında
              yükselmeyi engelleyen görünmez cam tavanlar mevcuttur.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-blue-500" />
                <CardTitle className="text-sm font-semibold">Ayrımcılık ve Taciz</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              İş yeri ortamlarında cinsel taciz, ayrımcılık ve özellikle
              hamilelik ile annelik süreçlerinde karşılaşılan kariyer
              kısıtlamaları ciddi engellerdir.
            </CardContent>
          </Card>
        </div>

        {/* Detay kutusu */}
        <div className="rounded-lg border p-4 text-sm space-y-2">
          <p className="font-medium">Ücret adaletsizliği ve annelik ayrımcılığı</p>
          <p className="text-muted-foreground">
            Ücret adaletsizliği, annelik ve hamilelik süreçlerindeki ayrımcılıklar,
            profesyonel yaşamda kadınları geride bırakan temel faktörler arasındadır.
            Bu engeller yalnızca bireysel değil, toplumsal ve ekonomik açıdan da
            kayıplar yaratmaktadır.
          </p>
        </div>
      </section>

      <Separator />

      {/* Erkeklerin eşitsizlikleri */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">
          Erkeklerin İş Hayatında Karşılaştığı Eşitsizlikler
        </h2>
        <p className="text-sm text-muted-foreground">
          İş dünyası, erkekler üzerinde de görünmez ancak ağır bir baskı
          oluşturmaktadır. Sağlayıcı olma zorunluluğu, tehlikeli iş kollarında
          yoğunlaşma ve duygusal destek sistemlerinden mahrum bırakılma temel
          zorluklardandır.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <HardHat className="h-5 w-5 text-orange-500" />
                <CardTitle className="text-sm font-semibold">Mesleki Riskler</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              İnşaat, madencilik ve taşımacılık gibi riskli sektörlerde
              çalışanların çoğu erkektir; bu nedenle ölümlü iş kazalarında
              hayatını kaybedenlerin büyük çoğunluğunu erkekler oluşturur.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <HeartCrack className="h-5 w-5 text-rose-500" />
                <CardTitle className="text-sm font-semibold">Duygusal Yük</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Kalıplaşmış &quot;güçlü erkek&quot; imajı, erkek çalışanların
              stres ve ruh sağlığı sorunlarını dile getirmesini ve destek
              aramasını zorlaştırabilir.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Wallet className="h-5 w-5 text-blue-500" />
                <CardTitle className="text-sm font-semibold">Sağlayıcı Rolü</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Ailenin geçimini tek başına sağlama beklentisi, erkeklerin
              kariyer tercihlerini, çalışma saatlerini ve bakım
              sorumluluklarına ayırabildiği zamanı kısıtlayabilir.
            </CardContent>
          </Card>
        </div>

        {/* Ebeveyn izni notu */}
        <div className="rounded-lg border p-4 text-sm space-y-2">
          <p className="font-medium">Ebeveyn izni sorunu</p>
          <p className="text-muted-foreground">
            Ebeveynlik izni kullanımı konusundaki toplumsal önyargılar, iş-özel
            hayat dengesini erkekler için de zorlaştırmaktadır. Babaların
            ebeveyn izni kullanması, hem aile hem de toplumsal cinsiyet eşitliği
            açısından desteklenmesi gereken önemli bir adımdır.
          </p>
        </div>
      </section>

      <Separator />

      {/* Eşitsizliğin geniş yansımaları */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">İş Dışında: Toplumsal Yansımalar</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border p-4 space-y-1">
            <p className="text-sm font-medium">Eğitim</p>
            <p className="text-sm text-muted-foreground">
              Kız çocuklarının eğitime erişimi yoksulluk ve geleneksel roller
              nedeniyle kesintiye uğrayabilir; bu durum kariyer fırsatlarını
              doğrudan etkiler.
            </p>
          </div>
          <div className="rounded-lg border p-4 space-y-1">
            <p className="text-sm font-medium">Siyaset</p>
            <p className="text-sm text-muted-foreground">
              Karar alma mekanizmalarında cinsiyet temelli dengesizlikler
              devam etmekte; bu durum politikaların tek yönlü olmasına yol açmaktadır.
            </p>
          </div>
        </div>
      </section>

      <SourceList sources={sources} />

      {/* Navigasyon */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
        <Button asChild variant="ghost" size="sm">
          <Link href="/konular/tarih">
            <ArrowLeft className="mr-1 h-4 w-4" /> Türkiye&apos;de Tarih
          </Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/konular/gunluk-yasam">
            Günlük Yaşam ve Kalıplar <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
