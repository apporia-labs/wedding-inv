# 10 — Yönetim Paneli: Ayarlar Tab'ı

> Ayarlar tab'ının eksiksiz feature ve alan tanımı.
> Kaynak: bizevleniyoruz.net panel ekran görüntüleri (gerçek kullanıcı deneyimi).
> Kod veya mimari içermez — sadece ürün ve özellik tanımı.

---

## Genel Yapı

Ayarlar tab'ı tek bir sayfa olarak scroll edilir. Bölümler sırasıyla şu grupları içerir:

```
1. TASARIM SEÇ
2. Temel Bilgiler (gelin/damat adı, düğün tarihi)
3. DÜĞÜN SAATİ
4. Bilgi Kısımları (section görünürlüğü)
5. Davetiye Ayarları
   └─ RSVP AYARLARI
   └─ AÇILIŞ EFEKTİ
   └─ MONOGRAM AÇILIŞI
   └─ Müzik Seçimi
```

Sağ üstte: **HESAP AYARLARI** linki (hesap bilgilerini yönetir).

---

## 1. TASARIM SEÇ

### Kategori Sekmesi
Üç kategori arasında geçiş yapılır; seçim sonrası o kategoriye ait tasarımlar listelenir:

| Sekme | Açıklama |
|---|---|
| **Düğün** | Düğün davetiyesi tasarımları |
| **Kına Gecesi** | Kına gecesi davetiyesi tasarımları |
| **Save the Date** | Tarih duyurusu davetiyesi tasarımları |

### Tasarım Galerisi
- Kategoriye göre filtrelenen tasarımlar **yatay scroll edilebilir kart grid**'inde görünür.
- Her kart: Tasarımın küçük görseli + alt kısmında tasarım adı (örn: "Kır Bahçesi", "Atelier Indigo").
- Aktif tasarım vurgulanır (seçili kart belirgin).
- Uyarı metni: *"Aynı kategori içindeki tasarımlar arasında istediğiniz zaman geçiş yapabilirsiniz."*

> **Önemli:** Tasarım değişikliği aynı kategori içinde serbesttir. Farklı kategoriye geçiş yapılıp yapılamayacağı henüz netleştirilmedi; MD güncellenecek.

---

## 2. Temel Bilgiler

Tek bir kart içinde aşağıdaki alanlar yer alır:

| Alan | Tip | Kilitli mi? | Notlar |
|---|---|---|---|
| **Gelin adı** | Text input | ❌ Düzenlenebilir | Sadece ad (soyad değil) |
| **Damat adı** | Text input | ❌ Düzenlenebilir | Sadece ad |
| **Düğün tarihi** | Date (görüntüleme) | ✅ Kilitli | Input disabled; gri arka plan |

**Kilit uyarısı** (tarih alanının altında, bold kırmızı/turuncu metin):
> *"Link alındıktan sonra düğün tarihi değiştirilemez."*

---

## 3. DÜĞÜN SAATİ

Ayrı bir kart/grup olarak gösterilir.

| Alan | Tip | Açıklama |
|---|---|---|
| **Saati davetiyede göster** | Toggle | Kapalıysa saat davetiyede görünmez; girilen değer kayıtlı kalır |

> Toggle kapalıyken saat alanı gizlenir ama silinmez. Kullanıcı isterse tekrar açar.

---

## 4. Bilgi Kısımları (Section Görünürlüğü)

"**Bilgi kısımları**" başlıklı genişletilebilir accordion / grup içinde yer alır.

### Görünüm
Tüm section'lar **pill/badge** formatında listelenir. Her pill'in yanında göz ikonu (👁) bulunur.

- Göz ikonu **açık** → section davetiyede **görünür**
- Göz ikonu **kapalı (üstü çizili)** → section davetiyede **gizli**

### Section Listesi (Ekran görüntüsünden tespit edilenler)

