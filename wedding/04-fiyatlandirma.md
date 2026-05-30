# 04 — Fiyatlandırma & Planlar

> 00-product-brief.md'deki 2 planlı model, bizevleniyoruz.net analizi sonrasında revize edilmiştir.
> Bu dosya güncel ve bağlayıcı fiyatlandırma kararlarını içerir.

---

## Karar: 3 Plana Geçiş

**Önceki model (brief'teki):** Ücretsiz Deneme + Tam Erişim (699₺)
**Yeni model:** Save the Date + Premium + Exclusive

**Gerekçe:**
- Save the Date ayrı bir müşteri segmenti — sadece tarih duyurusu yapmak isteyenler için düşük giriş fiyatı.
- Exclusive plan premium müşterilere ekstra değer sunar, ortalama geliri artırır.
- "Ücretsiz deneme" ayrı bir plan değil, tüm planların satın alma öncesi demo'su zaten ücretsiz — bu fark anlatılmalı.

---

## Planlar

### Plan 1 — Save the Date
**Fiyat:** 450₺ (tek seferlik, ömür boyu erişim)
**Hedef kitle:** Düğün tarihi belirlendi ama davetiye hazır değil, misafirlere önceden haber vermek isteyenler.

**Özellikler:**
- Paylaşılabilir link
- Save the Date kategorisindeki temalara erişim (özel tasarım seti)
- Tarih, saat, şehir bilgisi
- "Takvime ekle" butonu
- Tüm cihazlara uyumluluk
- Ömür boyu link erişimi

**Özellikler YOK:**
- Fotoğraf yükleme yok
- Kişisel bilgi (aile adları vb.) yok
- RSVP formu yok
- Müzik yok
- Mekan, program, hikaye section'ları yok

**Save the Date teması ne gösterir:**
- Büyük tarih (ay + gün + yıl)
- "Tarihini ayır" veya "Save the Date" yazısı
- Şehir adı
- Baş harfler veya isimler (opsiyonel)
- Takvime ekle butonu

---

### Plan 2 — Premium ⭐ En Popüler
**Fiyat:** 699₺ (tek seferlik, ömür boyu erişim)
**Hedef kitle:** Tam özellikli, animasyonlu, müzikli davetiye isteyen çiftler. Ürünün ana segmenti.

**Özellikler:**
- Paylaşılabilir link
- Premium kategorisindeki tüm temalara erişim (Timeless, Lavender vb.)
- Tüm davetiye section'ları (Hero, Geri Sayım, Hikaye, Mekan, Program, RSVP...)
- Fotoğraf carousel yükleme
- Müzik seçimi (hazır listeden)
- Giriş seremonisi (zarf açılışı, splash ekranı vb.)
- RSVP formu + katılım takip paneli
- Tüm cihazlara uyumluluk
- Ömür boyu link erişimi

**Özellikler YOK:**
- Misafir notları yok
- Misafir fotoğraf yükleme yok
- Exclusive temalara erişim yok

---

### Plan 3 — Exclusive
**Fiyat:** 999₺ (tek seferlik, ömür boyu erişim)
**Hedef kitle:** Her detayı özel olsun isteyen, teknoloji meraklı, premium çiftler.

**Premium'un tüm özellikleri +**
- Exclusive temalara erişim (Timeless, Mansion Lights, Magnolia — daha emek yoğun tasarımlar)
- **Misafir not defteri:** Misafirler davetiye üzerinden çifte özel mesaj/not bırakabilir
- **Misafir fotoğraf galerisi:** Düğün günü misafirler fotoğraf yükler, çift panelden görür
- Özel etkileşimli davetiye elementleri (tema bazlı — örn. wax seal animasyonu, slot machine intro)

---

## Karşılaştırma Tablosu

| Özellik | Save the Date | Premium | Exclusive |
|---|:---:|:---:|:---:|
| Paylaşılabilir link | ✓ | ✓ | ✓ |
| Ömür boyu link erişimi | ✓ | ✓ | ✓ |
| Tüm cihazlara uyumluluk | ✓ | ✓ | ✓ |
| Takvime ekle | ✓ | ✓ | ✓ |
| Tam davetiye section'ları | ✗ | ✓ | ✓ |
| Fotoğraf carousel | ✗ | ✓ | ✓ |
| Müzik seçimi | ✗ | ✓ | ✓ |
| Giriş seremonisi (zarf vb.) | ✗ | ✓ | ✓ |
| RSVP + Katılım takibi | ✗ | ✓ | ✓ |
| Exclusive temalar | ✗ | ✗ | ✓ |
| Misafir not defteri | ✗ | ✗ | ✓ |
| Misafir fotoğraf galerisi | ✗ | ✗ | ✓ |

---

## Demo / Ücretsiz Deneme Modeli

"Ücretsiz deneme" ayrı bir plan değil — tüm planların demo'su herkes tarafından `/demo/[tema]` üzerinden deneyimlenebilir.

**Demo'da ne çalışır:**
- Tüm görsel ve animasyonlar çalışır
- Müzik çalışır (splash'e tıklanınca)
- Geri sayım, carousel, harita çalışır

**Demo'da ne çalışmaz:**
- RSVP formu submit edilemez → "Bu bir demo davetiyesidir" uyarısı
- Misafir notu bırakılamaz
- Misafir fotoğraf yüklenemez

**Demo'dan satın almaya akış:**
- Demo sayfasının altında sabit bir CTA bar: "Bu tasarımı beğendin mi? Kendi davetiyeni oluştur →"
- Tıklama → `/fiyatlar` sayfasına gider ve o tema vurgulu gösterilir

---

## Ödeme Akışı

```
Kullanıcı "Paketini Seç" butonuna basar
  → /satin-al?paket=[save-the-date|premium|exclusive]
  → Plan gösterilir, "Devam" butonu
  → Ödeme formu (iyzico)
  → Ödeme onayı
  → Hesap var mı?
      Evet → /panel'e yönlendir
      Hayır → Hızlı kayıt (e-posta + şifre) → /panel
  → Panel açılır, davetiye oluşturma sihirbazı başlar
```

---

## Önemli Kararlar & Gerekçeler

**"Ömür boyu erişim" vurgusu önemli:**
- Abonelik olmadığını net vurgula. Rakipler abonelik istiyor, bu bir satış avantajı.
- Her plan kartında "Tek seferlik · Ömür boyu erişim" yazılmalı.

**"Sınırlı süreli teklif" mekanizması:**
- Premium plan için zaman zaman indirim gösterilebilir (1650₺ → 699₺ gibi).
- Bu karar pazarlama tarafında alınır, sayfada dinamik olarak yönetilir.

**Plan isimlerini Türkçeleştirme:**
- "Save the Date" İngilizce kalabilir — sektörde bu terim yaygın, Türk kullanıcılar tanıyor.
- "Exclusive" yerine "Özel" de düşünülebilir ama marka hissi için Exclusive tercih edilir.
