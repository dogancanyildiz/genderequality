import { cn } from "@/lib/utils";
import type { Block, CardItem } from "@/content/topics";

const gridCols = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
} as const;

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[1rem_1fr] text-[0.95rem] leading-relaxed text-muted-foreground">
          <span aria-hidden className="text-brand">–</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Entry({ item }: { item: CardItem }) {
  return (
    <div className="space-y-2 border-t border-rule pt-4">
      <h3 className="font-serif text-xl leading-snug">{item.title}</h3>
      {item.body && <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{item.body}</p>}
      {item.list && <BulletList items={item.list} />}
    </div>
  );
}

export function TopicBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "cards":
      if (block.variant === "inline" || block.columns === 1) {
        return (
          <div className="border-t border-border">
            {block.items.map((item) => (
              <div key={item.title} className="grid gap-x-6 gap-y-1 border-b border-border py-4 sm:grid-cols-[14rem_1fr]">
                <h3 className="font-medium leading-snug">{item.title}</h3>
                <div className="space-y-2">
                  {item.body && <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{item.body}</p>}
                  {item.list && <BulletList items={item.list} />}
                </div>
              </div>
            ))}
          </div>
        );
      }
      return (
        <div className={cn("grid gap-x-8 gap-y-8", gridCols[block.columns])}>
          {block.items.map((item) => (
            <Entry key={item.title} item={item} />
          ))}
        </div>
      );

    case "steps":
      return (
        <ol className="border-t border-border">
          {block.items.map((item, i) => (
            <li key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-border py-4">
              <span aria-hidden className="font-serif text-xl tabular-nums text-brand">
                {i + 1}
              </span>
              <div className="space-y-1">
                <h3 className="font-medium leading-snug">{item.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "milestones":
      return (
        <dl className="border-t border-border">
          {block.items.map((item) => (
            <div key={item.label} className="grid gap-x-6 gap-y-1 border-b border-border py-4 sm:grid-cols-[8rem_1fr]">
              <dt className="font-serif text-2xl leading-tight">{item.label}</dt>
              <dd className="text-[0.95rem] leading-relaxed text-muted-foreground sm:pt-1">{item.body}</dd>
            </div>
          ))}
        </dl>
      );

    case "timeline":
      return (
        <ol className="border-t border-rule">
          {block.items.map((item) => (
            <li key={item.year} className="grid grid-cols-[4.5rem_1fr] gap-x-4 border-b border-border py-5 sm:grid-cols-[7rem_1fr]">
              <span className="font-serif text-2xl leading-tight tabular-nums text-brand sm:text-3xl">{item.year}</span>
              <div className="space-y-1">
                <h3 className="font-medium leading-snug">{item.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "quote":
      return (
        <figure className="space-y-3 border-l-2 border-brand py-1 pl-6">
          <blockquote className="font-serif text-2xl italic leading-snug">{block.text}</blockquote>
          {block.attribution && (
            <figcaption className="text-sm font-medium">— {block.attribution}</figcaption>
          )}
          {block.note && <p className="text-sm leading-relaxed text-muted-foreground">{block.note}</p>}
        </figure>
      );

    case "callout":
      return (
        <div
          className={cn(
            "space-y-1.5 text-[0.95rem] leading-relaxed",
            block.variant === "highlight" ? "border-l-2 border-brand bg-brand-soft p-5" : "border border-border p-5"
          )}
        >
          {block.title && <p className="font-medium">{block.title}</p>}
          <p className={cn(block.variant !== "highlight" && "text-muted-foreground")}>{block.body}</p>
        </div>
      );

    case "figures":
      return (
        <dl className="grid gap-x-8 gap-y-6 border-y border-rule py-6 sm:grid-cols-3">
          {block.items.map((f) => (
            <div key={f.value} className="flex flex-col gap-1.5">
              <dt className="order-2 text-sm leading-snug">{f.label}</dt>
              <dd className="order-1 font-serif text-4xl leading-none tabular-nums text-brand">{f.value}</dd>
              <dd className="order-3 text-xs text-muted-foreground">{f.source}</dd>
            </div>
          ))}
        </dl>
      );
  }
}
