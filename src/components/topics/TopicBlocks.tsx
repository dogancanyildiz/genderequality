import { AlertCircle, Quote } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Block, CardItem } from "@/content/topics";
import { toneBadge, toneBorder, toneCycle, toneDot, toneText, toneTitle } from "./tones";

const gridCols = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
} as const;

function BulletList({ items, dotClass }: { items: string[]; dotClass?: string }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
          <span
            aria-hidden
            className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", dotClass ?? "bg-muted-foreground/50")}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

function TopicCard({ item, variant }: { item: CardItem; variant: "default" | "accent" | "inline" }) {
  const Icon = item.icon;
  const tone = item.tone;

  if (variant === "inline") {
    return (
      <Card>
        <CardContent className="pt-4 flex gap-3">
          {Icon && <Icon aria-hidden className={cn("h-5 w-5 shrink-0 mt-0.5", tone && toneText[tone])} />}
          <div className="space-y-1">
            <h3 className="text-sm font-medium">{item.title}</h3>
            {item.body && <p className="text-sm text-muted-foreground">{item.body}</p>}
            {item.list && <BulletList items={item.list} />}
          </div>
        </CardContent>
      </Card>
    );
  }

  const accent = variant === "accent" && tone;
  return (
    <Card className={cn(accent && toneBorder[tone])}>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          {Icon && <Icon aria-hidden className={cn("h-5 w-5 shrink-0", tone && toneText[tone])} />}
          <CardTitle className={cn("text-sm font-semibold leading-snug", accent && !Icon && toneTitle[tone], accent && "text-base")}>
            <h3>{item.title}</h3>
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        {item.body && <p>{item.body}</p>}
        {item.list && <BulletList items={item.list} dotClass={accent ? toneDot[tone] : undefined} />}
      </CardContent>
    </Card>
  );
}

export function TopicBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "cards":
      return (
        <div className={cn("grid gap-4", gridCols[block.columns])}>
          {block.items.map((item) => (
            <TopicCard key={item.title} item={item} variant={block.variant ?? "default"} />
          ))}
        </div>
      );

    case "steps":
      return (
        <ol className="space-y-3">
          {block.items.map((item, i) => (
            <li key={item.title}>
              <Card>
                <CardContent className="pt-4 flex gap-3">
                  <span
                    aria-hidden
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold text-sm",
                      toneBadge[toneCycle[i % toneCycle.length]]
                    )}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-medium text-sm">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.body}</p>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      );

    case "milestones":
      return (
        <dl className="space-y-3">
          {block.items.map((item) => (
            <div key={item.label} className="flex flex-col gap-1 rounded-lg border p-4 sm:flex-row sm:gap-4">
              <dt className={cn("text-2xl font-bold shrink-0 sm:w-28", toneText[item.tone])}>{item.label}</dt>
              <dd className="text-sm text-muted-foreground sm:pt-1">{item.body}</dd>
            </div>
          ))}
        </dl>
      );

    case "timeline":
      return (
        <ol className="relative">
          <span aria-hidden className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-border" />
          {block.items.map((item) => (
            <li key={item.year} className="relative flex gap-4 py-3">
              <span
                className={cn(
                  "z-10 flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full text-xs font-bold",
                  toneBadge[item.tone]
                )}
              >
                {item.year}
              </span>
              <Card className="flex-1">
                <CardHeader className="py-3 px-4">
                  <CardTitle className="text-sm font-semibold leading-snug">
                    <h3>{item.title}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-0 pb-3 px-4">
                  <p className="text-sm text-muted-foreground">{item.body}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      );

    case "quote":
      return (
        <figure className="rounded-lg border bg-muted/40 p-6">
          <div className="flex gap-3">
            <Quote aria-hidden className="h-6 w-6 text-muted-foreground shrink-0 mt-1" />
            <div className="space-y-2">
              <blockquote className="text-base italic leading-relaxed">{block.text}</blockquote>
              {block.attribution && (
                <figcaption className="text-sm font-semibold text-muted-foreground">
                  — {block.attribution}
                </figcaption>
              )}
              {block.note && <p className="text-sm text-muted-foreground">{block.note}</p>}
            </div>
          </div>
        </figure>
      );

    case "callout":
      if (block.variant === "highlight") {
        return (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
            <div className="flex gap-2">
              <AlertCircle aria-hidden className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1 text-sm text-amber-900 dark:text-amber-200">
                {block.title && <p className="font-medium">{block.title}</p>}
                <p>{block.body}</p>
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className={cn("rounded-lg border p-4 text-sm space-y-2", block.variant === "muted" && "bg-muted/40")}>
          {block.title && <p className="font-medium">{block.title}</p>}
          <p className="text-muted-foreground">{block.body}</p>
        </div>
      );

    case "figures":
      return (
        <dl className="grid gap-3 sm:grid-cols-3">
          {block.items.map((f) => (
            <div key={f.value} className="flex flex-col gap-1.5 rounded-lg border p-4">
              <dt className="order-2 text-sm text-muted-foreground">{f.label}</dt>
              <dd className="order-1 text-2xl font-bold tracking-tight text-primary tabular-nums">{f.value}</dd>
              <dd className="order-3 text-xs text-muted-foreground">{f.source}</dd>
            </div>
          ))}
        </dl>
      );
  }
}
