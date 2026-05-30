# 14 — Teknik Mimari

> Projenin klasör yapısı, katman mimarisi ve kod organizasyonu.
> Bu dosyadaki yapıya uyulmadan yazılan kod kabul edilmez.
> Skeleton'lar birebir kullanılır — agent kendi yapısını icat etmez.

---

## Stack

```
Framework:    Next.js 14+ (App Router)
Dil:          TypeScript (strict mode)
Stil:         Tailwind CSS + CSS Custom Properties
Animasyon:    Framer Motion
Form:         React Hook Form + Zod
Tarih:        date-fns
Backend/DB:   Supabase (auth, DB, storage)
Hosting:      Vercel
```

---

## Temel Prensip: Katman Mimarisi

Her katman sadece bir altındakiyle konuşur. UI Supabase'i bilmez. Supabase UI'ı bilmez.

```
┌─────────────────────────────────────┐
│  Config & Constants                 │  ← Renkler, metinler, sabitler
│  lib/copy.ts · constants/ · themes/ │    Hiç değişmez, her yer okur
├─────────────────────────────────────┤
│  UI / Presentation                  │  ← Component'lar, sayfalar
│  components/ · app/                 │    Sadece gösterim, iş mantığı yok
├─────────────────────────────────────┤
│  Business Logic / Hooks             │  ← Hesaplama, validasyon, state
│  hooks/ · lib/validators/           │    Backend'den bağımsız
├─────────────────────────────────────┤
│  Service Layer  ← SOYUTLAMA SINIRI  │  ← Tek interface, N implementasyon
│  services/                          │    Supabase buraya kadar girer
├─────────────────────────────────────┤
│  Infrastructure                     │  ← Supabase client, env, middleware
│  lib/supabase/ · lib/env.ts         │    Dışarıya sızmaz
└─────────────────────────────────────┘
```

**Supabase → başka backend migration:** Sadece `lib/supabase/` ve `services/` değişir.
UI, hooks, validasyon, copy, tema → hiç dokunulmaz.

---

## Klasör Yapısı (tam)

