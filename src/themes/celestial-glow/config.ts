import type { ThemeConfig } from "../types";

export const celestialGlowTheme: ThemeConfig = {
  id: "celestial-glow",
  name: "Celestial Glow",
  category: "wedding",
  plan: "premium",
  isNew: true,

  assets: {
    cover: "/themes/celestial-glow/cover.svg",
    divider: "/themes/celestial-glow/divider.svg",
    ornament: "/themes/celestial-glow/ornament.svg",
    iconSet: "/themes/celestial-glow/icons/",
    decorations: {
      pageTop: "/themes/celestial-glow/top-stars.svg",
      pageBottom: "/themes/celestial-glow/bottom-stars.svg",
      heroCorner: "/themes/celestial-glow/corner-moon.svg",
      sectionMark: "/themes/celestial-glow/star-mark.svg",
      sectionScenes: {
        story: {
          src: "/themes/celestial-glow/ornament.svg",
          align: "center",
          placement: "bottom",
          width: "min(16rem, 40cqw)",
          opacity: "0.6",
        },
        program: {
          src: "/themes/celestial-glow/top-stars.svg",
          align: "center",
          placement: "bottom",
          width: "min(24rem, 60cqw)",
          opacity: "0.8",
        },
      },
    },
  },

  introEffect: "forest-envelope",

  fonts: {
    display: "Pinyon Script",
    body: "Cormorant Garamond",
    ui: "Jost",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Pinyon+Script&family=Jost:wght@400;500;600&display=swap",
  },

  sectionVariants: {
    countdown: "grid",
    program: "constellation",
    venue: "split",
    menu: "grid",
    faq: "accordion",
  },

  cssVars: {
    colorPrimary: "#D4AF37", // Gold
    colorSecondary: "#A58C46", // Dark Gold
    colorAccent: "#F3E5AB", // Light Gold / Champagne
    colorSurface: "#0B132B", // Deep Navy
    colorBackground: "#050914", // Very Dark Navy / Black
    colorText: "#F8F9FA", // Off White
    colorTextMuted: "#B0B5C1", // Light Blue/Grey
    fontDisplay: "'Pinyon Script', cursive",
    fontBody: "'Cormorant Garamond', Georgia, serif",
    invBg: "#0B132B",
    invBgAlt: "#0E1836",
    invPaper: "#080F22",
    invPaperSoft: "#121C3A",
    invTextPrimary: "#EAEBEE",
    invTextSecondary: "#C2C7D0",
    invTextMuted: "#8892A3",
    invAccent: "#D4AF37",
    invAccentSoft: "#362C15", // Dark Gold Tint for backgrounds
    invBorder: "#1C2A4F",
    invShadow: "0 28px 90px rgba(0, 0, 0, 0.6)",
    invFontDisplay: "'Pinyon Script', cursive",
    invFontBody: "'Cormorant Garamond', Georgia, serif",
    invFontUi: "'Jost', system-ui, sans-serif",
    invHeadingXl: "clamp(4.2rem, 15cqw, 8.2rem)",
    invSectionGap: "2.5rem",
    invSectionGapSm: "1.5rem",
    invRadiusCard: "16px",
    invButtonBg: "#D4AF37",
    invButtonText: "#050914",
    invOrnamentOpacity: "0.95",
    invCardWidth: "42rem",
    invHeroMinHeight: "100dvh",
  },
};
