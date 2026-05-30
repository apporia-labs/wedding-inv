import type { ThemeConfig } from "./types";

import { aquaBlossomTheme } from "./aqua-blossom/config";
import { carnationPoemTheme } from "./carnation-poem/config";
import { timelessTheme } from "./timeless/config";
import { unionTheme } from "./union/config";
import { celestialGlowTheme } from "./celestial-glow/config";
import { pastelForestTheme } from "./pastel-forest/config";

export const THEMES: ThemeConfig[] = [
  carnationPoemTheme,
  timelessTheme,
  aquaBlossomTheme,
  unionTheme,
  celestialGlowTheme,
  pastelForestTheme,
];

export function getTheme(id: string): ThemeConfig {
  const theme = THEMES.find((t) => t.id === id);
  if (!theme) throw new Error(`Theme not found: ${id}`);
  return theme;
}

export function getThemesByCategory(category: ThemeConfig["category"]) {
  return THEMES.filter((t) => t.category === category);
}