```
src/
│
├── app/                              # Next.js App Router
│   ├── (marketing)/                  # Route group — layout ayrı
│   │   ├── layout.tsx                # Marketing layout (navbar + footer)
│   │   ├── page.tsx                  # / — Anasayfa
│   │   ├── tasarimlar/page.tsx       # /tasarimlar
│   │   ├── nasil-calisir/page.tsx    # /nasil-calisir
│   │   ├── fiyatlar/page.tsx         # /fiyatlar
│   │   ├── yorumlar/page.tsx         # /yorumlar
│   │   └── iletisim/page.tsx         # /iletisim
│   │
│   ├── (auth)/                       # Route group
│   │   ├── layout.tsx
│   │   ├── girisyap/page.tsx
│   │   └── kayitol/page.tsx
│   │
│   ├── (panel)/                      # Route group — auth gerekli
│   │   ├── layout.tsx                # Panel layout (4 tab + üst bar)
│   │   └── panel/
│   │       ├── page.tsx              # /panel → Davetiyem tab
│   │       ├── misafirler/page.tsx
│   │       ├── ayarlar/page.tsx
│   │       └── linkler/page.tsx
│   │
│   ├── demo/
│   │   └── [tema]/
│   │       └── page.tsx              # /demo/timeless vb.
│   │
│   ├── [slug]/
│   │   └── page.tsx                  # Gerçek davetiye
│   │
│   ├── api/
│   │   ├── rsvp/route.ts
│   │   ├── auth/callback/route.ts
│   │   └── og/[slug]/route.tsx       # Dynamic OG image
│   │
│   ├── layout.tsx                    # Root layout
│   └── globals.css                   # CSS custom properties, base styles
│
├── components/
│   ├── ui/                           # Primitive, tema-agnostik
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Toggle.tsx
│   │   ├── Accordion.tsx
│   │   └── index.ts                  # Barrel export
│   │
│   ├── invitation/                   # Davetiye section'ları
│   │   ├── SplashScreen.tsx
│   │   ├── HeroSection.tsx
│   │   ├── CountdownSection.tsx
│   │   ├── CarouselSection.tsx
│   │   ├── VenueSection.tsx
│   │   ├── ProgramSection.tsx
│   │   ├── MenuSection.tsx
│   │   ├── IbanSection.tsx
│   │   ├── RSVPSection.tsx
│   │   ├── FAQSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── InvitationFooter.tsx
│   │   ├── SectionDivider.tsx        # Temaya özel SVG/PNG divider
│   │   ├── MusicPlayer.tsx           # Hidden audio + köşe butonu
│   │   └── DemoBanner.tsx            # Sadece /demo/ sayfalarında
│   │
│   ├── panel/                        # Panel UI
│   │   ├── PanelTopBar.tsx           # Yardım · Önizle · Linkte aç · Yeni
│   │   ├── PanelTabs.tsx             # 4 tab navigasyonu
│   │   ├── LivePreview.tsx           # Davetiyem tab — canlı önizleme
│   │   ├── SectionBadge.tsx          # Tıklanabilir etiket overlay
│   │   ├── GuestList.tsx             # Misafirler tab
│   │   ├── GuestRow.tsx
│   │   ├── AttendanceStats.tsx       # Yeşil/pembe stat kartları
│   │   ├── MusicSelector.tsx         # Ayarlar — müzik seçimi
│   │   ├── ThemeSelector.tsx         # Ayarlar — tasarım seç
│   │   ├── SectionVisibility.tsx     # Ayarlar — bilgi kısımları
│   │   ├── OGPreview.tsx             # Linkler — WhatsApp önizleme
│   │   └── HelpModal.tsx             # Yardım modalı
│   │
│   └── marketing/                    # Anasayfa + diğer marketing sayfaları
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       ├── HeroSection.tsx
│       ├── ThemeGallery.tsx
│       ├── FeatureBlock.tsx
│       ├── PricingCard.tsx
│       └── TestimonialCard.tsx
│
├── themes/
│   ├── index.ts                      # Tema registry — tüm temalar burada
│   ├── types.ts                      # ThemeConfig tip tanımı
│   ├── timeless/
│   │   ├── config.ts                 # ThemeConfig objesi
│   │   ├── theme.css                 # CSS custom properties
│   │   └── assets/                   # divider.svg, ornament.svg, icons/
│   └── lavender/
│       ├── config.ts
│       ├── theme.css
│       └── assets/
│
├── services/                         # ← SUPABASE SINIRI
│   ├── types.ts                      # Shared interface'ler
│   ├── invitation.ts                 # getInvitation, updateInvitation
│   ├── rsvp.ts                       # submitRSVP, getRSVPs
│   ├── storage.ts                    # uploadPhoto, getPhotoUrl
│   ├── auth.ts                       # signIn, signOut, getSession
│   └── guest.ts                      # addGuest, updateGuestStatus
│
├── hooks/
│   ├── useCountdown.ts               # Geri sayım — setInterval
│   ├── useRSVP.ts                    # RSVP form state + submit
│   ├── useMusic.ts                   # Audio play/pause/loop
│   ├── useClipboard.ts               # IBAN kopyala
│   └── useInvitation.ts              # Panel — davetiye data + güncelleme
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts                 # Browser Supabase client
│   │   └── server.ts                 # Server Supabase client (SSR)
│   │
│   ├── copy.ts                       # Tüm UI metinleri — 07-kopya.md buraya gider
│   ├── env.ts                        # Tip güvenli env değişkenleri
│   ├── utils.ts                      # cn(), formatDate(), slugify()
│   ├── validators/
│   │   ├── rsvp.ts                   # Zod schema — RSVP formu
│   │   └── invitation.ts             # Zod schema — davetiye config
│   └── og.tsx                        # OG image template
│
├── constants/
│   ├── sections.ts                   # Section listesi, sırası, varsayılan görünürlük
│   ├── music.ts                      # Müzik listesi (isim, sanatçı, kategori, süre)
│   ├── allergies.ts                  # Alerji seçenekleri
│   └── slugs.ts                      # Rezerve slug listesi
│
├── types/
│   ├── invitation.ts                 # InvitationConfig, Section, ThemeConfig
│   ├── rsvp.ts                       # RSVPData, RSVPStatus
│   └── panel.ts                      # PanelTab, GuestStatus
│
└── middleware.ts                     # Auth guard — /panel rotaları
```

