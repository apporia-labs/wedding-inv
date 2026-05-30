# 13 — Yönetim Paneli: Linkler Tab'ı & Yardım Modalı

> Linkler tab'ı ve Yardım modalının eksiksiz feature ve alan tanımı.
> Kaynak: bizevleniyoruz.net panel ekran görüntüleri (gerçek kullanıcı deneyimi).
> Kod veya mimari içermez — sadece ürün ve özellik tanımı.

---

## Tab 4 — Linkler

**Amaç:** WhatsApp / sosyal medya paylaşım önizlemesini (OG meta) özelleştirmek ve davetiye linkini yönetmek.

---

### Genel Yapı

```
1. WhatsApp Önizlemesi (OG Preview — canlı)
2. Düzenlenebilir Alanlar
   └─ Link adresi (kilitli)
   └─ Başlık
   └─ Açıklama
   └─ Görsel yükle
3. Kaydet butonu
4. WhatsApp Linki (kopyala)
```

---

### 1. WhatsApp Önizlemesi (Gerçek Zamanlı)

Sayfanın üst kısmında, kullanıcının düzenlemelerine anlık tepki veren bir OG önizleme kartı görünür.

**Görsel yapı (WhatsApp mesaj balonu taklidi):**
```
┌──────────────────────────────────┐
│  [ OG Görseli — tam genişlik ]   │
│──────────────────────────────────│
│  İrem & Kaan Düğün Davetiyesi    │  ← Başlık (bold)
│  27.06.2026                      │
│  Düğünümüze davetlisiniz! Bu     │  ← Açıklama (gri, kırpılmış)
│  mutlu günümüzde sizl...         │
│  davetiye.bizevleniyoruz.net/... │  ← Alan adı (link rengi)
└──────────────────────────────────┘
12:34
```

Bu önizleme, WhatsApp'ta link paylaşıldığında gerçekte görünen kartın birebir simülasyonudur. Kullanıcı alanları değiştirdikçe önizleme anında güncellenir.

---

### 2. Düzenlenebilir Alanlar

| Alan | Durum | Açıklama | Örnek Değer |
|---|---|---|---|
| **Link adresi** | ✅ Kilitli | Slug — hiç değiştirilemez | `irem-kaan` |
| **Başlık** | ❌ Düzenlenebilir | WhatsApp'ta bold gösterilen başlık | `İrem & Kaan Düğün Davetiyesi 27.06.2026` |
| **Açıklama** | ❌ Düzenlenebilir | Başlığın altındaki açıklama metni | `Düğünümüze davetlisiniz! Bu mutlu günümüzde sizleri aramızda görmekten mutluluk duyarız.` |
| **Görsel** | ❌ Düzenlenebilir | OG image — "Görsel yükle" butonu ile özel görsel | — |

**Link adresi alanının etiketi:** `Link adresi (değiştirilemez)` — input disabled, gri görünür.

#### Görsel Yükle
- Buton: **"Görsel yükle"** (koyu, pill şeklinde)
- Yüklenen görsel WhatsApp önizlemesinde anında görünür
- Önerilen görsel boyutu: 1200×630px (OG standart)

---

### 3. Kaydet Butonu

```
[ Kaydet ]
```
- Tam genişlik, koyu kahve/bordo buton
- Tıklanınca Başlık + Açıklama + Görsel değişiklikleri backend'e kaydedilir
- Kaydet sonrası başarı bildirimi (muhtemelen — ekran görüntüsünde görünmüyor)

> **Fark:** Davetiyem tab'ındaki değişiklikler otomatik kaydedilir; Linkler tab'ındaki değişiklikler manuel Kaydet gerektirir.

---

### 4. WhatsApp Linki

```
WhatsApp Linkiniz:
[ https://davetiye.bizevleniyoruz.net/s/irem-kaan ]  [ Kopyala ]
```

- Başlık: **"WhatsApp Linkiniz:"** (bold)
- URL tam davetiye adresi — salt okunur, kopyalanabilir
- **Kopyala** butonu: panoya kopyalar

---

## Yardım Modalı

**Açılış:** Üst bar'daki **"Yardım"** butonu ile her tab'dan erişilebilir.

---

### Modal Başlığı
```
Nasıl kullanılır?                          [ ✕ ]
```
Sağ üstte kapat (✕) butonu.

---

### İçerik — Accordion Listesi

Her konu başlığına tıklandığında açıklaması genişler (accordion / aç-kapat).

| # | Konu Başlığı | İkon |
|---|---|---|
| 1 | Bilgi bloklarını ekleme ve çıkarma | ⊞ (artı içinde kare) |
| 2 | Metin düzenleme | ≡ (üç çizgi) |
| 3 | Fotoğraf yükleme | 🖼 (resim ikonu) |
| 4 | Müzik ekleme | 🎵 (nota ikonu) |
| 5 | Paylaşım linki alma | 🔗 (link zinciri) |
| 6 | Misafir yönetimi | 👤+ (kişi ekle ikonu) |

**Accordion davranışı:**
- Başlığa tıklanınca sağdaki `∨` oku `∧` olur ve açıklaması genişler
- Aynı anda birden fazla açık olup olamayacağı netleştirilmeli

---

### Alt Buton

Modalın en altında büyük yeşil buton:

```
[ 🟢 WhatsApp'tan ulaşın ]
```

- Arka plan: WhatsApp yeşili
- İkon: WhatsApp logosu
- Tıklanınca destek ekibinin WhatsApp numarasına yönlendirir

---

## Üst Bar — Tekrar Hatırlatma

Her tab'da sabit olarak görünür:

```
[ ? Yardım ]  [ ⛶ Önizle ]  [ ↗ Linkte aç ]  [ ⊕ Yeni ]
```

| Buton | İkon | Davranış |
|---|---|---|
| **Yardım** | ? | Yardım modalını açar |
| **Önizle** | ⛶ (çerçeve) | Panel içinde canlı önizleme gösterir |
| **Linkte aç** | ↗ (ok) | Davetiyeyi yeni sekmede açar |
| **Yeni** | ⊕ (artı daire) | Yeni davetiye oluşturma akışını başlatır |

---

## Özet: Tab'lar Arası Kaydetme Davranışı

| Tab | Kaydetme Yöntemi |
|---|---|
| **Davetiyem** | Otomatik — her değişiklik anlık kaydedilir |
| **Misafirler** | Otomatik (durum değişimi, misafir ekleme anında kaydedilir) |
| **Ayarlar** | Muhtemelen otomatik (toggle'lar anlık) — netleştirilmeli |
| **Linkler** | Manuel — **"Kaydet"** butonuna basılması gerekir |
