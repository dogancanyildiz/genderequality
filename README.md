# Toplumsal Cinsiyet Eşitliği — Eğitim Platformu

Toplumsal cinsiyet eşitliği kavramlarını flashcard, quiz ve senaryo tabanlı interaktif öğrenmeyle sunan, Türkçe eğitim odaklı bir web platformu.

## Özellikler

- **Konular** — Kaynak gösterimli 5 detaylı konu sayfası (kavram tanımı, Türkiye tarihi, iş hayatı, günlük yaşam, çözümler)
- **Flashcard** — 30 kart, 8 kategori, 3D çevirme animasyonu, zorluk seviyesi
- **Quiz** — 6 quiz seti, doğru/yanlış + çoktan seçmeli, açıklamalı geri bildirim, cevap dökümü ve en iyi skor
- **Senaryolar** — 8 gerçek yaşam senaryosu, seçim bazlı sonuçlar ve açıklamalar
- **Kavramlar** — 21 terimlik aranabilir/filtrelenebilir sözlük, birbirine bağlı ilgili kavramlar
- **Kaynaklar** — Uluslararası ve ulusal referans linkleri
- **İlerleme takibi** — Görülen kartlar, tamamlanan quiz ve senaryolar (localStorage ile kalıcı)
- **Dark/Light mode** — Tam tema desteği

## Teknolojiler

| Katman | Teknoloji |
|---|---|
| Framework | Next.js 16 (App Router, statik export) |
| Dil | TypeScript 5 |
| UI | React 19 + shadcn/ui + Radix UI |
| Stil | Tailwind CSS 4, Newsreader + IBM Plex Sans (yerel fontlar) |
| State | Zustand 5 (localStorage persist) |
| Validasyon | Zod 4 |
| Test | Vitest + Playwright |
| Tema | next-themes |
| İkonlar | lucide-react |

## Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açın.

## Komutlar

```bash
npm run dev        # Geliştirme sunucusu (hot reload)
npm run build      # Statik site üretimi (out/ klasörü)
npm run preview    # Üretilen out/ klasörünü yerelde sun
npm run lint       # ESLint
npm run typecheck  # TypeScript tip kontrolü
npm test           # Birim testleri (Vitest)
npm run test:e2e   # Uçtan uca testler (Playwright; siteyi kendisi derler)
npm run check      # lint + typecheck + birim testleri
```

Uçtan uca testleri ilk kez çalıştırmadan önce tarayıcıyı kurun:

```bash
npx playwright install chromium
```

## Yayın

Site statik olarak üretilir (`output: "export"`) ve `main` dalına yapılan her
push'ta GitHub Pages'e yayınlanır. Alt dizin ve tam adres derleme sırasında
ortam değişkenleriyle verilir:

| Değişken | Örnek | Açıklama |
|---|---|---|
| `NEXT_PUBLIC_BASE_PATH` | `/genderequality` | Sitenin yayınlandığı alt dizin (kök alan adı için boş) |
| `NEXT_PUBLIC_SITE_URL` | `https://kullanici.github.io/genderequality` | Canonical ve paylaşım adresleri için tam adres |

## Proje Yapısı

