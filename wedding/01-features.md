# 01 — Feature Listesi

> Üründeki tüm feature'lar, hangi parçaya ait oldukları ve öncelikleriyle birlikte.
> P0 = MVP zorunlu / P1 = İlk release'te olmalı / P2 = Sonraki versiyon

---

## A. Davetiye Ekranı (Guest-facing)

Misafirlerin gördüğü public sayfa. `/[slug]` veya `/demo/[tema]` altında çalışır.

### A1. Intro / Splash Ekranı
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| A1.1 | Tam ekran kapak görseli | P0 | Temaya özel PNG/JPG |
| A1.2 | "Dokunun" CTA animasyonu | P0 | Pulse veya fade animasyonu |
| A1.3 | Tıkla → müzik başlar | P0 | Tarayıcı autoplay kısıtı bu yüzden zorunlu |
| A1.4 | Tıkla → splash kaybolur, hero açılır | P0 | Fade-out geçiş |
| A1.5 | Video intro seçeneği | P2 | Wax seal videosu gibi (Lavender'daki) |

### A2. Hero Section
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| A2.1 | Gelin & Damat isimleri | P0 | Büyük, serif başlık |
| A2.2 | Aile bilgisi (opsiyonel) | P1 | "Nilüfer & Coşkun Aydın • Sevinç & Kerem Polat" |
| A2.3 | Tarih & Saat | P0 | "20 Eylül 2026 • 19:00" |
| A2.4 | Karşılama mesajı (opsiyonel) | P1 | Kısa bir davet cümlesi |
| A2.5 | Dress code bilgisi (opsiyonel) | P1 | "Dress Code: Mavi" |
| A2.6 | Hero ornament görseli | P0 | Temaya özel süslü çerçeve/dekorasyon |

### A3. Geri Sayım (Countdown)
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| A3.1 | Canlı geri sayım | P0 | Gün / Saat / Dakika / Saniye |
| A3.2 | Saniyede bir güncelleme | P0 | `setInterval` 1000ms |
| A3.3 | Süre dolunca farklı mesaj | P1 | "Bugün büyük gün!" |
| A3.4 | Dekoratif ornament | P1 | Temaya özel SVG/PNG |

### A4. Hikayemiz (Story)
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| A4.1 | Sonsuz döngü fotoğraf carousel | P0 | Pure CSS scroll animasyonu |
| A4.2 | Hover'da carousel durur | P2 | Kullanıcı fotoğrafa bakabilsin |
| A4.3 | Kronolojik timeline | P1 | Yıl + başlık + metin |
| A4.4 | Timeline opsiyonel | P1 | Config'de kapatılabilir |
| A4.5 | Section intro metni | P1 | "Birlikte başladığımız hikaye..." |

### A5. Mekan (Venue)
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| A5.1 | Mekan adı & adresi | P0 | |
| A5.2 | Google Maps embed | P0 | iframe |
| A5.3 | Yol tarifi butonu | P0 | Google/Apple Maps deep link |
| A5.4 | Takvime ekle | P1 | Google Calendar deep link + .ics dosyası |
| A5.5 | Mekan fotoğrafı (opsiyonel) | P1 | Bazı temalar gösteriyor |
| A5.6 | Saat aralığı (opsiyonel) | P1 | "17:00 - 01:00" |

### A6. Program Akışı
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| A6.1 | Saat + başlık + açıklama listesi | P0 | |
| A6.2 | Temaya özel ikonlar | P0 | SVG ikon set |
| A6.3 | Dinamik ikon eşleştirme | P1 | "ceremony" → ceremony.svg |

### A7. Menü
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| A7.1 | Kategori başlıklı yemek listesi | P1 | Başlangıç / Ana / Tatlı |
| A7.2 | Section tümüyle opsiyonel | P0 | Config'de kapatılabilir |

### A8. Hediye / IBAN
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| A8.1 | Banka + hesap sahibi + IBAN gösterimi | P1 | |
| A8.2 | IBAN kopyala butonu | P1 | Clipboard API |
| A8.3 | "Gizle / Göster" toggle | P1 | Lavender'daki gibi |
| A8.4 | Section tümüyle opsiyonel | P0 | |

### A9. RSVP Formu
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| A9.1 | Ad soyad alanı | P0 | |
| A9.2 | Katılım durumu (Evet/Hayır) | P0 | Radio veya toggle |
| A9.3 | Kişi sayısı | P0 | Sayı input |
| A9.4 | Not / mesaj alanı | P1 | Opsiyonel textarea |
| A9.5 | Telefon alanı (opsiyonel) | P1 | |
| A9.6 | E-posta alanı (opsiyonel) | P1 | |
| A9.7 | Alerji seçenekleri | P1 | Glutensiz, Laktozsuz, Vejetaryen, Vegan, Fındık, Deniz Ürünleri, Diğer |
| A9.8 | Son yanıt tarihi gösterimi | P1 | "En geç iki hafta öncesine kadar" |
| A9.9 | Form validasyonu | P0 | Zod schema |
| A9.10 | Başarı mesajı | P0 | Submit sonrası |
| A9.11 | Section tümüyle opsiyonel | P0 | |

### A10. SSS (FAQ)
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| A10.1 | Accordion (aç/kapat) | P1 | |
| A10.2 | Tema bazlı varsayılan sorular | P2 | Her tema kendi SSS template'i ile gelir |
| A10.3 | Section opsiyonel | P0 | |

### A11. İletişim
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| A11.1 | Gelin & Damat telefon numaraları | P1 | |
| A11.2 | Tıklanabilir tel link | P1 | `tel:` protokolü |
| A11.3 | Section opsiyonel | P0 | |

### A12. Footer
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| A12.1 | İsimler & tarih | P0 | |
| A12.2 | "Made with love" + platform linki | P0 | |

### A13. Genel Davetiye Özellikleri
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| A13.1 | Arka plan müziği (loop) | P0 | Hidden `<audio>` |
| A13.2 | Müzik durdur/başlat butonu | P1 | Köşede küçük buton |
| A13.3 | Section sırası config'den gelir | P0 | `sections: [...]` dizisi |
| A13.4 | Section'lar opsiyonel açılıp kapanabilir | P0 | Config'de boolean veya listeden çıkarma |
| A13.5 | Section geçişlerinde divider görseli | P0 | Temaya özel SVG/PNG |
| A13.6 | OG meta tag'leri | P1 | WhatsApp paylaşımında güzel önizleme |
| A13.7 | Mobil responsive | P0 | Mobile-first tasarım |
| A13.8 | Türkçe metin içeriği | P0 | Tüm UI metni Türkçe |

---

## B. Tema Sistemi

### B1. Tema Altyapısı
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| B1.1 | CSS custom properties ile tema sistemi | P0 | Renk, font, spacing |
| B1.2 | Tema config dosyası (ThemeConfig) | P0 | TS tipi tanımlı |
| B1.3 | Tema asset envanteri (divider, ikon, ornament) | P0 | Her temada zorunlu set |
| B1.4 | Tema registry (tüm temalar listesi) | P0 | `themes/index.ts` |
| B1.5 | Google Fonts entegrasyonu | P0 | Tema config'den font import |

### B2. İlk Temalar
| # | Tema | Öncelik | Karakter |
|---|---|---|---|
| B2.1 | **Timeless** | P0 | Zarif, krem, botanik, serif — ilk kodlanacak |
| B2.2 | **Lavender** | P1 | Minimalist, lavanta, modern |
| B2.3 | 3. tema | P2 | Boho, modern veya dark — sonra kararlaştırılır |

---

## C. Anasayfa (Marketing Site)

### C1. Sayfa Yapısı
| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| C1.1 | Navbar (logo, linkler, CTA) | P0 | Sticky, blur efektli |
| C1.2 | Hero section | P0 | Başlık, açıklama, 2 CTA, görsel |
| C1.3 | Tema galerisi | P0 | Grid, filtreleme, demo linkleri |
| C1.4 | Özellikler bölümü | P1 | Zebra layout, görsel + metin |
| C1.5 | Sosyal kanıt / yorumlar | P1 | |
| C1.6 | Fiyatlar bölümü | P0 | Ücretsiz + Tam Erişim |
| C1.7 | Final CTA | P0 | |
| C1.8 | Footer | P0 | Linkler, sosyal medya, yasal |

### C2. Diğer Sayfalar
| # | Sayfa | Öncelik | Notlar |
|---|---|---|---|
| C2.1 | `/tasarimlar` | P1 | Tüm temalar, filtreli galeri |
| C2.2 | `/nasil-calisir` | P1 | Adım adım açıklama |
| C2.3 | `/iletisim` | P1 | |
| C2.4 | Yasal sayfalar (KVKK, Gizlilik vb.) | P2 | |

---

## D. Yönetim Paneli (Dashboard)

*Üçüncü aşama — şimdilik detay yok, sadece scope belirlendi.*

| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| D1 | Kayıt / Giriş (Supabase Auth) | P0 | E-posta veya Google |
| D2 | Davetiye oluşturma sihirbazı | P0 | Step-by-step form |
| D3 | Tema seçimi | P0 | Canlı önizleme ile |
| D4 | İçerik düzenleme | P0 | Her section için ayrı form |
| D5 | Fotoğraf yükleme | P0 | Supabase Storage |
| D6 | Müzik seçimi | P1 | Hazır playlist'ten seç |
| D7 | Section açma / kapama | P0 | Toggle per section |
| D8 | RSVP listesi görüntüleme | P0 | Tablo: isim, katılım, kişi sayısı |
| D9 | RSVP export (CSV) | P1 | |
| D10 | Davetiye URL paylaşma | P0 | Kopyala / WhatsApp'a gönder |
| D11 | Ödeme entegrasyonu | P0 | iyzico veya Stripe |
| D12 | Davetiye preview (canlı) | P1 | Panel içinde iframe önizleme |

---

## Öncelik Özeti

```
MVP (P0) → Çalışan davetiye ekranı + Timeless tema + Demo sayfası

İlk Release (P1) → Anasayfa + İkinci tema + RSVP backend + OG meta

Sonraki Versiyon (P2) → Dashboard + Ödeme + Daha fazla tema
```
