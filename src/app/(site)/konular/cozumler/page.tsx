import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Megaphone,
  Briefcase,
  Scale,
  Globe,
  TrendingUp,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Çözüm Önerileri",
  description: "Eğitim, farkındalık, çalışma koşulları ve politikalar: daha eşit bir toplum için bireysel ve kurumsal adımlar.",
  alternates: { canonical: absoluteUrl("/konular/cozumler") },
};

const solutions = [
  {
    icon: GraduationCap,
    title: "Eğitimde Eşit Fırsatlar",
    color: "text-purple-500",
    items: [
      "Erkek ve kadın öğrencilerin her alanda eşit şekilde desteklenmesi",
      "STEM alanlarında cinsiyet temelli engellerin kaldırılması",
      "Eğitimin içinde cinsiyet eşitliği konusunun işlenmesi",
      "Rol modellerinin ve rehberliğin kapsayıcı sunulması",
    ],
  },
  {
    icon: Megaphone,
    title: "Toplumsal Farkındalık",
    color: "text-amber-500",
    items: [
      "Kampanyalar, eğitim programları ve medya aracılığıyla farkındalık artırılması",
      "Kalıpların ve önyargıların açıkça tartışılması",
      "Pozitif rol modellerinin gösterilmesi",
      "Cinsiyetçi dil ve şakaya karşı durmak",
    ],
  },
  {
    icon: Briefcase,
    title: "Eşit Çalışma Koşulları",
    color: "text-blue-500",
    items: [
      "Ücret eşitliği politikaları",
      "Esnek çalışma saatleri ve uzaktan çalışma imkânları",
      "Her iki ebeveyne de eşit doğum sonrası izin sistemleri",
      "İşyeri tacizine sıfır tolerans uygulamaları",
    ],
  },
  {
    icon: Scale,
    title: "Ayrımcılığa Karşı Politikalar",
    color: "text-rose-500",
    items: [
      "Yasal düzenlemeler ve kurumsal politikalar",
      "Cinsiyet temelli ayrımcılıkla mücadele programları",
      "Etkili şikâyet mekanizmaları ve koruma sistemleri",
      "Şeffaf işe alım ve terfi kriterleri",
    ],
  },
];

export default function CozumlerPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-10 px-4 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Anasayfa</Link>
        <span>/</span>
        <span className="text-foreground">Çözüm Önerileri</span>
      </div>

      {/* Başlık */}
      <section className="space-y-3">
        <Badge variant="secondary">Çözümler</Badge>
        <h1 className="text-3xl font-bold tracking-tight">
          Çözüm Önerileri
        </h1>
        <p className="text-lg text-muted-foreground">
          Toplumsal cinsiyet eşitliğine ulaşmak için bireysel, kurumsal ve
          toplumsal düzeyde sistemik değişiklikler gereklidir. Gerçek değişim,
          bireylerin günlük yaşamda farkındalık göstermeleri, kurumların
          politikalarını gözden geçirmeleri ve toplumun genel tutumlarının
          dönüşmesiyle mümkündür.
        </p>
      </section>

      <Separator />

      {/* Çözüm alanları */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Dört Temel Çözüm Alanı</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {solutions.map((sol) => {
            const Icon = sol.icon;
            return (
              <Card key={sol.title}>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <Icon className={`h-5 w-5 ${sol.color}`} />
                    <CardTitle className="text-sm font-semibold">{sol.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1.5">
                    {sol.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/50" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Separator />

      {/* Sorumluluk */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">
          Daha Eşit Bir Toplum için Sorumluluğumuz
        </h2>
        <p className="text-sm text-muted-foreground">
          Toplumsal cinsiyet eşitliği, sadece bir grubun sorunu değil, tüm
          toplumun refahı ve gelişimi için kritik bir meseledir. Eşitlik,
          ekonomik büyümenin, sosyal adaletin ve demokratik katılımın temelidir.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="pt-4 space-y-2">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-500" />
                <p className="text-sm font-medium">Herkes Kazanır</p>
              </div>
              <p className="text-sm text-muted-foreground">
                Eşitlik, kadınların, erkeklerin ve diğer cinsiyet kimliklerine
                sahip bireylerin tam potansiyellerini kullanabilmelerini
                sağlar; bu da toplumun genel refahını artırır.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 space-y-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-500" />
                <p className="text-sm font-medium">Sistematik Değişim</p>
              </div>
              <p className="text-sm text-muted-foreground">
                Bireysel tutumların değişmesi önemli, ancak kurumsal ve yasal
                değişiklikler de şarttır. Hem alttan üste hem de üstten alta
                bir dönüşüm süreci gereklidir.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 space-y-2">
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-rose-500" />
                <p className="text-sm font-medium">Küresel Bir Hedef</p>
              </div>
              <p className="text-sm text-muted-foreground">
                Toplumsal cinsiyet eşitliği, Birleşmiş Milletler&apos;in 5.
                Sürdürülebilir Kalkınma Hedefi&apos;dir. Bu, evrensel bir
                sorumluluk ve hedeftir.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Alıntı */}
      <div className="rounded-lg border bg-muted/40 p-6 text-center space-y-2">
        <p className="text-base italic text-muted-foreground">
          &quot;Daha eşit bir toplum için bireyler olarak biz ne yapabiliriz?&quot;
        </p>
        <p className="text-sm text-muted-foreground">
          Bu sorunun cevabını, günlük hayatımızdaki küçük seçimler ve büyük
          kararlarla şekillendiriyoruz. Farkındalık göstermek, ayrımcılığa
          karşı durmak, eşitlik için ses çıkarmak — hepsi bireysel
          sorumluluklarımızdır.
        </p>
      </div>

      {/* CTA */}
      <section className="rounded-lg border p-5 space-y-3">
        <p className="font-medium">Öğrendiklerinizi test edin</p>
        <p className="text-sm text-muted-foreground">
          Quiz sorularıyla bilginizi pekiştirin ya da gerçekçi senaryolarla
          kendinizi sınayın.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="secondary" size="sm">
            <Link href="/quiz">Quiz&apos;e git</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/senaryolar">Senaryolara git</Link>
          </Button>
        </div>
      </section>

      {/* Navigasyon */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
        <Button asChild variant="ghost" size="sm">
          <Link href="/konular/gunluk-yasam">
            <ArrowLeft className="mr-1 h-4 w-4" /> Günlük Yaşam ve Kalıplar
          </Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/konular/toplumsal-cinsiyet">
            Toplumsal Cinsiyet Nedir? <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
