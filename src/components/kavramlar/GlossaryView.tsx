"use client";

import { useState, useMemo, useRef } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { includesTr } from "@/lib/text";
import type { GlossaryTerm } from "@/lib/schemas";

interface GlossaryViewProps {
  terms: GlossaryTerm[];
}

export function GlossaryView({ terms }: GlossaryViewProps) {
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState<string>("all");
  const [openTerm, setOpenTerm] = useState<string | null>(null);

  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const termNames = useMemo(() => new Set(terms.map((t) => t.term)), [terms]);

  // İlgili kavrama geç: filtreleri temizle, terimi aç ve görünür yap.
  const goToTerm = (name: string) => {
    setSearch("");
    setTagFilter("all");
    setOpenTerm(name);
    requestAnimationFrame(() => {
      const el = itemRefs.current[name];
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      el?.querySelector("button")?.focus({ preventScroll: true });
    });
  };

  const tags = useMemo(() => {
    const set = new Set<string>();
    terms.forEach((t) => t.tags.forEach((tag) => set.add(tag)));
    return ["all", ...Array.from(set).sort()];
  }, [terms]);

  const filtered = useMemo(() => {
    let list = terms;
    if (tagFilter !== "all") {
      list = list.filter((t) => t.tags.includes(tagFilter));
    }
    if (search.trim()) {
      list = list.filter(
        (t) => includesTr(t.term, search) || includesTr(t.definition, search)
      );
    }
    return list;
  }, [terms, tagFilter, search]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search aria-hidden className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          aria-label="Kavramlarda ara"
          placeholder="Terim veya tanımda ara…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border-b border-rule bg-transparent py-3 pl-7 text-lg outline-none placeholder:text-muted-foreground focus-visible:border-brand focus-visible:outline-none"
        />
      </div>

      {tags.length > 1 && (
        <div className="flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label="Etiket">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setTagFilter(tag)}
              aria-pressed={tagFilter === tag}
              className={cn(
                "border-b py-1 text-sm transition-colors",
                tagFilter === tag
                  ? "border-brand font-medium text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {tag === "all" ? "Tümü" : tag}
            </button>
          ))}
        </div>
      )}

      <p className="text-xs tabular-nums text-muted-foreground" aria-live="polite">
        {filtered.length} kavram gösteriliyor
      </p>

      {filtered.length === 0 ? (
        <p className="border-t border-border py-12 text-center text-muted-foreground">
          Eşleşen kavram bulunamadı.
        </p>
      ) : (
        <div className="border-t border-border">
          {filtered.map((term) => {
            const isOpen = openTerm === term.term;
            return (
              <div
                key={term.term}
                ref={(el) => {
                  itemRefs.current[term.term] = el;
                }}
                className="border-b border-border"
              >
                <button
                  type="button"
                  className="group flex w-full items-baseline justify-between gap-4 py-4 text-left sm:px-2"
                  onClick={() => setOpenTerm(isOpen ? null : term.term)}
                  aria-expanded={isOpen}
                >
                  <span
                    className={cn(
                      "font-serif text-xl leading-snug transition-colors group-hover:text-brand",
                      isOpen && "text-brand"
                    )}
                  >
                    {term.term}
                  </span>
                  <span className="flex shrink-0 items-baseline gap-3">
                    <span className="hidden text-xs text-muted-foreground sm:inline">{term.tags.join(" · ")}</span>
                    <span aria-hidden className="w-3 text-center font-serif text-lg text-muted-foreground">
                      {isOpen ? "−" : "+"}
                    </span>
                  </span>
                </button>
                {isOpen && (
                  <div className="space-y-3 pb-5 sm:px-2">
                    <p className="max-w-prose leading-relaxed">{term.definition}</p>
                    {term.related.length > 0 && (
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
                        <span className="text-muted-foreground">İlgili:</span>
                        {term.related.map((r) =>
                          termNames.has(r) ? (
                            <button key={r} type="button" onClick={() => goToTerm(r)} className="link-ink">
                              {r}
                            </button>
                          ) : (
                            <span key={r} className="text-muted-foreground">
                              {r}
                            </span>
                          )
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
