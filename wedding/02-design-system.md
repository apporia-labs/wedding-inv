# 02 — Design System & Tokens

> Hiçbir renk, font, spacing veya shadow değeri kod içinde hardcode edilmez.
> Her şey bu dosyadan tanımlanır ve CSS custom properties + Tailwind tokens üzerinden kullanılır.
> Renk veya font değiştirmek istersen sadece bu dosyayı ve `tokens.css`'i güncellersin.

---

## Tasarım Kararları (Oturum Özeti)

Şu kararlar alınmıştır:

- **Estetik:** Batı estetiği — sade, zarif, açık renkler. Koyu tema yok.
- **Renk zemini:** Bizevleniyoruz'un kremine yakın ama daha az doygun — `#fdfaf6` (linen white)
- **Aksan rengi:** `#8fa68e` — sage green. Taze, düğüne yakışır, Türkiye'de rakiplerde yok.
- **Tipografi:** Cormorant Garamond (başlıklar) + Jost (UI/body) — Playfair kullanılmayacak.
- **Koyu renkler:** Kesinlikle yok. Tüm temalar açık zemin üzerine kurulu.
- **Kültürel yön:** Batı estetiği öncelikli. Türk kültürü teması opsiyonel ve ayrıca ele alınır.
- **Dekorasyon:** Az ama kaliteli SVG. Midjourney flat-lay botanik PNG değil.

---

## Token Katmanları

Sistem üç katmandan oluşur:

```
1. Primitive tokens   → Ham değerler. Hiç dokunulmaz.
2. Semantic tokens    → "Bu renk ne için?" sorusunu cevaplar.
3. Component tokens   → Sadece o componente özel.
```

Kod içinde **sadece semantic token** kullanılır.
`bg-zinc-100` gibi Tailwind primitive'leri doğrudan kullanılmaz.

---

## 1. Primitive Tokens (`tokens/primitives.css`)

```css
:root {
  /* === Nötrler === */
  --primitive-white:        #ffffff;
  --primitive-linen-50:     #fdfaf6;
  --primitive-linen-100:    #f7f2ea;
  --primitive-linen-200:    #ede5d8;
  --primitive-linen-300:    #ddd2c2;
  --primitive-stone-400:    #b5a898;
  --primitive-stone-500:    #8c7d6e;
  --primitive-stone-600:    #6b6460;
  --primitive-stone-700:    #4a4240;
  --primitive-stone-800:    #2e2825;
  --primitive-stone-900:    #1a1614;

  /* === Sage (Aksan) === */
  --primitive-sage-50:      #f4f7f4;
  --primitive-sage-100:     #e2ebe2;
  --primitive-sage-200:     #c4d6c4;
  --primitive-sage-300:     #a3bda3;
  --primitive-sage-400:     #8fa68e;   /* ← Ana aksan */
  --primitive-sage-500:     #6d8f6c;
  --primitive-sage-600:     #527352;
  --primitive-sage-700:     #3d573c;

  /* === Dusty Rose (Alternatif aksan — değiştirilebilir) === */
  --primitive-rose-100:     #f7eded;
  --primitive-rose-200:     #efd4d4;
  --primitive-rose-400:     #c4847a;
  --primitive-rose-600:     #9a5a52;

  /* === Typografi Scale === */
  --primitive-size-xs:      0.75rem;    /*  12px */
  --primitive-size-sm:      0.875rem;   /*  14px */
  --primitive-size-base:    1rem;       /*  16px */
  --primitive-size-lg:      1.125rem;   /*  18px */
  --primitive-size-xl:      1.25rem;    /*  20px */
  --primitive-size-2xl:     1.5rem;     /*  24px */
  --primitive-size-3xl:     1.875rem;   /*  30px */
  --primitive-size-4xl:     2.25rem;    /*  36px */
  --primitive-size-5xl:     3rem;       /*  48px */
  --primitive-size-6xl:     3.75rem;    /*  60px */
  --primitive-size-7xl:     4.5rem;     /*  72px */

  /* === Spacing Scale === */
  --primitive-space-1:      0.25rem;    /*  4px  */
  --primitive-space-2:      0.5rem;     /*  8px  */
  --primitive-space-3:      0.75rem;    /*  12px */
  --primitive-space-4:      1rem;       /*  16px */
  --primitive-space-6:      1.5rem;     /*  24px */
  --primitive-space-8:      2rem;       /*  32px */
  --primitive-space-10:     2.5rem;     /*  40px */
  --primitive-space-12:     3rem;       /*  48px */
  --primitive-space-16:     4rem;       /*  64px */
  --primitive-space-20:     5rem;       /*  80px */
  --primitive-space-24:     6rem;       /*  96px */
  --primitive-space-32:     8rem;       /* 128px */

  /* === Radius === */
  --primitive-radius-sm:    2px;
  --primitive-radius-md:    6px;
  --primitive-radius-lg:    12px;
  --primitive-radius-full:  9999px;

  /* === Shadow === */
  --primitive-shadow-sm:    0 1px 3px rgba(26,22,20,0.06);
  --primitive-shadow-md:    0 4px 16px rgba(26,22,20,0.08);
  --primitive-shadow-lg:    0 8px 32px rgba(26,22,20,0.10);

  /* === Transition === */
  --primitive-duration-fast:   150ms;
  --primitive-duration-base:   250ms;
  --primitive-duration-slow:   400ms;
  --primitive-duration-slower: 700ms;
  --primitive-ease:            cubic-bezier(0.4, 0, 0.2, 1);
  --primitive-ease-out:        cubic-bezier(0, 0, 0.2, 1);
}
```

