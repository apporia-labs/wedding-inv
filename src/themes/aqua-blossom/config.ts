import type { ThemeConfig } from "../types";

export const aquaBlossomTheme: ThemeConfig = {
  id: "aqua-blossom",
  name: "Aqua Blossom",
  category: "wedding",
  plan: "premium",
  isNew: true,

  assets: {
    cover: "/themes/aqua-blossom/cover.svg",
    divider: "/themes/aqua-blossom/divider.svg",
    ornament: "/themes/aqua-blossom/floral-bouquet.svg",
    iconSet: "/themes/aqua-blossom/icons/",
    decorations: {
      pageTop: "/themes/aqua-blossom/botanical-spray.svg",
      pageBottom: "/themes/aqua-blossom/botanical-spray.svg",
      heroCorner: "/themes/aqua-blossom/leaf-corner.svg",
      sectionMark: "/themes/aqua-blossom/blossom-mark.svg",
      sectionScenes: {
        countdown: {
          src: "/themes/aqua-blossom/botanical-spray.svg",
          align: "right",
          placement: "bottom",
          width: "min(16rem, 42cqw)",
          opacity: "0.54",
        },
        program: {
          src: "/themes/aqua-blossom/floral-bouquet.svg",
          align: "center",
          placement: "bottom",
          width: "min(26rem, 68cqw)",
          opacity: "0.94",
        },
        faq: {
          src: "/themes/aqua-blossom/leaf-corner.svg",
          align: "left",
          placement: "bottom",
          width: "min(14rem, 34cqw)",
          opacity: "0.62",
        },
      },
    },
  },

  introEffect: "splash",

  fonts: {
    display: "Parisienne",
    body: "Cormorant Garamond",
    ui: "Jost",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Parisienne&family=Jost:wght@400;500;600&display=swap",
  },

  sectionVariants: {
    countdown: "ribbon",
    program: "stacked",
    venue: "stacked",
    menu: "grid",
    faq: "cards",
  },

  cssVars: {
    colorPrimary: "#6B5361",
    colorSecondary: "#BFAAB3",
    colorAccent: "#8E4C6C",
    colorSurface: "#FFFFFF",
    colorBackground: "#DCEDE9",
    colorText: "#3E3941",
    colorTextMuted: "#776A72",
    fontDisplay: "'Parisienne', cursive",
    fontBody: "'Cormorant Garamond', Georgia, serif",
    invBg: "#DDEDE8",
    invBgAlt: "#CFE3DD",
    invPaper: "#FFFDFC",
    invPaperSoft: "#F7F4F2",
    invTextPrimary: "#403944",
    invTextSecondary: "#6F636B",
    invTextMuted: "#A59AA0",
    invAccent: "#8B4F6E",
    invAccentSoft: "#F0DDE7",
    invBorder: "#DDD8DA",
    invShadow: "0 28px 90px rgba(56, 50, 61, 0.14)",
    invFontDisplay: "'Parisienne', cursive",
    invFontBody: "'Cormorant Garamond', Georgia, serif",
    invFontUi: "'Jost', system-ui, sans-serif",
    invHeadingXl: "clamp(4.2rem, 15cqw, 8.2rem)",
    invSectionGap: "2.2rem",
    invSectionGapSm: "1.4rem",
    invRadiusCard: "54px",
    invButtonBg: "#433841",
    invButtonText: "#FFFDFC",
    invOrnamentOpacity: "0.98",
    invCardWidth: "42rem",
    invHeroMinHeight: "100dvh",
  },
};
