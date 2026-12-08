import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { topicHref, topicIndex } from "@/content/topicIndex";
import type { Topic } from "@/content/topics";
import { SourceList } from "./SourceList";
import { TopicBlock } from "./TopicBlocks";

function PracticeLinks({ practice }: { practice: Topic["practice"] }) {
  const links = [
    practice.quizSetId && {
      href: `/quiz?set=${encodeURIComponent(practice.quizSetId)}`,
      label: "İlgili quiz'i çöz",
    },
    practice.flashcardCategory && {
      href: `/ogren?kategori=${encodeURIComponent(practice.flashcardCategory)}`,
      label: "Flashcard'larla tekrar et",
    },
    practice.scenarios && { href: "/senaryolar", label: "Senaryoları dene" },
  ].filter((l): l is { href: string; label: string } => Boolean(l));

  if (links.length === 0) return null;

  return (
    <section aria-labelledby="pekistir-baslik" className="rounded-lg border p-5 space-y-3">
      <h2 id="pekistir-baslik" className="font-medium">
        Öğrendiklerinizi pekiştirin
      </h2>
      <p className="text-sm text-muted-foreground">
        Bu konuyla ilgili alıştırmalarla bilginizi test edin.
      </p>
      <div className="flex flex-wrap gap-2">
        {links.map((link, i) => (
          <Button key={link.href} asChild variant={i === 0 ? "secondary" : "outline"} size="sm">
            <Link href={link.href}>{link.label}</Link>
          </Button>
        ))}
      </div>
    </section>
  );
}

export function TopicPage({ topic }: { topic: Topic }) {
  const index = topicIndex.findIndex((t) => t.slug === topic.slug);
  const current = topicIndex[index];
  const prev = topicIndex[(index - 1 + topicIndex.length) % topicIndex.length];
  const next = topicIndex[(index + 1) % topicIndex.length];

  return (
    <article className="container mx-auto max-w-3xl space-y-10 px-4 py-12">
      <nav aria-label="Sayfa yolu" className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Anasayfa
        </Link>
        <span aria-hidden>/</span>
        <span className="text-foreground" aria-current="page">
          {current.label}
        </span>
      </nav>

      <header className="space-y-3">
        <Badge variant="secondary">{topic.badge}</Badge>
        <h1 className="text-3xl font-bold tracking-tight">{topic.title}</h1>
        <p className="text-lg text-muted-foreground">{topic.lead}</p>
      </header>

      {topic.sections.map((section, i) => (
        <div key={section.heading ?? i} className="space-y-10">
          {section.heading && <Separator />}
          <section className="space-y-4">
            {section.heading && <h2 className="text-xl font-semibold">{section.heading}</h2>}
            {section.intro && <p className="text-sm text-muted-foreground">{section.intro}</p>}
            {section.blocks.map((block, j) => (
              <TopicBlock key={j} block={block} />
            ))}
          </section>
        </div>
      ))}

      <PracticeLinks practice={topic.practice} />
      <SourceList sources={topic.sources} />

      <nav aria-label="Konular arasında gezin" className="flex flex-wrap items-center justify-between gap-2 pt-4">
        <Button asChild variant="ghost" size="sm" className="h-auto min-h-8 whitespace-normal py-1.5 text-left">
          <Link href={topicHref(prev.slug)} rel="prev">
            <ArrowLeft /> {prev.label}
          </Link>
        </Button>
        <Button asChild variant="ghost" size="sm" className="ml-auto h-auto min-h-8 whitespace-normal py-1.5 text-right">
          <Link href={topicHref(next.slug)} rel="next">
            {next.label} <ArrowRight />
          </Link>
        </Button>
      </nav>
    </article>
  );
}
