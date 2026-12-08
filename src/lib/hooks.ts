"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/** Sunucuda ve hydration sırasında false, istemcide true döner. */
export function useIsClient(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

function subscribeToLocation(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

/**
 * Adres çubuğundaki bir sorgu parametresini okur. Statik üretilen HTML'de
 * değer bilinmediği için sunucuda null döner; istemcide hydration sonrası
 * gerçek değerle yeniden çizilir.
 */
export function useSearchParam(name: string): string | null {
  return useSyncExternalStore(
    subscribeToLocation,
    () => new URLSearchParams(window.location.search).get(name),
    () => null
  );
}
