import { ExternalLink } from "lucide-react";

export interface Source {
  label: string;
  url: string;
}

export function SourceList({ sources }: { sources: Source[] }) {
  if (sources.length === 0) return null;
  return (
    <section aria-labelledby="kaynaklar-baslik" className="space-y-3 border-t pt-6">
      <h2 id="kaynaklar-baslik" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Kaynaklar
      </h2>
      <ol className="list-decimal space-y-1.5 pl-5 text-sm text-muted-foreground">
        {sources.map((s) => (
          <li key={s.url}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-baseline gap-1 underline underline-offset-4 hover:text-foreground"
            >
              {s.label}
              <ExternalLink className="h-3 w-3 shrink-0 self-center" aria-hidden />
              <span className="sr-only">(yeni sekmede açılır)</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
