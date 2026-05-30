import type { SectionId } from "@/types/invitation";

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
];

export const DEFAULT_VISIBLE_SECTIONS: SectionId[] = [
  "hero",
  "countdown",
  "story",
  "venue",
  "program",
  "rsvp",
  "footer",
];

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
};