---

## Kritik Dosyalar — Skeleton'lar

### `src/lib/copy.ts`
Tüm Türkçe UI metinleri buradan gelir. Component kendi metin üretmez.

```typescript
export const COPY = {
  splash: {
    cta: "Dokunun",
  },
  countdown: {
    title: "Düğüne kalan süre",
    units: {
      days: "GÜN",
      hours: "SAAT",
      minutes: "DAKİKA",
      seconds: "SANİYE",
    },
    expired: "Bugün büyük gün! 🎉",
  },
  rsvp: {
    sectionTitle: "Katılım Bildirimi",
    subtitle: "Düğünümüzde sizi görmekten mutluluk duyarız.",
    attending: "✓ Evet, katılacağım",
    notAttending: "✗ Katılamıyorum",
    submitButton: "Gönder",
    success: {
      attending: (name: string) => `Teşekkürler, ${name}! 🎉 Yanıtınız alındı. Görüşmek üzere!`,
      notAttending: "Yanıtınız alındı. Anlayışınız için teşekkürler.",
    },
    alreadySubmitted: "Yanıtınız zaten alındı. Değişiklik için lütfen çiftle iletişime geçin.",
    demoWarning: "Bu bir demo davetiyesidir. Gerçek RSVP gönderilemez.",
    errors: {
      nameRequired: "Ad soyad gereklidir.",
      attendanceRequired: "Katılım durumunuzu seçiniz.",
      guestCountMin: "Kişi sayısı en az 1 olmalıdır.",
      invalidEmail: "Geçerli bir e-posta adresi girin.",
      invalidPhone: "Geçerli bir telefon numarası girin.",
    },
  },
  venue: {
    sectionTitle: "Mekan",
    directionsButton: "Yol Tarifi Al",
    calendarButton: "Takvime Ekle",
  },
  iban: {
    sectionTitle: "Hediye",
    copyButton: "Kopyala",
    copiedFeedback: "Kopyalandı!",
    showButton: "Göster",
    hideButton: "Gizle",
  },
  story: {
    sectionTitle: "Hikayemiz",
    subtitle: "Birlikte başladığımız hikaye...",
  },
  footer: {
    madeWith: "Made with love",
  },
  demo: {
    banner: "Bu bir demo davetiyesidir.",
    bannerCta: "Kendi davetiyeni oluştur →",
  },
  panel: {
    liveSync: "Yapılan her değişiklik tam zamanlı linkinize yansır",
    lockedSlug: "Link adresi (değiştirilemez)",
    lockedDate: "Link alındıktan sonra düğün tarihi değiştirilemez.",
    tabs: {
      invitation: "Davetiyem",
      guests: "Misafirler",
      settings: "Ayarlar",
      links: "Linkler",
    },
    topBar: {
      help: "Yardım",
      preview: "Önizle",
      openLink: "Linkte aç",
      newInvitation: "Yeni",
    },
    guests: {
      attending: "KATILACAK",
      declined: "REDDEDİLDİ",
      searchPlaceholder: "İsimle ara...",
      filters: {
        all: "Tümü",
        attending: "Katılacak",
        pending: "Beklemede",
        declined: "Reddetti",
      },
      exportButton: "Excel'e aktar",
      deleteButton: "Sil",
      addButton: "Misafir ekle",
      listTitle: "Misafir listesi",
    },
  },
} as const

export type CopyKey = typeof COPY
```

---

### `src/lib/env.ts`
Tip güvenli env. `process.env.X` direkt kullanılmaz, her zaman buradan erişilir.

