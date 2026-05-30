# 00 — Ürün Brief

> Bu dosya Opus'a her oturumda verilecek olan temel bağlam dosyasıdır.
> Kısa tutulmuştur — detaylar ilgili spec dosyalarındadır.

---

## Ürün Nedir?

**Dijital düğün davetiyesi SaaS platformu.**

Çiftler bir panel üzerinden tema seçer, kişisel bilgilerini (isim, tarih, fotoğraf, mekan, program vb.) girer ve tek bir URL ile misafirlerine paylaşır. Misafirler bu URL'ye girerek animasyonlu, müzikli bir dijital davetiye deneyimi yaşar ve RSVP formunu doldurur.

**Referans ürün:** bizevleniyoruz.net *(birebir kopya değil, ilham alınan ürün)*

---

## Hedef Kitle

- **Birincil:** Yaklaşan düğünü olan Türk çiftler (18-35 yaş)
- **Kanal:** WhatsApp üzerinden link paylaşımı → mobil öncelikli
- **Karar verici:** Çoğunlukla gelin veya ailesi
- **Misafir kitlesi:** Her yaştan, teknoloji yetkinliği düşük olabilir → davetiye ekranı çok sade ve anlaşılır olmalı

---

## Platform Parçaları

| Parça | Kimin Gördüğü | Durum |
|---|---|---|
| **Davetiye Ekranı** | Misafirler | Önce kodlanacak |
| **Anasayfa (Marketing)** | Potansiyel müşteriler | İkinci aşama |
| **Yönetim Paneli** | Çiftler | Üçüncü aşama |

---

## Fiyatlandırma Modeli

**Tek seferlik ödeme** (abonelik değil):

| Plan | Fiyat | Kapsam |
|---|---|---|
| Ücretsiz Deneme | 0₺ | Demo davetiye önizlemesi, tema ve akış keşfi — kişiselleştirme yok |
| Tam Erişim | 699₺ | Tüm kişiselleştirme, RSVP paneli, tüm cihaz desteği |

**Kritik çıkarım:** Ürün demo ile müşteriyi ikna eder → tek ödeme → URL aktif olur.
Demo sayfaları her zaman ücretsiz erişilebilir, satışın en önemli aracı bunlar.

---

## Tech Stack

```
Framework:    Next.js 14+ (App Router)
Styling:      Tailwind CSS + CSS Custom Properties
Animasyon:    Framer Motion
Form:         React Hook Form + Zod
Tarih:        date-fns
Backend/DB:   Supabase (auth, DB, storage)
Hosting:      Vercel
```

---

## Temel Prensipler

1. **Mobile-first** — %80+ kullanıcı telefonda açar
2. **Demo önce satış yapıyor** — Demo sayfaları ücretsiz, her zaman erişilebilir
3. **Görsel zenginlik temadan geliyor** — Her tema kendi asset setine sahip (divider, ikon, ornament)
4. **Davetiye ekranı bağımsız deploy edilebilir** — Panel olmadan bile çalışır (JSON config ile)
5. **Türkçe öncelikli** — İngilizce ikincil, i18n altyapısı hazır olsun ama zorunlu değil
