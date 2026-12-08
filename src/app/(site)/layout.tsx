import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { loadFlashcards, loadQuizSets, loadScenarios } from "@/lib/content";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // İlerleme özetinin paydası için yalnızca id'ler istemciye gönderilir.
  const content = {
    flashcardIds: loadFlashcards().map((f) => f.id),
    quizSetIds: loadQuizSets().map((q) => q.id),
    scenarioIds: loadScenarios().map((s) => s.id),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#icerik"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        İçeriğe geç
      </a>
      <Navbar content={content} />
      <main id="icerik" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
