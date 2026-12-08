import type { Metadata } from "next";
import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Compass className="h-7 w-7" aria-hidden />
      </div>
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">404</p>
        <h1 className="text-3xl font-bold tracking-tight">Sayfa bulunamadı</h1>
        <p className="max-w-md text-muted-foreground">
          Aradığınız sayfa taşınmış veya hiç var olmamış olabilir. Ana sayfadan
          devam edebilir ya da konulara göz atabilirsiniz.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/">Ana sayfaya dön</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/konular/toplumsal-cinsiyet">Konuları keşfet</Link>
        </Button>
      </div>
    </main>
  );
}
