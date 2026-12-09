import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/PageHeader";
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
    <section aria-labelledby="pekistir-baslik" className="space-y-4 border-y border-rule py-8">
      <h2 id="pekistir-baslik" className="text-2xl">
        Öğrendiklerinizi pekiştirin
      </h2>
      <div className="flex flex-wrap gap-3">
        {links.map((link, i) => (
          <Button key={link.href} asChild variant={i === 0 ? "default" : "outline"}>
            <Link href={link.href}>{link.label}</Link>
          </Button>
        ))}
      </div>
    </section>
  );
}

export function TopicPage({ topic }: { topic: Topic }) {
  const index = topicIndex.findIndex((t) => t.slug === topic.slug);
  const prev = topicIndex[(index - 1 + topicIndex.length) % topicIndex.length];
  const next = topicIndex[(index + 1) % topicIndex.length];

  return (
    <article className="container max-w-3xl space-y-12 py-12">
      <PageHeader
        kicker={`Konu ${String(index + 1).padStart(2, "0")} / ${String(topicIndex.length).padStart(2, "0")} · ${topic.badge}`}
        title={topic.title}
      >
        <p>{topic.lead}</p>
      </PageHeader>

      {topic.sections.map((section, i) => (
        <section key={section.heading ?? i} className="space-y-5">
          {section.heading && <h2 className="text-2xl sm:text-3xl">{section.heading}</h2>}
          {section.intro && <p className="leading-relaxed text-muted-foreground">{section.intro}</p>}
          {section.blocks.map((block, j) => (
            <TopicBlock key={j} block={block} />
          ))}
        </section>
      ))}

      <PracticeLinks practice={topic.practice} />
      <SourceList sources={topic.sources} />

      <nav aria-label="Konular arasında gezin" className="grid gap-6 border-t border-rule pt-6 sm:grid-cols-2">
        <Link href={topicHref(prev.slug)} rel="prev" className="group space-y-1">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Önceki konu
          </span>
          <span className="block font-serif text-xl leading-snug group-hover:text-brand">{prev.label}</span>
        </Link>
        <Link href={topicHref(next.slug)} rel="next" className="group space-y-1 sm:text-right">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground sm:justify-end">
            Sonraki konu <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </span>
          <span className="block font-serif text-xl leading-snug group-hover:text-brand">{next.label}</span>
        </Link>
      </nav>
    </article>
  );
}
