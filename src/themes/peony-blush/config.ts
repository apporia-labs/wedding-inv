import type { ThemeConfig } from "../types";

export const peonyBlushTheme: ThemeConfig = {
  id: "peony-blush",
  name: "Peony Blush",
  category: "wedding",
  plan: "exclusive",
  isNew: true,

  assets: {
    cover: "/themes/video-gif/vecteezy_beautiful-watercolor-floral-frame-with-pink-flowers_47346558.mp4",

    // Divider/ornament assets are used across hero and section headings.
    divider: "/themes/pngs/vecteezy_rose-flower-and-botanical-leaf-digital-painted_9597556.png",
    ornament: "/themes/pngs/vecteezy_rose-flower-and-botanical-leaf-digital-painted_9596747.png",
    iconSet: "/themes/peony-blush/icons/",
    decorations: {
      pageTop: undefined,
      pageBottom: undefined,
      heroCorner:
        "/themes/video-gif/vecteezy_beautiful-watercolor-floral-frame-with-pink-flowers_47346558.mp4",

      sectionMark: "/themes/pngs/vecteezy_rose-flower-and-botanical-leaf-digital-painted_9597556.png",
      sectionScenes: {
        countdown: {
          src: "/themes/video-gif/vecteezy_decorative-floral-arrangement-with-copy-space_9741250.mp4",
          width: "320px",
          placement: "top",
          align: "center",
          offsetY: "-30px",
          opacity: "0.95",
        },
        story: {
          src: "/themes/video-gif/vecteezy_beautiful-watercolor-floral-frame-with-pink-flowers_47346558.mp4",
          width: "360px",
          placement: "bottom",
          align: "center",
          offsetY: "40px",
          opacity: "0.85",
        },
        venue: {
          src: "/themes/video-gif/vecteezy_decorative-floral-arrangement-with-copy-space_9741250.mp4",
          width: "320px",
          placement: "top",
          align: "center",
          offsetY: "-40px",
          opacity: "0.9",
        },
        program: {
          src: "/themes/video-gif/vecteezy_beautiful-watercolor-floral-frame-with-pink-flowers_47346558.mp4",
          width: "360px",
          placement: "bottom",
          align: "center",
          offsetY: "30px",
          opacity: "0.8",
        },
        menu: {
          src: "/themes/video-gif/vecteezy_decorative-floral-arrangement-with-copy-space_9741250.mp4",
          width: "320px",
          placement: "top",
          align: "center",
          offsetY: "-20px",
          opacity: "0.85",
        },
        iban: {
          src: "/themes/video-gif/vecteezy_decorative-floral-arrangement-with-copy-space_9741250.mp4",
          width: "320px",
          placement: "bottom",
          align: "center",
          offsetY: "40px",
          opacity: "0.8",
        },
        faq: {
          src: "/themes/video-gif/vecteezy_beautiful-watercolor-floral-frame-with-pink-flowers_47346558.mp4",
          width: "360px",
          placement: "bottom",
          align: "center",
          offsetY: "30px",
          opacity: "0.8",
        },
        contact: {
          src: "/themes/video-gif/vecteezy_decorative-floral-arrangement-with-copy-space_9741250.mp4",
          width: "320px",
          placement: "top",
          align: "center",
          offsetY: "-25px",
          opacity: "0.85",
        },
        footer: {
          src: "/themes/video-gif/vecteezy_beautiful-watercolor-floral-frame-with-pink-flowers_47346558.mp4",
          width: "360px",
          placement: "bottom",
          align: "center",
          offsetY: "40px",
          opacity: "0.75",
        },
      },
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
    // Page level vars (watercolor pink + soft mauve)
    colorPrimary: "#3B1E2C",       // Deep peony plum for section headers
    colorSecondary: "#7A4A63",     // Dusty mauve
    colorAccent: "#B38E46",        // Antique warm gold
    colorSurface: "#FFFDFB",       // Warm cream paper background for page sections
    colorBackground: "#FBEFF3",    // Soft blush watercolor backdrop
    colorText: "#3B1E2C",          // High-contrast plum text
    colorTextMuted: "#9A7B8A",     // Muted plum


    fontDisplay: "'Cormorant Upright', Georgia, serif",
    fontBody: "'Lora', Georgia, serif",

    // Invitation card vars: Dark text on light cream card paper
    invBg: "#FBEFF3",              // Floating card backdrop (soft watercolor)
    invBgAlt: "#EFE1E8",
    invPaper: "#FFFDFB",           // LIGHT WARM CREAM CARD PAPER
    invPaperSoft: "#FBF5F8",

    invTextPrimary: "#3B1E2C",     // Deep peony plum
    invTextSecondary: "#7A4A63",   // Dusty mauve subheaders
    invTextMuted: "#9A7B8A",

    invAccent: "#B38E46",          // Antique warm gold
    invAccentSoft: "#F8E7F1",    // Light blush tint for highlights

    invBorder: "#E6D5DF",          // Soft sand-mauve border
    invShadow: "0 28px 90px rgba(92, 46, 78, 0.075), 0 4px 20px rgba(0, 0, 0, 0.04)",


    invFontDisplay: "'Cormorant Upright', Georgia, serif",
    invFontBody: "'Lora', Georgia, serif",
    invFontUi: "'Raleway', system-ui, sans-serif",

    invHeadingXl: "clamp(4rem, 14cqw, 8rem)",
    invSectionGap: "2.4rem",
    invSectionGapSm: "1.4rem",
    invRadiusCard: "8px",          // Elegant rounded corners

    invButtonBg: "#B38E46",
    invButtonText: "#FFFDFC",
    invOrnamentOpacity: "0.85",
    invCardWidth: "44rem",
    invHeroMinHeight: "100dvh",
  },
};