---

## 2. Semantic Tokens — Marketing Site (`tokens/marketing.css`)

```css
/* Anasayfa, fiyatlar, nasıl çalışır gibi sayfalar */
:root {
  /* Arka planlar */
  --marketing-bg:              var(--primitive-white);
  --marketing-bg-surface:      var(--primitive-linen-50);    /* Kart, section bg */
  --marketing-bg-subtle:       var(--primitive-linen-100);   /* Hover bg, tag bg */
  --marketing-bg-accent:       var(--primitive-sage-50);     /* Vurgulu alan bg */

  /* Metin */
  --marketing-text-primary:    var(--primitive-stone-900);
  --marketing-text-secondary:  var(--primitive-stone-600);
  --marketing-text-muted:      var(--primitive-stone-500);
  --marketing-text-accent:     var(--primitive-sage-600);
  --marketing-text-on-accent:  var(--primitive-white);

  /* Border */
  --marketing-border:          var(--primitive-linen-200);
  --marketing-border-strong:   var(--primitive-linen-300);

  /* Butonlar */
  --marketing-btn-primary-bg:       var(--primitive-stone-900);
  --marketing-btn-primary-text:     var(--primitive-white);
  --marketing-btn-primary-hover-bg: var(--primitive-stone-700);

  --marketing-btn-secondary-bg:     transparent;
  --marketing-btn-secondary-text:   var(--primitive-stone-900);
  --marketing-btn-secondary-border: var(--primitive-linen-300);

  --marketing-btn-accent-bg:        var(--primitive-sage-400);
  --marketing-btn-accent-text:      var(--primitive-white);
  --marketing-btn-accent-hover-bg:  var(--primitive-sage-500);

  /* Navigasyon */
  --marketing-nav-bg:              rgba(255,255,255,0.85);
  --marketing-nav-border:          var(--primitive-linen-200);
  --marketing-nav-text:            var(--primitive-stone-700);
  --marketing-nav-text-active:     var(--primitive-stone-900);

  /* Gölge */
  --marketing-shadow-card:         var(--primitive-shadow-sm);
  --marketing-shadow-dropdown:     var(--primitive-shadow-md);

  /* Radius */
  --marketing-radius-btn:          var(--primitive-radius-full);  /* Pill butonlar */
  --marketing-radius-card:         var(--primitive-radius-lg);
  --marketing-radius-input:        var(--primitive-radius-md);
}
```

---

## 3. Semantic Tokens — Davetiye Ekranı (`tokens/invitation-base.css`)

