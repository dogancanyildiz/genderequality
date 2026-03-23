"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ProgressSummary } from "./ProgressSummary";
import { ThemeToggle } from "./ThemeToggle";
import { ChevronDown } from "lucide-react";

const navItems = [
  { href: "/ogren", label: "Öğren" },
  { href: "/quiz", label: "Quiz" },
  { href: "/senaryolar", label: "Senaryolar" },
  { href: "/kavramlar", label: "Kavramlar" },
  { href: "/kaynaklar", label: "Kaynaklar" },
  { href: "/hakkimizda", label: "Hakkımızda" },
];

const konularItems = [
  { href: "/konular/toplumsal-cinsiyet", label: "Toplumsal Cinsiyet Nedir?" },
  { href: "/konular/tarih", label: "Türkiye'de Tarih" },
  { href: "/konular/is-hayati", label: "İş Hayatı" },
  { href: "/konular/gunluk-yasam", label: "Günlük Yaşam ve Kalıplar" },
  { href: "/konular/cozumler", label: "Çözüm Önerileri" },
];

export function Navbar() {
  const pathname = usePathname();
  const isKonularActive = pathname.startsWith("/konular");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Dışarı tıklayınca kapat
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sayfa değişince kapat
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container flex h-14 items-center justify-between gap-4 px-4">
        {/* Logo */}
        <Link
          href="/"
          className="font-bold tracking-tight gradient-text shrink-0 text-base"
        >
          Cinsiyet Eşitliği
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-0.5">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap",
                pathname === href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {label}
            </Link>
          ))}

          {/* Konular dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap",
                isKonularActive || open
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              Konular
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  open && "rotate-180"
                )}
              />
            </button>

            {open && (
              <div className="absolute right-0 top-[calc(100%+6px)] z-50 min-w-[230px]">
                <div className="rounded-xl border border-border bg-background p-1.5 shadow-xl shadow-black/10">
                  {konularItems.map(({ href, label }) => (
                    <Link
                      key={href}
                      href={href}
                      className={cn(
                        "flex rounded-lg px-3 py-2.5 text-sm transition-colors",
                        pathname === href
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Sağ taraf */}
        <div className="flex items-center gap-2 shrink-0">
          <ProgressSummary />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