```typescript
function requireEnv(key: string): string {
  const value = process.env[key]
  if (!value) throw new Error(`Missing env: ${key}`)
  return value
}

export const env = {
  supabaseUrl: requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
  supabaseAnonKey: requireEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  supabaseServiceKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  isDemo: process.env.NEXT_PUBLIC_IS_DEMO === "true",
} as const
```

---

### `src/lib/utils.ts`
Yardımcı fonksiyonlar.

```typescript
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format } from "date-fns"
import { tr } from "date-fns/locale"

// Tailwind class birleştirme
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// "20 Eylül 2026" formatı
export function formatWeddingDate(date: Date | string): string {
  return format(new Date(date), "d MMMM yyyy", { locale: tr })
}

// "zeynep-ve-can" → slug
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s")
    .replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}
```

---

### `src/types/invitation.ts`
Projenin merkezi tip dosyası.

```typescript
export type SectionId =
  | "hero"
  | "countdown"
  | "story"
  | "venue"
  | "program"
  | "menu"
  | "iban"
  | "rsvp"
  | "faq"
  | "contact"
  | "footer"

export interface ProgramItem {
  time: string
  title: string
  description?: string
}

export interface MenuItem {
  category: string
  items: string[]
}

export interface IbanEntry {
  bank: string
  accountHolder: string
  iban: string
}

export interface TimelineEntry {
  year: number
  title: string
  description: string
}

export interface InvitationConfig {
  // Kimlik
  slug: string
  themeId: string

  // Temel bilgiler (bazıları kilitli)
  brideFirstName: string
  groomFirstName: string
  brideFamilyNames?: string        // "Fatma & Mehmet Arslan"
  groomFamilyNames?: string

  weddingDate: string              // ISO: "2026-09-14" — KİLİTLİ
  weddingTime?: string             // "19:00"
  showTime: boolean

  // Hero
  welcomeMessage?: string

  // Mekan
  venueName?: string
  venueAddress?: string
  venueMapUrl?: string

  // Section içerikleri
  program?: ProgramItem[]
  menu?: MenuItem[]
  ibans?: IbanEntry[]
  faqItems?: { question: string; answer: string }[]
  contactBride?: string
  contactGroom?: string
  timeline?: TimelineEntry[]

  // Görünürlük (Ayarlar > Bilgi Kısımları)
  visibleSections: SectionId[]

  // Section sırası
  sectionOrder: SectionId[]

  // Davetiye ayarları
  rsvpHidden: boolean
  rsvpMaxGuests: 1 | 2 | null
  rsvpShowEmail: boolean
  rsvpShowPhone: boolean
  rsvpShowAllergy: boolean

  // Açılış efekti
  introEffect: "splash" | "wax-seal" | "envelope" | null

  // Müzik
  musicTrackId: string | null

  // OG meta
  ogTitle?: string
  ogDescription?: string
  ogImageUrl?: string

  // Fotoğraflar
  photos: string[]                 // Supabase Storage URL'leri
}
```

---

### `src/types/rsvp.ts`

```typescript
export type RSVPStatus = "attending" | "not_attending"
export type GuestStatus = "attending" | "pending" | "declined"

export type AllergyOption =
  | "gluten_free"
  | "lactose_free"
  | "vegetarian"
  | "vegan"
  | "nut_allergy"
  | "seafood_allergy"
  | "other"

export interface RSVPData {
  invitationId: string
  fullName: string
  status: RSVPStatus
  guestCount: number
  note?: string
  phone?: string
  email?: string
  allergies?: AllergyOption[]
}

export interface RSVP extends RSVPData {
  id: string
  createdAt: string
}
```

---

### `src/services/types.ts`
Service layer'ın dışarıya sunduğu interface'ler. Implementasyon değişebilir, interface değişmez.

