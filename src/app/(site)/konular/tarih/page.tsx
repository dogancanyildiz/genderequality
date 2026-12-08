import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { SourceList } from "@/components/topics/SourceList";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

export const metadata: Metadata = {
  title: "Türkiye'de Toplumsal Cinsiyet Eşitliğinin Tarihi",
  description: "1924'ten 1935'e: Tevhid-i Tedrisat, Medeni Kanun, seçme ve seçilme hakkı ve ilk kadın milletvekilleri.",
  alternates: { canonical: absoluteUrl("/konular/tarih") },
};

const ataturkReforms = [
  {
    year: "1924",
    title: "Tevhid-i Tedrisat",
    description:
      "Eğitim tek çatı altında birleştirildi; kız ve erkek çocuklarının aynı müfredatla eğitim almasının yolu açıldı.",
    color: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  },
  {
    year: "1926",
    title: "Medeni Kanun",
    description:
      "Resmî nikâh ve tek eşlilik esas alındı; kadınlara boşanma, velayet ve mirasta eşit haklar tanındı, evlilik için asgari yaş belirlendi.",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    year: "1928",
    title: "Harf Devrimi",
    description:
      "Yeni Türk alfabesine geçildi; ardından açılan Millet Mektepleri kadın ve erkek yetişkinlere okuma yazma öğretmeyi hedefledi.",
    color: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300",
  },
  {
    year: "1930",
    title: "Belediye Seçimlerinde Oy Hakkı",
    description:
      "Kadınlar belediye seçimlerinde seçme ve seçilme hakkını kazanarak yerel yönetimlerde söz sahibi oldu.",
    color: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  },
  {
    year: "1933",
    title: "Köy Yönetimine Katılım",
    description:
      "Köy Kanunu'nda yapılan değişiklikle kadınlar muhtar seçme ve ihtiyar heyetine seçilme hakkını elde etti.",
    color: "bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300",
  },
  {
    year: "1934",
    title: "Genel Seçimlerde Seçme ve Seçilme Hakkı",
    description:
      "5 Aralık 1934'te yapılan anayasa değişikliğiyle kadınlar milletvekili seçme ve seçilme hakkını kazandı; bu, Avrupa'daki birçok ülkeden daha erken bir tarihtir.",
    color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  },
  {
    year: "1935",
    title: "İlk Kadın Milletvekilleri",
    description:
      "Şubat 1935 seçimleriyle 17 kadın milletvekili Türkiye Büyük Millet Meclisi'ne girdi; 1936'daki ara seçimle bu sayı 18'e yükseldi.",
    color: "bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300",
  },
];

const sources = [
  {
    label: "Atatürk Ansiklopedisi — Kadın Temsiliyeti ve 1935 Seçimleri",
    url: "https://ataturkansiklopedisi.gov.tr/bilgi/kadin-temsiliyeti-ve-1935-secimleri/",
  },
  {
    label: "Türkiye Büyük Millet Meclisi",
    url: "https://www.tbmm.gov.tr",
  },
  {
    label: "Aile ve Sosyal Hizmetler Bakanlığı — Kadının Statüsü Genel Müdürlüğü",
    url: "https://www.aile.gov.tr/ksgm/",
  },
];

export default function TarihPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-10 px-4 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Anasayfa</Link>
        <span>/</span>
        <span className="text-foreground">Türkiye&apos;de Tarih</span>
      </div>

      {/* Başlık */}
      <section className="space-y-3">
        <Badge variant="secondary">Tarihsel Bağlam</Badge>
        <h1 className="text-3xl font-bold tracking-tight">
          Türkiye&apos;de Toplumsal Cinsiyet Eşitliğinin Tarihi
        </h1>
        <p className="text-lg text-muted-foreground">
          Mustafa Kemal Atatürk, toplumsal cinsiyet eşitliğini modern
          Türkiye&apos;nin sarsılmaz bir sütunu olarak inşa etmiş; bir milletin
          ancak kadın ve erkeğin omuz omuza vermesiyle yükselebileceğine
          inanmıştır.
        </p>
      </section>

      {/* Atatürk alıntısı */}
      <div className="rounded-lg border bg-muted/40 p-6">
        <div className="flex gap-3">
          <Quote className="h-6 w-6 text-muted-foreground shrink-0 mt-1" />
          <div className="space-y-2">
            <p className="text-base italic leading-relaxed">
              İnsan topluluğu kadın ve erkek denilen iki cins insandan oluşur;
              bir parçasını ilerletip diğerini ihmal edersek toplumun tamamı
              ilerleyebilir mi?
            </p>
            <p className="text-sm font-semibold text-muted-foreground">
              — Mustafa Kemal Atatürk (günümüz Türkçesiyle)
            </p>
          </div>
        </div>
      </div>

      <Separator />

      {/* Timeline */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Cumhuriyet&apos;in İlk Yıllarında Atılan Adımlar</h2>
        <p className="text-sm text-muted-foreground">
          Atatürk&apos;ün ileri görüşlü devrimleri, cinsiyet kalıplarını yıkarak
          her iki cinsiyetin de bilim, sanat ve çalışma hayatında &quot;eşit
          yurttaşlar&quot; olarak var olmasını sağlayan modern bir toplumsal
          adaletin temelini atmıştır.
        </p>

        <div className="relative space-y-0">
          {/* Dikey çizgi */}
          <div className="absolute left-[52px] top-4 bottom-4 w-0.5 bg-border" />

          {ataturkReforms.map((reform) => (
            <div key={reform.year} className="flex gap-4 py-3 relative">
              {/* Yıl balonu */}
              <div
                className={`flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full text-xs font-bold z-10 ${reform.color}`}
              >
                {reform.year}
              </div>
              {/* İçerik */}
              <Card className="flex-1">
                <CardHeader className="py-3 px-4">
                  <CardTitle className="text-sm font-semibold">{reform.title}</CardTitle>
                </CardHeader>
                <CardContent className="py-0 pb-3 px-4">
                  <p className="text-sm text-muted-foreground">{reform.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* Bağlam kutusu */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Tarihin Önemi</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="pt-4 text-sm text-muted-foreground space-y-1">
              <p className="font-medium text-foreground">Avrupa ile Kıyaslama</p>
              <p>
                Türk kadınları 1934&apos;te genel seçimlerde oy hakkı kazandı.
                Fransa&apos;da bu hak ancak 1944&apos;te, İtalya&apos;da 1945&apos;te,
                İsviçre&apos;de ise 1971&apos;de tanındı.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 text-sm text-muted-foreground space-y-1">
              <p className="font-medium text-foreground">Süregelen Hedef</p>
              <p>
                Tarihsel reformlar güçlü bir temel oluştursa da toplumsal
                cinsiyet eşitliği bugün hâlâ üzerinde çalışılması gereken
                canlı bir hedeftir.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <SourceList sources={sources} />

      {/* Navigasyon */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
        <Button asChild variant="ghost" size="sm">
          <Link href="/konular/toplumsal-cinsiyet">
            <ArrowLeft className="mr-1 h-4 w-4" /> Toplumsal Cinsiyet Nedir?
          </Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/konular/is-hayati">
            İş Hayatı <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
