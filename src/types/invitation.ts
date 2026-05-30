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
  | "footer";

export type InvitationRenderMode = "live" | "demo";

export type ProgramIcon =
  | "welcome"
  | "ceremony"
  | "photos"
  | "dinner"
  | "cake"
  | "dance";

export interface ProgramItem {
  time: string;
  title: string;
  description?: string;
  icon?: ProgramIcon;
}

export interface MenuItem {
  category: string;
  items: string[];
}

export interface IbanEntry {
  bank: string;
  accountHolder: string;
  iban: string;
}

export interface TimelineEntry {
  year: number;
  title: string;
  description: string;
}

export interface InvitationConfig {
  // Identity
  slug: string;
  themeId: string;

  // Core info (some locked)
  brideFirstName: string;
  groomFirstName: string;
  brideFamilyNames?: string;
  groomFamilyNames?: string;

  weddingDate: string; // ISO: "2026-09-14" — LOCKED
  weddingTime?: string; // "19:00"
  showTime: boolean;

  // Hero
  welcomeMessage?: string;
  heroEyebrow?: string;
  dressCode?: string;
  storySubtitle?: string;
  rsvpDeadline?: string;

  // Venue
  venueCity?: string;
  venueName?: string;
  venueAddress?: string;
  venueMapUrl?: string;
  venueDirectionsUrl?: string;
  venueAppleMapsUrl?: string;
  venueTimeRange?: string;
  venuePhotoUrl?: string;

  // Section contents
  program?: ProgramItem[];
  menu?: MenuItem[];
  ibans?: IbanEntry[];
  faqItems?: { question: string; answer: string }[];
  contactBride?: string;
  contactGroom?: string;
  timeline?: TimelineEntry[];

  // Visibility (Settings > Sections)
  visibleSections: SectionId[];

  // Section order
  sectionOrder: SectionId[];

  // RSVP settings
  rsvpHidden: boolean;
  rsvpMaxGuests: 1 | 2 | null;
  rsvpShowEmail: boolean;
  rsvpShowPhone: boolean;
  rsvpShowAllergy: boolean;

  // Intro effect
  introEffect: "splash" | "wax-seal" | "envelope" | "sweet-splash" | "peony-envelope" | "forest-envelope" | null;

  // Music
  musicTrackId: string | null;

  // OG meta
  ogTitle?: string;
  ogDescription?: string;
  ogImageUrl?: string;

  // Photos
  photos: string[];
}
