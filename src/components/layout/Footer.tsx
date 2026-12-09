import Link from "next/link";
import { platformLinks, topicLinks } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";

function LinkColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div className="space-y-3">
      <p className="kicker">{title}</p>
      <ul className="space-y-2">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="container max-w-5xl grid gap-10 py-12 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-3">
          <Link href="/" className="font-serif text-xl font-semibold tracking-tight">
            <span aria-hidden className="text-brand">= </span>
            Toplumsal Cinsiyet Eşitliği
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Tanımlara ve kavramlara odaklanan, eğitim amaçlı açık kaynaklı bir platform.
          </p>
        </div>
        <LinkColumn title="Platform" links={platformLinks} />
        <LinkColumn title="Konular" links={topicLinks} />
      </div>
      <div className="border-t border-border">
        <div className="container max-w-5xl flex flex-wrap items-center justify-between gap-2 py-5 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {siteConfig.name}</p>
          <a href={siteConfig.repo} target="_blank" rel="noopener noreferrer" className="link-ink">
            GitHub&apos;da kaynak kodu
          </a>
        </div>
      </div>
    </footer>
  );
}
