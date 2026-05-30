import type { ThemeConfig } from "../types";

export const peonyBlush2Theme: ThemeConfig = {
  id: "peony-blush-2",
  name: "Peony Blush 2",
  category: "wedding",
  plan: "exclusive",
  isNew: true,

  assets: {
    cover: "/themes/peony-blush/cover.svg",
    divider: "/themes/peony-blush/section-mark.png",
    ornament: "/themes/peony-blush/section-mark.png",
    iconSet: "/themes/peony-blush/icons/",
    decorations: {
      pageTop: undefined,
      pageBottom: undefined,
      heroCorner: undefined,
      sectionMark: "/themes/peony-blush/section-mark.png",
    },
  },

  introEffect: "peony-envelope",

  fonts: {
    display: "Cormorant Upright",
    body: "Lora",
    ui: "Raleway",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Cormorant+Upright:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Raleway:wght@300;400;500;600&display=swap",
  },

  sectionVariants: {
    countdown: "grid",
    program: "vine",
    venue: "split",
    menu: "showcase",
    faq: "accordion",
  },

  cssVars: {
    colorPrimary: "#3D1D30",
    colorSecondary: "#7C4F6E",
    colorAccent: "#B38E46",
    colorSurface: "#FFFDFC",
    colorBackground: "#F8F3F6",
    colorText: "#3D1D30",
    colorTextMuted: "#8B6D82",

    fontDisplay: "'Cormorant Upright', Georgia, serif",
    fontBody: "'Lora', Georgia, serif",

    invBg: "#F8F3F6",
    invBgAlt: "#EDE0E7",
    invPaper: "#FFFDFC",
    invPaperSoft: "#FBF9F7",

    invTextPrimary: "#3D1D30",
    invTextSecondary: "#7C4F6E",
    invTextMuted: "#A08295",

    invAccent: "#B38E46",
    invAccentSoft: "#F8EDF4",

    invBorder: "#EBDCE4",
    invShadow: "0 28px 90px rgba(92, 46, 78, 0.08), 0 4px 20px rgba(0, 0, 0, 0.05)",

    invFontDisplay: "'Cormorant Upright', Georgia, serif",
    invFontBody: "'Lora', Georgia, serif",
    invFontUi: "'Raleway', system-ui, sans-serif",

    invHeadingXl: "clamp(4rem, 14cqw, 8rem)",
    invSectionGap: "2.4rem",
    invSectionGapSm: "1.4rem",
    invRadiusCard: "8px",

    invButtonBg: "#B38E46",
    invButtonText: "#FFFDFC",
    invOrnamentOpacity: "0.85",
    invCardWidth: "44rem",
    invHeroMinHeight: "100dvh",
  },
};