| Section Adı | Varsayılan Görünürlük |
|---|---|
| PROGRAM AÇIKLAMALARI | Görünür |
| LOKASYON GÖRSELİ | Görünür |
| IBAN BİLGİSİ | Gizli |
| ULAŞIM & KONAKLAMA | Gizli |
| DRESS CODE | Gizli |
| MENÜ | Gizli |
| HİKAYEMİZ | Gizli |
| ÇOCUKLAR | Gizli |
| SIKÇA SORULAN SORULAR | Gizli |
| DÜĞÜN AKIŞI | Görünür |
| FOTOĞRAFLAR | Görünür |
| GERİ SAYIM | Görünür |
| AİLE BİLGİSİ | Görünür |
| İLETİŞİM | Görünür |
| ÜST YAZI | Görünür |
| ALT YAZI | Görünür |

> **Not:** Varsayılan görünürlükler ekran görüntüsündeki aktif duruma göre yazılmıştır; gerçek varsayılanlar tema/config'e göre farklılık gösterebilir.

---

## 5. Davetiye Ayarları

"**Davetiye ayarları**" başlıklı accordion grubu şu alt bölümleri içerir:

---

### 5a. RSVP AYARLARI

| Ayar | Tip | Açıklama |
|---|---|---|
| **RSVP formunu gizle** | Toggle | Davetiyede katılım formu hiç gösterilmez |
| **Davetli sayısı en fazla 2 olsun** | Toggle | RSVP formunda kişi sayısı 1-2 ile sınırlanır |
| **E-posta alanını gizle** | Toggle | RSVP formunda e-posta alanı gösterilmez |
| **Telefon numarası alanı ekle** | Toggle | RSVP formuna opsiyonel telefon alanı eklenir |
| **Alerji alanını gizle** | Toggle | RSVP formunda alerji ve diyet seçenekleri gösterilmez |

---

### 5b. AÇILIŞ EFEKTİ

| Ayar | Tip | Açıklama |
|---|---|---|
| **Mühür intro kullan** | Toggle | Davetiye açılışında wax-seal animasyonu gösterilir |
| **Zarf + Kapı açılışı** | Toggle | Envelope animasyonu sonrası kapı geçişi efekti |

> Bu iki efekt birbirinin alternatifi gibi görünmektedir. Aynı anda ikisi birden aktif edilip edilemeyeceği netleştirilmeli.

---

### 5c. MONOGRAM AÇILIŞI

Wax-seal / mühür animasyonu için çifte özel monogram oluşturulur.

**Durum (otomatik oluşturulamadığında):**

> *"Size uygun mühür bulamadık. Özel bir monogram için ekibimizle iletişime geçin."*

Altında: **"İletişime geç"** butonu (muhtemelen WhatsApp veya form açar).

> Eğer isim kombinasyonuna uyan hazır bir mühür varsa, burada önizlemesi gösterilir. Bu state ekran görüntüsünde mevcut değil; ileride eklenecek.

---

### 5d. Müzik Seçimi

"**Müzik seçimi**" başlıklı accordion/grup.

#### Seçili Parça Kartı
Seçilen müzik üstte büyük kart olarak görünür:
- Vinyl / plak ikonu (siyah daire)
- Parça adı ve sanatçı: `'Til the End of Time — Gamma Skies`

#### Mini Player
Seçili parçanın altında dinleme kontrolü:
- ▶ Play / ⏸ Pause butonu
- Zaman çubuğu (scrubber): `0:00 ●────────────── 3:05`
- Açıklama metni: *"Seçilen müzik intro ile beraber çalar."*

#### Playlist Listesi

Kategorize edilmiş şekilde listelenir. Ekran görüntüsünde görünen kategori:

**ENSTRÜMANTAL**
- Always With You — Augustine
- Guna — Martin Landh
- The Way — Asher Lee
- With You by My Side — Anna Landström
- **'Til the End of Time — Gamma Skies** ← Seçili (radio button dolu)
- The Big Aisle — John Runefelt
- Coyote Wedding — Martin Klem
- Winter Wedding — Ludvig Moulin
- Leave the Porch Light On — Cory Alstad *(kısmen görünür)*

> Başka müzik kategorileri de olabilir (örn: Türkçe, Pop). Ekran görüntüsünde sadece Enstrümantal bölümü görünmektedir.

#### Seçim Mekanizması
- Her parça bir radio button satırı olarak listelenir.
- Tıklanınca seçili parça güncellenir ve üstteki kart değişir.
- Seçim otomatik kaydedilir (ayrıca kaydet butonu gerekmez).
