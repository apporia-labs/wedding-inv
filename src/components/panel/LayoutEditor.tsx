import React from "react";
import { GripVertical, Type, Palette, MoveVertical, Eye, EyeOff, Plus } from "lucide-react";
import { Reorder } from "framer-motion";
import { useDraggable, useDroppable } from '@dnd-kit/core';
import type { LayoutConfig, BlockId } from "@/app/(panel)/panel/DavetiyemClient";

const BLOCK_NAMES: Record<BlockId, string> = {
  hero: "Üst Başlık",
  family: "Aile Bilgileri",
  story: "Hikayemiz",
  countdown: "Geri Sayım",
  venue: "Tarih ve Mekan",
  menu: "Menü",
  photos: "Fotoğraf Galerisi",
  iban: "Hediye & IBAN"
};

interface LayoutEditorProps {
  layoutConfig: LayoutConfig;
  setLayoutConfig: React.Dispatch<React.SetStateAction<LayoutConfig>>;
}

function PaletteItem({ id, name, isVisible }: { id: string; name: string; isVisible: boolean }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${id}`,
    data: { isPaletteItem: true, blockId: id, name },
    disabled: isVisible
  });

  return (
    <div 
      ref={setNodeRef} 
      {...listeners} 
      {...attributes}
      className={`group flex items-center justify-between p-3 md:p-4 border transition-all ${
        isVisible 
          ? "bg-stone-50 border-stone-100 opacity-50 cursor-not-allowed" 
          : "bg-white border-stone-200 cursor-grab hover:border-stone-400 shadow-sm"
      } ${isDragging ? "opacity-30 scale-95" : ""}`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${isVisible ? "bg-stone-300" : "bg-stone-800"}`}></div>
        <span className={`font-heading text-base md:text-lg font-light ${isVisible ? "text-stone-400" : "text-stone-800"}`}>
          {name}
        </span>
      </div>
      {!isVisible && (
        <div className="text-[9px] font-body uppercase tracking-[0.2em] font-bold text-stone-400">
          Sürükle
        </div>
      )}
    </div>
  );
}

