import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { topicHref, topicIndex } from "@/content/topicIndex";
import { topics } from "@/content/topics";
import { loadFlashcards, loadGlossary, loadQuizSets, loadScenarios } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl("/") },
};

const definitions = [
  {
    term: "Biyolojik cinsiyet",
    body: "Doğumla gelen, biyolojik özelliklerle tanımlanan ve genetik yapıyla belirlenen fiziksel farklılıklardır.",
  },
  {
    term: "Toplumsal cinsiyet",
    body: "Toplumun bireylere atadığı roller, davranışlar ve niteliklerdir. Kültüre ve döneme göre şekillenir; öğrenilir ve değişebilir.",
  },
];

const pillars = [
  {
    title: "Eşit haklar",
    body: "Herkesin cinsiyetinden bağımsız olarak ifade özgürlüğüne, eğitim hakkına, sağlık hizmetlerine ve güvenli bir yaşama sahip olması.",
  },
  {
    title: "Eşit fırsatlar",
    body: "İstihdam, eğitim, karar alma süreçleri ve toplumsal katılımda herkesin adil biçimde değerlendirilmesi.",
  },
  {
    title: "Eşit sorumluluklar",
    body: "Kamusal ve özel yaşamda görevlerin cinsiyete dayalı ayrım olmadan paylaşılması.",
  },
];

export default function HomePage() {
  const flashcards = loadFlashcards();
  const quizSets = loadQuizSets();
  const scenarios = loadScenarios();
  const glossary = loadGlossary();
  const questionCount = quizSets.reduce((n, s) => n + s.questions.length, 0);

  const tools = [
    {
      href: "/ogren",
      title: "Kartlarla öğren",
      meta: `${flashcards.length} kart`,
      body: "Kategori seçin, kartı çevirin, cevabı görün. Gördüğünüz kartlar işaretlenir.",
    },
    {
      href: "/quiz",
      title: "Quiz çöz",
      meta: `${quizSets.length} set · ${questionCount} soru`,
      body: "Her cevaptan sonra açıklamayı okuyun; sonunda cevap dökümünüzü görün.",
    },
    {
      href: "/senaryolar",
      title: "Senaryoları dene",
      meta: `${scenarios.length} durum`,
      body: "İş yerinde, evde, okulda: bir seçenek işaretleyin ve neye yol açtığını okuyun.",
    },
  ];

  return (
    <div className="container max-w-5xl">
      {/* Giriş */}
      <section className="py-16 sm:py-24">
        <p className="kicker">Açık kaynaklı eğitim platformu</p>
        <h1 className="mt-5 max-w-4xl text-5xl leading-[1.02] sm:text-7xl">
          Toplumsal cinsiyet eşitliğini <em className="text-brand">kavramlarıyla</em> öğrenin.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Beş konu anlatımı, bir sözlük ve üç alıştırma türü. Tanımlar ve kaynaklar önde;
          siyasi savunuculuk yok.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={topicHref(topicIndex[0].slug)}>
              İlk konudan başla <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/kavramlar">Sözlüğe göz at</Link>
          </Button>
        </div>
      </section>

      {/* İki kavram */}
      <section aria-labelledby="ayrim-baslik" className="grid gap-x-12 gap-y-6 border-t border-rule py-12 md:grid-cols-[1fr_2fr]">
        <div className="space-y-3">
          <p className="kicker">Temel ayrım</p>
          <h2 id="ayrim-baslik" className="text-3xl leading-tight">
            İki kavram, bir fark
          </h2>
        </div>
        <dl className="grid gap-8 sm:grid-cols-2">
          {definitions.map((d) => (
            <div key={d.term} className="space-y-2">
              <dt className="font-serif text-xl italic">{d.term}</dt>
              <dd className="text-sm leading-relaxed text-muted-foreground">{d.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Eşitlik */}
      <section aria-labelledby="esitlik-baslik" className="grid gap-x-12 gap-y-6 border-t border-rule py-12 md:grid-cols-[1fr_2fr]">
        <div className="space-y-3">
          <p className="kicker">Tanım</p>
          <h2 id="esitlik-baslik" className="text-3xl leading-tight">
            Eşitlik ne demek?
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Hiç kimsenin cinsiyeti nedeniyle imkânlarından, haklarından ve özgürlüklerinden
            mahrum bırakılmaması.
          </p>
        </div>
        <ol className="divide-y divide-border border-y border-border">
          {pillars.map((p, i) => (
            <li key={p.title} className="grid grid-cols-[2.5rem_1fr] gap-x-2 py-5">
              <span aria-hidden className="font-serif text-lg italic text-brand">
                {["i", "ii", "iii"][i]}.
              </span>
              <div className="space-y-1">
                <h3 className="font-medium">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Konular */}
      <section aria-labelledby="konular-baslik" className="border-t border-rule py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-3">
            <p className="kicker">Konu anlatımları</p>
            <h2 id="konular-baslik" className="text-3xl leading-tight">
              Beş başlıkta konu
            </h2>
          </div>
          <p className="max-w-xs text-sm text-muted-foreground">
            Sırayla okunmak üzere yazıldı; her biri kaynakçasıyla birlikte.
          </p>
        </div>
        <ol className="border-t border-border">
          {topics.map((topic, i) => {
            const label = topicIndex.find((t) => t.slug === topic.slug)?.label ?? topic.title;
            return (
              <li key={topic.slug} className="border-b border-border">
                <Link
                  href={topicHref(topic.slug)}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-3 py-5 transition-colors hover:bg-card sm:grid-cols-[4rem_1fr_1.4fr_auto] sm:px-2"
                >
                  <span aria-hidden className="font-serif text-sm tabular-nums text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-2xl leading-snug group-hover:text-brand">{label}</h3>
                  <p className="col-start-2 text-sm text-muted-foreground sm:col-start-3">
                    {topic.card.description}
                  </p>
                  <ArrowRight
                    aria-hidden
                    className="col-start-3 row-start-1 h-4 w-4 self-center text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand sm:col-start-4"
                  />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Alıştırmalar */}
      <section aria-labelledby="alistirma-baslik" className="border-t border-rule py-12">
        <div className="mb-8 space-y-3">
          <p className="kicker">Alıştırmalar</p>
          <h2 id="alistirma-baslik" className="text-3xl leading-tight">
            Okuduğunuzu sınayın
          </h2>
        </div>
        <ul className="grid gap-px border border-border bg-border md:grid-cols-3">
          {tools.map((tool) => (
            <li key={tool.href} className="bg-background">
              <Link href={tool.href} className="group flex h-full flex-col gap-3 p-6 transition-colors hover:bg-card">
                <span className="text-xs tabular-nums text-muted-foreground">{tool.meta}</span>
                <h3 className="flex items-start justify-between gap-2 font-serif text-2xl leading-tight group-hover:text-brand">
                  {tool.title}
                  <ArrowUpRight aria-hidden className="mt-1 h-4 w-4 shrink-0" />
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{tool.body}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">
          Bir terime mi takıldınız?{" "}
          <Link href="/kavramlar" className="link-ink text-foreground">
            {glossary.length} kavramlık sözlük
          </Link>{" "}
          ve{" "}
          <Link href="/kaynaklar" className="link-ink text-foreground">
            kaynaklar
          </Link>{" "}
          her zaman elinizin altında.
        </p>
      </section>
    </div>
  );
}
