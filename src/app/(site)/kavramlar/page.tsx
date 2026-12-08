import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import { loadGlossary } from "@/lib/content";
import { GlossaryView } from "@/components/kavramlar/GlossaryView";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Kavramlar Sözlüğü",
  description: "Cam tavan, bakım emeği, CEDAW ve daha fazlası: toplumsal cinsiyet eşitliği terimlerinin aranabilir sözlüğü.",
  alternates: { canonical: absoluteUrl("/kavramlar") },
};

export default function KavramlarPage() {
  const terms = loadGlossary();

  return (
    <div className="container mx-auto max-w-2xl px-4 py-10 space-y-8">
      {/* Sayfa başlığı */}
      <div className="hero-gradient rounded-2xl p-6 space-y-2 border border-violet-100 dark:border-violet-900">
        <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400">
          <BookOpen className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-wider">Sözlük</span>
        </div>
        <h1 className="text-2xl font-bold">Kavramlar</h1>
        <p className="text-sm text-muted-foreground max-w-lg">
          Terim veya tanımda arama yapın, etiketlere göre filtreleyin; her terime tıklayarak tanım ve ilgili kavramları açın.
        </p>
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{terms.length}</span> kavram
        </p>
      </div>

      {/* Sözlük */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <GlossaryView terms={terms} />
      </div>
    </div>
  );
}
