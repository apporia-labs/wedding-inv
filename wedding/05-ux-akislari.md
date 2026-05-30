# 05 — UX Akışları

> Sitedeki tüm kullanıcı yolculukları. Kim, nereden giriyor, ne yapıyor, nereye ulaşıyor.
> İki ana kullanıcı tipi: Misafir (davetiyeyi görecek) ve Çift (davetiyeyi oluşturacak).

---

## Kullanıcı Tipleri

| Tip | Giriş Noktası | Amacı |
|---|---|---|
| **Misafir** | WhatsApp linki | Daveti görmek, katılım bildirmek |
| **Çift — Keşif** | Google / Instagram / WhatsApp | Ürünü tanımak, demo görmek |
| **Çift — Satın Alma** | Demo sonrası | Davetiye oluşturmak ve yayına almak |
| **Çift — Panel** | E-posta / Bookmark | RSVP takip etmek, içerik güncellemek |

---

## Akış 1: Misafir — Davetiyeyi Görür

```
WhatsApp'ta link gelir (örn. sitead.com/aysegul-ve-emre)
  ↓
Splash ekranı açılır (tam ekran kapak görseli)
  ↓
"Dokunun" animasyonu görünür
  ↓
Kullanıcı ekrana basar
  ↓
Müzik başlar + splash kaybolur
  ↓
Hero section açılır (isimler, tarih, ornament)
  ↓
Yukarıdan aşağı scroll:
  Hero → Geri Sayım → Hikaye → Mekan → Program → [Menü] → [Hediye] → RSVP → [SSS] → [İletişim] → Footer
  (köşeli parantez = opsiyonel section, config'den kapatılabilir)
  ↓
RSVP formunu doldurup gönderir
  ↓
"Teşekkürler! Görüşmek üzere." başarı mesajı görünür
```