```typescript
import type { InvitationConfig } from "@/types/invitation"
import type { RSVP, RSVPData } from "@/types/rsvp"

export interface InvitationService {
  getBySlug(slug: string): Promise<InvitationConfig | null>
  getByUserId(userId: string): Promise<InvitationConfig[]>
  create(data: Partial<InvitationConfig>): Promise<InvitationConfig>
  update(slug: string, data: Partial<InvitationConfig>): Promise<void>
}

export interface RSVPService {
  submit(data: RSVPData): Promise<void>
  getBySlug(slug: string): Promise<RSVP[]>
  hasSubmitted(slug: string, fingerprint: string): Promise<boolean>
}

export interface StorageService {
  uploadPhoto(file: File, slug: string): Promise<string>
  deletePhoto(url: string): Promise<void>
  uploadOGImage(file: File, slug: string): Promise<string>
}
```

---

### `src/services/rsvp.ts`
Supabase implementasyonu. Yarın Prisma geçişi → sadece bu dosya.

```typescript
import { createClient } from "@/lib/supabase/server"
import type { RSVPService } from "./types"
import type { RSVP, RSVPData } from "@/types/rsvp"

export const rsvpService: RSVPService = {
  async submit(data: RSVPData): Promise<void> {
    const supabase = createClient()
    const { error } = await supabase.from("rsvps").insert(data)
    if (error) throw new Error(`RSVP submit failed: ${error.message}`)
  },

  async getBySlug(slug: string): Promise<RSVP[]> {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("rsvps")
      .select("*")
      .eq("invitation_slug", slug)
      .order("created_at", { ascending: false })
    if (error) throw new Error(error.message)
    return data ?? []
  },

  async hasSubmitted(slug: string, fingerprint: string): Promise<boolean> {
    const supabase = createClient()
    const { count } = await supabase
      .from("rsvps")
      .select("*", { count: "exact", head: true })
      .eq("invitation_slug", slug)
      .eq("fingerprint", fingerprint)
    return (count ?? 0) > 0
  },
}
```

---

### `src/constants/sections.ts`
Section listesi ve varsayılan ayarlar.

```typescript
import type { SectionId } from "@/types/invitation"

export const DEFAULT_SECTION_ORDER: SectionId[] = [
  "hero",
  "countdown",
  "story",
  "venue",
  "program",
  "menu",
  "iban",
  "rsvp",
  "faq",
  "contact",
  "footer",
]

// Varsayılan görünür section'lar (Ayarlar > Bilgi Kısımları)
export const DEFAULT_VISIBLE_SECTIONS: SectionId[] = [
  "hero",
  "countdown",
  "story",
  "venue",
  "program",
  "rsvp",
  "footer",
]

export const SECTION_LABELS: Record<SectionId, string> = {
  hero: "ÜST YAZI",
  countdown: "GERİ SAYIM",
  story: "HİKAYEMİZ",
  venue: "LOKASYON GÖRSELİ",
  program: "DÜĞÜN AKIŞI",
  menu: "MENÜ",
  iban: "IBAN BİLGİSİ",
  rsvp: "KATILIM BİLDİRİMİ",
  faq: "SIKÇA SORULAN SORULAR",
  contact: "İLETİŞİM",
  footer: "ALT YAZI",
}
```

---

### `src/constants/music.ts`

```typescript
export interface MusicTrack {
  id: string
  title: string
  artist: string
  category: "instrumental"
  durationSeconds: number
  previewUrl: string   // Supabase Storage
  fullUrl: string
}

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: "til-the-end-of-time",
    title: "'Til the End of Time",
    artist: "Gamma Skies",
    category: "instrumental",
    durationSeconds: 185,
    previewUrl: "/music/previews/til-the-end-of-time.mp3",
    fullUrl: "/music/til-the-end-of-time.mp3",
  },
  {
    id: "always-with-you",
    title: "Always With You",
    artist: "Augustine",
    category: "instrumental",
    durationSeconds: 210,
    previewUrl: "/music/previews/always-with-you.mp3",
    fullUrl: "/music/always-with-you.mp3",
  },
  // ... diğer parçalar
]
```

---

### `src/constants/slugs.ts`
Davetiye slug'ı olarak kullanılamayan rezerve kelimeler.

