import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Dna, Users, AlertCircle, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "Toplumsal Cinsiyet Nedir?",
  description: "Biyolojik cinsiyet ile toplumsal cinsiyet arasındaki fark, kavramın neden ve ne zaman ortaya çıktığı.",
  alternates: { canonical: absoluteUrl("/konular/toplumsal-cinsiyet") },
};

export default function ToplumselCinsiyetPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-10 px-4 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Anasayfa</Link>
        <span>/</span>
        <span className="text-foreground">Toplumsal Cinsiyet Nedir?</span>
      </div>

      {/* Başlık */}
      <section className="space-y-3">
        <Badge variant="secondary">Temel Kavram</Badge>
        <h1 className="text-3xl font-bold tracking-tight">
          Toplumsal Cinsiyet Nedir?
        </h1>
        <p className="text-lg text-muted-foreground">
          Toplumsal cinsiyet kavramı, cinsiyetin sadece biyolojik bir
          gerçeklikten ibaret olmadığını, aynı zamanda toplumun inşa ettiği
          bir sosyal yapı olduğunu vurgular. Bu yapı, bireylerin davranışlarını,
          beklentilerini ve fırsatlarını derinden etkiler.
        </p>
      </section>

      <Separator />

      {/* Biyolojik vs Toplumsal */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Biyolojik Cinsiyet mi, Toplumsal Cinsiyet mi?</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="border-blue-200 dark:border-blue-900">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Dna className="h-5 w-5 text-blue-500" />
                <CardTitle className="text-base">Biyolojik Cinsiyet</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                Doğumla gelen, biyolojik özelliklerle tanımlanan ve genetik
                yapıyla belirlenen fiziksel farklılıklardır.
              </p>
              <ul className="list-disc pl-4 space-y-1">
                <li>Anatomik ve fizyolojik özellikler</li>
                <li>Genetik yapı ve kromozomlar</li>
                <li>Hormonsal farklılıklar</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="border-purple-200 dark:border-purple-900">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-500" />
                <CardTitle className="text-base">Toplumsal Cinsiyet</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                Toplumun bireylere atadığı roller, davranışlar, faaliyetler
                ve niteliklerdir. Öğrenilir ve değişebilir.
              </p>
              <ul className="list-disc pl-4 space-y-1">
                <li>Kültürel beklentiler ve roller</li>
                <li>Tarihsel ve sosyal bağlamla şekillenir</li>
                <li>Toplumdan topluma farklılık gösterir</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Neden ortaya çıktı */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Bu Kavram Neden Ortaya Çıktı?</h2>
        <p className="text-muted-foreground text-sm">
          Tarihsel süreçte toplumsal cinsiyet eşitsizliği, çeşitli alanlarda
          sistematik bir şekilde kendini göstermiştir. Bu eşitsizliğin kökleri,
          toplumun yapısına ve kurumlarına derinlemesine işlemiştir.
        </p>
        <div className="space-y-3">
          <Card>
            <CardContent className="pt-4 flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700 font-bold text-sm dark:bg-amber-900 dark:text-amber-300">
                1
              </div>
              <div>
                <p className="font-medium text-sm">Eğitimde Eşitsizlik</p>
                <p className="text-sm text-muted-foreground">
                  Tarihsel olarak kadınların ve diğer cinsiyetlerin eğitime
                  erişimi kısıtlanmıştır. Bu durum, uzun vadede fırsat
                  eşitsizliklerinin temelini oluşturmuştur.
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold text-sm dark:bg-blue-900 dark:text-blue-300">
                2
              </div>
              <div>
                <p className="font-medium text-sm">İş Hayatında Eşitsizlik</p>
                <p className="text-sm text-muted-foreground">
                  İstihdam piyasasında cinsiyet temelli ayrımcılık ve ücret
                  farkları yaygın olarak görülmüştür. Kariyer fırsatları ve
                  yükselme yollarında sistematik engeller bulunmaktadır.
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-700 font-bold text-sm dark:bg-rose-900 dark:text-rose-300">
                3
              </div>
              <div>
                <p className="font-medium text-sm">
                  Karar Alma Mekanizmalarında Temsil Sorunu
                </p>
                <p className="text-sm text-muted-foreground">
                  Politika yapma, yönetim ve liderlik pozisyonlarında cinsiyet
                  temelli dengesizlikler bulunmaktadır. Bu durum, politikaların
                  farklı perspektifleri yansıtmamasına neden olur.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Ne zaman ortaya çıktı */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-xl font-semibold">Ne Zaman Ortaya Çıktı?</h2>
        </div>
        <div className="space-y-3">
          <div className="flex gap-4 rounded-lg border p-4">
            <div className="text-2xl font-bold text-purple-500 shrink-0">1950&apos;ler</div>
            <p className="text-sm text-muted-foreground pt-1">
              Biyolojik cinsiyet ile toplumsal rollerin birbirinden farklı
              olduğunu kanıtlayan tıbbi ve psikolojik çalışmalar kavramın
              doğmasına zemin hazırladı.
            </p>
          </div>
          <div className="flex gap-4 rounded-lg border p-4">
            <div className="text-2xl font-bold text-amber-500 shrink-0">1990&apos;lar</div>
            <p className="text-sm text-muted-foreground pt-1">
              Sosyolojik çalışmalar kavramı &quot;haklarda eşitlik&quot; temeline
              oturttu ve uluslararası arenada yaygınlık kazandırdı.
            </p>
          </div>
          <div className="flex gap-4 rounded-lg border p-4">
            <div className="text-2xl font-bold text-rose-500 shrink-0">1995</div>
            <p className="text-sm text-muted-foreground pt-1">
              BM Pekin Deklarasyonu ile toplumsal cinsiyet eşitliği kavramı
              küresel çapta hukuki ve siyasi bir terim olarak kabul gördü.
              Bugün BM&apos;nin 5. Sürdürülebilir Kalkınma Hedefi&apos;dir.
            </p>
          </div>
        </div>
      </section>

      {/* Bilgi kutusu */}
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
        <div className="flex gap-2">
          <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800 dark:text-amber-300">
            Toplumsal cinsiyet eşitliği hiçbir bireyin cinsiyetinden dolayı
            imkânlarından, haklarından ve özgürlüklerinden mahrum bırakılmaması
            demektir. Bu hem kadınlar, hem erkekler hem de diğer cinsiyet
            kimliklerine sahip bireyler için geçerlidir.
          </p>
        </div>
      </div>

      {/* Navigasyon */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
        <Button asChild variant="ghost" size="sm">
          <Link href="/konular/cozumler">
            <ArrowLeft className="mr-1 h-4 w-4" /> Çözüm Önerileri
          </Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/konular/tarih">
            Türkiye&apos;de Tarih <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
