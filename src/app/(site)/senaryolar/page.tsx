import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import { loadScenarios } from "@/lib/content";
import { ScenarioBrowser } from "@/components/scenarios/ScenarioBrowser";

export const metadata: Metadata = {
  title: "Senaryolar",
  description: "İş yerinde, evde ve okulda karşılaşılabilecek sekiz durum: bir seçenek işaretleyin, sonucunu ve gerekçesini görün.",
  alternates: { canonical: absoluteUrl("/senaryolar") },
};

export default function SenaryolarPage() {
  return <ScenarioBrowser scenarios={loadScenarios()} />;
}
