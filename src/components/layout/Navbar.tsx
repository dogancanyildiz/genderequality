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
    "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap",
    active
      ? "bg-primary/10 text-primary"
      : "text-muted-foreground hover:bg-muted hover:text-foreground"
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
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <ProgressHydrator />
      <div className="container flex h-14 items-center justify-between gap-4 px-4">
        <Link
          href="/"
          className="font-bold tracking-tight gradient-text shrink-0 text-base"
        >
          Cinsiyet Eşitliği
        </Link>

        {/* Masaüstü menü */}
        <nav aria-label="Ana menü" className="hidden lg:flex items-center gap-0.5">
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
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  topicsOpen && "rotate-180"
                )}
              />
            </button>

            {topicsOpen && (
              <div
                id="konular-menu"
                className="absolute right-0 top-[calc(100%+6px)] z-50 min-w-[230px]"
              >
                <ul className="rounded-xl border border-border bg-background p-1.5 shadow-xl shadow-black/10">
                  {topicLinks.map(({ href, label }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={pathname === href ? "page" : undefined}
                        className={cn(
                          "flex rounded-lg px-3 py-2.5 text-sm transition-colors",
                          pathname === href
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <ProgressSummary content={content} className="hidden sm:flex" />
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
          className="lg:hidden border-t border-border/60 bg-background max-h-[calc(100dvh-3.5rem)] overflow-y-auto"
        >
          <div className="container px-4 py-4 space-y-5">
            <ProgressSummary content={content} className="flex sm:hidden" />
            <MobileGroup title="Platform" links={platformLinks} pathname={pathname} />
            <MobileGroup title="Konular" links={topicLinks} pathname={pathname} />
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
    <div className="space-y-1.5">
      <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </p>
      <ul className="grid gap-0.5">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={cn(linkClass(pathname === href), "block py-2.5 whitespace-normal")}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