export default function LayoutEditor({ layoutConfig, setLayoutConfig }: LayoutEditorProps) {
  const { setNodeRef } = useDroppable({
    id: 'palette-container'
  });

  return (
    <div ref={setNodeRef} className="p-6 md:p-10 lg:p-14 space-y-10 md:space-y-16 min-h-full">
      
      {/* Title */}
      <div className="pb-6 md:pb-8 border-b border-stone-100">
        <h2 className="text-4xl md:text-[3.5rem] leading-none font-heading font-light text-stone-900 tracking-tight">
          Mizanpaj
        </h2>
        <p className="mt-2 md:mt-4 text-[9px] font-body uppercase tracking-[0.25em] text-stone-400 font-bold">
          Stüdyo Görünümü & Sıralama
        </p>
      </div>

      {/* Block Ordering */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-200 pb-3">
          <MoveVertical className="w-4 h-4 text-stone-400" />
          <h3 className="text-[9px] font-body tracking-[0.25em] text-stone-900 font-bold uppercase">Blok Sıralaması</h3>
        </div>
        
        <div className="md:hidden space-y-2">
          <Reorder.Group 
            axis="y" 
            values={layoutConfig.blockOrder} 
            onReorder={(newOrder) => setLayoutConfig({ ...layoutConfig, blockOrder: newOrder })}
            className="space-y-2"
          >
            {layoutConfig.blockOrder.map((id) => {
              const isVisible = layoutConfig.visibleBlocks.includes(id);
              const toggleVisibility = () => {
                if (id === "hero") return; // Hero is always visible
                setLayoutConfig({
                  ...layoutConfig,
                  visibleBlocks: isVisible 
                    ? layoutConfig.visibleBlocks.filter(b => b !== id)
                    : [...layoutConfig.visibleBlocks, id]
                });
              };

              return (
                <Reorder.Item 
                  key={id} 
                  value={id}
                  className={`group flex items-center justify-between p-3 border cursor-move transition-colors relative select-none ${
                    isVisible ? "bg-white border-stone-100 hover:border-stone-300" : "bg-stone-50 border-stone-100/50 opacity-60"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={toggleVisibility}
                      className="p-1 text-stone-400 hover:text-stone-900 transition-colors"
                    >
                      {isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                    <span className={`font-heading text-base font-light ${isVisible ? "text-stone-800" : "text-stone-500 line-through"}`}>
                      {BLOCK_NAMES[id]}
                    </span>
                  </div>
                  <GripVertical className="w-4 h-4 text-stone-300 group-hover:text-stone-900 transition-colors" />
                </Reorder.Item>
              );
            })}
          </Reorder.Group>
          <p className="text-[10px] font-body uppercase tracking-[0.2em] text-stone-400 font-bold text-center mt-4">
            Hikayenizi oluşturmak için sürükleyin
          </p>
        </div>

        {/* Desktop Palette (Drag to Right) */}
        <div className="hidden md:flex flex-col space-y-2">
          {Object.entries(BLOCK_NAMES).map(([id, name]) => (
            <PaletteItem 
              key={id} 
              id={id} 
              name={name} 
              isVisible={layoutConfig.visibleBlocks.includes(id as BlockId)} 
            />
          ))}
          <p className="text-[10px] font-body uppercase tracking-[0.2em] text-stone-400 font-bold text-center mt-6">
            Blokları tutup sağdaki telefona sürükleyin
          </p>
        </div>
      </div>

      {/* Typography */}
      <div className="space-y-6 pt-4">
        <div className="flex items-center gap-3 border-b border-stone-200 pb-3">
          <Type className="w-4 h-4 text-stone-400" />
          <h3 className="text-[9px] font-body tracking-[0.25em] text-stone-900 font-bold uppercase">Tipografi Sistemi</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          <button 
            onClick={() => setLayoutConfig({ ...layoutConfig, typography: "vogue" })}
            className={`p-4 md:p-5 border text-center flex flex-col items-center justify-center gap-2 md:gap-3 transition-colors ${
              layoutConfig.typography === "vogue" ? "border-stone-900 bg-stone-50" : "border-stone-200 bg-white hover:border-stone-400"
            }`}
          >
            <span className="font-heading text-2xl md:text-3xl font-light text-stone-900">Vogue</span>
            <span className={`text-[8px] font-body uppercase tracking-widest font-bold ${
              layoutConfig.typography === "vogue" ? "text-stone-500" : "text-stone-400"
            }`}>
              {layoutConfig.typography === "vogue" ? "Mevcut Seçim" : "Alternatif"}
            </span>
          </button>
          
          <button 
            onClick={() => setLayoutConfig({ ...layoutConfig, typography: "boutique" })}
            className={`p-4 md:p-5 border text-center flex flex-col items-center justify-center gap-2 md:gap-3 transition-colors ${
              layoutConfig.typography === "boutique" ? "border-stone-900 bg-stone-50" : "border-stone-200 bg-white hover:border-stone-400"
            }`}
          >
            <span className="font-serif text-2xl md:text-3xl font-light text-stone-900 italic">Boutique</span>
            <span className={`text-[8px] font-body uppercase tracking-widest font-bold ${
              layoutConfig.typography === "boutique" ? "text-stone-500" : "text-stone-400"
            }`}>
              {layoutConfig.typography === "boutique" ? "Mevcut Seçim" : "Alternatif"}
            </span>
          </button>
        </div>
        
        <div className="pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-[9px] font-body tracking-[0.25em] text-stone-500 font-bold uppercase">Gövde Metni Boyutu</label>
            <span className="text-[9px] font-body tracking-[0.25em] text-stone-900 font-bold uppercase">{layoutConfig.fontSize}px</span>
          </div>
          <div className="h-1.5 bg-stone-100 relative rounded-full">
            <input 
              type="range" 
              min="12" 
              max="20" 
              step="1"
              value={layoutConfig.fontSize}
              onChange={(e) => setLayoutConfig({ ...layoutConfig, fontSize: parseInt(e.target.value) })}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div 
              className="absolute left-0 top-0 bottom-0 bg-stone-900 rounded-full pointer-events-none" 
              style={{ width: `${((layoutConfig.fontSize - 12) / 8) * 100}%` }}
            />
            <div 
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-stone-900 rounded-full shadow-sm pointer-events-none transition-all duration-75"
              style={{ left: `${((layoutConfig.fontSize - 12) / 8) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Colors */}
      <div className="space-y-6 pt-4">
        <div className="flex items-center gap-3 border-b border-stone-200 pb-3">
          <Palette className="w-4 h-4 text-stone-400" />
          <h3 className="text-[9px] font-body tracking-[0.25em] text-stone-900 font-bold uppercase">Renk Paleti</h3>
        </div>
        
        <div className="grid grid-cols-4 gap-2 md:gap-4">
          <button 
            onClick={() => setLayoutConfig({ ...layoutConfig, colorPalette: "noir" })}
            className="flex flex-col gap-2 items-center group"
          >
            <div className={`w-10 h-10 md:w-12 md:h-12 bg-[#1A1514] border border-stone-200 shadow-sm transition-all ${
              layoutConfig.colorPalette === "noir" ? "ring-1 ring-offset-2 ring-stone-900" : "group-hover:ring-1 group-hover:ring-offset-2 ring-stone-400"
            }`} />
            <span className={`text-[8px] font-body uppercase tracking-widest font-bold ${layoutConfig.colorPalette === "noir" ? "text-stone-900" : "text-stone-400"}`}>Noir</span>
          </button>
          
          <button 
            onClick={() => setLayoutConfig({ ...layoutConfig, colorPalette: "stone" })}
            className="flex flex-col gap-2 items-center group"
          >
            <div className={`w-10 h-10 md:w-12 md:h-12 bg-[#F5EDE6] border border-stone-200 shadow-sm transition-all ${
              layoutConfig.colorPalette === "stone" ? "ring-1 ring-offset-2 ring-stone-900" : "group-hover:ring-1 group-hover:ring-offset-2 ring-stone-400"
            }`} />
            <span className={`text-[8px] font-body uppercase tracking-widest font-bold ${layoutConfig.colorPalette === "stone" ? "text-stone-900" : "text-stone-400"}`}>Taş</span>
          </button>
          
          <button 
            onClick={() => setLayoutConfig({ ...layoutConfig, colorPalette: "sage" })}
            className="flex flex-col gap-2 items-center group"
          >
            <div className={`w-10 h-10 md:w-12 md:h-12 bg-[#8C9086] border border-stone-200 shadow-sm transition-all ${
              layoutConfig.colorPalette === "sage" ? "ring-1 ring-offset-2 ring-stone-900" : "group-hover:ring-1 group-hover:ring-offset-2 ring-stone-400"
            }`} />
            <span className={`text-[8px] font-body uppercase tracking-widest font-bold ${layoutConfig.colorPalette === "sage" ? "text-stone-900" : "text-stone-400"}`}>Adaçayı</span>
          </button>
          
          <button 
            onClick={() => setLayoutConfig({ ...layoutConfig, colorPalette: "rose" })}
            className="flex flex-col gap-2 items-center group"
          >
            <div className={`w-10 h-10 md:w-12 md:h-12 bg-[#B89B96] border border-stone-200 shadow-sm transition-all ${
              layoutConfig.colorPalette === "rose" ? "ring-1 ring-offset-2 ring-stone-900" : "group-hover:ring-1 group-hover:ring-offset-2 ring-stone-400"
            }`} />
            <span className={`text-[8px] font-body uppercase tracking-widest font-bold ${layoutConfig.colorPalette === "rose" ? "text-stone-900" : "text-stone-400"}`}>Gül</span>
          </button>
        </div>
      </div>

    </div>
  );
}
