import { loadScenarios } from "@/lib/content";
import { ScenarioBrowser } from "@/components/scenarios/ScenarioBrowser";

export default function SenaryolarPage() {
  return <ScenarioBrowser scenarios={loadScenarios()} />;
}
