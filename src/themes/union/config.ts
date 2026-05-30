import type { ThemeConfig } from "../types";

export const unionTheme: ThemeConfig = {
  id: "union",
  name: "Union",
  category: "wedding",
  plan: "exclusive",

  assets: {
    cover: "/themes/union/hand-sketch.svg",
    divider: "/themes/union/heart-divider.svg",
    ornament: "/themes/union/hand-sketch.svg",
    previewVideo: "/themes/union/preview.mp4",
    iconSet: "/themes/union/icons/",
    decorations: {
      pageTop: "/themes/union/top-sketch.svg",
      pageBottom: "/themes/union/bottom-sketch.svg",
      heroCorner: "/themes/union/corner-sketch.svg",
      sectionMark: "/themes/union/heart-mark.svg",
      sectionScenes: {
        story: {
          src: "/themes/union/hero-sketch.svg",
          align: "center",
          placement: "bottom",
          width: "min(18rem, 44cqw)",
          opacity: "0.52",
        },
        program: {
          src: "/themes/union/hand-sketch.svg",
          align: "center",
          placement: "bottom",
          width: "min(20rem, 48cqw)",
          opacity: "0.68",
        },
      },
    },
  },

  introEffect: "splash",

  fonts: {
    display: "Mr De Haviland",
    body: "Cormorant Garamond",
    ui: "Jost",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Mr+De+Haviland&family=Jost:wght@400;500;600&display=swap",
  },

  sectionVariants: {
    countdown: "ribbon",
    program: "horizontal",
    venue: "stacked",
    menu: "editorial",
    faq: "cards",
  },

  cssVars: {
    colorPrimary: "#1F2937", // Charcoal Gray
    colorSecondary: "#6B7280",
    colorAccent: "#9CA3AF",
    colorSurface: "#FFFFFF",
    colorBackground: "#F9FAFB", // Subtle Paper White
    colorText: "#111827",
    colorTextMuted: "#4B5563",
    fontDisplay: "'Mr De Haviland', cursive",
    fontBody: "'Cormorant Garamond', Georgia, serif",
    invBg: "#F3F4F6",
    invBgAlt: "#E5E7EB",
    invPaper: "#FFFFFF",
    invPaperSoft: "#FAFAFA",
    invTextPrimary: "#111827",
    invTextSecondary: "#374151",
    invTextMuted: "#6B7280",
    invAccent: "#4B5563",
    invAccentSoft: "#F3F4F6",
    invBorder: "#D1D5DB",
    invShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)",
    invFontDisplay: "'Mr De Haviland', cursive",
    invFontBody: "'Cormorant Garamond', Georgia, serif",
    invFontUi: "'Jost', system-ui, sans-serif",
    invHeadingXl: "clamp(4.5rem, 15cqw, 9rem)",
    invSectionGap: "3rem",
    invSectionGapSm: "1.5rem",
    invRadiusCard: "12px", // Sharper, paper-like corners as in image
    invButtonBg: "#111827",
    invButtonText: "#FFFFFF",
    invOrnamentOpacity: "0.85",
    invCardWidth: "40rem",
    invHeroMinHeight: "100dvh",
  },
};
