export interface Source {
  label: string;
  url: string;
}

export function SourceList({ sources }: { sources: Source[] }) {
  if (sources.length === 0) return null;
  return (
    <section aria-labelledby="kaynaklar-baslik" className="space-y-3">
      <h2 id="kaynaklar-baslik" className="kicker">
        Kaynaklar
      </h2>
      <ol className="list-decimal space-y-1.5 pl-5 text-sm text-muted-foreground marker:tabular-nums">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-ink">
              {s.label}
              <span aria-hidden> ↗</span>
              <span className="sr-only"> (yeni sekmede açılır)</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
