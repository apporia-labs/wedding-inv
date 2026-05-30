"use client";

import React, { useState } from "react";
import { COPY } from "@/lib/copy";
import { cn } from "@/lib/utils";
import { THEMES } from "@/themes";
import type { LayoutConfig } from "@/app/(panel)/panel/DavetiyemClient";

const CATEGORIES = [
  { id: "wedding", label: COPY.panel.settings.design.categories.wedding },
  { id: "henna", label: COPY.panel.settings.design.categories.henna },
  { id: "save-the-date", label: COPY.panel.settings.design.categories.saveTheDate },
];

interface ThemeSelectorProps {
  layoutConfig?: LayoutConfig;
  setLayoutConfig?: React.Dispatch<React.SetStateAction<LayoutConfig>>;
}

export default function ThemeSelector({ layoutConfig, setLayoutConfig }: ThemeSelectorProps) {
  const [activeCategory, setActiveCategory] = useState("wedding");
  
  const filteredThemes = THEMES.filter((t) => t.category === activeCategory);
  const currentThemeId = layoutConfig?.themeId || "carnation-poem";

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold tracking-wider text-mk-text uppercase">
        {COPY.panel.settings.design.title}
      </h3>
      
      {/* Category Tabs */}
      <div className="flex gap-6 border-b border-mk-border">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              "pb-2 text-sm font-medium transition-colors border-b-2",
              activeCategory === cat.id
                ? "border-mk-text text-mk-text"
                : "border-transparent text-mk-text-secondary hover:text-mk-text"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Theme Gallery */}
      <div className="flex gap-6 overflow-x-auto py-2 pb-6 px-1 -mx-1 custom-scrollbar snap-x snap-mandatory">
        {filteredThemes.map((theme) => (
          <button
            key={theme.id}
            onClick={() => setLayoutConfig?.(prev => ({ ...prev, themeId: theme.id }))}
            className="flex flex-col gap-3 min-w-[160px] md:min-w-[200px] text-left group snap-start"
          >
            <div className={cn(
              "w-full aspect-[1/1.4] bg-[#FCFBF9] rounded-xl border transition-all duration-300 shadow-sm overflow-hidden",
              currentThemeId === theme.id 
                ? "border-[#1A1514] ring-1 ring-[#1A1514] shadow-md" 
                : "border-[#EFEBE5] group-hover:border-[#D5C9C1]"
            )}>
              {/* Cover Image */}
              <img 
                src={theme.assets.cover} 
                alt={theme.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className={cn(
              "text-sm font-bold tracking-wide",
              currentThemeId === theme.id ? "text-[#1A1514]" : "text-[#8C8276] group-hover:text-[#1A1514]"
            )}>
              {theme.name}
            </span>
          </button>
        ))}
      </div>

      {/* Custom Colors Section */}
      <div className="pt-6 border-t border-mk-border space-y-6">
        {/* Wax Seal Color Option */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-mk-text-secondary">
            Mühür Rengi
          </h4>
          <div className="flex gap-4">
            {[
              { id: "gold", name: "Lüks Altın", bg: "bg-amber-500" },
              { id: "rose", name: "Rose Gold", bg: "bg-[#e5b6b1]" },
              { id: "burgundy", name: "Mürdüm/Bordo", bg: "bg-[#7c1d3f]" },
              { id: "emerald", name: "Kraliyet Zümrüdü", bg: "bg-[#0b5c46]" },
            ].map((color) => (
              <button
                key={color.id}
                type="button"
                onClick={() => setLayoutConfig?.(prev => ({ ...prev, sealColor: color.id as any }))}
                className={cn(
                  "w-8 h-8 rounded-full border border-stone-200 transition-all flex items-center justify-center relative",
                  layoutConfig?.sealColor === color.id 
                    ? "ring-2 ring-offset-2 ring-stone-900 scale-110 shadow-sm" 
                    : "hover:scale-105"
                )}
                title={color.name}
              >
                <span className={cn("w-6 h-6 rounded-full block shadow-inner", color.bg)} />
              </button>
            ))}
          </div>
        </div>

        {/* Paper Background Color Option */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-mk-text-secondary">
            Zarf & Kağıt Rengi
          </h4>
          <div className="flex gap-4">
            {[
              { id: "ivory", name: "Keten Fildişi", bg: "bg-[#FCFAF6]" },
              { id: "sage", name: "Adaçayı Yeşili", bg: "bg-[#E2EBE2]" },
              { id: "blush", name: "Pudra Pembe", bg: "bg-[#F7EDED]" },
              { id: "emerald", name: "Zümrüt Yeşili", bg: "bg-[#EBF2EE]" },
            ].map((color) => (
              <button
                key={color.id}
                type="button"
                onClick={() => setLayoutConfig?.(prev => ({ ...prev, paperColor: color.id as any }))}
                className={cn(
                  "w-8 h-8 rounded-full border border-stone-200 transition-all flex items-center justify-center relative",
                  layoutConfig?.paperColor === color.id 
                    ? "ring-2 ring-offset-2 ring-stone-900 scale-110 shadow-sm" 
                    : "hover:scale-105"
                )}
                title={color.name}
              >
                <span className={cn("w-6 h-6 rounded-full block shadow-inner border border-stone-100", color.bg)} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs text-mk-text-muted mt-6">
        {COPY.panel.settings.design.notice}
      </p>
    </div>
  );
}
