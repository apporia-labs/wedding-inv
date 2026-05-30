# 03 — Sayfa Haritası & URL Yapısı

> Sitedeki tüm sayfalar, URL'leri, kimin gördüğü ve ne içerdikleri.
> Referans: bizevleniyoruz.net incelemesi + 00-product-brief.md

---

## Genel URL Yapısı

```
/                         → Marketing: Anasayfa
/tasarimlar               → Marketing: Tema galerisi
/nasil-calisir            → Marketing: Nasıl çalışır
/fiyatlar                 → Marketing: Paketler ve fiyatlar
/yorumlar                 → Marketing: Müşteri yorumları
/iletisim                 → Marketing: İletişim formu

/kayitol                  → Auth: Kayıt ol
/girisyap                 → Auth: Giriş yap

/panel                    → Dashboard: Ana panel (auth gerekli)
/panel/duzenle            → Dashboard: Davetiye içerik düzenleme
/panel/rsvp               → Dashboard: Katılım listesi
/panel/ayarlar            → Dashboard: Hesap ayarları

/demo/[tema]              → Davetiye: Demo (ücretsiz, herkese açık)
/[slug]                   → Davetiye: Gerçek davetiye (ödeme sonrası aktif)

/satin-al                 → Ödeme: Plan seçimi ve ödeme

/kullanim-sartlari        → Yasal
/gizlilik-politikasi      → Yasal
/kvkk-aydinlatma          → Yasal
/cerez-politikasi         → Yasal
/mesafeli-satis-sozlesmesi → Yasal
/iade-politikasi          → Yasal
```

---

## Marketing Sayfaları (Herkese açık)

### `/` — Anasayfa

**Amacı:** Ziyaretçiyi ikna et, demo'ya veya satın almaya yönlendir.

**Bölümler (yukarıdan aşağıya):**
1. Navbar
2. Hero — Büyük başlık, kısa açıklama, 2 CTA: "Deneyle" + "Tasarımlara Bak"
3. Tema galerisi — Öne çıkan temalar, her kart tıklanabilir → `/demo/[tema]`
4. Özellik blokları — Müzik seçimi, farklı giriş seremonileri, mühür, tasarım koleksiyonu (görsel + metin, dönüşümlü layout)
5. Sosyal kanıt — Müşteri yorumlarından seçmeler (Yorumlar sayfasına link)
6. Fiyatlandırma özeti — 3 plan, kısa, CTA'lı
7. Final CTA — "Davetiyeni oluştur" büyük bant
8. Footer

**Navbar linkleri:** Tasarımlar · Nasıl Çalışır · Fiyatlar · Yorumlar · Giriş Yap
**Mobil navbar:** Hamburger menü

---

### `/tasarimlar` — Tema Galerisi

**Amacı:** Tüm temaları sergile, misafire demo yaptır.

**Bölümler:**
1. Sayfa başlığı: "Tasarımlar"
2. Kategori filtresi: **Düğün & Nişan** / **Kına Gecesi** / **Save the Date**
3. Tema kartları grid (2 sütun mobil, 3 sütun masaüstü)
4. Footer

**Tema kartı anatomisi:**
- Statik: Tema kapak görseli + tema adı + "İncele" butonu
- Hover (masaüstü): Kart looplu kısa video'ya geçer (3–5 saniyelik preview clip)
- Tıklama: `/demo/[tema]` sayfasına gider
- "YENİ" badge: Yeni eklenen temalarda gösterilir

