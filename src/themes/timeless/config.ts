import type { ThemeConfig } from "../types";

export const timelessTheme: ThemeConfig = {
  id: "timeless",
  name: "Timeless",
  category: "wedding",
  plan: "exclusive",

  assets: {
    cover: "/themes/timeless/cover.svg",
    divider: "/themes/timeless/cotton-divider.svg",
    ornament: "/themes/timeless/cotton-branch.svg",
    previewVideo: "/themes/timeless/preview.mp4",
    iconSet: "/themes/timeless/icons/",
    decorations: {
      pageTop: "/themes/timeless/floral-spray.svg",
      pageBottom: "/themes/timeless/floral-spray.svg",
      heroCorner: "/themes/timeless/floral-corner.svg",
      sectionMark: "/themes/timeless/blossom-mark.svg",
      sectionScenes: {
        program: {
          src: "/themes/timeless/cotton-branch.svg",
          align: "right",
          placement: "bottom",
          width: "min(18rem, 44cqw)",
          opacity: "0.84",
        },
      },
    },
  },

  introEffect: "splash",

  fonts: {
    display: "Great Vibes",
    body: "Cormorant Garamond",
    ui: "Jost",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Great+Vibes&family=Jost:wght@400;500;600&display=swap",
  },

  sectionVariants: {
    countdown: "grid",
    program: "stacked",
    venue: "split",
    menu: "grid",
    faq: "accordion",
  },

  cssVars: {
    colorPrimary: "#7A625C",
    colorSecondary: "#B9ADA6",
    colorAccent: "#A58776",
    colorSurface: "#FFFFFF",
    colorBackground: "#F5F1EC",
    colorText: "#493E3B",
    colorTextMuted: "#8D7D78",
    fontDisplay: "'Great Vibes', cursive",
    fontBody: "'Cormorant Garamond', Georgia, serif",
    invBg: "#F3F0EC",
    invBgAlt: "#E9E4DE",
    invPaper: "#FFFDFC",
    invPaperSoft: "#F8F5F2",
    invTextPrimary: "#4B3F3C",
    invTextSecondary: "#745F5A",
    invTextMuted: "#A19591",
    invAccent: "#9C7A6F",
    invAccentSoft: "#E8E0DA",
    invBorder: "#DED6D0",
    invShadow: "0 28px 92px rgba(45, 38, 36, 0.12)",
    invFontDisplay: "'Great Vibes', cursive",
    invFontBody: "'Cormorant Garamond', Georgia, serif",
    invFontUi: "'Jost', system-ui, sans-serif",
    invHeadingXl: "clamp(4.35rem, 17cqw, 8.6rem)",
    invSectionGap: "2rem",
    invSectionGapSm: "1.25rem",
    invRadiusCard: "48px",
    invButtonBg: "#4B3F3C",
    invButtonText: "#FFFDFC",
    invOrnamentOpacity: "0.96",
    invCardWidth: "42rem",
    invHeroMinHeight: "100dvh",
  },
};
