import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

const ataturkReforms = [
  {
    year: "1924",
    title: "Tevhid-i Tedrisat",
    description:
      "Eğitimde fırsat eşitliği sağlanarak kız ve erkek çocuklarının aynı müfredatla eğitim almasının yolu açıldı.",
    color: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  },
  {
    year: "1926",
    title: "Medeni Kanun",
    description:
      "Aile içinde hukuki eşitlik tesis edildi; boşanma hakkı, miras paylaşımında adalet ve evlilik yaşı düzenlemeleri getirildi.",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    year: "1930",
    title: "Belediye Seçimlerinde Oy Hakkı",
    description:
      "Kadınların yerel yönetimlerde söz sahibi olması ve demokratik süreçlere katılımı sağlandı.",
    color: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  },
  {
    year: "1934",
    title: "Genel Seçimlerde Oy Hakkı",
    description:
      "Türk kadınları, Avrupa'nın birçok gelişmiş ülkesinden çok daha önce seçme ve seçilme hakkını elde ederek siyasete katıldı.",
    color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  },
  {
    year: "1935",
    title: "Kamu Görevlerine Atanma",
    description:
      "Kadınlara kamu hizmetlerinde görev alma hakkı tanınarak çalışma hayatında eşit temsilin önü açıldı.",
    color: "bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300",
  },
  {
    year: "1926+",
    title: "Kültürel Reformlar",
    description:
      "Latin alfabesine geçiş, modern giyim ve toplumsal hayatta laikleşme adımlarıyla kadınlar kamusal alanda daha görünür hale geldi.",
    color: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300",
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
              — Mustafa Kemal Atatürk
            </p>
          </div>
        </div>
      </div>

      <Separator />

      {/* Timeline */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Atatürk&apos;ün Devrimleri</h2>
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

      {/* Navigasyon */}
      <div className="flex items-center justify-between pt-4">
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
