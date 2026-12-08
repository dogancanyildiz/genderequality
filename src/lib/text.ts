/**
 * Türkçe'ye duyarlı, büyük/küçük harften bağımsız karşılaştırma için metni
 * normalleştirir. Varsayılan `toLowerCase()` "İ" harfini "i̇" (i + birleşen
 * nokta) yaptığı için "İş" araması "iş" ile eşleşmez.
 */
export function normalizeTr(value: string): string {
  return value.toLocaleLowerCase("tr").normalize("NFC").trim();
}

export function includesTr(haystack: string, needle: string): boolean {
  return normalizeTr(haystack).includes(normalizeTr(needle));
}