```
src/
├── app/
│   ├── layout.tsx                  # Root layout (ThemeProvider, metadata)
│   └── (site)/
│       ├── layout.tsx              # Site layout (Navbar + Footer)
│       ├── page.tsx                # Ana sayfa
│       ├── ogren/page.tsx          # Flashcard sayfası
│       ├── quiz/page.tsx           # Quiz sayfası
│       ├── senaryolar/page.tsx     # Senaryolar sayfası
│       ├── kavramlar/page.tsx      # Kavramlar sözlüğü
│       ├── kaynaklar/page.tsx      # Kaynaklar
│       ├── hakkimizda/page.tsx     # Hakkımızda
│       └── konular/[slug]/page.tsx # Tüm konu sayfaları (tek şablon, statik üretim)
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx              # Sticky nav + Konular dropdown + progress
│   │   ├── Footer.tsx              # 3 sütun footer
│   │   ├── ProgressSummary.tsx     # Öğrenme sayaçları
│   │   └── ThemeToggle.tsx         # Dark/light toggle
│   ├── flashcards/
│   │   ├── FlashcardCard.tsx       # 3D flip kart
│   │   ├── FlashcardControls.tsx   # İleri/geri + progress bar
│   │   └── FlashcardView.tsx       # Kategori filtreli ana view
│   ├── quiz/
│   │   ├── QuizCard.tsx            # Soru + seçenekler
│   │   ├── QuizView.tsx            # Quiz akışı + progress bar
│   │   ├── QuizResults.tsx         # SVG skor dairesi + feedback
│   │   └── QuizSetList.tsx         # Quiz seti seçim ızgarası
│   ├── scenarios/
│   │   └── ScenarioCard.tsx        # Senaryo + seçenek + sonuç
│   ├── kavramlar/
│   │   └── GlossaryView.tsx        # Arama + filtre + custom accordion
│   ├── topics/
│   │   ├── TopicPage.tsx           # Konu sayfası şablonu (başlık, bölümler, kaynakça)
│   │   ├── TopicBlocks.tsx         # Blok türleri (kart, zaman çizelgesi, alıntı, rakamlar…)
│   │   └── SourceList.tsx          # Kaynakça
│   └── ui/                         # shadcn/ui bileşenleri
│
├── content/
│   ├── demoContent.ts              # Flashcard, quiz, senaryo ve sözlük içeriği
│   ├── topics.ts                   # Konu sayfalarının içeriği (bölümler, bloklar, kaynaklar)
│   └── topicIndex.ts               # Konu sırası ve menü etiketleri
│
├── lib/
│   ├── schemas.ts                  # Zod şemaları (Flashcard, Quiz, Scenario, GlossaryTerm)
│   ├── content.ts                  # İçerik yükleyici fonksiyonlar
│   └── utils.ts                    # cn() ve yardımcı fonksiyonlar
│
└── store/
    └── useProgressStore.ts         # İlerleme takibi (Zustand + localStorage)
```

## İçerik Yapısı

Tüm içerik `src/content/demoContent.ts` dosyasında düz TypeScript olarak tutulmaktadır. Derleme sırasında Zod şemalarıyla doğrulanır; `npm test` ayrıca id benzersizliğini, quiz cevaplarının geçerliliğini ve sözlükteki ilgili kavram bağlantılarını denetler.

### Mevcut İçerik

| Tür | Adet |
|---|---|
| Flashcard | 30 kart (8 kategori) |
| Quiz seti | 6 set (27 toplam soru) |
| Senaryo | 8 senaryo |
| Sözlük terimi | 21 kavram |

### Konu Sayfası Eklemek

Konu sayfaları `src/content/topics.ts` içindeki verilerden üretilir. Yeni bir konu için
`topicIndex.ts` dosyasına `slug` ve menü etiketini, `topics.ts` dosyasına da bölümleri
(`cards`, `steps`, `timeline`, `quote`, `callout`, `figures` blokları), kaynakları ve
ilgili quiz/flashcard bağlantılarını ekleyin. Menü, ana sayfa kartları, site haritası ve
önceki/sonraki gezinme kendiliğinden güncellenir.

### İçerik Eklemek

`src/content/demoContent.ts` dosyasına ilgili diziye yeni nesne ekleyin:

```ts
// Flashcard
{ id: "fc31", category: "Kategori", front: "Soru", back: "Cevap", difficulty: "kolay" }

// Quiz sorusu (QuizSet içine)
{ id: "q1", type: "true_false", prompt: "...", correct: "true", explanation: "..." }

// Senaryo
{ id: "sc9", title: "Başlık", situation: "...", options: [{ label: "...", outcome: "...", explanation: "..." }] }

// Sözlük terimi
{ term: "Terim", definition: "...", related: ["İlgili"], tags: ["etiket"] }
```

## İçerik İlkesi

- Eğitim odaklı, nötr ve kültürel olarak duyarlı dil
- Siyasi savunuculuk yapılmaz
- Hem kadın hem erkek hem de diğer cinsiyet kimliklerini kapsayan bakış açısı
- Tanımlar ve eşitlik kavramları merkezli

## Katkı

Katkı sağlamak isteyenler için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bakın.

## Lisans

[MIT](LICENSE)
