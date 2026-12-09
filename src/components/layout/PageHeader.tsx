import type { ReactNode } from "react";

/** Sayfa başlığı: üst başlık, serif başlık, kısa açıklama ve altında çizgi. */
export function PageHeader({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="space-y-4 border-b border-rule pb-8">
      <p className="kicker">{kicker}</p>
      <h1 className="text-4xl leading-[1.05] sm:text-5xl">{title}</h1>
      {children && (
        <div className="max-w-xl space-y-2 text-base leading-relaxed text-muted-foreground">
          {children}
        </div>
      )}
    </header>
  );
}
