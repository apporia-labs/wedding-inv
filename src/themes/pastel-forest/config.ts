import type { ThemeConfig } from "../types";

export const pastelForestTheme: ThemeConfig = {
  id: "pastel-forest",
  name: "Pastel Forest",
  category: "wedding",
  plan: "exclusive",
  isNew: true,

  assets: {
    cover: "/themes/pastel-forest/opening-frame.png",
    divider: undefined,
    ornament: "/themes/pastel-forest/opening-frame.png",
    iconSet: "/themes/pastel-forest/icons/",
    decorations: {
      pageTop: undefined,
      pageBottom: undefined,
      heroCorner: undefined,
      sectionMark: "/themes/pastel-forest/vine-divider.svg",
      sectionScenes: {
        story: undefined,
        venue: { src: "/themes/pastel-forest/wedding-car.png", width: "260px", align: "center", placement: "top", offsetY: "-10px", opacity: "1" },
        program: { src: "/themes/pastel-forest/champagne-flutes.png", width: "130px", align: "center", placement: "bottom", offsetY: "40px", opacity: "0.9" },
      },
    },
  },

  introEffect: "splash",

  fonts: {
    display: "Playfair Display",
    body: "Montserrat",
    ui: "Inter",
googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Great+Vibes&family=Montserrat:wght@300;400;500&family=Inter:wght@300;400;500&display=swap",
  },

  sectionVariants: {
    countdown: "grid",
    program: "vine",
    venue: "split",
    menu: "showcase",
    faq: "accordion",
  },

  cssVars: {
    // Page level vars: Dark green text on light background
    colorPrimary: "#2D4A3E",       // Dark forest green
    colorSecondary: "#708A7C",     // Sage green
    colorAccent: "#D4AF37",        // Soft gold
    colorSurface: "#FCFDFB",       // Crisp white paper
    colorBackground: "#F2F5F3",    // Very light mint/gray backdrop
    colorText: "#2D4A3E",          
    colorTextMuted: "#879B90",     

    fontDisplay: "'Playfair Display', Georgia, serif",
    fontBody: "'Montserrat', sans-serif",

    // Invitation card vars
    invBg: "#F2F5F3",              
    invBgAlt: "#E6ECE9",
    invPaper: "#FCFDFB",           
    invPaperSoft: "#F7F9F8",

    invTextPrimary: "#2D4A3E",     
    invTextSecondary: "#4B6B5B",   
    invTextMuted: "#879B90",

    invAccent: "#D4AF37",          
    invAccentSoft: "#F3EFE6",      

    invBorder: "#DCE5E0",          
    invShadow: "0 28px 90px rgba(45, 74, 62, 0.08), 0 4px 20px rgba(0, 0, 0, 0.05)",

    invFontDisplay: "'Playfair Display', Georgia, serif",
    invFontBody: "'Montserrat', sans-serif",
    invFontUi: "'Inter', system-ui, sans-serif",

    invHeadingXl: "clamp(3.5rem, 12cqw, 7rem)",
    invSectionGap: "1rem",
    invSectionGapSm: "0.6rem",
    invRadiusCard: "8px",         

    invButtonBg: "#2D4A3E",
    invButtonText: "#FCFDFB",
    invOrnamentOpacity: "0.9",
    invCardWidth: "42rem",
    invHeroMinHeight: "auto",
  },
};
