"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { platformLinks, topicLinks } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { ProgressHydrator, ProgressSummary, type ContentIds } from "./ProgressSummary";
import { ThemeToggle } from "./ThemeToggle";

const linkClass = (active: boolean) =>
  cn(
    "relative py-1 text-sm whitespace-nowrap transition-colors",
    "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-brand after:transition-transform after:duration-200",
    active
      ? "text-foreground font-medium after:scale-x-100"
      : "text-muted-foreground hover:text-foreground after:scale-x-0 hover:after:scale-x-100"
  );

export function Navbar({ content }: { content: ContentIds }) {
  const pathname = usePathname();
  const isTopicActive = pathname.startsWith("/konular");
  // Menüler, açıldıkları sayfanın yolunu tutar; sayfa değişince yol
  // eşleşmediği için kendiliğinden kapanmış olurlar.
  const [topicsOpenAt, setTopicsOpenAt] = useState<string | null>(null);
  const [mobileOpenAt, setMobileOpenAt] = useState<string | null>(null);
  const topicsOpen = topicsOpenAt === pathname;
  const mobileOpen = mobileOpenAt === pathname;
  const dropdownRef = useRef<HTMLDivElement>(null);
  const topicsButtonRef = useRef<HTMLButtonElement>(null);

  // Dışarı tıklayınca veya Escape ile kapat
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setTopicsOpenAt(null);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (dropdownRef.current?.querySelector("#konular-menu")) {
        topicsButtonRef.current?.focus();
      }
      setTopicsOpenAt(null);
      setMobileOpenAt(null);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rule bg-background">
      <ProgressHydrator />
      <div className="container flex h-14 items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-baseline gap-2 font-serif text-lg font-semibold tracking-tight">
          <span aria-hidden className="text-brand">=</span>
          Cinsiyet Eşitliği
        </Link>

        {/* Masaüstü menü */}
        <nav aria-label="Ana menü" className="hidden lg:flex items-center gap-6">
          {platformLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={linkClass(pathname === href)}
            >
              {label}
            </Link>
          ))}

          <div className="relative" ref={dropdownRef}>
            <button
              ref={topicsButtonRef}
              type="button"
              onClick={() => setTopicsOpenAt(topicsOpen ? null : pathname)}
              aria-expanded={topicsOpen}
              aria-controls="konular-menu"
              className={cn(linkClass(isTopicActive || topicsOpen), "flex items-center gap-1")}
            >
              Konular
              <ChevronDown
                aria-hidden
                className={cn("h-3.5 w-3.5 transition-transform duration-200", topicsOpen && "rotate-180")}
              />
            </button>

            {topicsOpen && (
              <div id="konular-menu" className="absolute right-0 top-[calc(100%+14px)] z-50 w-72">
                <ol className="border border-rule bg-background">
                  {topicLinks.map(({ href, label }, i) => (
                    <li key={href} className="border-b border-border last:border-b-0">
                      <Link
                        href={href}
                        aria-current={pathname === href ? "page" : undefined}
                        className={cn(
                          "flex items-baseline gap-3 px-4 py-3 text-sm transition-colors hover:bg-foreground hover:text-background",
                          pathname === href && "font-medium"
                        )}
                      >
                        <span aria-hidden className="font-serif text-xs tabular-nums opacity-60">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <ProgressSummary content={content} className="hidden md:flex" />
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpenAt(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobil-menu"
            aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
          >
            {mobileOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* Mobil menü */}
      {mobileOpen && (
        <nav
          id="mobil-menu"
          aria-label="Mobil menü"
          className="lg:hidden border-t border-border bg-background max-h-[calc(100dvh-3.5rem)] overflow-y-auto"
        >
          <div className="container py-6 space-y-8">
            <MobileGroup title="Platform" links={platformLinks} pathname={pathname} />
            <MobileGroup title="Konular" links={topicLinks} pathname={pathname} />
            <ProgressSummary content={content} className="flex flex-wrap md:hidden border-t border-border pt-4" />
          </div>
        </nav>
      )}
    </header>
  );
}

function MobileGroup({
  title,
  links,
  pathname,
}: {
  title: string;
  links: { href: string; label: string }[];
  pathname: string;
}) {
  return (
    <div className="space-y-2">
      <p className="kicker">{title}</p>
      <ul>
        {links.map(({ href, label }) => (
          <li key={href} className="border-b border-border">
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={cn(
                "block py-3 font-serif text-xl",
                pathname === href ? "text-brand" : "text-foreground"
              )}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
