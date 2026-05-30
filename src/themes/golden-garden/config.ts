import type { ThemeConfig } from "../types";

export const goldenGardenTheme: ThemeConfig = {
  id: "golden-garden",
  name: "Golden Garden",
  category: "wedding",
  plan: "exclusive",
  isNew: true,

  assets: {
    cover: "/themes/golden-garden/cover.svg",
    divider: "/themes/golden-garden/divider.svg",
    ornament: "/themes/golden-garden/ornament.svg",
    iconSet: "/themes/golden-garden/icons/",
    decorations: {
      pageTop: "/themes/golden-garden/top-garland.svg",
      pageBottom: "/themes/golden-garden/bottom-stem.svg",
      heroCorner: "/themes/golden-garden/hero-corner.svg",
      sectionMark: "/themes/golden-garden/rose-mark.svg",
      sectionScenes: {
        story: {
          src: "/themes/golden-garden/rose-branch.svg",
          align: "right",
          placement: "bottom",
          width: "min(16rem, 38cqw)",
          opacity: "0.88",
        },
        venue: {
          src: "/themes/golden-garden/rose-branch.svg",
          align: "left",
          placement: "bottom",
          width: "min(13rem, 30cqw)",
          opacity: "0.75",
        },
        program: {
          src: "/themes/golden-garden/ornament.svg",
          align: "center",
          placement: "bottom",
          width: "min(20rem, 52cqw)",
          opacity: "0.55",
        },
        menu: {
          src: "/themes/golden-garden/ornament.svg",
          align: "center",
          placement: "bottom",
          width: "min(18rem, 44cqw)",
          opacity: "0.45",
        },
        faq: {
          src: "/themes/golden-garden/rose-branch.svg",
          align: "right",
          placement: "bottom",
          width: "min(10rem, 24cqw)",
          opacity: "0.7",
        },
      },
    },
  },

  introEffect: "splash",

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
    // Palette: Deep burgundy × gold × warm cream
    colorPrimary: "#8B1A35",       // Deep rose / burgundy
    colorSecondary: "#C0395A",     // Rich rose
    colorAccent: "#D4AF37",        // Antique gold
    colorSurface: "#1A0A0F",       // Dark wine background
    colorBackground: "#120608",    // Near-black wine
    colorText: "#F4EEE4",          // Warm off-white
    colorTextMuted: "#C8A8B0",     // Muted rose-grey

    fontDisplay: "'Cormorant Upright', Georgia, serif",
    fontBody: "'Lora', Georgia, serif",

    // Invitation card vars
    invBg: "#1A0A0F",
    invBgAlt: "#22080E",
    invPaper: "#150610",
    invPaperSoft: "#200C14",

    invTextPrimary: "#F0E8DE",
    invTextSecondary: "#D4C0B8",
    invTextMuted: "#9A8088",

    invAccent: "#D4AF37",
    invAccentSoft: "#3A2010",       // Deep warm tint for card backgrounds

    invBorder: "#3A1020",
    invShadow: "0 32px 100px rgba(0, 0, 0, 0.75), 0 0 60px rgba(139, 26, 53, 0.15)",

    invFontDisplay: "'Cormorant Upright', Georgia, serif",
    invFontBody: "'Lora', Georgia, serif",
    invFontUi: "'Raleway', system-ui, sans-serif",

    invHeadingXl: "clamp(4rem, 14cqw, 8rem)",
    invSectionGap: "2.4rem",
    invSectionGapSm: "1.4rem",
    invRadiusCard: "4px",          // Very slight radius for a formal editorial feel

    invButtonBg: "#D4AF37",
    invButtonText: "#120608",
    invOrnamentOpacity: "0.92",
    invCardWidth: "44rem",
    invHeroMinHeight: "100dvh",
  },
};
