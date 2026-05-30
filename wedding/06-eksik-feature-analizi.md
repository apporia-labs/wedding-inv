# 06 — Eksik Feature Analizi

> bizevleniyoruz.net incelemesi sonucunda 01-features.md'de bulunmayan veya
> yetersiz tanımlanmış feature'ların listesi. Bu dosya 01-features.md'nin eki niteliğindedir.

---

## 1. Tasarımlar Sayfası — Hover Video Preview (YENİ)

**Mevcut durum:** 01-features.md'de tema galerisi sadece "Grid, filtreleme, demo linkleri" olarak geçiyor.

**Eksik:** Masaüstünde kart hover'ında looplu kısa video preview.

**Nasıl çalışır:**
- Her tema kartında statik kapak görseli vardır.
- Masaüstünde kullanıcı kartta hover'ladığında görsel, 3–5 saniyelik looplu video clip'e geçer.
- Video sessizdir, sadece görseli hareket ettirir.
- Hover çıkınca tekrar statik görsele döner.
- Mobilde video preview yoktur — mobil veri tüketimini artırır, dokunmatik ekranda hover yok.

**Her tema için gerekli asset:** `[tema]-preview.mp4` (3–5 sn, sessiz, looplu, ~1–2 MB)

**Öncelik:** P1 (İlk release'te olmalı — dönüşüm için kritik)

---

## 2. Tema Kategorileri ve Filtreleme (GENİŞLETİLMİŞ)

**Mevcut durum:** 01-features.md'de sadece "Düğün & Nişan" ve "Lavender" teması var. Kategori sistemi tanımlanmamış.

**Eksik:**

### Tema Kategorileri
| Kategori | Açıklama |
|---|---|
| **Düğün & Nişan** | Tam özellikli davetiye temaları — Premium ve Exclusive |
| **Kına Gecesi** | Kına'ya özel renkler ve motifler (kırmızı, altın, çiçek) |
| **Save the Date** | Sadece tarih duyurusu temaları — Save the Date planına dahil |

**Filtreleme davranışı:**
- Tasarımlar sayfasında üstte 3 tab/pill buton
- Varsayılan: "Düğün & Nişan" seçili
- Kategori değişince grid içeriği değişir (sayfa yenilemesiz, anlık)
- Her tema yalnızca bir kategoriye aittir

**Temalar ve kategorileri:**

| Tema | Kategori | Plan |
|---|---|---|
| Timeless | Düğün & Nişan | Exclusive |
| Lavender | Düğün & Nişan | Premium |
| Mansion Lights | Düğün & Nişan | Exclusive |
| Magnolia | Düğün & Nişan | Exclusive |
| Modern | Düğün & Nişan | Premium |
| Dream | Düğün & Nişan | Premium |
| Botanical | Düğün & Nişan | Premium |
| Kır Bahçesi | Düğün & Nişan | Premium |
| Atelier Indigo | Düğün & Nişan | Premium |
| *(Kına temaları)* | Kına Gecesi | Premium |
| Wisteria | Save the Date | Save the Date |
| Slot Machine | Save the Date | Save the Date |
| Under Soft Lights | Save the Date | Save the Date |

**Tema kartında plan badge'i:**
- "Exclusive" badge'i Exclusive plan gerektiren temalarda gösterilir.
- Böylece kullanıcı tasarımlar sayfasında hangi planla hangi temayı alabileceğini anlar.

**Öncelik:** P0 (kategori altyapısı MVP'de şart)

---

## 3. Giriş Seremonileri (YENİ FEATURE)

**Mevcut durum:** 01-features.md'de sadece "Splash ekranı + Dokunun CTA" var. Farklı giriş tipleri tanımlanmamış.

**Eksik:** Her tema farklı bir "açılış seremonisi" sunabilir.

**Seremoni tipleri:**

| Tip | Açıklama | Plan |
|---|---|---|
| **Basit Splash** | Tam ekran görsel + pulse animasyonu, tıkla aç | Premium |
| **Zarf Açılışı** | Mühürlü zarfın fold animasyonuyla açılması | Premium |
| **Wax Seal (Mühür)** | Mum mühürünün kırılma animasyonu — video | Exclusive |
| **Slot Machine** | Rulo efektiyle isimlerin oturması | Exclusive (özel tema) |
| **Video Intro** | Kısa (3–5 sn) sinematik video açılışı | Exclusive |

**Kural:** Her tema sadece bir seremoni tipiyle gelir. Kullanıcı seremoni tipini seçemez — tema ile paketten gelir.

**Öncelik:**
- Basit Splash → P0
- Zarf Açılışı → P1
- Diğerleri → P2

---

## 4. Kişiselleştirilebilir Baş Harfler / Mühür (YENİ FEATURE)

**Mevcut durum:** 01-features.md'de hiç yok.

**Nasıl çalışır:**
- Çift panelden baş harflerini girer (örn. A & E).
- Bu harfler özel bir tipografi/monogram görseliyle davetiyeye işlenir.
- Giriş seremonisinde veya hero section'da kullanılabilir.
- Her temada farklı monogram stili (serif, script, oval çerçeveli vb.)

**Öncelik:** P2

---

## 5. Müzik Seçim Sistemi (GENİŞLETİLMİŞ)

**Mevcut durum:** 01-features.md'de sadece "Hazır playlist'ten seç" var (D6, Panel feature'ı olarak).

**Eksik:** Müzik seçim deneyimi ve liste detayı.

**Müzik lisansı:** Lisanslı koleksiyon — kullanıcı kendi müziğini yükleyemez (lisans riski).

**Seçim deneyimi:**
- Panelde "Müzik Seç" adımında küçük bir vinil plak görseli var.
- Her müzik kartı: müzik adı + süre + "Dinle" butonu (10–15 saniyelik preview çalar)
- "Seç" butonu ile o müzik davetiyeye atanır
- Müzik kategorileri: Romantik · Neşeli · Klasik · Modern · Caz

**Öncelik:** P1

---

## 6. Yorumlar Sayfası (YENİ SAYFA)

**Mevcut durum:** 01-features.md'de hiç yok. Marketing site feature listesinde yoktu.

**Eksik:**

| # | Feature | Öncelik | Notlar |
|---|---|---|---|
| Y1 | Yorumlar sayfası (/yorumlar) | P1 | Sosyal kanıt için kritik |
| Y2 | Anasayfada yorum seçmeleri | P1 | 3–5 yorum, sayfaya link |
| Y3 | Yorum kartı: isim (kısaltılmış), tarih, yıldız, metin, tema | P1 | |
| Y4 | Yorum yönetimi (admin) | P1 | Manuel ekleme, panelden |
| Y5 | Yıldız puanlama gösterimi (★★★★★) | P1 | |

**Yorum kartı neyi gösterir:**
- "Ayşe T." (soyad gizlenir — gizlilik)
- Kullandığı tema: "Timeless"
- Düğün ayı: "Mayıs 2026"
- Yorum metni (max 200 karakter)
- ★★★★★

---

## 7. Misafir Not Defteri (YENİ FEATURE — Exclusive)

**Mevcut durum:** 01-features.md'de hiç yok.

**Nasıl çalışır:**
- Exclusive plan davetiyelerinde RSVP formunun altında veya ayrı bir section olarak görünür.
- Misafir adını ve bir not/mesaj bırakabilir.
- Çift panelde bu notları okuyabilir.
- İsteğe bağlı: "Bu not davetiyede herkese görünür mü?" toggle (özel/genel)

**Öncelik:** P2 (Exclusive plan lansmanıyla beraber)

---

## 8. Misafir Fotoğraf Galerisi (YENİ FEATURE — Exclusive)

**Mevcut durum:** 01-features.md'de hiç yok.

**Nasıl çalışır:**
- Exclusive plan davetiyelerinde düğün günü aktif hale gelir (çift panelden açar).
- Misafirler davetiye linkine girip fotoğraf yükleyebilir.
- Fotoğraflar çiftin panelinde görünür (onay sistemi opsiyonel).
- Misafirler birbirinin yüklediği fotoğrafları görebilir (çift bu ayarı açarsa).

**Öncelik:** P2 (Exclusive plan lansmanıyla beraber)

---

## 9. WhatsApp Entegrasyonu (GENİŞLETİLMİŞ)

**Mevcut durum:** 01-features.md'de D10 olarak sadece "Kopyala / WhatsApp'a gönder" var.

**Eksik detaylar:**

- **Panel'de paylaş butonu:** WhatsApp deep link açar → mesaj hazır gelir:
  `"Düğün davetiyemiz hazır! 🎉 Ayrıntılar ve RSVP için: [link]"`
- **İletişim sayfasında:** WhatsApp'tan yaz butonu (işletme için) — bizevleniyoruz.net'te mevcut.
- **Demo CTA'sında:** "WhatsApp'ta paylaş" butonu yok — sadece link kopyalama yeterli.

**Öncelik:** P1

---

## 10. OG Meta Tag Detayları (GENİŞLETİLMİŞ)

**Mevcut durum:** 01-features.md'de A13.6 olarak sadece "OG meta tag'leri" var.

**Eksik detaylar:**

| Meta Tag | Değer | Kaynak |
|---|---|---|
| og:title | "Ayşegül & Emre'nin Düğününe Davetlisiniz" | InvitationConfig'den dinamik |
| og:description | "20 Eylül 2026 · İstanbul" | Tarih + şehir |
| og:image | Temaya özel OG kapak görseli (1200x630px) | Her tema için hazır görsel |
| og:type | website | Sabit |
| twitter:card | summary_large_image | Sabit |

**OG görseli:** Dinamik oluşturma (Next.js OG image API) veya tema bazlı statik görsel.
Dinamik: İsimleri ve tarihi görselin üzerine yazar → WhatsApp önizlemesinde çift ismi görünür.

**Öncelik:** P1

---

## Özet: 01-features.md'ye Eklenmesi Gereken Öncelikli Maddeler

| # | Feature | Öncelik |
|---|---|---|
| Tema kartı hover video preview | P1 |
| Tema kategorileri (Düğün/Kına/Save the Date) | P0 |
| Save the Date tema seti | P0 |
| Zarf açılışı giriş seremonisi | P1 |
| Yorumlar sayfası | P1 |
| Anasayfada yorum seçmeleri | P1 |
| WhatsApp paylaş deep link (panelden) | P1 |
| Dinamik OG image (Next.js API) | P1 |
| Misafir not defteri | P2 |
| Misafir fotoğraf galerisi | P2 |
| Baş harfler / monogram | P2 |
