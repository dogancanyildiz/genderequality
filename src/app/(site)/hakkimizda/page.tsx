import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import { Info, Target, Users, FileCheck, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "Platformun amacı, hedef kitlesi, içerik ilkeleri ve katkı yolları.",
  alternates: { canonical: absoluteUrl("/hakkimizda") },
};

function InfoCard({ icon: Icon, title, color, children }: {
  icon: React.ElementType;
  title: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 space-y-3 transition-shadow hover:shadow-sm">
      <div className="flex items-center gap-2.5">
        <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${color}`}>
          <Icon className="h-4 w-4 text-white" />
        </div>
        <h2 className="font-semibold text-sm">{title}</h2>
      </div>
      <div className="text-sm text-muted-foreground leading-relaxed space-y-2">
        {children}
      </div>
    </div>
  );
}

export default function HakkimizdaPage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-10 space-y-8">
      {/* Başlık */}
      <div className="hero-gradient rounded-2xl p-6 space-y-2 border border-violet-100 dark:border-violet-900">
        <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400">
          <Info className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-wider">Hakkımızda</span>
        </div>
        <h1 className="text-2xl font-bold">Hakkımızda</h1>
        <p className="text-sm text-muted-foreground max-w-lg">
          Bu platform, toplumsal cinsiyet eşitliği konusunda eğitim amaçlı, tanımlar ve kavramlara odaklı bir kaynaktır.
        </p>
      </div>

      {/* Kartlar */}
      <div className="space-y-4">
        <InfoCard icon={Target} title="Projenin Amacı" color="bg-gradient-to-br from-violet-500 to-purple-500">
          <p>
            Toplumsal cinsiyet eşitliği ile ilgili temel kavramları (toplumsal cinsiyet, eşitlik, ayrımcılık, cam tavan vb.) tanıtmak; bu kavramları kartlar, quiz ve senaryolarla pekiştirmenize yardımcı olmak.
          </p>
          <p>
            İçerik, tanımlar ve eşitlik kavramlarına odaklıdır; siyasi savunuculuk yapılmaz.
          </p>
        </InfoCard>

        <InfoCard icon={Users} title="Hedef Kitle" color="bg-gradient-to-br from-blue-500 to-cyan-500">
          <p>
            Öğrenciler, eğitimciler ve konuya ilgi duyan herkes. Platform, kavramları kendi hızınızda öğrenmeniz ve bilginizi test etmeniz için tasarlandı.
          </p>
        </InfoCard>

        <InfoCard icon={FileCheck} title="İçerik İlkesi" color="bg-gradient-to-br from-emerald-500 to-teal-500">
          <p>
            Metinler eğitim odaklı, nötr ve kültürel olarak duyarlı tutulur. Siyasi savunuculuk yapılmaz; odak tanımlar, eşitlik kavramları ve saygılı rehberliktir.
          </p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Nötr ve eğitim odaklı dil</li>
            <li>Kültürel duyarlılık</li>
            <li>Tanım ve kavram merkezli içerik</li>
            <li>Her cinsiyeti kapsayan bakış açısı</li>
          </ul>
        </InfoCard>

        <InfoCard icon={Mail} title="İletişim ve Katkı" color="bg-gradient-to-br from-amber-500 to-orange-500">
          <p>
            Proje açık kaynaklıdır. Hata bildirmek, içerik önermek veya katkı
            sağlamak için{" "}
            <a
              href="https://github.com/dogancanyildiz/genderequality"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-4"
            >
              GitHub deposunu
            </a>{" "}
            ziyaret edebilir, bir konu (issue) açabilirsiniz.
          </p>
        </InfoCard>
      </div>
    </div>
  );
}
