# PROJE INDEX — Dijital Düğün Davetiyesi SaaS

> Bu dosyayı oku, detay gerekirse ilgili MD'ye git.
> Marka adı henüz belirlenmedi → her yerde `[MARKA]` kullan.

---

## Ürün Özeti

WhatsApp linki üzerinden paylaşılan, animasyonlu + müzikli dijital düğün davetiyesi platformu. Çift panel üzerinden tema seçer, bilgilerini girer, misafirler linke girerek RSVP'yi doldurur. Referans: bizevleniyoruz.net.

**Stack:** Next.js 14 App Router · Tailwind + CSS Custom Properties · Framer Motion · React Hook Form + Zod · Supabase · Vercel

---

## URL Yapısı

```
/                    → Anasayfa (marketing)
/tasarimlar          → Tema galerisi
/nasil-calisir       → Nasıl çalışır
/fiyatlar            → Planlar
/yorumlar            → Müşteri yorumları
/iletisim            → İletişim
/kayitol /girisyap   → Auth
/panel               → Dashboard (auth gerekli)
/demo/[tema]         → Demo davetiye (ücretsiz, herkese açık)
davetiye.[MARKA].net/s/[slug] → Gerçek davetiye
/satin-al            → Ödeme
```

Rezerve slug'lar (davetiye için kullanılamaz): `demo panel girisyap kayitol fiyatlar tasarimlar nasil-calisir yorumlar iletisim satin-al`

---

## Planlar & Fiyatlar

| Plan | Fiyat | Ne içerir |
|---|---|---|
| Save the Date | 450₺ | Sadece tarih duyurusu, fotoğraf/müzik/RSVP yok |
| Premium ⭐ | 699₺ | Tam davetiye, tüm section'lar, müzik, RSVP |
| Exclusive | 999₺ | Premium + misafir not defteri + fotoğraf galerisi + özel temalar |

Demo her zaman ücretsiz (`/demo/[tema]`). Ödeme → tek seferlik, ömür boyu link.

---

## Temalar

| Tema | Kategori | Plan |
|---|---|---|
| Timeless | Düğün | Exclusive — ilk kodlanacak |
| Lavender | Düğün | Premium |
| Kır Bahçesi | Düğün | Premium |
| Atelier Indigo | Düğün | Premium |
| Mansion Lights, Magnolia | Düğün | Exclusive |
| Modern, Dream, Botanical | Düğün | Premium |
| Kına temaları | Kına Gecesi | Premium |
| Wisteria, Slot Machine, Under Soft Lights | Save the Date | Save the Date |

Her tema: CSS custom properties, kendi asset seti (divider, ikon, ornament), Google Font, açılış seremonisi tipi.

---

## Davetiye Ekranı — Section Listesi

Sıra config'den gelir, her section açılıp kapatılabilir.

```
Splash (Intro) → Hero → Geri Sayım → Hikayemiz (carousel) →
Mekan → Program → [Menü] → [IBAN] → RSVP → [SSS] → [İletişim] → Footer
```

**P0 olanlar (MVP zorunlu):** Splash, Hero (isim+tarih+ornament), Geri Sayım, Carousel, Mekan (harita+yol tarifi), Program, RSVP (ad+katılım+kişi sayısı+validasyon), Footer, Müzik (loop), Divider'lar, Mobile-first.

**Kritik kurallar:**
- Splash'te 1 tıklama → müzik başlar + splash kaybolur (autoplay kısıtı)
- RSVP bir kez gönderilebilir
- Demo'da RSVP submit olmaz, uyarı verir
- Davetiyede navbar yok, sadece köşede müzik butonu

---

## Panel — 4 Tab

### Tab 1: Davetiyem
Davetiyenin canlı önizlemesi panel içinde. Her section üzerinde tıklanabilir badge (ÜST YAZI, AİLE BİLGİSİ, GERİ SAYIM...). Badge'e tıkla → form açılır → değişiklik anlık linke yansır. Kaydet butonu yok, otomatik sync.

### Tab 2: Misafirler
Link paylaş/kopyala · İki stat kartı (KATILACAK yeşil / REDDEDİLDİ pembe) · Misafir listesi (arama + filtre: Tümü/Katılacak/Beklemede/Reddetti) · Her satır expand edilince detay (kişi sayısı, telefon, e-posta, not, alerji, tarih) · Manuel misafir ekle · Excel export.

