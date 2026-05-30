# 12 — Yönetim Paneli: Misafirler Tab'ı

> Misafirler tab'ının eksiksiz feature ve alan tanımı.
> Kaynak: bizevleniyoruz.net panel ekran görüntüleri (gerçek kullanıcı deneyimi).
> Kod veya mimari içermez — sadece ürün ve özellik tanımı.

---

## Genel Yapı

Tab açıldığında sırayla görünen bileşenler:

```
1. Başlık + Davetiye Linki
2. Katılım İstatistikleri (2 kart)
3. Misafir Listesi
   └─ Başlık + aksiyonlar
   └─ Arama
   └─ Filtreler
   └─ Misafir satırları
```

---

## 1. Başlık & Davetiye Linki

Tab'ın en üstünde "**misafirler**" başlığı (küçük, macOS trafik ışığı ikonlarıyla — dekoratif detay).

Hemen altında davetiye linki hızlı erişim:

```
[ https://davetiye.bizevleniyoruz.net/s/irem-k... ]  [ Paylaş ]  [ Kopyala ]
```

| Buton | Davranış |
|---|---|
| **Paylaş** | Native share sheet açar (WhatsApp, SMS, diğer uygulamalar) |
| **Kopyala** | Tam URL'yi panoya kopyalar |

---

## 2. Katılım İstatistikleri

İki büyük kart yan yana görünür:

### Katılacak Kartı
- Arka plan: **açık yeşil**
- İkon: ✓ (yeşil daire içinde beyaz tik)
- Sayı: büyük rakam (örn: **3**)
- Etiket: **KATILACAK** (uppercase, küçük)
- ℹ butonu: tıklayınca katılacak misafirlerin özet listesi açılır

### Reddedildi Kartı
- Arka plan: **açık pembe/kırmızımsı**
- İkon: ✗ (pembe daire içinde beyaz çarpı)
- Sayı: büyük rakam (örn: **0**)
- Etiket: **REDDEDİLDİ** (uppercase, küçük)
- ℹ butonu: tıklayınca reddeden misafirlerin özet listesi açılır

> **Beklemede** olanlar bu kartlarda görünmez; sadece net yanıt verenler sayılır.

---

## 3. Misafir Listesi

### Başlık Alanı

```
Misafir listesi  [N kişi]    [ Excel'e aktar ]  [ Sil ]  [ Misafir ekle ]
```

| Element | Açıklama |
|---|---|
| **Misafir listesi** | Sabit başlık |
| **N kişi** | Toplam misafir sayısı (tüm durumlar dahil) |
| **Excel'e aktar** | Tüm listeyi .xlsx formatında indirir |
| **Sil** | Seçili misafirleri siler (muhtemelen checkbox seçimi sonrası aktif) |
| **Misafir ekle** | Manuel misafir ekleme modalını açar |

### Excel Export Kolonları
İndirilen dosyanın kolonları:
Ad Soyad · Durum · Kişi Sayısı · Telefon · E-posta · Not · Alerji · Yanıt Tarihi

---

### Arama

```
🔍  İsimle ara...
```
- Placeholder: "İsimle ara..."
- Anlık filtreleme (karakter girilirken liste güncellenir)

---

### Filtreler (Pill/Tab)

Arama kutusunun hemen altında:

```
[ Tümü ] · [ Katılacak ] · [ Beklemede ] · [ Reddetti ]
```

| Filtre | Açıklama |
|---|---|
| **Tümü** | Tüm misafirleri gösterir (varsayılan, koyu/seçili) |
| **Katılacak** | Sadece "Evet" yanıtlayanlar |
| **Beklemede** | Henüz yanıt vermeyenler (manuel eklenenler) |
| **Reddetti** | "Hayır" yanıtlayanlar |

---

### Misafir Satırı

Her misafir tek bir satır olarak listelenir:

```
[Durum ikonu]  [İsim] ▼   [▼ expand butonu]
```

| Element | Açıklama |
|---|---|
| **Durum ikonu** | ✓ yeşil (Katılacak) / ✗ kırmızı (Reddetti) / 🕐 sarı (Beklemede) |
| **İsim** | Misafirin adı soyadı |
| **▼ dropdown** | Durumu değiştirme (Katılacak / Beklemede / Reddetti) |
| **▼ expand butonu** | Sağdaki koyu yuvarlak buton — satırı genişletir, detayları açar |

**Görünen misafir örnekleri:**
- ✓ Ece ▼ [expand]
- ✓ Ahmet ▼ [expand]

---

### Misafir Detay (Satır Genişletilince)

Expand butonuna basınca satır genişler ve şu alanlar görünür:

| Alan | Gösterilir mi? |
|---|---|
| Kişi sayısı | Her zaman |
| Telefon | Varsa gösterilir |
| E-posta | Varsa gösterilir |
| Not / mesaj | Varsa gösterilir |
| Alerji / beslenme tercihleri | Varsa gösterilir |
| Yanıt tarihi | Her zaman |

---

## 4. Manuel Misafir Ekleme

"Misafir ekle" butonuyla açılan modal/form:

| Alan | Tip | Zorunlu? |
|---|---|---|
| Ad soyad | Text input | ✅ |
| Durum | Select (Katılacak / Beklemede / Reddetti) | ✅ |

**Kullanım amacı:** Davet listesini RSVP formunu beklemeden önceden oluşturmak. Çift, misafire ulaştıkça durumu güncelleyebilir.

---

## Misafir Durumu Genel Mantığı

| Durum | Nasıl oluşur |
|---|---|
| **Katılacak** | RSVP formda "Evet" seçildi VEYA çift manuel "Katılacak" ekledi |
| **Beklemede** | Çift manuel ekledi ama misafir henüz yanıt vermedi |
| **Reddetti** | RSVP formda "Hayır" seçildi VEYA çift manuel "Reddetti" olarak işaretledi |

---

## UX Notları

- Liste boşken (hiç misafir yokken) muhtemelen empty state gösterimi var — ekran görüntüsünde görünmüyor.
- Misafir sayısı arttıkça sayfalama veya sonsuz scroll mekanizması gerekebilir — henüz belirsiz.
- "Sil" butonunun tek seçimde mi yoksa toplu seçimde mi çalıştığı netleştirilmeli.
