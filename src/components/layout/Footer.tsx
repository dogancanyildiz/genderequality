import Link from "next/link";
import { Heart } from "lucide-react";

const platformLinks = [
  { href: "/ogren", label: "Öğren" },
  { href: "/quiz", label: "Quiz" },
  { href: "/senaryolar", label: "Senaryolar" },
  { href: "/kavramlar", label: "Kavramlar" },
  { href: "/kaynaklar", label: "Kaynaklar" },
  { href: "/hakkimizda", label: "Hakkımızda" },
];

const konularLinks = [
  { href: "/konular/toplumsal-cinsiyet", label: "Toplumsal Cinsiyet Nedir?" },
  { href: "/konular/tarih", label: "Türkiye'de Tarih" },
  { href: "/konular/is-hayati", label: "İş Hayatı" },
  { href: "/konular/gunluk-yasam", label: "Günlük Yaşam ve Kalıplar" },
  { href: "/konular/cozumler", label: "Çözüm Önerileri" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="container px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-3">
          {/* Sol — Marka */}
          <div className="space-y-3">
            <Link href="/" className="font-bold text-sm gradient-text">
              Toplumsal Cinsiyet Eşitliği
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Tanımlar ve eşitlik kavramlarına odaklı eğitim platformu.
            </p>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              Eğitim amaçlıdır <Heart className="h-3 w-3 text-rose-400" />
            </p>
          </div>

          {/* Orta — Platform */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-foreground uppercase tracking-wider">Platform</p>
            <ul className="space-y-2">
              {platformLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sağ — Konular */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-foreground uppercase tracking-wider">Konular</p>
            <ul className="space-y-2">
              {konularLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Alt çizgi */}
        <div className="mt-8 border-t border-border/50 pt-5 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Toplumsal Cinsiyet Eşitliği — Eğitim platformu
          </p>
        </div>
      </div>
    </footer>
  );
}
