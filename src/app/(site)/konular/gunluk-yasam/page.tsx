import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, GraduationCap, HeartHandshake, Home, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "Günlük Yaşam ve Toplumsal Kalıplar",
  description: "Kadınlara ve erkeklere yönelik kalıp yargılar ve bunların günlük hayattaki yansımaları.",
  alternates: { canonical: absoluteUrl("/konular/gunluk-yasam") },
};

const womenStereotypes = [
  "Duygusal ve hassas olmak",
  "Ev ve çocuk bakımıyla ilgilenmek",
  "Destekleyici roller üstlenmek",
  "Uzlaşmacı ve barışçı davranmak",
  "Mesleki alanlarda sınırlı olmak",
];

const menStereotypes = [
  "Güçlü ve baskın olmak",
  "Sağlayıcı rolünü üstlenmek",
  "Duygularını gizlemek",
  "Rekabetçi davranmak",
  "Liderlik yapmak",
];

const dailyExamples = [
  {
    icon: GraduationCap,
    title: "Kız Çocuklarının Meslek Seçimlerinde Yönlendirilmesi",
    description:
      "Kız çocuklarına 'bu meslek senin için uygun değil' denilmesi, öğretmenlik ve sağlık gibi alanlara yönlendirilmesi. Mühendislik, teknoloji ve bilim alanlarının 'erkeklere özgü' gibi algılanması.",
    color: "text-purple-500",
  },
  {
    icon: HeartHandshake,
    title: "Erkeklerin Duygularını İfade Etmesinin Zayıflık Sayılması",
    description:
      "'Erkek ağlamaz', 'erkek güçlü olur' gibi ifadelerle duygusal ifadenin bastırılması. Bu durum, erkeklerin duygusal sağlık sorunları yaşamasına ve yardım almamasına neden olur.",
    color: "text-rose-500",
  },
  {
    icon: Home,
    title: "Ev İçi İşlerde Rollerin Cinsiyete Dayalı Dağıtımı",
    description:
      "Ev işleri ve çocuk bakımı gibi sorumlulukların doğal olarak kadınlara atfedilmesi. Erkeklerin bu alanlardaki katılımının istisnai görülmesi ve takdir edilmesi.",
    color: "text-amber-500",
  },
  {
    icon: MessageSquare,
    title: "Toplumsal Hayatta Farklı Davranış Beklentileri",
    description:
      "Kadınların 'nazik, sade, uyumlu' olmaları beklenirken, erkeklerin 'kararlı, lider, baskın' olmaları beklenir. Bu beklentiler, bireylerin kendilerini doğal şekilde ifade etmelerini zorlaştırır.",
    color: "text-blue-500",
  },
];

export default function GunlukYasamPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-10 px-4 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Anasayfa</Link>
        <span>/</span>
        <span className="text-foreground">Günlük Yaşam ve Kalıplar</span>
      </div>

      {/* Başlık */}
      <section className="space-y-3">
        <Badge variant="secondary">Günlük Yaşam</Badge>
        <h1 className="text-3xl font-bold tracking-tight">
          Günlük Yaşam ve Toplumsal Kalıplar
        </h1>
        <p className="text-lg text-muted-foreground">
          Toplum, cinsiyetlere dayalı önyargılar ve kalıplar oluşturarak
          bireylerin davranışlarını ve beklentilerini şekillendirir. Bu kalıplar,
          bireyleri sınırlar ve potansiyellerinin tam olarak gelişmesini engeller.
        </p>
      </section>

      <Separator />

      {/* Kalıplar karşılaştırması */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Toplumsal Beklentiler ve Kalıplar</h2>
        <p className="text-sm text-muted-foreground">
          Kimi zaman bireyler bu kalıplara uymadığında toplumsal baskı ve
          ayrımcılık yaşarlar. Esneklik ve çeşitlilik yerine tek tip davranışlar
          beklentisi, hem bireyler hem toplum için kayıptır.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="border-rose-200 dark:border-rose-900">
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-rose-600 dark:text-rose-400">
                Kadınlar için Kalıplar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {womenStereotypes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-blue-200 dark:border-blue-900">
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-blue-600 dark:text-blue-400">
                Erkekler için Kalıplar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {menStereotypes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-lg border bg-muted/40 p-4 text-sm text-muted-foreground">
          Bu kalıplar, bireylerin ilgi alanlarını, kariyer seçimlerini ve yaşam
          tarzlarını etkiler. Esneklik ve çeşitlilik yerine tek tip davranışlar
          beklentisi, hem bireyler hem toplum için kayıptır.
        </div>
      </section>

      <Separator />

      {/* Günlük örnekler */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Günlük Hayattan Örnekler</h2>
        <p className="text-sm text-muted-foreground">
          Toplumsal cinsiyet eşitsizliği ve kalıpları, günlük yaşamımızın her
          alanında kendini gösterir.
        </p>
        <div className="space-y-4">
          {dailyExamples.map((example) => {
            const Icon = example.icon;
            return (
              <Card key={example.title}>
                <CardContent className="pt-4 flex gap-3">
                  <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${example.color}`} />
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{example.title}</p>
                    <p className="text-sm text-muted-foreground">{example.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Separator />

      {/* Senaryo çağrısı */}
      <section className="rounded-lg border p-5 space-y-3">
        <p className="font-medium">Bu durumlarla karşılaştınız mı?</p>
        <p className="text-sm text-muted-foreground">
          Günlük yaşamdan alınmış senaryolarla farklı tercihlerin sonuçlarını
          interaktif olarak deneyimleyebilirsiniz.
        </p>
        <Button asChild variant="secondary" size="sm">
          <Link href="/senaryolar">Senaryolara git</Link>
        </Button>
      </section>

      {/* Navigasyon */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
        <Button asChild variant="ghost" size="sm">
          <Link href="/konular/is-hayati">
            <ArrowLeft className="mr-1 h-4 w-4" /> İş Hayatı
          </Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/konular/cozumler">
            Çözüm Önerileri <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