```css
/* Tüm temalar bu base token'ları override eder */
:root {
  /* Arka planlar */
  --inv-bg:               var(--primitive-linen-50);
  --inv-bg-alt:           var(--primitive-linen-100);    /* Zebra section'lar */
  --inv-bg-overlay:       rgba(253,250,246,0.92);        /* Overlay/modal bg */

  /* Metin */
  --inv-text-primary:     var(--primitive-stone-800);
  --inv-text-secondary:   var(--primitive-stone-500);
  --inv-text-muted:       var(--primitive-stone-400);
  --inv-text-accent:      var(--primitive-sage-500);

  /* Başlıklar */
  --inv-heading-xl:       var(--primitive-size-5xl);     /* Çift ismi */
  --inv-heading-lg:       var(--primitive-size-3xl);     /* Section başlıkları */
  --inv-heading-md:       var(--primitive-size-xl);      /* Alt başlıklar */
  --inv-body:             var(--primitive-size-base);
  --inv-body-sm:          var(--primitive-size-sm);

  /* Fontlar */
  --inv-font-heading:     'Cormorant Garamond', Georgia, serif;
  --inv-font-body:        'Cormorant Garamond', Georgia, serif;
  --inv-font-ui:          'Jost', system-ui, sans-serif;  /* Buton, form, label */

  /* Aksan */
  --inv-accent:           var(--primitive-sage-400);
  --inv-accent-light:     var(--primitive-sage-100);

  /* Border */
  --inv-border:           var(--primitive-linen-200);
  --inv-border-strong:    var(--primitive-linen-300);

  /* Butonlar (RSVP gönder vb.) */
  --inv-btn-bg:           var(--primitive-stone-800);
  --inv-btn-text:         var(--primitive-white);
  --inv-btn-radius:       var(--primitive-radius-sm);    /* Davetiye = az radius */

  /* Form */
  --inv-input-bg:         var(--primitive-white);
  --inv-input-border:     var(--primitive-linen-300);
  --inv-input-focus:      var(--primitive-sage-400);

  /* Countdown */
  --inv-countdown-number: var(--primitive-stone-900);
  --inv-countdown-label:  var(--primitive-stone-400);

  /* Carousel */
  --inv-carousel-speed:   35s;

  /* Section boşlukları */
  --inv-section-gap:      var(--primitive-space-20);     /* 80px */
  --inv-section-gap-sm:   var(--primitive-space-12);     /* 48px — mobile */

  /* Geçiş animasyonları */
  --inv-transition:       var(--primitive-duration-base) var(--primitive-ease);
  --inv-transition-slow:  var(--primitive-duration-slow) var(--primitive-ease-out);

  /* Z-index katmanları */
  --inv-z-splash:         100;
  --inv-z-audio:          90;
  --inv-z-navbar:         80;
}
```

---

## 4. Tema Override Örneği

Her tema sadece değiştirmek istediği token'ları override eder. Yazmadığı her şey base'den gelir.

```css
/* themes/timeless/theme.css */
[data-theme="timeless"] {
  --inv-bg:               #fdfaf6;
  --inv-bg-alt:           #f5ede0;
  --inv-text-primary:     #2c1f14;
  --inv-text-secondary:   #7a6148;
  --inv-accent:           #b8986a;              /* Timeless = altın aksan */
  --inv-accent-light:     #f0e6d3;
  --inv-btn-bg:           #2c1f14;
  --inv-font-heading:     'Cormorant Garamond', Georgia, serif;
  --inv-heading-xl:       var(--primitive-size-6xl);     /* Timeless = daha büyük başlık */
}

/* themes/lavender/theme.css */
[data-theme="lavender"] {
  --inv-bg:               #faf8fc;
  --inv-bg-alt:           #f0ebf7;
  --inv-text-primary:     #2d2438;
  --inv-text-secondary:   #7a6a8a;
  --inv-accent:           #9b8ec4;              /* Lavender = mor aksan */
  --inv-accent-light:     #ede8f7;
  --inv-btn-bg:           #3d3452;
  --inv-font-heading:     'Marcellus', Georgia, serif;   /* Lavender farklı font */
}
```

---

## 5. Tailwind Config Entegrasyonu

