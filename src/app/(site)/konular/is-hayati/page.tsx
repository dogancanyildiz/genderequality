import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, TrendingDown, BarChart2, ShieldAlert, HardHat, HeartCrack, Wallet } from "lucide-react";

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
              Kadınların aynı pozisyonda ve benzer yetkinliklerde çalışmasına
              rağmen erkeklerden daha düşük ücret alması, küresel çapta
              süregelen bir eşitsizliktir.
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
              İş kazaları sonucu meydana gelen ölümlerin büyük çoğunluğu
              tehlikeli sektörlerde çalışan erkeklerden oluşmaktadır.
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
              Erkek çalışanların önemli bir kısmı, kalıplaşmış &quot;güçlü
              erkek&quot; imajı nedeniyle stres ve ruh sağlığı sorunlarını
              gizlemektedir.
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
              Erkeklerin büyük bir kesimi, ailevi sorumluluklar ve sağlayıcı
              rolü üzerindeki yoğun baskı nedeniyle kariyer tercihlerinde
              kısıtlanmaktadır.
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

      {/* Navigasyon */}
      <div className="flex items-center justify-between pt-4">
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