### Tab 3: Ayarlar (detay: 10-panel-ayarlar.md)
Tasarım seç (Düğün/Kına/Save the Date kategorisi, yatay scroll galeri) → Gelin/Damat adı → Düğün tarihi (KİLİTLİ) → Düğün saati toggle → Bilgi kısımları (16 section pill, göz ikonu ile göster/gizle) → RSVP ayarları (5 toggle) → Açılış efekti (Mühür / Zarf+Kapı) → Monogram → Müzik seçimi (radio list + mini player).

### Tab 4: Linkler
WhatsApp OG önizlemesi (canlı) → Slug (KİLİTLİ) / Başlık / Açıklama / Görsel yükle → Kaydet (manuel) → WhatsApp linki kopyala.

**Üst bar (sabit):** Yardım · Önizle · Linkte aç · Yeni

---

## Kilitli Alanlar (değiştirilemez)

| Alan | Neden |
|---|---|
| Slug | Link paylaşıldıktan sonra geçersiz olmasın |
| Düğün tarihi | Geri sayım + RSVP hesaplamalarına bağlı |

---

## Açılış Seremonileri

| Tip | Plan | Öncelik |
|---|---|---|
| Basit Splash (görsel + pulse) | Premium | P0 |
| Zarf açılışı | Premium | P1 |
| Wax Seal (mühür video) | Exclusive | P2 |
| Slot Machine | Exclusive | P2 |

---

## Demo İçeriği

**Timeless:** Zeynep Arslan & Can Yıldız · 14 Eylül 2026 · Çırağan Palace Kempinski İstanbul
**Lavender:** Elif Kaya & Mert Demir · 7 Kasım 2026 · Swissôtel Grand Efes İzmir
Fotoğraflar: tema renginde placeholder (gerçek fotoğraf yok).

---

## Türkçe Kopya — Kritik Metinler

```
Splash CTA:         "Dokunun"
Geri sayım birimleri: GÜN / SAAT / DAKİKA / SANİYE
RSVP seçenekleri:   "✓ Evet, katılacağım" / "✗ Katılamıyorum"
RSVP başarı:        "Teşekkürler, [İsim]! 🎉 Yanıtınız alındı."
Demo RSVP uyarısı:  "Bu bir demo davetiyesidir. Gerçek RSVP gönderilemez."
Slug kilitli uyarı: "Link adresi (değiştirilemez)"
Tarih kilitli:      "Link alındıktan sonra düğün tarihi değiştirilemez."
Canlı sync notu:    "Yapılan her değişiklik tam zamanlı linkinize yansır"
Footer:             "Made with love · [MARKA]"
```

Tüm UI metni: 07-kopya.md

---

## MVP Sırası

```
1. Timeless tema + Davetiye ekranı (tüm P0 section'lar)
2. /demo/timeless demo sayfası
3. Anasayfa + /tasarimlar
4. Lavender tema
5. RSVP backend (Supabase)
6. Panel (auth → oluşturma sihirbazı → 4 tab)
7. Ödeme (iyzico)
```

---

## Dosya Haritası

| Dosya | Ne için git |
|---|---|
| 00-product-brief.md | Ürün özeti, tech stack, prensipler |
| 01-features.md | Tüm feature listesi (A-D), öncelikleri |
| 02-design-system.md | Renkler, fontlar, component kuralları |
| 03-sayfa-haritasi.md | URL yapısı, sayfa içerikleri, navigasyon |
| 04-fiyatlandirma.md | Plan detayları, karşılaştırma tablosu, ödeme akışı |
| 05-ux-akislari.md | 7 kullanıcı akışı (misafir, çift, satın alma, panel) |
| 06-eksik-feature-analizi.md | Hover video preview, seremoni tipleri, OG meta detayları |
| 07-kopya.md | Tüm Türkçe UI metinleri, placeholder'lar, hata mesajları |
| 08-demo-icerik.md | Demo datası (isimler, mekanlar, program, menü, IBAN) |
| 09-panel-genel.md | Panel mimarisi, 4 tab özeti, kilitli alanlar |
| 10-panel-ayarlar.md | Ayarlar tab detayı (16 section, RSVP toggles, müzik listesi) |
| 11-panel-davetiyem.md | Davetiyem tab (canlı önizleme, badge sistemi, form alanları) |
| 12-panel-misafirler.md | Misafirler tab (stat kartlar, liste, expand, manuel ekleme) |
| 13-panel-linkler-yardim.md | Linkler tab (OG preview, kaydet), Yardım modalı |
