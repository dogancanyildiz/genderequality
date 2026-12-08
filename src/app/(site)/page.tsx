import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Scale,
  Users,
  ArrowRight,
  Dna,
  Globe,
  History,
  Briefcase,
  Home,
  Lightbulb,
} from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl("/") },
};

export default function HomePage() {
  return (
    <div className="container mx-auto max-w-4xl space-y-14 px-4 py-12">
      {/* Hero */}
      <section className="space-y-4">
        <Badge variant="secondary">Eğitim Platformu</Badge>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Toplumsal Cinsiyet Eşitliği
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Kavramları öğrenin, bilginizi test edin ve günlük senaryolarla
          düşünün. Bu platform, toplumsal cinsiyet eşitliği konusunda
          tanımlar ve eşitlik kavramlarına odaklı, eğitim amaçlı bir
          kaynaktır.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild>
            <Link href="/konular/toplumsal-cinsiyet">
              Konuları keşfet <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/ogren">Flashcard&apos;larla öğren</Link>
          </Button>
        </div>
      </section>

      <Separator />

      {/* Toplumsal Cinsiyet Nedir */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold">Toplumsal Cinsiyet Nedir?</h2>
          <p className="text-muted-foreground">
            Toplumsal cinsiyet kavramı, cinsiyetin sadece biyolojik bir
            gerçeklikten ibaret olmadığını, aynı zamanda toplumun inşa ettiği
            bir sosyal yapı olduğunu vurgular.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="border-blue-200 dark:border-blue-900">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Dna className="h-5 w-5 text-blue-500" />
                <CardTitle className="text-base">Biyolojik Cinsiyet</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Doğumla gelen, biyolojik özelliklerle tanımlanan ve genetik
              yapıyla belirlenen fiziksel farklılıklardır. Kadın, erkek ve
              diğer biyolojik farklılıklar bu kategoriye girer.
            </CardContent>
          </Card>
          <Card className="border-purple-200 dark:border-purple-900">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-500" />
                <CardTitle className="text-base">Toplumsal Cinsiyet</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Toplumun bireylere atadığı roller, davranışlar, faaliyetler ve
              niteliklerdir. Bu roller kültürel, tarihsel ve sosyal bağlamlara
              göre şekillenir ve değişim gösterebilir.
            </CardContent>
          </Card>
        </div>
        <div className="text-right">
          <Button asChild variant="ghost" size="sm">
            <Link href="/konular/toplumsal-cinsiyet">
              Daha fazla bilgi <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        </div>
      </section>

      <Separator />

      {/* Eşitlik Nedir */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold">
            Toplumsal Cinsiyet Eşitliği Nedir?
          </h2>
          <p className="text-muted-foreground">
            Hiçbir bireyin cinsiyetinden dolayı imkânlarından, haklarından ve
            özgürlüklerinden mahrum bırakılmaması demektir.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Scale className="h-5 w-5 text-green-500" />
                <CardTitle className="text-sm font-semibold">
                  Eşit Haklar
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Herkesin cinsiyetinden bağımsız olarak ifade özgürlüğü, eğitim
              hakkı, sağlık hizmetleri ve güvenli bir yaşama sahip olması.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-amber-500" />
                <CardTitle className="text-sm font-semibold">
                  Eşit Fırsatlar
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              İstihdam, eğitim, karar alma süreçleri ve toplumsal katılım gibi
              alanlarda herkesin adil biçimde değerlendirilmesi ve erişimi.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-rose-500" />
                <CardTitle className="text-sm font-semibold">
                  Eşit Sorumluluklar
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Kamusal ve özel yaşamda, karar alma süreçlerinde ve toplumsal
              görevlerde cinsiyete dayalı ayrımcılık olmadan paylaşım.
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Konuları Keşfet */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold">Konuları Keşfet</h2>
          <p className="text-muted-foreground">
            Tanımdan çözüm önerilerine, beş başlıkta ayrıntılı konu anlatımı.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-purple-500" />
                <CardTitle className="text-base">
                  Toplumsal Cinsiyet Nedir?
                </CardTitle>
              </div>
              <CardDescription>
                Kavramın tanımı, tarihi ve neden ortaya çıktığı.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" size="sm">
                <Link href="/konular/toplumsal-cinsiyet">Oku</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-center gap-2">
                <History className="h-5 w-5 text-amber-500" />
                <CardTitle className="text-base">
                  Türkiye&apos;de Tarih
                </CardTitle>
              </div>
              <CardDescription>
                Atatürk devrimleri ve kadın haklarının tarihsel gelişimi.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" size="sm">
                <Link href="/konular/tarih">Oku</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-blue-500" />
                <CardTitle className="text-base">İş Hayatı</CardTitle>
              </div>
              <CardDescription>
                Kadın ve erkeklerin iş hayatında yaşadığı eşitsizlikler.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" size="sm">
                <Link href="/konular/is-hayati">Oku</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Home className="h-5 w-5 text-green-500" />
                <CardTitle className="text-base">
                  Günlük Yaşam ve Kalıplar
                </CardTitle>
              </div>
              <CardDescription>
                Toplumsal beklentiler, kalıp yargılar ve günlük örnekler.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" size="sm">
                <Link href="/konular/gunluk-yasam">Oku</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-rose-500" />
                <CardTitle className="text-base">Çözüm Önerileri</CardTitle>
              </div>
              <CardDescription>
                Bireysel, kurumsal ve toplumsal düzeyde neler yapılabilir?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" size="sm">
                <Link href="/konular/cozumler">Oku</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* İnteraktif araçlar */}
      <section className="space-y-5">
        <h2 className="text-2xl font-semibold">İnteraktif Araçlar</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Öğren</CardTitle>
              <CardDescription>
                Kartlarla temel kavramları pekiştirin. Kategori seçin, kartı
                çevirip ön ve arka yüzü okuyarak ilerleyin.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" size="sm">
                <Link href="/ogren">Flashcard&apos;lara git</Link>
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quiz</CardTitle>
              <CardDescription>
                &quot;Mit mi, gerçek mi?&quot; tarzında sorularla bilginizi
                test edin.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" size="sm">
                <Link href="/quiz">Quiz&apos;e git</Link>
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Senaryolar</CardTitle>
              <CardDescription>
                Günlük veya iş ortamında karşılaşılabilecek durumları seçin ve
                sonuçları keşfedin.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" size="sm">
                <Link href="/senaryolar">Senaryolara git</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Diğer linkler */}
      <section className="flex flex-wrap gap-3">
        <Button asChild variant="outline" size="sm">
          <Link href="/kavramlar">Kavramlar sözlüğü</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link href="/kaynaklar">Kaynaklar</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link href="/hakkimizda">Hakkımızda</Link>
        </Button>
      </section>
    </div>
  );
}
