import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="container flex min-h-screen max-w-2xl flex-col justify-center gap-8 py-16">
      <p aria-hidden className="font-serif text-8xl leading-none text-brand sm:text-9xl">
        404
      </p>
      <div className="space-y-3 border-t border-rule pt-6">
        <h1 className="text-4xl">Sayfa bulunamadı</h1>
        <p className="max-w-md text-muted-foreground">
          Aradığınız sayfa taşınmış veya hiç var olmamış olabilir. Ana sayfadan devam edebilir ya
          da konulara göz atabilirsiniz.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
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