```typescript
export const RESERVED_SLUGS = new Set([
  "demo",
  "panel",
  "girisyap",
  "kayitol",
  "fiyatlar",
  "tasarimlar",
  "nasil-calisir",
  "yorumlar",
  "iletisim",
  "satin-al",
  "api",
  "og",
  "kullanim-sartlari",
  "gizlilik-politikasi",
  "kvkk-aydinlatma",
  "cerez-politikasi",
  "mesafeli-satis-sozlesmesi",
  "iade-politikasi",
])

export function isReservedSlug(slug: string): boolean {
  return RESERVED_SLUGS.has(slug)
}
```

---

### `src/themes/types.ts`

```typescript
export type IntroEffect = "splash" | "wax-seal" | "envelope" | null
export type ThemeCategory = "wedding" | "henna" | "save-the-date"
export type ThemePlan = "premium" | "exclusive" | "save-the-date"

export interface ThemeConfig {
  id: string
  name: string                   // "Timeless", "Lavender"
  category: ThemeCategory
  plan: ThemePlan
  isNew?: boolean

  // Asset path'leri (public/themes/[id]/ altında)
  assets: {
    cover: string                // Kapak görseli (splash + OG)
    divider: string              // Section arası divider SVG
    ornament: string             // Hero ornament
    previewVideo?: string        // Tasarımlar sayfası hover video
    iconSet: string              // Ikon klasörü path'i
  }

  // Intro
  introEffect: IntroEffect

  // Font
  fonts: {
    display: string              // "Cormorant Garamond"
    body: string                 // "Lato"
    googleFontsUrl: string
  }

  // CSS custom property değerleri
  // globals.css'e inject edilir: [data-theme="timeless"] { --color-primary: ... }
  cssVars: {
    colorPrimary: string
    colorSecondary: string
    colorAccent: string
    colorSurface: string
    colorBackground: string
    colorText: string
    colorTextMuted: string
    fontDisplay: string
    fontBody: string
  }
}
```

---

### `src/themes/index.ts`

```typescript
import type { ThemeConfig } from "./types"
import { timelessTheme } from "./timeless/config"
import { lavenderTheme } from "./lavender/config"

export const THEMES: ThemeConfig[] = [
  timelessTheme,
  lavenderTheme,
]

export function getTheme(id: string): ThemeConfig {
  const theme = THEMES.find(t => t.id === id)
  if (!theme) throw new Error(`Theme not found: ${id}`)
  return theme
}

export function getThemesByCategory(category: ThemeConfig["category"]) {
  return THEMES.filter(t => t.category === category)
}
```

---

### `src/themes/timeless/config.ts`

```typescript
import type { ThemeConfig } from "../types"

export const timelessTheme: ThemeConfig = {
  id: "timeless",
  name: "Timeless",
  category: "wedding",
  plan: "exclusive",

  assets: {
    cover: "/themes/timeless/cover.jpg",
    divider: "/themes/timeless/divider.svg",
    ornament: "/themes/timeless/ornament.svg",
    previewVideo: "/themes/timeless/preview.mp4",
    iconSet: "/themes/timeless/icons/",
  },

  introEffect: "wax-seal",

  fonts: {
    display: "Cormorant Garamond",
    body: "Lato",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Lato:wght@300;400&display=swap",
  },

  cssVars: {
    colorPrimary: "#6B4F3A",
    colorSecondary: "#C4A882",
    colorAccent: "#8B6914",
    colorSurface: "#FAF7F2",
    colorBackground: "#F5EFE6",
    colorText: "#2C1810",
    colorTextMuted: "#8C7260",
    fontDisplay: "'Cormorant Garamond', serif",
    fontBody: "'Lato', sans-serif",
  },
}
```

---

### `src/app/globals.css`
CSS custom properties sistemi.

