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
import { Scale, Users, ArrowRight, Dna, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { topicHref, topicIndex } from "@/content/topicIndex";
import { topics } from "@/content/topics";
import { toneText } from "@/components/topics/tones";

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
          {topics.map((topic) => {
            const Icon = topic.card.icon;
            const label = topicIndex.find((t) => t.slug === topic.slug)?.label ?? topic.title;
            return (
              <Card key={topic.slug} className="relative transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Icon aria-hidden className={cn("h-5 w-5 shrink-0", toneText[topic.card.tone])} />
                    <CardTitle className="text-base">
                      <h3>{label}</h3>
                    </CardTitle>
                  </div>
                  <CardDescription>{topic.card.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="secondary" size="sm">
                    {/* after:inset-0 ile kartın tamamı tıklanabilir */}
                    <Link href={topicHref(topic.slug)} className="after:absolute after:inset-0">
                      Oku<span className="sr-only">: {label}</span>
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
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
