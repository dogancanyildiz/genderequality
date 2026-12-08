"use client";

import { useState, useMemo, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Search, Tag, ChevronDown } from "lucide-react";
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
    <div className="space-y-5">
      {/* Arama */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          aria-label="Kavramlarda ara"
          placeholder="Terim veya tanımda ara..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 rounded-xl border-border focus-visible:ring-primary"
        />
      </div>

      {/* Etiket filtreleri */}
      {tags.length > 1 && (
        <div className="flex flex-wrap gap-2 items-center">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mr-1">
            <Tag className="h-3.5 w-3.5" />
            <span>Filtre:</span>
          </div>
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setTagFilter(tag)}
              aria-pressed={tagFilter === tag}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-all duration-200",
                tagFilter === tag
                  ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20"
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              {tag === "all" ? "Tümü" : tag}
            </button>
          ))}
        </div>
      )}

      {/* Sonuç sayısı */}
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {filtered.length} kavram gösteriliyor
      </p>

      {/* Terimler */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-12 text-center">
          <Search className="h-8 w-8 text-muted-foreground/40" />
          <p className="text-muted-foreground">Eşleşen kavram bulunamadı.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((term) => {
            const isOpen = openTerm === term.term;
            return (
              <div
                key={term.term}
                ref={(el) => { itemRefs.current[term.term] = el; }}
                className={cn(
                  "rounded-xl border border-border overflow-hidden transition-all duration-200",
                  isOpen && "border-violet-200 dark:border-violet-800 shadow-sm shadow-violet-100 dark:shadow-violet-950/50"
                )}
              >
                <button
                  className={cn(
                    "w-full flex items-center justify-between gap-3 p-4 text-left transition-colors",
                    isOpen
                      ? "bg-violet-50 dark:bg-violet-950/20"
                      : "bg-card hover:bg-muted/50"
                  )}
                  onClick={() => setOpenTerm(isOpen ? null : term.term)}
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={cn(
                      "flex h-2 w-2 rounded-full shrink-0",
                      isOpen ? "bg-violet-500" : "bg-muted-foreground/30"
                    )} />
                    <span className="font-medium text-sm">{term.term}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {term.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground hidden sm:inline-block"
                      >
                        {tag}
                      </span>
                    ))}
                    <ChevronDown className={cn(
                      "h-4 w-4 text-muted-foreground transition-transform duration-200",
                      isOpen && "rotate-180"
                    )} />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-2 space-y-2.5 bg-card">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {term.definition}
                    </p>
                    {term.related.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="text-xs text-muted-foreground">İlgili:</span>
                        {term.related.map((r) =>
                          termNames.has(r) ? (
                            <button
                              key={r}
                              type="button"
                              onClick={() => goToTerm(r)}
                              className="rounded-full border border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/20 px-2.5 py-0.5 text-xs text-violet-600 dark:text-violet-400 transition-colors hover:bg-violet-100 dark:hover:bg-violet-900/40"
                            >
                              {r}
                            </button>
                          ) : (
                            <span
                              key={r}
                              className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
                            >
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
