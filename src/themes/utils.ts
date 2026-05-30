import type { CSSProperties } from "react";
import type { ThemeConfig, ThemeCssVars } from "./types";

type ThemeStyle = CSSProperties & Record<`--${string}`, string>;

const CSS_VAR_MAP = {
  colorPrimary: "--theme-color-primary",
  colorSecondary: "--theme-color-secondary",
  colorAccent: "--theme-color-accent",
  colorSurface: "--theme-color-surface",
  colorBackground: "--theme-color-background",
  colorText: "--theme-color-text",
  colorTextMuted: "--theme-color-text-muted",
  fontDisplay: "--theme-font-display",
  fontBody: "--theme-font-body",
  invBg: "--inv-bg",
  invBgAlt: "--inv-bg-alt",
  invPaper: "--inv-paper",
  invPaperSoft: "--inv-paper-soft",
  invTextPrimary: "--inv-text-primary",
  invTextSecondary: "--inv-text-secondary",
  invTextMuted: "--inv-text-muted",
  invAccent: "--inv-accent",
  invAccentSoft: "--inv-accent-soft",
  invBorder: "--inv-border",
  invShadow: "--inv-shadow",
  invFontDisplay: "--inv-font-display",
  invFontBody: "--inv-font-body",
  invFontUi: "--inv-font-ui",
  invHeadingXl: "--inv-heading-xl",
  invSectionGap: "--inv-section-gap",
  invSectionGapSm: "--inv-section-gap-sm",
  invRadiusCard: "--inv-radius-card",
  invButtonBg: "--inv-button-bg",
  invButtonText: "--inv-button-text",
  invOrnamentOpacity: "--inv-ornament-opacity",
  invCardWidth: "--inv-card-width",
  invHeroMinHeight: "--inv-hero-min-height",
} satisfies Record<keyof ThemeCssVars, `--${string}`>;

export function themeToCssVars(theme: ThemeConfig): ThemeStyle {
  return Object.entries(theme.cssVars).reduce<ThemeStyle>((style, [key, value]) => {
    const cssVar = CSS_VAR_MAP[key as keyof ThemeCssVars];
    style[cssVar] = value;
    return style;
  }, {});
}
