# 09 — Yönetim Paneli: Genel Yapı & Tab'lar

> Satın alma sonrası çiftin kullandığı yönetim panelinin eksiksiz feature tanımı.
> Kaynak: bizevleniyoruz.net panel ekran görüntüleri (gerçek kullanıcı deneyimi).
> Kod veya mimari içermez — sadece ürün ve özellik tanımı.

---

## ⚠️ Önceki MD'lerdeki Düzeltmeler

**05-ux-akislari.md'de hatalı yazılmıştı:**
- ❌ "Slug değiştirilebilir ama eski link geçersiz olur"
- ✅ **Slug hiç değiştirilemez.** Link alındıktan sonra sonsuza kadar sabittir.

- ❌ "Düğün tarihi panelden güncellenebilir"
- ✅ **Düğün tarihi değiştirilemez.** Link alındıktan sonra kilitlenir. Panel uyarısı: *"Link alındıktan sonra düğün tarihi değiştirilemez."*

**Davetiye URL formatı:**
- ❌ `sitead.com/[slug]`
- ✅ `davetiye.[marka].net/s/[slug]` → Davetiye ekranı ayrı bir subdomain üzerinde çalışır.

---

## Panel Genel Mimarisi

### Üst Bar (Her tab'da sabit)
```
[ Yardım ]  [ Önizle ]  [ Linkte aç ]  [ Yeni ]
```

| Buton | Ne yapar |
|---|---|
| **Yardım** | "Nasıl kullanılır?" modalını açar |
| **Önizle** | Panelin içinde davetiyenin canlı önizlemesini gösterir |
| **Linkte aç** | Davetiyeyi yeni sekmede `davetiye.[marka].net/s/[slug]` adresinde açar |
| **Yeni** | Yeni bir davetiye oluşturma akışını başlatır (ek satın alma gerektirebilir) |

### Tab Navigasyonu (4 tab)
```
✉ Davetiyem  |  👥 Misafirler  |  ⚙ Ayarlar  |  🔗 Linkler
```

---

## Tab 1 — Davetiyem

**Amaç:** Davetiye içeriğini düzenlemek.

### Gerçek Zamanlı Düzenleme Sistemi
Panelin en kritik özelliği: **"Yapılan her değişiklik tam zamanlı linkinize yansır."**

Çift panelde herhangi bir değişiklik yaptığında davetiye linki anında güncellenir. Ayrıca kaydet/yayınla butonu gerekmez — her şey otomatik senkronize olur.

### Canlı Önizleme Editörü
Davetiyem tab'ı iki kısımdan oluşur:

**1. Canlı önizleme (scrollable):**
- Gerçek davetiyenin birebir görünümü panel içinde gösterilir.
- Telefon çerçevesi içinde, scroll edilebilir.
- Önizleme üzerindeki her düzenlenebilir section etiketlidir:
  - Örn: `ÜST YAZI`, `AİLE BİLGİSİ`, `GERİ SAYIM`, `FOTOĞRAFLAR`
- Bu etiketlere tıklamak o section'ın düzenleme formunu açar.

**2. Section düzenleme formu:**
- Etiketine tıklanan section'ın alanları form olarak açılır.
- Form kaydedildiğinde önizleme ve canlı link anında güncellenir.

