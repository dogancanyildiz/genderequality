import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "Platformun amacı, hedef kitlesi, içerik ilkeleri ve katkı yolları.",
  alternates: { canonical: absoluteUrl("/hakkimizda") },
};

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-8 gap-y-2 border-b border-border py-8 sm:grid-cols-[12rem_1fr]">
      <h2 className="text-2xl">{title}</h2>
      <div className="space-y-3 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

export default function HakkimizdaPage() {
  return (
    <div className="container max-w-3xl py-12">
      <PageHeader kicker="Hakkımızda" title="Bu site ne için var?">
        <p>
          Toplumsal cinsiyet eşitliği üzerine, tanımlara ve kavramlara odaklanan eğitim amaçlı bir
          kaynak.
        </p>
      </PageHeader>

      <Row title="Amaç">
        <p>
          Toplumsal cinsiyet, eşitlik, ayrımcılık, cam tavan gibi temel kavramları tanıtmak; bu
          kavramları kartlar, quiz ve senaryolarla pekiştirmenize yardımcı olmak.
        </p>
        <p>İçerik tanımlara ve eşitlik kavramlarına odaklıdır; siyasi savunuculuk yapılmaz.</p>
      </Row>

      <Row title="Kimler için">
        <p>
          Öğrenciler, eğitimciler ve konuya ilgi duyan herkes. Kavramları kendi hızınızda öğrenmeniz
          ve bilginizi test etmeniz için tasarlandı.
        </p>
      </Row>

      <Row title="İçerik ilkesi">
        <p>Metinler eğitim odaklı, nötr ve kültürel olarak duyarlı tutulur.</p>
        <ul className="space-y-1.5">
          {[
            "Nötr ve eğitim odaklı dil",
            "Kültürel duyarlılık",
            "Tanım ve kavram merkezli içerik",
            "Her cinsiyeti kapsayan bakış açısı",
          ].map((item) => (
            <li key={item} className="grid grid-cols-[1rem_1fr]">
              <span aria-hidden className="text-brand">–</span>
              {item}
            </li>
          ))}
        </ul>
      </Row>

      <Row title="Katkı">
        <p>
          Proje açık kaynaklıdır. Hata bildirmek, içerik önermek veya katkı sağlamak için{" "}
          <a
            href="https://github.com/dogancanyildiz/genderequality"
            target="_blank"
            rel="noopener noreferrer"
            className="link-ink"
          >
            GitHub deposunu
          </a>{" "}
          ziyaret edebilir, bir konu (issue) açabilirsiniz.
        </p>
      </Row>
    </div>
  );
}
