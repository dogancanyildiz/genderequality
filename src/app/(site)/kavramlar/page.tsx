import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import { loadGlossary } from "@/lib/content";
import { GlossaryView } from "@/components/kavramlar/GlossaryView";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Kavramlar Sözlüğü",
  description: "Cam tavan, bakım emeği, CEDAW ve daha fazlası: toplumsal cinsiyet eşitliği terimlerinin aranabilir sözlüğü.",
  alternates: { canonical: absoluteUrl("/kavramlar") },
};

export default function KavramlarPage() {
  const terms = loadGlossary();

  return (
    <div className="container max-w-3xl space-y-10 py-12">
      <PageHeader kicker={`Sözlük · ${terms.length} kavram`} title="Kavramlar">
        <p>
          Terim veya tanımda arayın, etiketle daraltın. Bir terime tıklayınca tanımı ve ilgili
          kavramlar açılır.
        </p>
      </PageHeader>
      <GlossaryView terms={terms} />
    </div>
  );
}
