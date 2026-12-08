# Katkı Rehberi

Projeye katkı sağlamak istediğiniz için teşekkürler! Bu rehber, katkı sürecini açıklar.

## Nasıl Katkı Sağlanır?

### Hata Bildirimi

Bir hata bulduysanız [GitHub Issues](../../issues) üzerinden bildirebilirsiniz. Bildirirken şunları ekleyin:

- Hatanın kısa açıklaması
- Yeniden oluşturma adımları
- Beklenen ve gerçekleşen davranış
- Tarayıcı / işletim sistemi bilgisi

### İçerik Katkısı

İçerik katkısı en çok ihtiyaç duyulan alandır. `src/content/demoContent.ts` dosyasına şu türlerde katkı sağlayabilirsiniz:

- **Yeni flashcard** — Kategori, zorluk seviyesi ve soru/cevap çifti
- **Yeni quiz sorusu** — Mevcut quiz setlerine veya yeni bir sete
- **Yeni senaryo** — Gerçek yaşam durumu, seçenekler ve açıklamalar
- **Yeni sözlük terimi** — Tanım, ilgili kavramlar ve etiketler

**İçerik İlkeleri:**
- Eğitim odaklı ve nötr dil
- Kaynağı olan, doğrulanabilir bilgi
- Hem kadın hem erkek hem de diğer cinsiyet kimliklerini kapsayan bakış
- Siyasi savunuculuktan kaçınma

### Kod Katkısı

1. Repoyu fork edin
2. Yeni bir branch oluşturun: `git checkout -b ozellik/aciklama`
3. Değişikliklerinizi yapın
4. Kontrolleri çalıştırın:
   ```bash
   npm run check      # lint + tip kontrolü + birim testleri
   npm run test:e2e   # uçtan uca testler
   ```
5. Commit atın: `git commit -m "feat: kısa açıklama"`
6. Push edin: `git push origin ozellik/aciklama`
7. Pull Request açın

## Geliştirme Ortamı

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

## Commit Mesajı Formatı

```
tip: kısa açıklama

Tipler: feat | fix | content | style | refactor | docs
```

Örnekler:
- `feat: senaryolar sayfasına yeni senaryo eklendi`
- `fix: navbar dropdown mobilde kapanmıyordu`
- `content: iş hayatı kategorisine 5 yeni flashcard`
- `docs: README güncellendi`

## Kod Standartları

- **TypeScript** — Tip güvenliği korunmalı, `any` kullanılmamalı
- **Zod şemaları** — Yeni içerik türleri `src/lib/schemas.ts`'e eklenmeli
- **shadcn/ui** — Mevcut bileşen kütüphanesi kullanılmalı
- **Tailwind** — Özel CSS yerine utility sınıfları tercih edilmeli

## Sorular

Herhangi bir sorunuz varsa [Issues](../../issues) üzerinden ulaşabilirsiniz.