```css
/* Base tema değişkenleri — her tema override eder */
:root {
  --color-primary: #6B4F3A;
  --color-secondary: #C4A882;
  --color-accent: #8B6914;
  --color-surface: #FAF7F2;
  --color-background: #F5EFE6;
  --color-text: #2C1810;
  --color-text-muted: #8C7260;
  --font-display: 'Cormorant Garamond', serif;
  --font-body: 'Lato', sans-serif;
}

/* Tema override'ları — ThemeConfig.cssVars'dan üretilir */
[data-theme="lavender"] {
  --color-primary: #7B68A4;
  --color-secondary: #B8AACF;
  --color-surface: #F8F7FC;
  --color-background: #F0EDF8;
  --color-text: #2D2140;
  --font-display: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
}

/* Tailwind'e bağlanan CSS var'lar */
.text-primary { color: var(--color-primary); }
.bg-surface { background-color: var(--color-surface); }
.font-display { font-family: var(--font-display); }
```

---

### `src/hooks/useCountdown.ts`

```typescript
import { useState, useEffect } from "react"
import { differenceInSeconds } from "date-fns"

interface CountdownValues {
  days: number
  hours: number
  minutes: number
  seconds: number
  isExpired: boolean
}

export function useCountdown(targetDate: string): CountdownValues {
  const [values, setValues] = useState<CountdownValues>(calculate(targetDate))

  useEffect(() => {
    const timer = setInterval(() => {
      setValues(calculate(targetDate))
    }, 1000)
    return () => clearInterval(timer)
  }, [targetDate])

  return values
}

function calculate(targetDate: string): CountdownValues {
  const total = differenceInSeconds(new Date(targetDate), new Date())
  if (total <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true }

  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    isExpired: false,
  }
}
```

---

### `src/lib/validators/rsvp.ts`

```typescript
import { z } from "zod"

export const rsvpSchema = z.object({
  fullName: z.string().min(2, "Ad soyad gereklidir."),
  status: z.enum(["attending", "not_attending"], {
    required_error: "Katılım durumunuzu seçiniz.",
  }),
  guestCount: z.number().min(1, "Kişi sayısı en az 1 olmalıdır.").max(20),
  note: z.string().max(500).optional(),
  phone: z.string().regex(/^(\+90|0)?[0-9]{10}$/, "Geçerli bir telefon numarası girin.").optional().or(z.literal("")),
  email: z.string().email("Geçerli bir e-posta adresi girin.").optional().or(z.literal("")),
  allergies: z.array(z.enum([
    "gluten_free", "lactose_free", "vegetarian",
    "vegan", "nut_allergy", "seafood_allergy", "other",
  ])).optional(),
})

export type RSVPFormValues = z.infer<typeof rsvpSchema>
```

---

### `src/middleware.ts`

```typescript
import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"
import { env } from "@/lib/env"

export async function middleware(request: NextRequest) {
  const response = NextResponse.next()
  const { pathname } = request.nextUrl

  // Sadece /panel rotalarını koru
  if (!pathname.startsWith("/panel")) return response

  const supabase = createServerClient(
    env.supabaseUrl,
    env.supabaseAnonKey,
    { cookies: { get: (name) => request.cookies.get(name)?.value } }
  )

  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    return NextResponse.redirect(new URL("/girisyap", request.url))
  }

  return response
}

export const config = {
  matcher: ["/panel/:path*"],
}
```

---

## Kurallar (agent için)

1. **`lib/copy.ts` dışında Türkçe metin yok.** Component içinde string literal → reddedilir.
2. **`process.env.X` direkt kullanım yok.** Her zaman `env.X` üzerinden.
3. **Supabase import'u `services/` dışına çıkmaz.** Component veya hook içinde `supabase.from()` → reddedilir.
4. **Her section bağımsız component'tır.** `RSVPSection` kendi dışındaki section'ı bilmez.
5. **`cn()` olmadan className birleştirme yok.** Template literal ile class birleştirme → reddedilir.
6. **Tema CSS'i `[data-theme]` selector ile gelir.** Tema rengini hardcode etmek → reddedilir.
7. **`InvitationConfig` dışında davetiye data tipi yok.** Başka yerde tip tanımı → reddedilir.