**Sıralama:** En yeni tema en üstte. Manuel sıralama (config'den).

---

### `/nasil-calisir` — Nasıl Çalışır

**Amacı:** Ürünü anlat, endişeleri gider.

**Bölümler:**
1. Sayfa başlığı
2. Adım adım akış — **4 adım**, numaralı, ikonlu:
   - 01 · Tasarımı seç
   - 02 · Bilgileri panelden ekle
   - 03 · Önizle ve onayla
   - 04 · Linki paylaş, katılımları takip et
3. SSS accordion — En çok sorulan 5–7 soru
4. Alt CTA — "Tasarımlara göz at" + "Fiyatları incele"
5. Footer

---

### `/fiyatlar` — Fiyatlandırma

**Amacı:** Planları karşılaştır, satın almaya yönlendir.

**3 Plan (detaylar 04-fiyatlandirma.md'de):**

| Plan | Fiyat | Hedef |
|---|---|---|
| Save the Date | 450₺ | Sadece tarih duyurusu yapacaklar |
| Premium | 699₺ | Tam davetiye isteyenler — en çok satan |
| Exclusive | 999₺ | Misafir notları + fotoğraf gibi ekstralar isteyenler |

**Sayfa yapısı:**
1. Başlık + "Ödeme gerektirmeden önce deneyin" alt başlık
2. Plan kartları (yan yana, Premium vurgulu)
3. Her plan altında o plana dahil tema küçük resimleri
4. Karşılaştırma tablosu (feature bazlı ✓ / ✗)
5. SSS — "İade var mı?", "Link ne kadar süre aktif?", "Sonradan değişiklik yapabilir miyim?" vb.
6. Footer

---

### `/yorumlar` — Müşteri Yorumları

**Amacı:** Sosyal kanıt. Endişeleri kır.

**Bölümler:**
1. Başlık
2. Yorum kartları grid — isim (kısaltılmış), tarih, yıldız, yorum metni, kullanılan tema
3. Yorum kartı fotoğraf içermez (gizlilik)
4. Footer

**Not:** Yorumlar manuel olarak yönetim panelinden eklenir (otomatik değil).

---

### `/iletisim` — İletişim

**Bölümler:**
1. Başlık + "En kısa sürede dönüş yapalım" alt başlık
2. İletişim bilgileri: E-posta, telefon, WhatsApp butonu
3. İletişim formu: Ad Soyad · E-posta · Konu · Mesaj · Gönder butonu
4. Footer

---

## Auth Sayfaları

### `/kayitol` — Kayıt Ol

- E-posta + şifre formu
- "Google ile devam et" seçeneği
- Giriş yap linki
- KVKK onay checkbox'ı
- Kayıt sonrası → `/panel`'e yönlendirme

### `/girisyap` — Giriş Yap

- E-posta + şifre formu
- "Google ile devam et"
- Kayıt ol linki
- Şifremi unuttum linki
- Giriş sonrası → `/panel`'e yönlendirme

---

## Demo Sayfaları

### `/demo/[tema]`

**Kimin gördüğü:** Herkes — ödeme gerekmez, login gerekmez.
**Ne içerir:** Sahte çift datası ile dolu tam temalı davetiye.
**Fark:** Sayfanın üstünde veya altında ince bir "Bu bir demo davetiyesidir — Kendi davetiyeni oluştur" banner'ı.
**Müzik:** Çalışır (tarayıcı autoplay kuralı gereği ilk tıklamada).
**RSVP formu:** Görünür ama submit çalışmaz, "Bu demo'dur" uyarısı verir.

**Mevcut temalar:**
- `/demo/timeless`
- `/demo/lavender`
- *(ileride eklenecekler)*

---

## Gerçek Davetiye Sayfası

### `/[slug]`

**Kimin gördüğü:** Misafirler (link paylaşılanlar).
**Ne içerir:** Çiftin girdiği gerçek data ile dolu davetiye.
**Slug formatı:** `isim1-ve-isim2` → örn. `aysegul-ve-emre`
**Koşul:** Sadece ödeme tamamlandıktan sonra aktif olur. Ödeme yapılmamışsa → "Bu davetiye henüz yayında değil" sayfası.
**Demo ile çakışma:** `demo` slug'ı rezerve — gerçek davetiye için kullanılamaz. Aynı şekilde: `panel`, `girisyap`, `kayitol`, `fiyatlar`, `tasarimlar`, `nasil-calisir`, `yorumlar`, `iletisim`, `satin-al` rezerve slug'lardır.

---

## Yönetim Paneli (Dashboard)

### `/panel` — Ana Panel

**Kimin gördüğü:** Giriş yapmış çiftler.

**Alt sayfalar:**

| URL | İçerik |
|---|---|
| `/panel` | Genel bakış: davetiye durumu, link, son RSVP'ler |
| `/panel/duzenle` | Bölüm bölüm içerik düzenleme formu |
| `/panel/rsvp` | Katılım listesi tablosu + export |
| `/panel/ayarlar` | Hesap bilgileri, şifre, davetiye slug değiştirme |

---

## Ödeme Sayfası

### `/satin-al`

**Akış:**
1. Plan seç (Save the Date / Premium / Exclusive)
2. Ödeme bilgileri (iyzico veya Stripe)
3. Ödeme onayı → hesap oluştur (veya mevcut hesaba bağla)
4. `/panel`'e yönlendir

**Not:** Ödeme öncesi hesap zorunlu değil. Ödeme sonrasında hesap oluşturulabilir.

---

## Yasal Sayfalar

Tümü aynı layout: basit metin sayfası, navbar + footer.

| URL | İçerik |
|---|---|
| `/kullanim-sartlari` | Kullanım şartları |
| `/gizlilik-politikasi` | Gizlilik politikası |
| `/kvkk-aydinlatma` | KVKK aydınlatma metni |
| `/cerez-politikasi` | Çerez politikası |
| `/mesafeli-satis-sozlesmesi` | Mesafeli satış sözleşmesi |
| `/iade-politikasi` | İade ve iptal politikası |

---

## Navigasyon Yapısı

### Navbar (Marketing + Auth sayfaları)
```
Sol:  Logo
Orta: Tasarımlar · Nasıl Çalışır · Fiyatlar · Yorumlar
Sağ:  Giriş Yap (ghost buton) · Dene (accent buton)
```

### Navbar (Davetiye ekranı)
- Yok. Davetiye sayfasında navbar olmaz.
- Sadece köşede müzik kontrol butonu bulunur.

### Footer (Marketing sayfaları)
```
Sol:  Logo + "Dijital Davetiye Stüdyosu" + sosyal medya ikonları
Orta: Linkler (Tasarımlar, Nasıl Çalışır, Fiyatlar, Yorumlar, İletişim)
Sağ:  Yasal linkler
Alt:  "© 2026 [Marka Adı]. Tüm hakları saklıdır. · Made with love"
```

### Footer (Davetiye sayfası)
```
Sadece: Çiftin isimleri · Tarih · "Made with love · [Platform adı]"
```