**Misafir için kritik prensipler:**
- Hiçbir yerde kayıt veya giriş istemez.
- Müzik başlatmak için zorunlu 1 tıklama (tarayıcı autoplay kuralı).
- Scroll dışında başka navigasyon yok — linear deneyim.
- RSVP formu doldurulduktan sonra tekrar submit engellenir ("Yanıtınız alındı" state'ine geçer).

---

## Akış 2: Çift — Ürünü Keşfeder (Demo)

### 2A — Anasayfa üzerinden

```
Anasayfa (/) açılır
  ↓
Hero CTA'ya basar: "Deneyle"
  ↓
Tasarımlar sayfasına (/tasarimlar) gider
  ↓
Tema kartlarına bakar (hover'da video preview — masaüstünde)
  ↓
Bir temaya tıklar → /demo/[tema]
  ↓
Demo davetiyeyi misafir gibi deneyimler
  ↓
Sayfanın altında CTA bar: "Bu tasarımı beğendin mi? Kendi davetiyeni oluştur →"
  ↓
CTA'ya basar → /fiyatlar (o tema vurgulu)
```

### 2B — Direkt demo linki (Instagram / TikTok reklamı)

```
Reklam veya organik paylaşımda /demo/timeless linki var
  ↓
Direkt demo davetiyesine gider
  ↓
Aynı CTA bar'ı görür → /fiyatlar
```

### 2C — WhatsApp'tan misafir olarak görmüş, beğenmiş

```
Arkadaşının davetiyesini WhatsApp'tan açar
  ↓
Davetiyenin footer'ında "Made with love · [Platform adı]" linki var
  ↓
Linke basar → Anasayfa
  ↓
Keşif akışına girer (2A)
```

---

## Akış 3: Çift — Satın Alır ve Davetiye Oluşturur

```
/fiyatlar sayfasındadır
  ↓
Plan seçer (Premium)
  ↓
"Paketini Seç" butonuna basar
  ↓
/satin-al?paket=premium açılır
  ↓
Ödeme formunu doldurur (iyzico)
  ↓
Ödeme onaylanır
  ↓
  [Hesabı yoksa] → Hızlı kayıt ekranı (e-posta + şifre) → Hesap oluşturulur
  [Hesabı varsa]  → Otomatik giriş yapılır
  ↓
/panel açılır
  ↓
Davetiye oluşturma sihirbazı başlar (adım adım):
  Adım 1: Tema seçimi (satın alınan plana dahil temalar)
  Adım 2: Temel bilgiler (isimler, tarih, mekan)
  Adım 3: Fotoğraflar (carousel için)
  Adım 4: Ek section'lar (program, menü, hediye, SSS — açma/kapama)
  Adım 5: Müzik seçimi
  Adım 6: Slug belirleme (aysegul-ve-emre)
  ↓
"Davetiyeni önizle" butonu → /[slug] açılır (yeni sekmede)
  ↓
"Yayına Al" butonuna basar
  ↓
Davetiye aktif olur, link kopyalanabilir hale gelir
  ↓
WhatsApp'a gönder butonu görünür
```

---

## Akış 4: Çift — Panel Kullanımı (Günlük)

```
/girisyap'a girer
  ↓
/panel açılır
  ↓
Ana panel:
  - Davetiye linki (kopyala butonu)
  - Son RSVP'ler özeti (kaç katılıyor / katılamıyor)
  - "Düzenle" butonu → /panel/duzenle
  - "RSVP Listesi" butonu → /panel/rsvp
```

### RSVP Takip Akışı

```
/panel/rsvp açılır
  ↓
Tablo görünür:
  - Kolonlar: İsim · Durum (Katılıyor/Katılamıyor) · Kişi Sayısı · Not · Tarih
  - Filtreleme: Tümü / Katılıyor / Katılamıyor
  - Arama: İsme göre
  ↓
"CSV İndir" butonuyla export alır
```

### İçerik Güncelleme Akışı

```
/panel/duzenle açılır
  ↓
Section listesi görünür (açık/kapalı toggle'lı)
  ↓
Bir section'a tıklar → form alanları açılır
  ↓
Değişiklik yapar → "Kaydet"
  ↓
Anlık olarak /[slug] adresine yansır (SSR revalidation)
```

---

## Akış 5: Demo'da RSVP Girişimi (Edge Case)

```
Kullanıcı demo davetiyesindedir
  ↓
RSVP formunu doldurur ve "Gönder" basar
  ↓
Form submit olmaz
  ↓
"Bu bir demo davetiyesidir. Gerçek RSVP göndermek için çiftle iletişime geçin." mesajı çıkar
  ↓
Altında: "Siz de böyle bir davetiye ister misiniz? →" CTA butonu
```

---

## Akış 6: Ödenmemiş Davetiye Linki (Edge Case)

```
Kullanıcı /aysegul-ve-emre adresine girer
  ↓
Davetiye ödeme tamamlanmamış veya slug rezerve edilmemiş
  ↓
"Bu davetiye henüz yayında değil" sayfası görünür
  ↓
Sade, temasız, sadece metin: "Aradığınız davetiye henüz yayınlanmamış olabilir."
  ↓
Anasayfa linki
```

---

## Akış 7: Kayıt Olmadan Satın Alma (Önemli UX Kararı)

Ödeme sırasında hesap zorunlu değildir. Akış şöyle çalışır:

```
/satin-al → Ödeme formu
  ↓
Kullanıcı e-posta + ödeme bilgileri girer
  ↓
Ödeme onaylanır
  ↓
"Davetiyenizi yönetmek için bir şifre belirleyin" ekranı
  ↓
Şifre belirlenir → hesap oluşturulur → /panel
```

**Gerekçe:** Kayıt formunu ödeme öncüne koymak dönüşümü düşürür. Kullanıcı parayı ödedikten sonra şifre belirlemeye daha istekli.

---

## Kritik UX Kuralları

1. **Demo her zaman ücretsiz ve erişilebilir** — login duvarı yok, hiçbir şey sormaz.
2. **RSVP bir kez gönderilebilir** — aynı misafir tekrar submit etmeye çalışırsa "Yanıtınız zaten alındı, değiştirmek için çiftle iletişime geçin" mesajı.
3. **Müzik her zaman opt-in** — autoplay yok, mutlaka kullanıcı tıklamasıyla başlar.
4. **Davetiye sayfasında navbar yok** — misafiri siteden çıkarmaz, deneyim bozulmaz.
5. **Panel mobil uyumlu** — çift telefonda da RSVP takip edebilmeli.
6. **Slug değiştirilebilir** — ama değiştirilince eski link geçersiz olur, panel uyarı verir.
