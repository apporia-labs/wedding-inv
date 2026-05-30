export type IntroEffect = "splash" | "wax-seal" | "envelope" | "sweet-splash" | "peony-envelope" | "forest-envelope" | null;
export type ThemeCategory = "wedding" | "henna" | "save-the-date";
export type ThemePlan = "premium" | "exclusive" | "save-the-date";
export type CountdownVariant = "grid" | "ribbon";
export type ProgramVariant = "stacked" | "horizontal" | "vine" | "constellation";
export type VenueVariant = "split" | "stacked";
export type MenuVariant = "grid" | "editorial" | "showcase";
export type FAQVariant = "accordion" | "cards";
export type ThemeSceneId =
  | "countdown"
  | "story"
  | "venue"
  | "program"
  | "menu"
  | "iban"
  | "faq"
  | "contact"
  | "footer";
export type ThemeSceneAlign = "left" | "center" | "right";
export type ThemeScenePlacement = "top" | "bottom";

export interface ThemeSceneAsset {
  src: string;
  width?: string;
  align?: ThemeSceneAlign;
  placement?: ThemeScenePlacement;
  opacity?: string;
  offsetY?: string;
}

export interface ThemeCssVars {
  colorPrimary: string;
  colorSecondary: string;
  colorAccent: string;
  colorSurface: string;
  colorBackground: string;
  colorText: string;
  colorTextMuted: string;
  fontDisplay: string;
  fontBody: string;
  invBg: string;
  invBgAlt: string;
  invPaper: string;
  invPaperSoft: string;
  invTextPrimary: string;
  invTextSecondary: string;
  invTextMuted: string;
  invAccent: string;
  invAccentSoft: string;
  invBorder: string;
  invShadow: string;
  invFontDisplay: string;
  invFontBody: string;
  invFontUi: string;
  invHeadingXl: string;
  invSectionGap: string;
  invSectionGapSm: string;
  invRadiusCard: string;
  invButtonBg: string;
  invButtonText: string;
  invOrnamentOpacity: string;
  invCardWidth: string;
  invHeroMinHeight: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  category: ThemeCategory;
  plan: ThemePlan;
  isNew?: boolean;

  /** Asset paths relative to /public/themes/[id]/ */
  assets: {
    cover: string;
    divider?: string;
    ornament?: string;
    previewVideo?: string;
    iconSet: string;
    decorations?: {
      pageTop?: string;
      pageBottom?: string;
      heroCorner?: string;
      sectionMark?: string;
      sectionScenes?: Partial<Record<ThemeSceneId, ThemeSceneAsset>>;
    };
  };

  introEffect: IntroEffect;

  fonts: {
    display: string;
    body: string;
    ui?: string;
    googleFontsUrl: string;
  };

  sectionVariants?: {
    countdown?: CountdownVariant;
    program?: ProgramVariant;
    venue?: VenueVariant;
    menu?: MenuVariant;
    faq?: FAQVariant;
  };

  /** CSS custom property values — injected via [data-theme] selector */
  cssVars: ThemeCssVars;
}