```js
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Marketing site
        'mk-bg':              'var(--marketing-bg)',
        'mk-surface':         'var(--marketing-bg-surface)',
        'mk-subtle':          'var(--marketing-bg-subtle)',
        'mk-text':            'var(--marketing-text-primary)',
        'mk-text-secondary':  'var(--marketing-text-secondary)',
        'mk-text-muted':      'var(--marketing-text-muted)',
        'mk-accent':          'var(--marketing-text-accent)',
        'mk-border':          'var(--marketing-border)',
        'mk-btn':             'var(--marketing-btn-primary-bg)',
        'mk-btn-accent':      'var(--marketing-btn-accent-bg)',

        // Davetiye ekranı
        'inv-bg':             'var(--inv-bg)',
        'inv-bg-alt':         'var(--inv-bg-alt)',
        'inv-text':           'var(--inv-text-primary)',
        'inv-text-secondary': 'var(--inv-text-secondary)',
        'inv-text-muted':     'var(--inv-text-muted)',
        'inv-accent':         'var(--inv-accent)',
        'inv-accent-light':   'var(--inv-accent-light)',
        'inv-border':         'var(--inv-border)',
        'inv-btn':            'var(--inv-btn-bg)',
        'inv-btn-text':       'var(--inv-btn-text)',
        'inv-input':          'var(--inv-input-bg)',
        'inv-input-border':   'var(--inv-input-border)',
      },
      fontFamily: {
        heading: 'var(--inv-font-heading)',
        body:    'var(--inv-font-body)',
        ui:      'var(--inv-font-ui)',
      },
      fontSize: {
        'inv-xl':   'var(--inv-heading-xl)',
        'inv-lg':   'var(--inv-heading-lg)',
        'inv-md':   'var(--inv-heading-md)',
        'inv-body': 'var(--inv-body)',
        'inv-sm':   'var(--inv-body-sm)',
      },
      spacing: {
        'section':    'var(--inv-section-gap)',
        'section-sm': 'var(--inv-section-gap-sm)',
      },
      borderRadius: {
        'btn': 'var(--marketing-radius-btn)',
        'card': 'var(--marketing-radius-card)',
        'input': 'var(--marketing-radius-input)',
        'inv-btn': 'var(--inv-btn-radius)',
      },
      boxShadow: {
        'card':     'var(--marketing-shadow-card)',
        'dropdown': 'var(--marketing-shadow-dropdown)',
      },
      transitionDuration: {
        'fast':   'var(--primitive-duration-fast)',
        'base':   'var(--primitive-duration-base)',
        'slow':   'var(--primitive-duration-slow)',
        'slower': 'var(--primitive-duration-slower)',
      },
    },
  },
}

export default config
```

---

## 6. Kullanım Kuralları (Opus için)

```
✅ DOĞRU — her zaman semantic token kullan:
  className="bg-inv-bg text-inv-text font-heading"
  className="border border-inv-border rounded-inv-btn"
  style={{ color: 'var(--inv-accent)' }}

❌ YANLIŞ — hiçbir zaman primitive veya hardcode kullanma:
  className="bg-[#fdfaf6]"          ← hardcode hex
  className="text-stone-800"        ← Tailwind primitive
  className="bg-zinc-50"            ← Tailwind primitive
  style={{ color: '#8fa68e' }}      ← hardcode hex
  style={{ fontFamily: 'Cormorant Garamond' }}  ← hardcode font

❌ YANLIŞ — !important kullanma:
  className="!text-red-500"
```

**İstisna:** `white` ve `transparent` Tailwind keyword'leri kullanılabilir.

---

## 7. Font Yükleme (`app/layout.tsx`)

```tsx
import { Cormorant_Garamond, Jost } from 'next/font/google'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
})

// layout'ta:
// <html className={`${cormorant.variable} ${jost.variable}`}>

// tokens/invitation-base.css'de:
// --inv-font-heading: var(--font-cormorant), Georgia, serif;
// --inv-font-ui:      var(--font-jost), system-ui, sans-serif;
```

Temalar farklı font kullanmak isterse kendi `theme.css`'inde font variable'ı override eder ve `ThemeConfig.googleFonts` listesine ekler — layout dinamik olarak yükler.

---

## 8. Rengi Değiştirmek İstersen

Tek bir token'ı değiştirmen yeterli. Örnek:

**Aksan rengini sage'den dusty rose'a almak:**
```css
/* tokens/invitation-base.css içinde sadece şunu değiştir: */
--inv-accent:           var(--primitive-rose-400);  /* #c4847a */
--inv-accent-light:     var(--primitive-rose-100);
```

**Tüm siteyi daha soğuk hissettirmek:**
```css
/* primitives.css içinde linen renklerini biraz daha gri yap */
--primitive-linen-50:   #fafafa;   /* sarımsı değil, nötr */
--primitive-linen-100:  #f4f4f3;
```

**Sadece bir tema rengi değiştirmek:**
```css
/* themes/timeless/theme.css içinde */
[data-theme="timeless"] {
  --inv-accent: #a07850;   /* Altının biraz koyu tonu */
}
```

---

## Dosya Yapısı

```
src/
└── styles/
    ├── tokens/
    │   ├── primitives.css          ← Ham değerler — nadiren değişir
    │   ├── marketing.css           ← Marketing site semantic token'ları
    │   └── invitation-base.css     ← Davetiye base token'ları
    ├── globals.css                 ← @import'lar + global reset
    └── themes/
        ├── timeless.css            ← [data-theme="timeless"] override'ları
        ├── lavender.css
        └── [yeni-tema].css
```

`globals.css`:
```css
@import './tokens/primitives.css';
@import './tokens/marketing.css';
@import './tokens/invitation-base.css';

/* Temalar dinamik yüklenir — layout.tsx'de data-theme set edilince */
```