### Düzenlenebilir Section'lar (Davetiyem tab'ından erişilenler)
Panel görseline göre görünen etiketler:
- ÜST YAZI (hero üstündeki karşılama cümlesi)
- AİLE BİLGİSİ (gelin ve damat ailelerinin isimleri)
- GERİ SAYIM (geri sayım section'ı)
- *(diğer section'lar scroll edilince görünür)*

---

## Tab 2 — Misafirler

**Amaç:** RSVP takibi, misafir listesi yönetimi, link paylaşımı.

### Davetiye Linki Hızlı Erişim
Tab'ın en üstünde:
```
[ https://davetiye.[marka].net/s/[slug] ]  [ Paylaş ]  [ Kopyala ]
```
- **Paylaş:** Native share sheet açar (WhatsApp, mesajlaşma vb.)
- **Kopyala:** Linki panoya kopyalar

### Katılım İstatistikleri
İki büyük kart, yan yana:

| Kart | Renk | İçerik |
|---|---|---|
| Katılacak | Yeşil (✓) | Sayı + "KATILACAK" etiketi + ℹ detay butonu |
| Reddedildi | Pembe (✗) | Sayı + "REDDEDİLDİ" etiketi + ℹ detay butonu |

- ℹ butonuna basınca o kategorideki misafirlerin özet listesi açılır.

### Misafir Listesi

**Başlık alanı:**
```
Misafir listesi  [N kişi]    [Excel'e aktar]  [Sil]  [Misafir ekle]
```

**Arama:**
- "İsimle ara..." search input

**Filtreler (pill/tab):**
- Tümü · Katılacak · Beklemede · Reddetti

**Misafir satırı:**
- Durum ikonu (✓ yeşil / ✗ kırmızı / saat sarı)
- Misafir adı
- ▼ dropdown (durum değiştirme)
- Sağda chevron/expand butonu (detay açar)

### Misafir Detay (Expand edilince)
Bir misafirin satırı genişletilince:
- Kişi sayısı
- Telefon (varsa)
- E-posta (varsa)
- Not / mesaj
- Alerji / beslenme tercihleri
- Yanıt tarihi

### Manuel Misafir Ekleme
"Misafir ekle" butonu ile çift, RSVP formu doldurmadan misafir ekleyebilir:
- Ad soyad
- Durum (Katılacak / Beklemede / Reddetti)
- Bu özellik davet listesini önceden hazırlayıp sonra takip etmek için kullanılır.

### Excel'e Aktar
Tüm misafir listesini Excel formatında (.xlsx) indirir.
**Kolonlar:** Ad Soyad · Durum · Kişi Sayısı · Telefon · E-posta · Not · Alerji · Yanıt Tarihi

### Misafir Listesi Durumları
| Durum | Anlamı |
|---|---|
| **Katılacak** | RSVP'de "Evet" seçti veya çift manuel "Katılacak" ekledi |
| **Beklemede** | Manuel eklendi ama henüz yanıt yok; veya RSVP formu açık bırakıldı |
| **Reddetti** | RSVP'de "Hayır" seçti veya çift manuel reddedildi olarak işaretledi |

---

## Tab 3 — Ayarlar

*(Detayları 10-panel-ayarlar.md dosyasında)*

Panel görseline göre Ayarlar tab'ı şu bölümleri içerir:
- Tasarım seç
- Temel bilgiler (gelin/damat adı, tarih — tarih kilitli)
- Düğün saati
- Bilgi kısımları (section görünürlüğü)
- Davetiye ayarları (RSVP, açılış efekti, monogram, müzik)

---

## Tab 4 — Linkler

**Amaç:** WhatsApp paylaşım önizlemesini (OG meta) özelleştirmek ve davetiye linkini yönetmek.

### WhatsApp Önizlemesi (OG Preview)
Sayfanın üstünde gerçek zamanlı WhatsApp mesaj önizlemesi gösterilir:
- Görsel (OG image)
- Başlık (bold)
- Açıklama (gri metin)
- Site adresi (link rengi)

Bu önizleme, kullanıcının düzenlemelerine göre anında güncellenir.

### Düzenlenebilir Alanlar

| Alan | Açıklama | Kilitli mi? |
|---|---|---|
| **Link adresi** | `[slug]` kısmı — değiştirilemez | ✅ Kilitli |
| **Başlık** | WhatsApp'ta gösterilecek başlık | ❌ Düzenlenebilir |
| **Açıklama** | WhatsApp'ta gösterilecek kısa açıklama | ❌ Düzenlenebilir |
| **Görsel** | OG image — "Görsel yükle" ile özel görsel | ❌ Düzenlenebilir |

**Başlık örneği:** `İrem & Kaan Düğün Davetiyesi 27.06.2026`
**Açıklama örneği:** `Düğünümüze davetlisiniz! Bu mutlu günümüzde sizleri aramızda görmekten mutluluk duyarız.`

**Kaydet** butonu ile değişiklikler kaydedilir.

### WhatsApp Linki
```
[ https://davetiye.[marka].net/s/[slug] ]  [ Kopyala ]
```
Tek tıkla kopyalanabilir.

---

## Yardım Modalı

**"Nasıl kullanılır?"** butonu bir modal açar.

Modal içinde accordion (aç/kapat) yapısında yardım konuları:
- Bilgi bloklarını ekleme ve çıkarma
- Metin düzenleme
- Fotoğraf yükleme
- Müzik ekleme
- Paylaşım linki alma
- Misafir yönetimi

Modalın altında büyük yeşil buton:
**"WhatsApp'tan ulaşın"** — destek hattına direkt bağlanır.

---

## Önemli Kilitli Alanlar (Değiştirilemezler)

| Alan | Neden kilitli? |
|---|---|
| **Slug / Link adresi** | Paylaşılan link geçersiz hale gelmesin diye. Bir kez oluşturulur, ömür boyu değişmez. |
| **Düğün tarihi** | Geri sayım ve RSVP son tarih hesaplamaları bu tarihe bağlı. Değişirse tutarsızlık oluşur. |

**Tasarım kararı:** Bu kısıtlamalar kullanıcıya açıkça gösterilir. Slug alanı "Link adresi (değiştirilemez)" etiketiyle, tarih alanı "Link alındıktan sonra düğün tarihi değiştirilemez." uyarısıyla birlikte gösterilir.
