"use client";

import React, { useState } from "react";
import { COPY } from "@/lib/copy";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

const INITIAL_SECTIONS = [
  { id: "program-desc", name: "PROGRAM AÇIKLAMALARI", visible: true },
  { id: "venue", name: "LOKASYON GÖRSELİ", visible: true },
  { id: "iban", name: "IBAN BİLGİSİ", visible: false },
  { id: "transport", name: "ULAŞIM & KONAKLAMA", visible: false },
  { id: "dress-code", name: "DRESS CODE", visible: false },
  { id: "menu", name: "MENÜ", visible: false },
  { id: "story", name: "HİKAYEMİZ", visible: false },
  { id: "kids", name: "ÇOCUKLAR", visible: false },
  { id: "faq", name: "SIKÇA SORULAN SORULAR", visible: false },
  { id: "program", name: "DÜĞÜN AKIŞI", visible: true },
  { id: "photos", name: "FOTOĞRAFLAR", visible: true },
  { id: "countdown", name: "GERİ SAYIM", visible: true },
  { id: "family", name: "AİLE BİLGİSİ", visible: true },
  { id: "contact", name: "İLETİŞİM", visible: true },
  { id: "hero", name: "ÜST YAZI", visible: true },
  { id: "footer", name: "ALT YAZI", visible: true },
];

export default function SectionVisibility() {
  const [sections, setSections] = useState(INITIAL_SECTIONS);

  const toggleSection = (id: string) => {
    setSections(sections.map(s => s.id === id ? { ...s, visible: !s.visible } : s));
  };

  return (
    <div className="space-y-4 border border-mk-border rounded-card p-6 bg-white">
      <h3 className="text-base font-semibold text-mk-text">
        {COPY.panel.settings.visibility.title}
      </h3>
      <div className="flex flex-wrap gap-3">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => toggleSection(section.id)}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
              section.visible
                ? "bg-mk-bg-subtle border-mk-border text-mk-text"
                : "bg-transparent border-mk-border text-mk-text-muted line-through"
            )}
          >
            {section.name}
            {section.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>
        ))}
      </div>
    </div>
  );
}
