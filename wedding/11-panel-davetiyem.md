# 11 — Yönetim Paneli: Davetiyem Tab'ı

> Davetiyem tab'ının canlı önizleme editörü ve section düzenleme sistemi.
> Kaynak: bizevleniyoruz.net panel ekran görüntüleri (gerçek kullanıcı deneyimi).
> Kod veya mimari içermez — sadece ürün ve özellik tanımı.

---

## Genel Konsept

Davetiyem tab'ı, panelin kalbi. Çift burada davetiye içeriğini doğrudan önizleme üzerinden düzenler.

**Temel prensip:** Her değişiklik anında davetiye linkine yansır. Ayrıca kaydet butonu yoktur.

**Bilgilendirme banner'ı** (tab'ın hemen üstünde, sabit):
> 🔴 *"Yapılan her değişiklik tam zamanlı linkinize yansır"*

---

## Arayüz Bileşenleri

### 1. Canlı Önizleme Alanı

Davetiyenin **birebir görünümü** panel içine gömülü şekilde gösterilir.

**Teknik özellikler:**
- Telefon çerçevesi olmadan, tam genişlik (ya da yaklaşık genişlik) responsive görünüm
- Dikey scroll edilebilir — misafirin göreceği sayfanın tamamına erişilebilir
- Gerçek davetiye görseli, fontları, renkleri ve animasyonları panel içinde render edilir

**Etiket sistemi:**
- Düzenlenebilir her section, önizleme üzerinde **küçük bir etiket/badge** ile işaretlenmiştir
- Etiket, section adını gösterir (örn: `ÜST YAZI`, `AİLE BİLGİSİ`, `GERİ SAYIM`, `FOTOĞRAFLAR`)
- Etikete tıklamak → o section'a ait düzenleme formunu açar

**Etiket konumları** (ekran görüntüsünde görünenler):
| Etiket | Konumu | Açıklama |
|---|---|---|
| `ÜST YAZI` | Hero görselin ortası, isimler üstünde | Karşılama cümlesi |
| `AİLE BİLGİSİ` | İsimler altı, aile isimleri bölgesi | Anne/baba isimleri |
| `GERİ SAYIM` | Sayım bölümü başlığının üstünde | Geri sayım section'ı |

> Sayfayı aşağı scroll ettikçe diğer section etiketleri de görünür hale gelir.

---

### 2. Section Düzenleme Formu

Bir section etiketine tıklanınca ilgili form açılır.

**Davranış:**
- Form açılınca önizleme yanında (veya altında — layout'a göre) görünür
- Form alanları dolduruldukça önizleme gerçek zamanlı güncellenir
- Değişiklikler otomatik kaydedilir

---

## Section'ların İçerikleri

### ÜST YAZI (Hero Üstü Karşılama)

| Alan | Tip | Örnek |
|---|---|---|
| Karşılama cümlesi | Textarea | "MUTLULUĞUMUZU PAYLAŞMAYA DAVETLİSİNİZ." |

> Davetiyede isimler üstünde büyük harf, seyrek aralıklı (letter-spacing) şekilde görünür.

---

### AİLE BİLGİSİ

| Alan | Tip | Örnek |
|---|---|---|
| Gelin anne adı | Text input | AYŞE ÖKSÜZOĞLU |
| Gelin baba adı | Text input | AHMET ÖKSÜZOĞLU |
| Damat anne adı | Text input | AYŞEGÜL TARHAN |
| Damat baba adı | Text input | ENGİN ÖZTÜRK |

> Davetiyede iki sütun halinde, gelin ailesi solda damat ailesi sağda gösterilir.

---

### GERİ SAYIM

| Alan | Tip | Açıklama |
|---|---|---|
| Düğün tarihi | (Kilitli — Ayarlar'dan geliyor) | Geri sayım baz tarihi |
| Başlık metni (opsiyonel) | Text input | "Geri Sayım" veya özel başlık |

> Gerçek zamanlı olarak Gün / Saat / Dakika / Saniye hesaplanır.

---

### FOTOĞRAFLAR

| Alan | Tip | Açıklama |
|---|---|---|
| Fotoğraf yükleme | Multi-file upload | Carousel için fotoğraflar |
| Fotoğraf sıralaması | Drag & drop | Sıra değiştirme (muhtemelen) |

---

## Önizleme'deki Davetiye Yapısı (Ekran Görüntüsüne Göre)

"Kır Bahçesi" temasındaki İrem & Kaan davetiyesi için görünen layout:

```
[ Hero Görseli — Bahçe, ağaçlar, çiçekler ]
    ─────────────────────────────────────
    MUTLULUĞUMUZU PAYLAŞMAYA           ← ÜST YAZI etiketi
    DAVETLİSİNİZ.
    
    İrem & Kaan                        ← Büyük el yazısı font
    
    AYŞE ÖKSÜZOĞLU   AYŞEGÜL TARHAN   ← AİLE BİLGİSİ etiketi
    AHMET ÖKSÜZOĞLU  ENGİN ÖZTÜRK
    
    27 Haziran 2026
    
    ∨ (aşağı scroll oku)
─────────────────────────────────────
    GERİ SAYIM                        ← GERİ SAYIM etiketi
    [ Geri Sayım — dashed border box ]
```

---

## Önemli UX Detayları

### Otomatik Senkronizasyon
- Kaydet / Yayınla butonu yok
- Her alan değişikliği anlık olarak backend'e iletilir
- Davetiye URL'si bu anda güncellenir

### Etiket (Badge) Tasarımı
- Küçük yuvarlak köşeli dikdörtgen
- Arka plan: koyu kahve/bordo (tema rengi)
- Metin: beyaz, uppercase, küçük font
- Konumlanma: ilgili section'ın üst-sağ köşesinde, önizlemenin üstüne overlay olarak

### Scroll Senkronizasyonu
- Önizleme bağımsız scroll edilebilir
- Bir section etiketine tıklandığında önizleme o section'a otomatik scroll eder (muhtemelen)

---

## Erişilemeyen / Görülemeyen Section Formları

Aşağıdaki section'lar Davetiyem tab'ından erişilir ancak ekran görüntüsünde form detayları görünmemektedir. İçerikleri feature listesi (01-features.md) ile tahmin edilmiştir:

| Section | Tahmini Form Alanları |
|---|---|
| DÜĞÜN AKIŞI | Saat + başlık + açıklama (çoklu satır) |
| LOKASYON | Mekan adı, adres, harita koordinatı |
| HİKAYEMİZ | Kronolojik timeline + intro metni |
| MENÜ | Kategori + yemek listesi |
| IBAN BİLGİSİ | Banka adı, hesap sahibi, IBAN |
| SSS | Soru + cevap çiftleri |
| İLETİŞİM | Telefon numaraları |
| DRESS CODE | Dress code açıklama metni |
| ALT YAZI | Footer altı küçük metin |
